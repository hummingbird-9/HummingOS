var li = Array.isArray, Yf = Array.prototype.indexOf, _n = Array.prototype.includes, ns = Array.from, Ya = Object.keys, Uo = Object.defineProperty, Vt = Object.getOwnPropertyDescriptor, Kf = Object.getOwnPropertyDescriptors, Ka = Object.prototype, Xf = Array.prototype, vc = Object.getPrototypeOf, so = Object.isExtensible, Qf = Object.prototype.hasOwnProperty, ed = () => {
};
function td(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function mc() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
var Hk = 1 << 24, Ot = 2048, vt = 4096, Bo = 8192, gc = 16384, wc = 32768, oo = 1 << 25, is = 65536, rd = 1 << 17, bn = 1 << 19, ur = 1 << 28, jk = 1 << 20, Xa = 1 << 21, Wo = 1 << 22, dr = 1 << 23, nd = 1 << 27, Tr = 1 << 26, Wr = /* @__PURE__ */ Symbol("$state"), _c = /* @__PURE__ */ Symbol("component"), bc = /* @__PURE__ */ Symbol("legacy props"), id = /* @__PURE__ */ Symbol("proxy path"), yc = /* @__PURE__ */ Symbol("attributes"), ao = /* @__PURE__ */ Symbol("class"), lo = /* @__PURE__ */ Symbol("style"), co = /* @__PURE__ */ Symbol("text"), Fn = /* @__PURE__ */ Symbol("form reset"), uo = new class extends Error {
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
function ss(e) {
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
var Go = !1;
function $i(e) {
  Go = e;
}
var ke;
function at(e) {
  if (e === null)
    throw ss(), Or;
  return ke = e;
}
function ci() {
  return at(/* @__PURE__ */ rr(ke));
}
function A(e) {
  if (fe) {
    if (/* @__PURE__ */ rr(ke) !== null)
      throw ss(), Or;
    ke = e;
  }
}
function yt(e = 1) {
  if (fe) {
    for (var t = e, r = ke; t--; ) r = /* @__PURE__ */ rr(r);
    ke = r;
  }
}
function Ci(e = !0) {
  for (var t = 0, r = ke; ; ) {
    if (Ut(r) === 8) {
      var n = Qr(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ rr(r);
    e && na(r), r = i;
  }
}
function qo(e) {
  if (!e || Ut(e) !== 8)
    throw ss(), Or;
  return Qr(e) ?? "";
}
function kc(e) {
  return e === this.v;
}
function ud(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Sc(e) {
  return !ud(e, this.v);
}
function Vo(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Ac(e) {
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
function xc(e) {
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
function Ec() {
  var e = Br;
  Br = [], td(e);
}
function lr(e) {
  if (Br.length === 0 && !Zn) {
    var t = Br;
    queueMicrotask(() => {
      t === Br && Ec();
    });
  }
  Br.push(e);
}
function kd() {
  for (; Br.length > 0; ) Ec();
}
var Sd = ~(Ot | vt);
function Be(e, t) {
  e.f = e.f & Sd | t;
}
function ui(e) {
  (e.f & 512) !== 0 || e.edges === null ? Be(e, 0) : Be(e, vt);
}
function Ad(e) {
  let t = e.p;
  for (; t !== null && t.c === null; ) t = t.p;
  return t?.c ?? null;
}
function xd(e, t) {
  return e === null && Vo({ name: t }), e.c ??= new Map(Ad(e) || void 0);
}
var et = null;
function un(e) {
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
    r: ge,
    l: null
  };
}
function Fe(e) {
  var t = et, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) Fc(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, et = t.p, Jo(e);
}
function Jo(e = {}) {
  return Uo(e, _c, { value: !0 }), e;
}
function yn() {
  return !0;
}
var Z = null;
function Td(e, t, r, n) {
  var i = ge, s = t.map(yn() ? Qn : Yo);
  {
    n(s);
    return;
  }
  var o = e.filter((u) => !u.settled);
  if (o.length > 0) {
    var a = Od(fe || Go), l = Tc();
    (o.length === 1 ? o[0].promise : Promise.all(o.map((u) => u.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        a(o[0].run.get_batch());
        try {
          c();
        } catch (u) {
          Jt(u, i);
        } finally {
          fo();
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
      fi(() => {
        for (var d of u) if (Nd(d)) {
          p(d);
          return;
        }
        f !== null ? ve.revalidate_branch(f) : f = gt(() => {
          try {
            n([...s, ...u]);
          } catch (m) {
            Jt(m, i);
          }
        });
      }, is);
    }
  }
}
function Od(e = !1) {
  var t = ge, r = ye, n = et, i = ve, s = null;
  if (0) var o;
  return function(l = i) {
    er(t), Pt(r), un(n), $i(e), l !== null && (t.f & 16384) === 0 && At(l).activate();
  };
}
var Id = !1;
function fo(e = !0) {
  Id = !1, $i(!1), er(null), Pt(null), un(null), e && ve?.deactivate();
}
var Pd = null;
function Tc() {
  var e = ge, t = e.b, r = At(ve);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), At(r).decrement(e);
  };
}
function At(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function Qn(e) {
  var t = 2 | Ot;
  return ge !== null && (ge.f |= bn), {
    ctx: et,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: kc,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: Je,
    wv: 0,
    parent: ge,
    ac: null
  };
}
var vr = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Md(e, t, r, n) {
  var i = ei(Je);
  i.f |= Wo;
  var s = /* @__PURE__ */ new Set(), o = Pd, a = o && ve, l = o && [];
  function c(u = !1) {
    var f = l;
    if (f !== null) {
      l = u ? null : [], u && (a = null);
      for (const d of f) d();
    }
  }
  return Sh(() => {
    var u = ge, f = mc();
    try {
      var d = e();
      if (d === Je) return;
      var m = Promise.resolve(d), h = ut?.signal;
      m.then((b) => {
        fo(), h?.aborted || f.resolve(b);
      }, (b) => {
        fo(), !(h?.aborted || b === uo && o === null) && f.reject(b === uo ? vr : b);
      });
    } catch (b) {
      f.reject(b);
    }
    var v = ve, g = Tc();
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
  }), sa(() => {
    n?.(vr), n = void 0;
    for (const u of s) u.reject(vr);
    l !== null && queueMicrotask(() => c(!0));
  }), i;
}
function Nd(e) {
  return (Ae?.get(e) ?? e).v === Je;
}
// @__NO_SIDE_EFFECTS__
function Ee(e) {
  const t = /* @__PURE__ */ Qn(e);
  return Jc(t), t;
}
// @__NO_SIDE_EFFECTS__
function Yo(e) {
  const t = /* @__PURE__ */ Qn(e);
  return t.equals = Sc, t;
}
function zd(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) lt(t[r]);
  }
}
function os(e) {
  var t = ge, r = e.parent;
  if (!Bt && r !== null && e.v !== Je && (r.f & 24576) !== 0)
    return ad(), ui(e), e.v;
  er(r);
  var n = qd;
  try {
    return zd(e), tu(e);
  } finally {
    er(t);
  }
}
function Di(e) {
  var t = e;
  if (vs(t)) {
    var r = He?.records, n = r?.get(t), i = n === void 0 ? null : fa(t);
    if (n !== void 0 && ii(n.deps, n.dv, i)) {
      if (Pr(i)) return;
      r.delete(t), iu(t, n);
    } else os(t);
  }
}
function Li(e) {
  return e;
  var t, r, n, i, s, o, a, l, c;
}
function $d(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), ha(t), t.fn !== null && (t.teardown = ed), pa(t), aa(t));
}
function Oc(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && si(t);
}
var nt = null, jr = null, ve = null, wi = null, Re = null;
function ho(e) {
  Re = e;
}
function Ri(e) {
  var t = Re = {
    reverted_values: new Map(Re?.reverted_values),
    derived_cache: null,
    parent: Re
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function Ko(e, t) {
  for (var r = Re; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var i = n.get(e);
      if (i === void 0 || i.v === $n(e)) continue;
      n.set(t, {
        v: t.v,
        wv: ps(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), r.derived_cache?.clear();
  }
}
var Ae = null;
function $n(e) {
  return (Ae?.get(e) ?? e).v;
}
var yr = null, He = null, po = null, Cd = /* @__PURE__ */ new Set(), Dd = /* @__PURE__ */ new Set(), Zn = !1, Un = null, Bn = null, Qa = 0, Oi = 0;
function Xo() {
  return ++Oi;
}
var Ld = 1, $s = null, el = 0, vo = [], Hi = [];
function Rd(e) {
  for (let t = Hi.length - 1; t >= 0; t--) e.wv >= Hi[t] && vo[t].push(e);
}
var fr = class mo {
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
    jr === null ? nt = jr = this : (jr.next = this, this.prev = jr), jr = this;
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
    if (ve = wi = this, this.#e !== null && this.#o.length > 0) {
      for (const b of this.#o) {
        var t = this.#e.get(b) ?? 0;
        t <= 1 ? this.#e.delete(b) : this.#e.set(b, t - 1);
      }
      this.#o.length = 0;
    }
    if (Re?.derived_cache?.clear(), this.started = !0, $s = this.id, this.#s !== null) {
      for (const [b, _] of this.#s) this.#S(b, _);
      this.#s.clear();
    }
    this.activate();
    for (var r = Un = [], n = [], i = Bn = [], s = el + 1; this.#n.length > 0; ) {
      Qa++ > 1e3 && (this.#y(), Hd());
      var o = ++el, a = this.#v(o);
      vo.push(a), Hi.push(o);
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
        for (const S of a) Mc(S, 0);
        throw _ || this.discard(), b;
      } finally {
        vo.pop(), Hi.pop();
      }
      if (this.#n.length > 0) {
        for (const b of n) this.#n.push(b);
        for (const b of r) this.#n.push(b);
        n.length = 0, r.length = 0;
      }
    }
    if (ve = null, i.length > 0) {
      var c = mo.ensure();
      for (const b of i) (b.f & 6144) !== 0 && c.schedule(b, vt);
    }
    if (Un = null, Bn = null, this.merge_requests !== null && this.merge_requests.size > 0) {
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
    var h = _i, v = an;
    try {
      _i = !0;
      var g = tl(n);
      tl(r, g);
    } finally {
      _i = h, an = v;
    }
    this.#i?.resolve();
    var w = ve;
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
        a ? (o & 64) !== 0 && (s.wv = i - 1) : (o & 4) !== 0 ? r.push(s) : (o & 1048576) !== 0 ? n.push(s) : vs(s) && si(s);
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
      (this.records ??= /* @__PURE__ */ new Map()).set(i, s), t.records?.delete(i), Ui(i, r);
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
    }), o !== void 0 && this.previous.set(t, o)), Bt ? Ko(t) : o !== void 0 && (Re?.reverted_values.set(t, o), Re?.derived_cache?.clear());
    var l = {
      v: r,
      wv: n ? t.wv : ps(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & Wo) !== 0
    };
    this.current.set(t, l), _i && (an ??= /* @__PURE__ */ new Set()).add(t), Ae?.set(t, l), n && hs(), yr?.delete(t), !this.is_fork && a !== null && a.previous.set(t, l), !this.is_fork && !n && a === null && Zd(t, l), n || (Oi++, this.mark(t, Ot, s));
  }
  deactivate() {
    ve = wi = He = null;
  }
  flush() {
    var t = Ri(this.previous);
    try {
      this.#c();
    } finally {
      Qa = 0, po = null, Un = null, Bn = null, Re = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#x(this.#r), this.#y(), this.#i?.resolve();
  }
  #T() {
    return;
    for (let s = nt; s !== null; s = s.next)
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
    t === null || t.size === 0 || (en(() => {
      for (const [n, i] of t) {
        if (i === null) {
          n(this);
          continue;
        }
        var r = Ri();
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
    return (this.#i ??= mc()).promise;
  }
  static ensure() {
    if (ve === null) {
      const t = ve = new mo();
      wi === null && !Zn && lr(() => {
        t.started || t.flush();
      });
    }
    return ve;
  }
  activate() {
    ve = this, He = this, $s !== this.id && ($s = null);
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
      for (var s = yn(), o = i.length, a = 0; a < o; a++) {
        var l = i[a], c = l.f;
        if (!(!s && l === ge)) {
          var u = (c & Ot) === 0;
          if (_h && (c & 131072) !== 0) {
            if (!this.is_fork) {
              u && Be(l, r);
              var f = l;
              ji.size === 0 && lr(Ud), ji.set(f, this);
            }
          } else if ((c & 2) !== 0) {
            u && Be(l, r);
            var d = l;
            yr?.delete(d), d.mv !== Oi && (d.mv = Oi, this.mark(d, vt, n));
          } else if (u) {
            var m = l;
            (c & 16) !== 0 && or !== null && (Be(m, r), or.add(m)), n !== null ? (Be(m, r), n.push(m)) : this.schedule(m, r);
          }
        }
      }
  }
  schedule(t, r) {
    if (po = t, wi === this || !this.started && !this.is_fork && t === ye) {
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
          t && !n && iu(i, s), Rh(i);
        }
        Ui(i, s);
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
      t === null ? nt = r : t.next = r, r === null ? jr = t : r.prev = t, this.linked = !1, this.#E();
    }
  }
};
function Qo(e) {
  return Ic(e);
}
function Ic(e) {
  var t = Zn, r = He !== ve ? He : null;
  Zn = !0;
  try {
    var n;
    for (e && (Ic(), n = e()); ; ) {
      if (kd(), ve === null) return n;
      ve.flush();
    }
  } finally {
    Zn = t, He = r;
  }
}
function Hd() {
  if (0) {
    var e;
    for (const r of ve.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    vd();
  } catch (r) {
    Jt(r, po);
  }
}
var _i = !1, an = null, or = null, kr = null;
function jd(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function tl(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !ve?.is_skipped(i) && !jd(i) && vs(i)) {
      or = /* @__PURE__ */ new Set();
      var s = ni;
      if (si(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && fs(i), or?.size > 0) {
        var o = Re;
        t !== null && Ri(t);
        var a = kr;
        kr = new Map(t);
        try {
          for (const c of or) {
            if ((c.f & 24576) !== 0 || ve?.is_skipped(c)) continue;
            const u = [c];
            let f = c.parent;
            for (; f !== null; )
              or.has(f) && (or.delete(f), u.push(f)), f = f.parent;
            for (let d = u.length - 1; d >= 0; d--) {
              const m = u[d];
              (m.f & 24576) !== 0 || ve?.is_skipped(m) || si(m);
            }
          }
        } finally {
          kr = a, or?.clear(), Re = o;
        }
      }
      if (ni !== s && ve !== null && an !== null) for (const c of an) {
        var l = ve.current.get(c);
        l !== void 0 && l.wv > s && (t ??= /* @__PURE__ */ new Map()).set(c, l);
      }
    }
    an?.clear();
  }
  return or = null, t;
}
function Fd(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Zd(e, t) {
  hs(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | dr : e.f & ~dr, (e.f & 2) !== 0 && (e.f |= Tr, ui(e));
}
var ji = /* @__PURE__ */ new Map(), Pc = !1, rl = null;
function Ud() {
  Qo(() => {
    const t = ji;
    ji = /* @__PURE__ */ new Map();
    for (const [r, n] of t) {
      const i = Bd.get(r);
      (r.f & 16384) === 0 && ((r.f & 10240) === 0 && ((r.f & 4096) === 0 && Be(r, vt), vs(r) === !1) || Jd(i));
    }
  });
}
var Bd = /* @__PURE__ */ new WeakMap(), as = !1;
function Wd(e) {
  var t = Ae, r = yr, n = He;
  He = null;
  try {
    return e();
  } finally {
    He = n;
  }
}
function Mc(e, t) {
  if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
    Be(e, 0);
    for (var r = e.first; r !== null; )
      Mc(r, t), r = r.next;
  }
}
function nl(e, t) {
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
function ei(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: kc,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function Y(e, t) {
  const r = ei(e, t);
  return Jc(r), r;
}
// @__NO_SIDE_EFFECTS__
function Nc(e, t = !1, r = !0) {
  const n = ei(e);
  return t || (n.equals = Sc), n;
}
function Wn(e) {
  if (ye !== null) {
    var t = rl && ye === rl ? rd : ye.f;
    ((t & 131072) !== 0 || !Xt && (t & 4194322) !== 0) && yn() && (Qt === null || !Qt.has(e)) && bd();
  }
}
function P(e, t, r = !1) {
  return Wn(e), _r(e, t, r);
}
function _r(e, t, r = !1) {
  let n = r ? ze(t) : t;
  return ti(e, n, Bn);
}
function Vd(e, t) {
  return Wn(e), ti(e, t, Bn);
}
function ti(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = Ae?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = fr.ensure();
    (e.f & 67110914) === 2050 && os(e), s.capture(e, t, n, !1, r), yn() && ge !== null && (ge.f & 6240) === 0 && Ih(e);
  } else Bt && Ko(e);
  return t;
}
function Jd(e) {
  Vd(e, e.v + 1);
}
function il(e) {
  _r(e, e.v + 1);
}
var Yd = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function sl(e) {
  return ((Bt && !as && e.wv <= ds ? Re?.reverted_values.get(e) : void 0) ?? Ae?.get(e) ?? e).v;
}
function ze(e) {
  if (typeof e != "object" || e === null || Wr in e || _c in e) return e;
  const t = vc(e);
  if (t !== Ka && t !== Xf) return e;
  var r = /* @__PURE__ */ new Map(), n = li(e), i = /* @__PURE__ */ Y(0), s = null, o = Gr, a = (m) => {
    if (Gr === o) return m();
    var h = ye, v = Gr;
    Pt(null), cl(o);
    var g = m();
    return Pt(h), cl(v), g;
  }, l = e;
  n && r.set("length", /* @__PURE__ */ Y(e.length, s));
  var c = "";
  let u = !1;
  function f(m) {
    if (!u) {
      u = !0, c = m, nl(i, `${c} version`);
      for (const [h, v] of r) nl(v, Kd(c, h));
      u = !1;
    }
  }
  var d = (m, h) => a(() => {
    var v = h?.writable ? h.value : Je, g = /* @__PURE__ */ Y(v, s);
    try {
      g.v = ze(v);
    } catch {
    }
    return g;
  });
  return new Proxy(l, {
    defineProperty(m, h, v) {
      (!("value" in v) || v.configurable === !1 || v.enumerable === !1 || v.writable === !1) && wd(), Wn(i);
      var g = r.get(h);
      return g === void 0 ? a(() => {
        var w = /* @__PURE__ */ Y(v.value, s);
        return r.set(h, w), w;
      }) : _r(g, v.value, !0), !0;
    },
    deleteProperty(m, h) {
      Wn(i);
      var v = r.get(h);
      if (v === void 0) {
        var g = Vt(m, h);
        if (g === void 0) return !0;
        v = d(h, g), r.set(h, v);
      } else if ($n(v) === Je)
        return Bt && Ko(v, i), !0;
      return _r(v, Je), il(i), !0;
    },
    get(m, h, v) {
      if (h === Wr) return e;
      var g = r.get(h);
      if (g === void 0) {
        var w = h in m, b = w ? Vt(m, h) : void 0;
        (!w || b?.writable || !b && ye !== null) && (g = a(() => {
          var S = b ? ze(m[h]) : Je, y = /* @__PURE__ */ Y(S, s);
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
      return v !== void 0 || (ge !== null || ye !== null) && (!g || Vt(m, h)?.writable) ? (v === void 0 && (v = a(() => {
        var w = g ? ze(m[h]) : Je, b = /* @__PURE__ */ Y(w, s);
        return b;
      }), r.set(h, v)), p(v) !== Je || h in t) : g;
    },
    set(m, h, v, g) {
      Wn(i);
      var w = r.get(h), b = Vt(m, h), _ = w === void 0 ? b !== void 0 : $n(w) !== Je;
      if (!_ && b === void 0 && h in m && (!(Vt(t, h) ?? Vt(Ka, h))?.writable || !so(m)))
        return !0;
      if (n && h === "length") for (var S = v; S < $n(w); S += 1) {
        var y = r.get(S + "");
        y === void 0 && S in m && (y = d(S + "", Vt(m, S)), r.set(S + "", y)), y !== void 0 && _r(y, Je);
      }
      if (w === void 0)
        (!_ || b?.writable) && (w = d(h, b), _r(w, ze(v)), r.set(h, w));
      else {
        var x = a(() => ze(v));
        _r(w, x);
      }
      if (b?.set && b.set.call(g, v), !_) {
        if (n && typeof h == "string") {
          var O = r.get("length"), N = Number(h);
          Number.isInteger(N) && N >= $n(O) && _r(O, N + 1);
        }
        il(i);
      }
      return !0;
    },
    ownKeys(m) {
      p(i);
      var h = Reflect.ownKeys(m).filter((w) => {
        var b = r.get(w);
        return b === void 0 || sl(b) !== Je;
      });
      for (var [v, g] of r) sl(g) !== Je && !Qf.call(m, v) && h.push(v);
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
function go(e) {
  try {
    if (e !== null && typeof e == "object" && Wr in e) return e[Wr];
  } catch {
  }
  return e;
}
function zc(e, t) {
  return Object.is(go(e), go(t));
}
var ol, Xd, $c = xc, Cc = xc;
function Qd() {
  if (ol === void 0) {
    ol = window, Xd = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    $c = Vt(t, "firstChild").get, Cc = Vt(t, "nextSibling").get, so(e) && (e[ao] = void 0, e[yc] = null, e[lo] = void 0, e.__e = void 0), so(r) && (r[co] = void 0);
  }
}
function eh(e) {
  return Z ? Z.createText(e) : document.createTextNode(e);
}
function ri() {
  return Z ? Z.createText("") : document.createTextNode("");
}
function Yr() {
  return Z ? Z.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function hr(e) {
  return Z ? Z.getFirstChild(e) : $c.call(e);
}
// @__NO_SIDE_EFFECTS__
function rr(e) {
  return Z ? Z.getNextSibling(e) : Cc.call(e);
}
function T(e, t) {
  if (!fe) return /* @__PURE__ */ hr(e);
  var r = /* @__PURE__ */ hr(ke);
  if (r === null) r = jt(ke, ri());
  else if (t && Ut(r) !== 3) {
    var n = ri();
    return Cr(r, n), at(n), n;
  }
  return t && ls(r), at(r), r;
}
function It(e, t = !1) {
  if (!fe) {
    var r = /* @__PURE__ */ hr(e);
    return rh(r) && Qr(r) === "" ? /* @__PURE__ */ rr(r) : r;
  }
  if (t) {
    if (Ut(ke) !== 3) {
      var n = ri();
      return ke && Cr(ke, n), at(n), n;
    }
    ls(ke);
  }
  return ke;
}
function W(e, t = !1) {
  if (!fe) return /* @__PURE__ */ hr(e);
  var r = T(e, t);
  return A(e), r;
}
function k(e, t = 1, r = !1) {
  let n = fe ? ke : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ rr(n);
  if (!fe) return n;
  if (r) {
    if (Ut(n) !== 3) {
      var s = ri();
      return n === null ? i && nh(i, s) : Cr(n, s), at(s), s;
    }
    ls(n);
  }
  return at(n), n;
}
function ea(e) {
  if (Z) {
    for (var t = Z.getFirstChild(e); t !== null; ) {
      var r = Z.getNextSibling(t);
      Z.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function Dc() {
  return kr === null ? !1 : (ge.f & wc) !== 0;
}
function Lc(e, t, r) {
  return Z ? Z.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function Kr() {
  return Z ? Z.createFragment() : document.createDocumentFragment();
}
function th(e = "") {
  return Z ? Z.createComment(e) : document.createComment(e);
}
function ta(e, t, r = "") {
  if (Z) {
    Z.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function ls(e) {
  if (Z || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Ut(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function rh(e) {
  return Z ? !!e && Ut(e) === 8 : e instanceof Comment;
}
function Ut(e) {
  if (e != null) {
    if (Z) {
      const t = Z.getNodeType(e);
      return od[t];
    }
    return e.nodeType;
  }
}
function ra(e) {
  return Z ? "" : e.nodeName;
}
function Rc(e) {
  return Z ? Z.getLastChild(e) : e.lastChild;
}
function Hc(e) {
  return Z ? Z.getParent(e) : e.parentNode;
}
function jt(e, t) {
  return Z ? (Z.insert(e, t, null), t) : e.appendChild(t);
}
function Cr(e, t) {
  if (Z) {
    var r = Z.getParent(e);
    Z.insert(r, t, e);
    return;
  }
  e.before(t);
}
function nh(e, t) {
  if (Z) {
    var r = Z.getParent(e), n = Z.getNextSibling(e);
    Z.insert(r, t, n);
    return;
  }
  e.after(t);
}
function na(e) {
  if (Z) {
    Z.remove(e);
    return;
  }
  e.remove();
}
function ih(e, t) {
  return Z ? (Z.remove(t), t) : e.removeChild(t);
}
function sh(e, t) {
  if (Z) {
    Z.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Qr(e) {
  return Z ? Z.getText(e) : e.nodeValue;
}
function ia(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function oh(e, t) {
  if (Z) {
    ia(Z, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function ah(e, t) {
  if (Z) {
    ia(Z, e, "checked", t);
    return;
  }
  e.checked = t;
}
function cs(e, t) {
  return Z ? Z.getAttribute(e, t) : e.getAttribute(t);
}
function us(e, t) {
  if (Z) {
    Z.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function wo(e, t) {
  return Z ? Z.hasAttribute(e, t) : e.hasAttribute(t);
}
function lh(e, t) {
  Z && Ac({ operation: "innerHTML" }), e.innerHTML = t;
}
function ch(e, t) {
  return Z && Ac({ operation: "importNode" }), document.importNode(e, t);
}
function jc(e, t, r, n) {
  if (Z) {
    Z.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function uh(e, t, r, n) {
  if (Z) {
    Z.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function fh(e, t, r, n) {
  e.style.setProperty(t, r, n);
}
function dh(e, t) {
  e.style.removeProperty(t);
}
function hh(e, t) {
  if (Z) {
    Z.setAttribute(e, "style", t);
    return;
  }
  e.style.cssText = t;
}
function ph(e, t, r) {
  e.classList.toggle(t, r);
}
function vh(e) {
  var t = ge;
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
function mh(e) {
  ge === null && (ye === null && pd({ rune: e }), hd()), Bt && dd({ rune: e });
}
function gh(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function nr(e, t) {
  var r = ge;
  r !== null && (r.f & 8192) !== 0 && (e |= Bo);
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
    r: Z
  }, i = n;
  if ((e & 4) !== 0)
    Un !== null ? Un.push(n) : fr.ensure().schedule(n, Ot);
  else if (t !== null) {
    try {
      si(n);
    } catch (o) {
      throw lt(n), o;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= is));
  }
  if (i !== null && (i.parent = r, r !== null && gh(i, r), ye !== null && (ye.f & 2) !== 0 && (e & 64) === 0)) {
    var s = ye;
    (s.effects ??= []).push(i);
  }
  return n;
}
function wh() {
  return ye !== null && !Xt;
}
function sa(e) {
  const t = nr(0, null);
  return Be(t, 0), t.teardown = e, t;
}
function Ir(e) {
  mh("$effect");
  var t = ge.f;
  if (!ye && (t & 32) !== 0 && et !== null && !et.i) {
    var r = et;
    (r.e ??= []).push(e);
  } else return Fc(e);
}
function Fc(e) {
  return nr(4, e);
}
var _h = !1;
function bh(e) {
  fr.ensure();
  const t = nr(64 | bn, e);
  return () => {
    lt(t);
  };
}
function yh(e) {
  fr.ensure();
  const t = nr(64 | bn, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? fn(t, () => {
      lt(t), n(void 0);
    }) : (lt(t), n(void 0));
  });
}
function kh(e) {
  return nr(4, e);
}
function Sh(e) {
  return nr(Wo | bn, e);
}
function oa(e, t = 0) {
  return nr(t, e);
}
function K(e, t = [], r = [], n = []) {
  Td(n, t, r, (i) => {
    nr(0, () => {
      e(...i.map(p));
    });
  });
}
function fi(e, t = 0) {
  var r = nr(16 | t, e);
  return r;
}
function gt(e) {
  return nr(32 | bn, e);
}
function Zc(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = Bt, n = ds, i = Re, s = ye;
    ll(!0), Pt(null);
    try {
      t.call(null);
    } catch (o) {
      Jt(o, e.parent);
    } finally {
      ll(r, n), ho(i), Pt(s);
    }
  }
}
function aa(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    ha(n);
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && fs(n), Uc(n)) : lt(n, t), n = i;
  }
}
function Ah(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (fs(t), Uc(t)) : (t.f & 32) === 0 && lt(t), t = r;
  }
}
function Uc(e) {
  e.parent = e.prev = e.next = null, Rd(e);
}
function lt(e, t = !0) {
  var r = !1, n = null;
  t && e.nodes !== null && e.nodes.end !== null && (xh(e.nodes.start, e.nodes.end), r = !0), e.f |= oo, aa(e, t && !r), pa(e);
  var i = e.nodes && e.nodes.t;
  if (i !== null) for (const o of i) o.stop();
  Zc(e), e.f ^= oo, e.f |= gc;
  var s = e.parent;
  s !== null && s.first !== null && fs(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function xh(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ rr(e);
    na(e), e = r;
  }
}
function fs(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function fn(e, t, r = !0) {
  var n = [];
  e.f |= 256, Bc(e, n, !0);
  var i = () => {
    r && lt(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var o = Re, a = () => {
      if (!--s) {
        var c = Re;
        try {
          o && (o.derived_cache?.clear(), ho(o)), i();
        } finally {
          o && ho(c);
        }
      }
    };
    for (var l of n) l.out(a);
  } else i();
}
function Bc(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= Bo;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const a of n) (a.is_global || r) && t.push(a);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 268435520) === 0) {
        var o = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        Bc(i, t, o ? r : !1);
      }
      i = s;
    }
  }
}
function Sr(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & ur) === 0;
    t && (e.f &= -257), Wc(e, !0, t);
  }
}
function Wc(e, t, r) {
  e.f &= ~Bo;
  var n = !1;
  ((e.f & 6144) !== 0 || n) && fr.ensure().schedule(e, vt);
  for (var i = e.first; i !== null; ) {
    var s = i.next, o = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 268435776) === 0 && Wc(i, o ? t : !1, r), i = s;
  }
  var a = e.nodes && e.nodes.t;
  if (r && a !== null)
    for (const l of a) (l.is_global || t) && l.in();
}
function la(e, t) {
  if (e.nodes)
    for (var r = null, n = e.nodes.start, i = e.nodes.end; n !== null; ) {
      var s = n === i ? null : /* @__PURE__ */ rr(n);
      jt(t, n), n = s;
    }
}
var Eh = null;
function Th(e) {
  fe && /* @__PURE__ */ hr(e) !== null && ea(e);
}
var al = !1;
function Gc() {
  al || (al = !0, jc(document, "reset", (e) => {
    if (!(e.target instanceof HTMLFormElement)) return;
    const t = e.target;
    Promise.resolve().then(function r() {
      if (e.eventPhase !== Event.NONE) {
        setTimeout(r);
        return;
      }
      if (!e.defaultPrevented) {
        var n = Reflect.get(HTMLFormElement.prototype, "elements", t);
        for (const i of n) i[Fn]?.();
      }
    });
  }, { capture: !0 }));
}
function Fi(e) {
  var t = ye, r = ge;
  Pt(null), er(null);
  try {
    return e();
  } finally {
    Pt(t), er(r);
  }
}
function Oh(e, t, r, n = r) {
  e.addEventListener(t, () => Fi(r));
  const i = e[Fn];
  i ? e[Fn] = () => {
    i(), n(!0);
  } : e[Fn] = () => n(!0), Gc();
}
function qc(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || go(r) === t) : e.includes(t);
}
var Bt = !1, ds = 0;
function ll(e, t = ni) {
  Bt = e, ds = t;
}
var Vc = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, ye = null, Ii = null, Xt = !1;
function Pt(e) {
  ye = e;
}
var ge = null;
function er(e) {
  ge = e;
}
var Qt = null;
function Jc(e) {
  ye !== null && ((ye.f & 2097152) !== 0 || (ye.f & 2) !== 0) && (Qt ??= /* @__PURE__ */ new Set()).add(e);
}
var Le = null, Gn = null, Gt = null;
function Ih(e) {
  Ii !== null && (Gt ??= []).push(e);
}
var ni = 1, Yc = [], Et = 1, ln = 1;
function ca() {
  return ln - Et - (Le === null ? 0 : Le.length);
}
var Ph = 0, Gr = 0;
function cl(e) {
  Gr = e;
}
var Ar = 0, xr = null, Zi = 0, _o = 0;
function hs() {
  (Ar !== 0 || Ae !== null) && (xr?.clear(), _o++, Zi = Xo());
}
function Mh() {
  Ar = 0, xr = null;
}
function Nh(e) {
  if (xr !== null) {
    var t = xr.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function ps(e = !1) {
  return e || hs(), ++ni;
}
function Kc(e) {
  return Ae === null ? (Di(e), e.wv) : (e.f & 2) !== 0 ? Li(e).wv : (Ae.get(e) ?? e).wv;
}
function ii(e, t, r = null) {
  if (e !== null) {
    Ar !== 0 && Ae !== null && (Ar += t.length, Ar > 1e5 && (xr ??= /* @__PURE__ */ new Map()));
    for (var n = 0; n < t.length; n++) {
      var i = Kc(e[n]);
      if (Pr(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function ua(e, t, r = null, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    if (Pr(r)) return !1;
    var s = e[i];
    if ((s.f & 2) === 0) {
      if (Kc(s) > t) return !0;
      continue;
    }
    var o = s;
    if (Ae === null ? Di(s) : o = Li(s), Pr(r)) return !1;
    if (o.wv > t) {
      if (o === s ? (s.f & 67108864) !== 0 : !("dv" in o)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(o)) continue;
      if (ua(o.deps, t, r, n)) return !0;
      n.add(o);
    }
  }
  return !1;
}
function Xc(e) {
  return (e.f & 4194320) !== 0 && He?.get_record(e) || e;
}
function fa(e) {
  var t = (e.f & 2) !== 0 ? e.parent : e;
  return Pr(t) ? null : t;
}
function Pr(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function vs(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = fa(e);
  if ((t & 67108864) !== 0) {
    if (ua(e.deps, e.wv, r)) return !0;
  } else {
    var n = Xc(e), i = n.deps, s = n.dv;
    if (s === null) return !0;
    if (Ar !== 0 && (t & 514) === 2 && Ae === null) {
      var o = e, a = Zi;
      if (o.mv === a) return !1;
      if (!ii(i, s, r)) return !0;
      a === Zi && !Pr(r) && (o.mv = a);
    } else if (!ii(i, s, r)) return !0;
  }
  return Pr(r) || (t & 512) !== 0 && Be(e, 0), !1;
}
function Qc(e, t, r, n = Ot) {
  var i = e.reactions;
  if (i !== null && !(Qt !== null && Qt.has(e)))
    for (var s = 0; s < i.length; s++) {
      var o = i[s];
      if ((o.f & 2) !== 0) {
        var a = o;
        if (a.mv === r) continue;
        a.mv = r, Qc(a, t, r, vt);
      } else t === o && fr.ensure().schedule(t, n);
    }
}
var ut = null, Ft = !1;
function Mr(e) {
  Ft && e && Fi(() => e.abort(uo));
}
function Ui(e, t, r = !1) {
  if (!(!Ft || !t?.ac)) {
    for (var n = nt; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === He || da(ve, n)))) return;
    Mr(t.ac), t.ac = null;
  }
}
function zh(e, t) {
  var r = ve, n = (t & 2) !== 0;
  if (!(n && Bt && !as)) {
    var i = r === null || !r.is_fork;
    Ui(e, He?.records?.get(e), !0), (n ? Ae === null || i && $h(e) : i) && Mr(e.ac);
    for (var s = nt; s !== null; s = s.next) da(r, s) && Ui(e, s.records?.get(e), !0);
  }
}
function eu(e) {
  Mr(e.ac), e.ac = ut;
}
function $h({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function da(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (Ae === null || t.previous.size === 0 || e.folded.includes(t));
}
function ha(e) {
  if (!Ft || (e.f & 134217728) === 0) return !1;
  e.f ^= nd, Mr(e.ac), e.ac = null;
  for (var t = nt; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (Mr(r.ac), r.ac = null);
  }
  return !0;
}
function Ch(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : He !== null && He === ve;
}
function tu(e) {
  const t = ve;
  var r = Le, n = Et, i = Gn, s = Gt, o = ye, a = Ii, l = Qt, c = et, u = Xt, f = Gr, d = e.f, m = e.deps;
  Et = ln, Le = null, Gn = null, Gt = null, ye = (d & 96) === 0 ? e : null, Qt = null, Ii = e, un(e.ctx), Xt = !1, Gr = ++Ph;
  var h = ut;
  ut = null, Ft && (d & 134217728) !== 0 && zh(e, d);
  try {
    e.f |= Xa;
    var v = (0, e.fn)();
    if (e.f |= wc, fl(e, d, v, !1), Gt !== null && yn() && !Xt && ln > Et && (e.f & 6146) === 0)
      for (var g = Xo(), w = 0; w < Gt.length; w++) Qc(Gt[w], e, g);
    return Gt !== null && o !== null && o === a && o !== e && (s === null ? s = Gt : s.push(...Gt)), v;
  } catch (S) {
    var b = S;
    try {
      if (Pc && (d & 2) !== 0) throw S;
      b = vh(S);
    } finally {
      fl(e, d, b, b === S);
    }
    return b;
  } finally {
    var _ = ut?.signal;
    Ft && t !== null && _ !== void 0 && _.addEventListener("abort", () => {
      if (ve !== null) {
        const S = At(t);
        S !== ve && S.linked && !S.is_fork && (ve.merge_requests ??= /* @__PURE__ */ new Set()).add(S);
      }
    }), Le !== null && ul(Le, Le.length), m !== null && ul(m, ca()), e.f ^= Xa, ln = Et, Et = n, Le = r, Gn = i, Gt = s, ye = o, Ii = a, Qt = l, un(c), Xt = u, Gr = f, ut = h;
  }
}
function ul(e, t) {
  if (Et === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
  else for (let r = t - 1; r >= 0; r--) e[r].rv = Yc.pop();
}
function fl(e, t, r, n) {
  var i = e.deps, s = ln - Et, o = e.dv;
  if ((e.f & 16384) !== 0) {
    Mr(ut);
    return;
  }
  if (Ft && ut !== null && (e.f & 134217728) === 0 && (Mr(ut), ut = null), (t & 2) !== 0 && Bt && !as) {
    jh(i, s, t, r, n);
    return;
  }
  if ((t & 2) !== 0 && Ae === null && nt !== null && nt.next !== null && nu(e, t), Le === null && Ae === null && o !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var a = 0; a < s; a++) o[a] = i[a].wv;
    o.length !== s && (o.length = s), (t & 2) !== 0 && ru(e, r, n), Ft && (e.ac || ut) && eu(e);
    return;
  }
  Dh(e, t, s, r, n);
}
function ru(e, t, r) {
  if (Pc && r) {
    e.dv = null, Be(e, Ot);
    return;
  }
  var n = e.f & ~Tr;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = ps(!0), n = r ? n | dr : n & ~dr), e.f = n, ui(e);
}
function Dh(e, t, r, n, i) {
  var s = Ch(t), o = e.deps, a = o, l = ca();
  (Le !== null || l !== o?.length) && (a = l === 0 ? Le : o.slice(0, l).concat(Le ?? []));
  var c = (!s && Ae === null ? e.dv : Gn) ?? [];
  if (Ae === null) for (var u = 0; u < r; u++) c[u] = a[u].wv;
  else for (u = 0; u < r; u++) {
    var f = a[u];
    (f.f & 2) === 0 ? c[u] = (Ae.get(f) ?? f).wv : c[u] ??= -1;
  }
  if (Ae !== null && (t & 2) !== 0) {
    var d = e, m = Ae.get(d);
    for (s = m !== void 0 && m.wv !== d.wv, u = 0; !s && u < r; u++)
      f = a[u], s = c[u] !== f.wv || (f.f & 6144) !== 0;
    s || nu(d, t);
  }
  c.length !== r && (c.length = r);
  var h = s || su(e), v = wh() && (e.f & 512) !== 0, g = e.edges;
  if (s && g !== null) {
    if (Le !== null) {
      e.edges = g = g.slice();
      for (f of Le) _n.call(g, f) || (g.push(f), v && (f.reactions ??= []).push(e));
    }
  } else if (!h && g === o) {
    if (g !== null) for (u = l; u < g.length; u++) Bi(e, g[u]);
    if (v && Le !== null) for (f of Le) (f.reactions ??= []).push(e);
    e.edges = a;
  } else {
    var w = new Set(a);
    if (h) for (var b = nt; b !== null; b = b.next) for (f of b.records?.get(e)?.deps ?? []) w.add(f);
    var _ = h ? Array.from(w) : a;
    for (f of g ?? []) w.delete(f) || Bi(e, f);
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
      wv: Lh(e, S, n, i),
      ac: ut
    } : {
      deps: a,
      dv: c,
      ac: ut
    });
  } else
    e.deps = a, e.dv = c, Ft && (e.ac || ut) && eu(e), (t & 2) !== 0 && (ru(e, n, i), He?.records?.delete(e));
}
function nu(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = Ft ? e.ac : null, s = i !== null && ve !== null && ve.is_fork && !i.signal.aborted, o = nt; o !== null; o = o.next) o !== He && !o.records?.has(e) && (i === null || s || da(ve, o)) && (n ??= {
      deps: e.deps,
      dv: r.slice(),
      v: e.v,
      wv: e.wv,
      e: (t & dr) !== 0
    }, (o.records ??= /* @__PURE__ */ new Map()).set(e, n));
    s && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function Lh(e, t, r, n) {
  return e.wv;
  if (!n) {
    var i;
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
}
function iu(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | dr : r.f & ~dr) & ~Tr, ui(r);
  }
  Ft && Mr(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function su(e) {
  for (var t = nt; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Rh(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || su(e))) {
    for (var n of t) (r === null || !_n.call(r, n)) && Bi(e, n);
    e.edges = r;
  }
}
function ou(e, t) {
  var r = e.reactions ??= [];
  _n.call(r, t) || r.push(t);
}
function Bi(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Yf.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (Le === null || !_n.call(Le, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, yr?.delete(s)), s.v !== Je && ui(s), Ft && ha(s)) {
      hs(), Be(s, Ot), s.dv = null;
      for (var o = nt; o !== null; o = o.next) o.records?.delete(s);
      yr?.delete(s);
    }
    $d(s), pa(s);
  }
}
function pa(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) Bi(e, t[r]);
}
function si(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Be(e, 0);
    var r = ge;
    ge = e;
    var n = null;
    if (0)
      var i, s;
    try {
      if ((t & 16777232) !== 0 ? Ah(e) : aa(e), Zc(e), (e.f & 16384) !== 0) return;
      var o = tu(e);
      if (e.teardown = typeof o == "function" ? o : null, (t & 96) === 0 && (e.wv = ni), 0)
        for (var a of e.edges) ;
    } finally {
      ge = r;
    }
  }
}
async function Dt() {
  await Promise.resolve(), Qo();
}
function p(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  Eh?.add(e);
  var i = null, s = !1;
  if (ye !== null && !Xt && !(ge !== null && (ge.f & 16384) !== 0) && (Qt === null || !Qt.has(e))) {
    n = r && (e.f & 512) === 0 && (ye.f & 512) !== 0;
    var o = ye.deps;
    if ((ye.f & 2097152) !== 0)
      e.rv < Et && (Et !== 1 && Yc.push(e.rv), e.rv = ln++, Le !== null ? Le.push(e) : (o === null || o[e.rv - Et] !== e) && (Le = [e])), s = !0;
    else {
      i = ye;
      var a = ye.edges;
      (a === null || !_n.call(a, e)) && (ye.edges = a === null ? [e] : [...a, e]), ou(e, ye);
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
  if (Bt && !as) {
    var f = lu(e);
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
      v && (Ar = 1, Zi = Xo());
      try {
        Ae === null ? Di(m) : d = Li(m);
      } finally {
        v && Mh(), n && (Oc(m), au(m));
      }
    } else Ae === null ? Di(m) : d = Li(m);
    if (d !== void 0 && s) {
      var g = e.rv - Et, w = Gn ??= new Array(g + 1), b = w[g];
      b === void 0 ? w[g] = d.wv : b !== d.wv && (w[g] = -1);
    }
  } else Ae !== null && (d = Ae.get(e));
  if (i !== null && Hh(i, e, d === void 0 ? e.wv : d.wv), d !== void 0 && d !== e) {
    if (d.e) throw d.v;
    return d.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Hh(e, t, r) {
  var n = Xc(e), i = n.deps;
  n.dv !== null && (i === null || !_n.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function au(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      ou(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Oc(t), au(t));
}
function jh(e, t, r, n, i) {
  for (var s = 0, o = ca(), a = 0; a < t; a++) {
    var l = a < o ? e[a] : Le[a - o];
    s = Math.max(s, cu(l));
  }
  Vc = {
    v: n,
    wv: s,
    e: i,
    assigned: (r & Tr) !== 0
  };
}
function lu(e) {
  var t = e.wv > ds ? void 0 : Re?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (Re ?? Ri()).derived_cache ??= /* @__PURE__ */ new Map(), i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? Ae?.get(r), o = s === void 0 ? (r.f & Tr) !== 0 : s.assigned, a = s === void 0 && !o ? r.dv : null, l = r.deps ?? [], c = o || a !== null, u = a?.length ?? l.length;
  s ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & dr) !== 0,
    assigned: (r.f & Tr) !== 0
  };
  for (var f = 0; c && f < u; f++) {
    var d = cu(l[f]);
    c = a === null ? d <= s.wv : d === a[f];
  }
  return c ? i = s : (os(r), i = Vc, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function cu(e) {
  return (lu(e) ?? Ae?.get(e) ?? e).wv;
}
function en(e) {
  var t = Xt;
  try {
    return Xt = !0, e();
  } finally {
    Xt = t;
  }
}
var Fh = [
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
], Zk = [
  ...Fh,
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
], Zh = ["touchstart", "touchmove"];
function Uh(e) {
  return Zh.includes(e);
}
var Bh = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
], Uk = [
  ...Bh,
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
], Cn = /* @__PURE__ */ Symbol("events"), Pi = /* @__PURE__ */ Symbol("propagation stopped at"), uu = /* @__PURE__ */ new Set(), bo = /* @__PURE__ */ new Set();
function Wh(e, t, r, n = {}) {
  var i = Z != null;
  function s(...o) {
    if (i) return Fi(() => r?.apply(this, o));
    var a = o[0];
    if (n.capture || yo.call(t, a), n.capture || a[Pi] !== t) return Fi(() => r?.call(this, a));
  }
  return jc(t, e, s, n), s;
}
function dn(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, o = Wh(e, t, r, s);
  Z == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && sa(() => {
    uh(t, e, o, s);
  });
}
function D(e, t, r) {
  (t[Cn] ??= {})[e] = r;
}
function it(e) {
  for (var t = 0; t < e.length; t++) uu.add(e[t]);
  for (var r of bo) r(e);
}
var bi = /* @__PURE__ */ new Map();
function Gh(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var o = Uh(s);
        for (const c of [e, document]) {
          var a = bi.get(c);
          a === void 0 && (a = /* @__PURE__ */ new Map(), bi.set(c, a));
          var l = a.get(s);
          l === void 0 ? (c.addEventListener(s, yo, { passive: o }), a.set(s, 1)) : a.set(s, l + 1);
        }
      }
    }
  };
  return r(ns(uu)), bo.add(r), () => {
    for (var n of t) for (const o of [e, document]) {
      var i = bi.get(o), s = i.get(n);
      --s == 0 ? (o.removeEventListener(n, yo), i.delete(n), i.size === 0 && bi.delete(o)) : i.set(n, s);
    }
    bo.delete(r);
  };
}
var Cs = null, Ds = !1;
function yo(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[Pi] === t)) {
    r || delete e[Pi];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], o = s[0] || e.target;
    Cs = e, Ds || (Ds = !0, setTimeout(() => {
      Ds = !1, Cs = null;
    }));
    var a = 0, l = Cs === e && e[Cn];
    if (l) {
      var c = s.indexOf(l);
      if (c !== -1 && (t === document || t === window)) {
        e[Cn] = t;
        return;
      }
      var u = s.indexOf(t);
      if (u === -1) return;
      c <= u && (a = c);
    }
    if (o = s[a] || e.target, o !== t) {
      Uo(e, "currentTarget", {
        configurable: !0,
        get() {
          return o || n;
        }
      });
      var f = ye, d = ge;
      Pt(null), er(null);
      try {
        for (var m, h = []; o !== null && o !== t; ) {
          try {
            var v = o[Cn]?.[i];
            v != null && (!o.disabled || e.target === o) && v.call(o, e);
          } catch (g) {
            m ? h.push(g) : m = g;
          }
          if (e.cancelBubble) {
            r || (e[Pi] = t);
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
        o = null, e[Cn] = t, delete e.currentTarget, Pt(f), er(d);
      }
    }
  }
}
var qh = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Vh(e) {
  return qh?.createHTML(e) ?? e;
}
function Jh(e) {
  var t = Lc("template");
  return lh(t, Vh(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Er(e, t) {
  var r = ge;
  r.nodes === null && (r.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function q(e, t) {
  var r = (t & 1) !== 0, n, i = !e.startsWith("<!>");
  return () => {
    if (fe)
      return Er(ke, null), ke;
    n === void 0 && (n = Jh(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ hr(n)));
    var s = ch(n, !0);
    return r ? Er(/* @__PURE__ */ hr(s), Rc(s)) : Er(s, s), s;
  };
}
function nn(e = "") {
  if (!fe) {
    var t = eh(e + "");
    return Er(t, t), t;
  }
  var r = ke;
  return Ut(r) !== 3 ? (Cr(r, r = ri()), at(r)) : ls(r), Er(r, r), r;
}
function qr() {
  if (fe)
    return Er(ke, null), ke;
  var e = Kr(), t = th(""), r = Yr();
  return jt(e, t), jt(e, r), Er(t, r), e;
}
function j(e, t) {
  if (fe) {
    var r = ge;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = ke), ci();
    return;
  }
  e !== null && Cr(e, t);
}
var Yh = is | bn, dl = !1, Kh = class {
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
      var s = ge;
      s.b = this, s.f |= 128, r(i);
    }, this.parent = ge.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), this.#i = fi(() => {
      if (fe) {
        const i = qo(this.#r);
        ci();
        const s = !1;
        if (i.startsWith("[?")) {
          const o = JSON.parse(i.slice(2));
          this.#f(o);
        } else s ? this.#w() : this.#g();
      } else this.#m();
    }, Yh), fe && (this.#t = ke);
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
        t = !0, r && yd(), this.#a !== null && fn(this.#a, () => {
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
    return (this.#i.f & (gc | oo)) !== 0;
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
        la(this.#s, t), this.#n = gt(() => r(this.#t)), Dd.add(this);
      }
    } catch (r) {
      this.error(r);
    }
  }
  defer_effect(e) {
    this.#u.push(e);
  }
  #h(e) {
    var t = ge, r = ye, n = et;
    er(this.#i), Pt(this.#i), un(this.#i.ctx);
    var i = null;
    try {
      return fr.ensure().with_view(e);
    } finally {
      er(t), Pt(r), un(n);
    }
  }
  is_ready(e) {
    return e.is_boundary_ready(this.#s);
  }
  reveal() {
    if (this.is_pending = !1, this.#n && fn(this.#n, () => {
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
    if (e === Or || !dl || !this.#e.onerror && !this.#e.failed) throw e;
    this.#_(e);
  }
  #_(e) {
    if (!dl) return;
    this.#s && (lt(this.#s), this.#s = null), this.#n && (lt(this.#n), this.#n = null), this.#a && (lt(this.#a), this.#a = null), fe && (at(this.#r), yt(), at(Ci()));
    let t = this.#e.failed;
    const r = (n) => {
      if (this.#c()) return;
      const { reset: i, invoke_onerror: s } = this.#v(n);
      s(), t && !this.#c() && (this.#a = this.#h(() => {
        try {
          return gt(() => {
            var o = ge;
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
}, hl = !0;
function F(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[co] ??= Qr(e)) && (e[co] = r, sh(e, `${r}`));
}
function va(e, t) {
  return fu(e, t);
}
function Xh(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = fe, i = ke;
  try {
    for (var s = /* @__PURE__ */ hr(r); s && (Ut(s) !== 8 || Qr(s) !== "["); ) s = /* @__PURE__ */ rr(s);
    if (!s) throw Or;
    Kt(!0), at(s);
    const o = fu(e, {
      ...t,
      anchor: s
    });
    return Kt(!1), o;
  } catch (o) {
    if (o instanceof Error && o.message.split(`
`).some((a) => a.startsWith("https://svelte.dev/e/"))) throw o;
    return o !== Or && console.warn("Failed to hydrate: ", o), t.recover === !1 && md(), ea(r), Kt(!1), va(e, t);
  } finally {
    Kt(n), at(i);
  }
}
function fu(e, t) {
  var r = void 0, n = Go;
  $i(!1);
  try {
    return Qh(e, t);
  } finally {
    $i(n);
  }
}
function Qh(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: o = !0, transformError: a, renderer: l }) {
  var c = void 0, u = yh(() => {
    var f = r ?? jt(t, Yr());
    new Kh(f, { pending: () => {
    } }, (m) => {
      je({});
      var h = et;
      if (s && (h.c = s), i && (n.$$events = i), fe && Er(m, null), hl = o, c = e(m, n) || Jo(), hl = !0, fe && (ge.nodes.end = ke, ke === null || Ut(ke) !== 8 || Qr(ke) !== "]"))
        throw ss(), Or;
      Fe();
    }, a);
    var d = l ? null : Gh(t);
    return () => {
      if (d?.(), f !== r) {
        var m = Hc(f);
        m && ih(m, f);
      }
    };
  });
  return ko.set(c, u), c;
}
var ko = /* @__PURE__ */ new WeakMap();
function du(e, t) {
  const r = ko.get(e);
  return r ? (ko.delete(e), r(t)) : Promise.resolve();
}
var hu = class {
  anchor;
  #t = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Map();
  #e = /* @__PURE__ */ new Map();
  #o = /* @__PURE__ */ new Set();
  #i = !0;
  #s = null;
  #n = null;
  constructor(e, t = !0) {
    this.anchor = e, this.#i = t, this.#s = Z;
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
        s && (this.#r.set(n, s.effect), this.#e.delete(n), na(Rc(s.fragment)), Cr(this.anchor, s.fragment), i = s.effect, i.f &= ~ur, Sr(i));
      }
      this.#l(t);
      for (const [o, a] of this.#r) {
        if (o === n || this.#o.has(o)) continue;
        const l = () => {
          if (Array.from(this.#t.values()).includes(o)) {
            var c = Kr();
            la(a, c), a.f |= ur, Sr(a), jt(c, Yr()), this.#e.set(o, {
              effect: a,
              fragment: c
            });
          } else lt(a);
          this.#o.delete(o), this.#r.delete(o);
        };
        this.#i || !i ? (this.#o.add(o), fn(a, l, !1)) : l();
      }
    }
  }
  #l = (e) => {
    for (const r of this.#t.keys()) (r === e || !r.linked) && this.#t.delete(r);
    const t = Array.from(this.#t.values());
    for (const [r, n] of this.#e) t.includes(r) || (lt(n.effect), this.#e.delete(r));
  };
  ensure(e, t) {
    var r = ve, n = Dc();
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
      this.#n ??= this.#a.bind(this, ge), r.oncommit(this.#n), r.ondiscard(this.#l);
    } else if (this.#a(null, r), r !== null && r.has_skipped_branches) {
      var a = this.#r.get(e);
      a !== void 0 && r.unskip_effect(a);
    }
  }
};
function me(e, t, r = !1) {
  var n;
  fe && (n = ke, ci());
  var i = new hu(e);
  function s(o, a) {
    if (fe) {
      var l = qo(n);
      if (o !== parseInt(l.substring(1))) {
        var c = Ci();
        at(c), i.anchor = c, Kt(!1), i.ensure(o, a), Kt(!0);
        return;
      }
    }
    i.ensure(o, a);
  }
  fi(() => {
    var o = !1;
    t((a, l = 0) => {
      o = !0, s(l, a);
    }), o || s(-1, null);
  }, r ? is : 0);
}
var ep = /* @__PURE__ */ Symbol("NaN");
function tp(e, t, r) {
  fe && ci();
  var n = new hu(e), i = !yn();
  fi(() => {
    var s = t();
    s !== s && (s = ep), i && s !== null && typeof s == "object" && (s = {}), n.ensure(s, r);
  });
}
function cn(e) {
  return typeof e == "object" ? rp(e) : e ?? "";
}
var Wi = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function rp(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function n(o) {
    var a = t.length;
    if (t.push(o), !Wi.test(o)) {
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
      } else if (li(o)) for (var l = 0; l < o.length; l++) s(o[l]);
      else if (typeof o == "object") for (var c in o) {
        var u = o[c];
        if (u && c) s(c);
        else if (u === !1) for (var f of c.split(Wi)) {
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
function np(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var n = r + t.length;
    if ((r === 0 || Wi.test(e[r - 1])) && (n === e.length || Wi.test(e[n]))) {
      if (n === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(n + 1);
    } else r = n;
  }
  return e;
}
function ip(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r)
    for (var i of Object.keys(r)) r[i] ? n = n ? n + " " + i : i : n.length && (n = np(n, i));
  return n === "" ? null : n;
}
function pl(e, t = !1) {
  var r = t ? " !important;" : ";", n = "";
  for (var i of Object.keys(e)) {
    var s = e[i];
    s != null && s !== "" && (n += " " + i + ": " + s + r);
  }
  return n;
}
function Ls(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function sp(e, t) {
  if (t) {
    var r = "", n, i;
    if (Array.isArray(t) ? (n = t[0], i = t[1]) : n = t, e) {
      e = String(e).trim();
      var s = !1, o = 0, a = [];
      n && a.push(...Object.keys(n).map(Ls)), i && a.push(...Object.keys(i).map(Ls));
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
        } else d === '"' || d === "'" ? s = d : d === "(" ? o++ : d === ")" ? o-- : o === 0 && (d === ":" && u === null ? u = Ls((c + e.slice(l, f)).trim()) : (d === ";" || f === h) && (u !== null && !a.includes(u) && (c += e.slice(l, f), r += " " + c.trim() + ";"), l = f + 1, c = "", u = null));
      }
    }
    return n && (r += pl(n)), i && (r += pl(i, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function op(e, t) {
  return t;
}
function ap(e, t, r) {
  for (var n = [], i = t.length, s, o = 0; o < i; o++) {
    let u = t[o];
    fn(u, () => {
      if (s) {
        if (s.pending.delete(u), s.done.add(u), s.pending.size === 0) {
          var f = e.outrogroups;
          So(e, ns(s.done)), f.delete(s), f.size === 0 && (e.outrogroups = null);
        }
      } else n.push(u);
    }, !1);
  }
  if (n.length === i) {
    var a = r !== null && e.pending.size === 0;
    if (a) {
      var l = r, c = Hc(l);
      ea(c), jt(c, l), e.items.clear();
    }
    So(e, t, !a);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const u of n) s.pending.delete(u);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(s);
  }
}
function pu(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function So(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? pu(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= ur;
      const o = Kr();
      la(s, o), Sr(s), s !== e.effect.last && (Lt(e, s.prev, s.next), Lt(e, e.effect.last, s), Lt(e, s, null));
    } else lt(t[i], r);
  }
}
function lp(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var vl = /* @__PURE__ */ new WeakMap(), ml = {};
function gl() {
  var e = vl.get(Z ?? ml);
  if (e) return e;
  var t = Yr();
  if (Z) {
    var r = Kr();
    jt(r, t);
  }
  return vl.set(Z ?? ml, t), t;
}
function Qe(e, t, r, n, i, s = null) {
  var o = e, a = /* @__PURE__ */ new Map(), l = (t & 4) !== 0, c = Z;
  if (l) {
    var u = e;
    o = fe ? at(/* @__PURE__ */ hr(u)) : jt(u, Yr());
  }
  fe && ci();
  var f = null, d = /* @__PURE__ */ Yo(() => {
    var _ = r();
    return li(_) ? _ : _ == null ? [] : ns(_);
  }), m = /* @__PURE__ */ new Map(), h = 0;
  function v(_) {
    if ((b.effect.f & 16384) === 0) {
      var S = null;
      if (b.pending.delete(_), h !== 1) {
        var y = p(d);
        b.fallback = f, cp(b, y, o, t, n), f !== null && (y.length === 0 ? (f.f & 268435456) === 0 ? Sr(f) : (f.f ^= ur, Dn(f, null, o)) : fn(f, () => {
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
        _ ??= pu(b), !_.has(S) && !lp(b, S) && lt(S);
      }
      S = y;
    }
  }
  var b = {
    effect: fi(() => {
      var _ = ++h === 1, S = p(d), y = S.length;
      let x = !1;
      fe && qo(o) === "[!" != (y === 0) && (o = Ci(), at(o), Kt(!1), x = !0);
      for (var O = /* @__PURE__ */ new Set(), N = ve, z = Dc() || !1, L = 0; L < y; L += 1) {
        fe && Ut(ke) === 8 && Qr(ke) === "]" && (o = ke, x = !0, Kt(!1));
        var R = S[L], ne = n(R, L);
        if (0)
          var se;
        var C = _ ? null : a.get(ne);
        C ? (C.v && ti(C.v, R), C.i && ti(C.i, L), z && N.unskip_effect(C.e)) : (C = up(a, _ ? o : gl(), R, ne, L, i, t, r), _ || (C.e.f |= ur), z && N.unskip_new_effect(C.e), a.set(ne, C)), O.add(ne);
      }
      if (y === 0 && s && !f && (_ ? f = gt(() => s(o)) : (f = gt(() => s(gl())), f.f |= ur, z && N.unskip_new_effect(f))), z && f !== null && (y === 0 ? N.unskip_effect(f) : N.skip_effect(f)), y > O.size && fd({
        a: "",
        b: "",
        value: ""
      }), fe && y > 0 && at(Ci()), !_ || z) {
        if (m.set(N, O), z) {
          if (a.size !== O.size)
            for (const [ie, de] of a) O.has(ie) || N.skip_effect(de.e);
          N.oncommit(v), N.ondiscard(g);
        } else if (v(N), N !== null && N.has_skipped_branches) {
          for (const ie of O) {
            var ue = a.get(ie);
            ue !== void 0 && N.unskip_effect(ue.e);
          }
          y === 0 && f !== null && N.unskip_effect(f);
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
function Nn(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function cp(e, t, r, n, i) {
  var s = (n & 8) !== 0, o = t.length, a = e.items, l = Nn(e.effect.first), c, u = null, f, d = [], m = [], h, v, g, w;
  if (s) for (w = 0; w < o; w += 1)
    h = t[w], v = i(h, w), g = a.get(v).e, (g.f & 268435456) === 0 && (g.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(g));
  for (w = 0; w < o; w += 1) {
    if (h = t[w], v = i(h, w), g = a.get(v).e, e.outrogroups !== null) for (const R of e.outrogroups)
      R.pending.delete(g), R.done.delete(g);
    if ((g.f & 8192) !== 0 && (Sr(g), s && (g.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & 268435456) !== 0)
      if (g.f ^= ur, s && g.nodes?.a?.unfix(), g === l)
        Dn(g, null, r), Sr(g);
      else {
        var b = u ? u.next : l;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Lt(e, u, g), Lt(e, g, b), Dn(g, b, r), Sr(g), u = g, d = [], m = [], l = Nn(u.next);
        continue;
      }
    if (g !== l) {
      if (c !== void 0 && c.has(g)) {
        if (d.length < m.length) {
          var _ = m[0], S;
          u = _.prev;
          var y = d[0], x = d[d.length - 1];
          for (S = 0; S < d.length; S += 1) Dn(d[S], _, r);
          for (S = 0; S < m.length; S += 1) c.delete(m[S]);
          Lt(e, y.prev, x.next), Lt(e, u, y), Lt(e, x, _), l = _, u = x, w -= 1, d = [], m = [];
        } else
          c.delete(g), Dn(g, l, r), Lt(e, g.prev, g.next), Lt(e, g, u === null ? e.effect.first : u.next), Lt(e, u, g), u = g;
        continue;
      }
      for (d = [], m = []; l !== null && l !== g; )
        (c ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = Nn(l.next);
      if (l === null) continue;
    }
    (g.f & 268435456) === 0 && d.push(g), u = g, l = Nn(g.next);
  }
  if (e.outrogroups !== null) {
    for (const R of e.outrogroups) R.pending.size === 0 && (So(e, ns(R.done)), e.outrogroups?.delete(R));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (l !== null || c !== void 0) {
    var O = [];
    if (c !== void 0)
      for (g of c) (g.f & 8192) === 0 && O.push(g);
    for (; l !== null; )
      (l.f & 268443648) === 0 && l !== e.fallback && O.push(l), l = Nn(l.next);
    var N = O.length;
    if (N > 0) {
      var z = (n & 4) !== 0 && o === 0 ? r : null;
      if (s) {
        for (w = 0; w < N; w += 1) {
          var L = O[w].nodes?.a;
          L?.measure(), L?.capture_size();
        }
        for (w = 0; w < N; w += 1) O[w].nodes?.a?.set_position();
        for (w = 0; w < N; w += 1) O[w].nodes?.a?.set_transform();
      }
      ap(e, O, z);
    }
  }
  s && lr(() => {
    if (f !== void 0)
      for (g of f) g.nodes?.a?.apply();
  });
}
function up(e, t, r, n, i, s, o, a) {
  var l = (o & 1) !== 0 ? (o & 16) === 0 ? /* @__PURE__ */ Nc(r, !1, !1) : ei(r) : null, c = (o & 2) !== 0 ? ei(i) : null;
  return {
    v: l,
    i: c,
    e: gt(() => (s(t, l ?? r, c ?? i, a), () => {
      e.delete(n);
    }))
  };
}
function Dn(e, t, r) {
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
  var o = e[ao];
  if (fe || o !== r || o === void 0) {
    var a = ip(r, n, s);
    (!fe || a !== cs(e, "class")) && (a == null ? us(e, "class") : t ? e.className = a : ta(e, "class", a)), e[ao] = r;
  } else if (s && i !== s) for (var l in s) {
    var c = !!s[l];
    (i == null || c !== !!i[l]) && ph(e, l, c);
  }
  return s;
}
function Rs(e, t = {}, r, n) {
  for (var i in r) {
    var s = r[i];
    t[i] !== s && (r[i] == null ? dh(e, i) : fh(e, i, s, n));
  }
}
function kn(e, t, r, n) {
  var i = e[lo];
  if (fe || i !== t) {
    var s = sp(t, n);
    (!fe || s !== cs(e, "style")) && (s == null ? us(e, "style") : hh(e, s)), e[lo] = t;
  } else n && (Array.isArray(n) ? (Rs(e, r?.[0], n[0]), Rs(e, r?.[1], n[1], "important")) : Rs(e, r, n));
  return n;
}
function fp(e, t) {
  if (Z) {
    ia(Z, e, "selected", t);
    return;
  }
  t ? wo(e, "selected") || ta(e, "selected", "") : us(e, "selected");
}
function dp(e, t) {
  var r = e.__defaultValue, n = e.multiple, i = n ? r ?? [] : null;
  if (!(n && !li(i))) {
    var s = e.selectedIndex, o = t && n ? new Set(e.selectedOptions) : null;
    for (var a of e.options) {
      var l = xo(a);
      fp(a, n ? qc(i, l) : zc(l, r));
    }
    if (t)
      if (o !== null) for (a of e.options) {
        var c = o.has(a);
        a.selected !== c && (a.selected = c);
      }
      else e.selectedIndex !== s && (e.selectedIndex = s);
  }
}
function Ao(e, t, r = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!li(t)) return ld();
    for (var n of e.options) n.selected = qc(t, xo(n));
    return;
  }
  for (n of e.options) {
    var i = xo(n);
    if (zc(i, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function wl(e) {
  var t = new MutationObserver((r) => {
    r.every(hp) || ("__defaultValue" in e && dp(e, !1), "__value" in e && Ao(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), sa(() => {
    t.disconnect();
  });
}
function xo(e) {
  return "__value" in e ? e.__value : e.value;
}
function hp(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var pp = /* @__PURE__ */ Symbol("is custom element"), vp = /* @__PURE__ */ Symbol("is html"), mp = sd ? "link" : "LINK";
function wt(e) {
  if (fe) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, wo(e, "value")) {
          var n = e.value;
          ce(e, "value", null), e.value = n;
        }
        if (wo(e, "checked")) {
          var i = e.checked;
          ce(e, "checked", null), e.checked = i;
        }
      }
    };
    e[Fn] = r, lr(r), Gc();
  }
}
function vu(e, t) {
  var r = ma(e);
  r.value === (r.value = t ?? void 0) || Z == null && typeof t == "string" && e.value === t || oh(e, t);
}
function rn(e, t) {
  var r = ma(e);
  r.checked !== (r.checked = t ?? void 0) && ah(e, t);
}
function ce(e, t, r, n) {
  var i = ma(e);
  if (fe && (i[t] = cs(e, t), t === "src" || t === "srcset" || t === "href" && ra(e) === mp)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? us(e, t) : typeof r != "string" && wp(e).has(t) ? e[t] = r : fe && (typeof r == "number" || typeof r == "boolean") && s === String(r) || ta(e, t, r));
}
function ma(e) {
  return e[yc] ??= {
    [pp]: ra(e).includes("-"),
    [vp]: Z == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var _l = /* @__PURE__ */ new Map(), gp = /* @__PURE__ */ new Set();
function wp(e) {
  if (Z) return gp;
  var t = cs(e, "is"), r = t || ra(e), n = _l.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && _l.set(r, n);
  for (var i, s = e, o = Element.prototype; o !== s; ) {
    i = Kf(s);
    for (var a in i) i[a].set && a !== "innerHTML" && a !== "textContent" && a !== "innerText" && n.add(a);
    s = vc(s);
  }
  return n;
}
function hn(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Oh(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = Hs(e) ? js(s) : s, r(s), ve !== null && n.add(ve), await Dt(), s !== (s = t())) {
      var o = e.selectionStart, a = e.selectionEnd, l = e.value.length;
      if (e.value = s ?? "", a !== null) {
        var c = e.value.length;
        o === a && a === l && c > l ? (e.selectionStart = c, e.selectionEnd = c) : (e.selectionStart = o, e.selectionEnd = Math.min(a, c));
      }
    }
  }), (fe && e.defaultValue !== e.value || en(t) == null && e.value) && (r(Hs(e) ? js(e.value) : e.value), ve !== null && n.add(ve)), oa(() => {
    var i = t();
    e === document.activeElement && n.has(He) || Hs(e) && i === js(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function Hs(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function js(e) {
  return e === "" ? null : +e;
}
function Fs(e, t) {
  return e === t || e?.[Wr] === t;
}
function We(e = Jo(), t, r, n) {
  var i = et.r, s = ge;
  return kh(() => {
    var o, a;
    return oa(() => {
      o = a, a = n?.() || [], en(() => {
        Fs(r(...a), e) || (t(e, ...a), o && Fs(r(...o), e) && t(null, ...o));
      });
    }), () => {
      let l = s;
      for (; l !== i && l.parent !== null && l.parent.f & 33554432; ) l = l.parent;
      const c = () => {
        a && Fs(r(...a), e) && t(null, ...a);
      }, u = l.teardown;
      l.teardown = () => {
        c(), u?.();
      };
    };
  }), e;
}
var yi = !1;
function _p(e) {
  var t = yi;
  try {
    return yi = !1, [e(), yi];
  } finally {
    yi = t;
  }
}
function di(e, t, r, n) {
  var i = !0, s = (r & 8) !== 0, o = (r & 16) !== 0, a = n, l = !0, c = void 0, u = () => o && i ? (c ??= /* @__PURE__ */ Qn(n), p(c)) : (l && (l = !1, a = o ? en(n) : n), a);
  let f;
  if (s) {
    var d = Wr in e || bc in e;
    f = Vt(e, t)?.set ?? (d && t in e ? (_) => e[t] = _ : void 0);
  }
  var m, h = !1;
  s ? [m, h] = _p(() => e[t]) : m = e[t], m === void 0 && n !== void 0 && (m = u(), f && (i && gd({ key: t }), f(m)));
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
  var w = ((r & 1) !== 0 ? Qn : Yo)(v);
  s && p(w);
  var b = ge;
  return (function(_, S) {
    if (arguments.length > 0) {
      const y = S ? p(w) : i && s ? ze(_) : _;
      return P(w, y), a !== void 0 && (a = y), _;
    }
    return (b.f & 16384) !== 0 ? w.v : p(w);
  });
}
function bp(e) {
  return new yp(e);
}
var yp = class {
  #t;
  #r;
  constructor(e) {
    var t = /* @__PURE__ */ new Map(), r = (s, o) => {
      var a = /* @__PURE__ */ Nc(o, !1, !1);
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
        return o === bc ? !0 : (p(t.get(o) ?? r(o, Reflect.get(s, o))), Reflect.has(s, o));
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
    this.#r = e.hydrate ? Xh(e.component, i) : va(e.component, i), (!e?.props?.$$host || e.sync === !1) && Qo(), this.#t = n.$$events;
    for (const s of Object.keys(this.#r))
      s === "$set" || s === "$destroy" || s === "$on" || Uo(this, s, {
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
      du(this.#r);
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
}, kp;
typeof HTMLElement == "function" && (kp = class extends HTMLElement {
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
          const s = Lc("slot");
          n !== "default" && (s.name = n), j(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = Sp(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = Zs(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = bp({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = bh(() => {
        oa(() => {
          this.$$r = !0;
          for (const n of Ya(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = Zs(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Zs(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Ya(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Zs(e, t, r, n) {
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
function Sp(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
function ir(e) {
  et === null && Vo({ name: "onMount" }), Ir(() => {
    const t = en(e);
    if (typeof t == "function") return t;
  });
}
function Sn(e) {
  et === null && Vo({ name: "onDestroy" }), ir(() => () => en(e));
}
Qd();
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
var Ap = /* @__PURE__ */ Symbol("hummingos-desktop-controller");
function xp(e) {
  Ed(Ap, e);
}
var Us = "accounts";
function Ep() {
  const e = globalThis.crypto;
  return e?.randomUUID ? "acc-" + e.randomUUID() : "acc-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}
function Ln(e) {
  return String(e || "").replace(/\s+/g, " ").trim().slice(0, 40);
}
function Tp(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = Ln(String(t.name || ""));
  return !r || typeof t.id != "string" || !t.id ? null : {
    id: t.id,
    name: r,
    createdAt: Number(t.createdAt) || Date.now(),
    updatedAt: Number(t.updatedAt) || Number(t.createdAt) || Date.now(),
    avatar: typeof t.avatar == "string" && /^data:image\//i.test(t.avatar) ? t.avatar : void 0
  };
}
var Op = class {
  storage;
  accounts = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.accounts = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(Us);
      this.accounts = e.map(Tp).filter((t) => !!t);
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
    const t = Ln(e).toLowerCase();
    return t && this.accounts.find((r) => r.name.toLowerCase() === t) || null;
  }
  async persist(e) {
    if (!this.storage?.storePut) throw new Error("Account storage is not available.");
    await this.storage.storePut(Us, e);
    const t = this.accounts.findIndex((r) => r.id === e.id);
    return t >= 0 ? this.accounts[t] = e : this.accounts.push(e), e;
  }
  async create(e) {
    const t = Ln(e);
    if (!t) throw new Error("Enter a user name first.");
    const r = this.findByName(t);
    if (r) return r;
    const n = Date.now();
    return this.persist({
      id: Ep(),
      name: t,
      createdAt: n,
      updatedAt: n
    });
  }
  async ensure(e) {
    const t = Ln(e);
    if (!t) throw new Error("Enter a user name first.");
    return this.findByName(t) || this.create(t);
  }
  async rename(e, t) {
    const r = this.get(e), n = Ln(t);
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
    this.storage?.storeDelete && await this.storage.storeDelete(Us, e), this.accounts = this.accounts.filter((t) => t.id !== e);
  }
};
function Ip(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(String(n.result || "")), n.onerror = () => r(n.error || /* @__PURE__ */ new Error("Could not read the picture.")), n.readAsDataURL(e);
  });
}
async function Pp(e) {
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
function Bs(e, t, r) {
  return new Promise((n) => e.toBlob((i) => n(i), t, r));
}
async function Mp(e, t = {}) {
  const r = Math.max(32, Math.min(512, Math.round(t.size || 256))), n = t.maxBytes || 12582912;
  if (!e || !e.size) throw new Error("Choose a picture file first.");
  if (e.type && !/^image\//i.test(e.type)) throw new Error("Choose an image file (PNG, JPEG, WebP, GIF or SVG).");
  if (e.size > n) throw new Error(`The picture is larger than ${Math.round(n / 1048576)} MB. Choose a smaller image.`);
  const i = await Pp(e);
  try {
    if (!i.width || !i.height) throw new Error("The picture has no visible size.");
    const s = document.createElement("canvas");
    s.width = r, s.height = r;
    const o = s.getContext("2d");
    if (!o) throw new Error("This browser cannot resize pictures.");
    const a = Math.min(i.width, i.height), l = Math.max(0, Math.floor((i.width - a) / 2)), c = Math.max(0, Math.floor((i.height - a) / 2));
    o.imageSmoothingEnabled = !0, o.imageSmoothingQuality = "high", o.drawImage(i.image, l, c, a, a, 0, 0, r, r);
    let u = await Bs(s, "image/webp", 0.86), f = "image/webp";
    if (u || (o.globalCompositeOperation = "destination-over", o.fillStyle = "#ffffff", o.fillRect(0, 0, r, r), u = await Bs(s, "image/jpeg", 0.86), f = "image/jpeg"), !u) throw new Error("The picture could not be saved.");
    if (u.size > 524288 && (u = await Bs(s, f === "image/webp" ? "image/webp" : "image/jpeg", 0.65), !u))
      throw new Error("The picture could not be saved.");
    const d = await Ip(u);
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
function Rn(e) {
  return (String(e || "").replace(/\s+/g, " ").trim().charAt(0) || "H").toUpperCase();
}
var H = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function Np(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function mu(e) {
  return e instanceof Error ? e.message : String(e);
}
function Eo(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function bl(e, t = "|") {
  return e.map((r) => ku(r)).join(t);
}
function To(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var zp = class {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
};
function ga(e) {
  return new zp(e);
}
function $p(e) {
  return e == null;
}
function wa(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function Cp(e, t) {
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
function gu(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function pr(e) {
  return gu(e._zod.def) ?? e._zod.def.shape;
}
function wu(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return Dr(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function _u(e, t, r) {
  t in e ? Dr(e, t, r) : e[t] = r;
}
function Xr(e, t, r, n) {
  const i = pr(t);
  for (const s of r) {
    const o = Object.getOwnPropertyDescriptor(i, s);
    o.enumerable && (o.get ? wu(e, s, () => {
      const a = t._zod.def.shape[s];
      return n ? n(a, s) : a;
    }) : _u(e, s, n ? n(o.value, s) : o.value));
  }
}
function Dp(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? wu(e, r, () => t[r]) : _u(e, r, n.value));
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
function Lp(e) {
  return JSON.stringify(e);
}
function Rp(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var bu = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function Gi(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Hp = /* @__PURE__ */ ga(() => {
  if (Zt.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function pn(e) {
  if (Gi(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(Gi(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function yu(e) {
  return pn(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var jp = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function vn(e) {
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
function ku(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Fp(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Su = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Zp = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Up(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return Xr(i, e, ms(e, t)), Lr(e, _t(r, {
    shape: i,
    checks: []
  }));
}
function ms(e, t) {
  const r = pr(e), n = [];
  for (const i of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, i)?.enumerable) throw new Error(`Unrecognized key: "${String(i)}"`);
    t[i] && n.push(i);
  }
  return n;
}
function Bp(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(ms(e, t)), s = {};
  return Xr(s, e, Reflect.ownKeys(pr(e)).filter((o) => !i.has(o))), Lr(e, _t(r, {
    shape: s,
    checks: []
  }));
}
function Wp(e, t) {
  if (!pn(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = pr(e);
    for (const i of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, i) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return Lr(e, _t(e._zod.def, { shape: Au(e, t) }));
}
function Au(e, t) {
  const r = {};
  return Xr(r, e, Reflect.ownKeys(pr(e))), Dp(r, t), r;
}
function Gp(e, t) {
  if (!pn(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return Lr(e, _t(e._zod.def, { shape: Au(e, t) }));
}
function qp(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return Xr(r, e, Reflect.ownKeys(pr(e))), Xr(r, t, Reflect.ownKeys(pr(t))), Lr(e, _t(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function yl(e, t, r, n = "partial") {
  const i = t._zod.def.checks;
  if (i && i.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const s = r ? new Set(ms(t, r)) : void 0, o = {};
  return Xr(o, t, Reflect.ownKeys(pr(t)), e && ((a, l) => s && !s.has(l) ? a : new e({
    type: "optional",
    innerType: a
  }))), Lr(t, _t(t._zod.def, {
    shape: o,
    checks: []
  }));
}
function Vp(e, t, r) {
  const n = r ? new Set(ms(t, r)) : void 0, i = {};
  return Xr(i, t, Reflect.ownKeys(pr(t)), (s, o) => n && !n.has(o) ? s : new e({
    type: "nonoptional",
    innerType: s
  })), Lr(t, _t(t._zod.def, { shape: i }));
}
function cr(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function Jp(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function sn(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function zn(e) {
  return typeof e == "string" ? e : e?.message;
}
function kl(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const i = n.maximum ?? n.length ?? n.size;
    i >= 0 && t.push([i, r]);
  }
  return t;
}
function Oo(e, t, r) {
  var n;
  for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r);
}
function Nr(e, t, r) {
  var n;
  const i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const s = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, o = e.message ? e.message : zn(e.inst?._zod.def?.error?.(e)) ?? zn(s?.(e)) ?? zn(t?.error?.(e)) ?? zn(r.customError?.(e)) ?? zn(r.localeError?.(e)) ?? "Invalid input", a = {};
  for (const l of Object.keys(e))
    l === "inst" || l === "schema" || l === "continue" || l === "input" || l === "__proto__" || (a[l] = e[l]);
  return a.path ?? (a.path = []), a.message = o, t?.reportInput && (a.input = e.input), a;
}
var Yp = /[\uD800-\uDBFF]/;
function _a(e) {
  const t = e.length;
  if (!Yp.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function ba(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Kp(e) {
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
function oi(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
function Xp(e, t) {
  for (const r in t) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.get ? Object.defineProperty(e, r, {
      ...n,
      enumerable: !1
    }) : Qp(e, r, n.value);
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
function xu(e, t, r) {
  return zr(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function Eu(e, t) {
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
function Qp(e, t, r) {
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
function ev(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var Ws, wr = !1, tv = {
  configurable: !0,
  get() {
    wr = !0;
  }
};
function xe(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && Ws !== e._zod) {
    Ws = void 0;
    return;
  }
  Ws = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, tv);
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
function rv(e, t, r, n) {
  const i = ev(e, t);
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
var nv = "~constantCatch";
function iv(e) {
  const t = () => e;
  return t[nv] = !0, t;
}
var Sl, Gs = {
  value: void 0,
  enumerable: !1
}, Al = "captureStackTrace" in Error ? Error : null;
function sv(e) {
  const t = Al;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return Al = null, new e();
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
      Gs.value = new i(d);
      try {
        Object.defineProperty(f, "_zod", Gs);
      } finally {
        Gs.value = void 0;
      }
    }
    if (f._zod.traits.add(e), t(f, d), o) {
      const h = Object.getPrototypeOf(f), v = f._zod.constr.prototype;
      let g = h;
      for (; g && g !== v; ) g = Object.getPrototypeOf(g);
      const w = g ?? h;
      o.has(w) || (o.add(w), Xp(w, s));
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
    const d = n?.Parent ? sv(c) : this;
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
}, Tu = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(Sl = globalThis).__zod_globalConfig ?? (Sl.__zod_globalConfig = {});
var Zt = globalThis.__zod_globalConfig;
function tr(e) {
  return e && Object.assign(Zt, e), Zt;
}
function ov() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, To, 2)), e.message;
}
function av(e) {
  this._zod.message = e;
}
var lv = {
  get: ov,
  set: av,
  enumerable: !0,
  configurable: !0
}, qs = {
  value: void 0,
  enumerable: !1
}, xl = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), cv = (e, t) => {
  e.name = "$ZodError", qs.value = t, Object.defineProperty(e, "issues", qs), qs.value = void 0, Object.defineProperty(e, "message", lv);
  const r = Object.getPrototypeOf(e);
  xl.has(r) || (xl.add(r), Object.defineProperty(r, "toString", {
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
}, uv = /* @__PURE__ */ M("$ZodError", cv);
function fv(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
    value: r(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r()), e[t];
}
function dv(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const i of e.issues) i.path.length > 0 ? fv(r, i.path[0], () => []).push(t(i)) : n.push(t(i));
  return {
    formErrors: n,
    fieldErrors: r
  };
}
function hv(e, t = (r) => r.message) {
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
function gs(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err
  };
}
var ya = (e) => {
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
      throw bu(l, s?.callee ?? t), l;
    }
    return a.value;
  };
  return t;
}, ka = (e) => {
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
      throw bu(l, s?.callee ?? t), l;
    }
    return a.value;
  };
  return t;
}, Sa = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    async: !1
  } : { async: !1 }, s = t._zod.run({
    value: r,
    issues: []
  }, i);
  if (s instanceof Promise) throw new Vr();
  return s.issues.length ? Ou(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
};
function Ou(e, t, r) {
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
var Aa = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let s = t._zod.run({
    value: r,
    issues: []
  }, i);
  return s instanceof Promise && (s = await s), s.issues.length ? Ou(e, s.issues, i) : {
    success: !0,
    data: s.value
  };
}, pv = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), vv = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), mv = ((e, t, r) => {
  const n = e._zod.bag.validator;
  if (n !== void 0) {
    if (n(t) !== pv) return !0;
    if (n.definite === !0 && r === void 0) return !1;
  }
  return gv(e, t, r);
});
function gv(e, t, r) {
  const n = r ? {
    ...r,
    async: !1,
    abortEarly: !0
  } : {
    async: !1,
    abortEarly: !0
  }, i = e._zod.bag.fallbackRun;
  let s;
  if (i ? (n[vv] = !0, s = i({
    value: t,
    issues: []
  }, n)) : s = e._zod.run({
    value: t,
    issues: []
  }, n), s instanceof Promise) throw new Vr();
  return s.issues.length === 0;
}
var wv = async (e, t, r) => {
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
}, _v = (e) => {
  const t = ya(e), r = (n, i, s, o) => {
    const a = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, i, a, gs(r, o));
  };
  return r;
}, bv = (e) => {
  const t = ya(e), r = (n, i, s, o) => t(n, i, s, gs(r, o));
  return r;
}, yv = (e) => {
  const t = ka(e), r = async (n, i, s, o) => {
    const a = s ? {
      ...s,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, i, a, gs(r, o));
  };
  return r;
}, kv = (e) => {
  const t = ka(e), r = async (n, i, s, o) => await t(n, i, s, gs(r, o));
  return r;
}, Sv = (e) => (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Sa(e)(t, r, i);
}, Av = (e) => (t, r, n) => Sa(e)(t, r, n), xv = (e) => async (t, r, n) => {
  const i = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Aa(e)(t, r, i);
}, Ev = (e) => async (t, r, n) => Aa(e)(t, r, n), Tv = /^[cC][0-9a-z]{6,}$/, Ov = /^[0-9a-z]+$/, Iv = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Pv = /^[0-9a-vA-V]{20}$/, Mv = /^[A-Za-z0-9]{27}$/, Nv = /^[a-zA-Z0-9_-]{21}$/;
function zv(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var $v = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Cv = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, El = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Dv = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Lv = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Rv() {
  return new RegExp(Lv, "u");
}
var Hv = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, jv = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Fv = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Zv = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Uv = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Bv = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Wv = /^https?$/, Gv = /^\+[1-9]\d{6,14}$/, Iu = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function qv(e) {
  return new RegExp(`^${e}$`);
}
var Vv = /* @__PURE__ */ qv(Iu);
function Io(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Jv(e) {
  return new RegExp(`^${Io(e)}$`);
}
function Yv(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${Io({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${Io({ precision: e.precision })}` : r;
  return new RegExp(`^${Iu}T(?:${n})$`);
}
var Kv = /^[\s\S]{0,}$/, Xv = /^-?\d+$/, xa = /^-?\d+(?:\.\d+)?$/, Qv = /^(?:true|false)$/i, em = /^[^A-Z]*$/, tm = /^[^a-z]*$/, ft = /* @__PURE__ */ M("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), Ea = (e) => {
  const t = e.value;
  return !$p(t) && t.length !== void 0;
}, qi = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, Pu = /* @__PURE__ */ M("$ZodCheckLessThan", (e, t) => {
  ft.init(e, t);
  const r = qi[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: qi[typeof n.value] ?? r,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Mu = /* @__PURE__ */ M("$ZodCheckGreaterThan", (e, t) => {
  ft.init(e, t);
  const r = qi[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: qi[typeof n.value] ?? r,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), rm = /* @__PURE__ */ M("$ZodCheckMultipleOf", (e, t) => {
  ft.init(e, t), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? t.value !== BigInt(0) && r.value % t.value === BigInt(0) : Cp(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), nm = /* @__PURE__ */ M("$ZodCheckNumberFormat", (e, t) => {
  ft.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [i, s] = Su[t.format];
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
}), im = /* @__PURE__ */ M("$ZodCheckMaxLength", (e, t) => {
  var r;
  ft.init(e, t), (r = e._zod.def).when ?? (r.when = Ea), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s > t.maximum ? _a(i) : s) <= t.maximum) return;
    const o = ba(i);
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
}), sm = /* @__PURE__ */ M("$ZodCheckMinLength", (e, t) => {
  var r;
  ft.init(e, t), (r = e._zod.def).when ?? (r.when = Ea), e._zod.check = (n) => {
    const i = n.value, s = i.length;
    if ((typeof i == "string" && s >= t.minimum && s < t.minimum * 2 ? _a(i) : s) >= t.minimum) return;
    const o = ba(i);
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
}), om = /* @__PURE__ */ M("$ZodCheckLengthEquals", (e, t) => {
  var r;
  ft.init(e, t), (r = e._zod.def).when ?? (r.when = Ea), e._zod.check = (n) => {
    const i = n.value, s = i.length, o = typeof i == "string" && s >= t.length && s <= t.length * 2 ? _a(i) : s;
    if (o === t.length) return;
    const a = ba(i), l = o > t.length;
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
}), ws = /* @__PURE__ */ M("$ZodCheckStringFormat", (e, t) => {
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
}), am = /* @__PURE__ */ M("$ZodCheckRegex", (e, t) => {
  ws.init(e, t), e._zod.check = (r) => {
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
}), lm = /* @__PURE__ */ M("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = em), ws.init(e, t);
}), cm = /* @__PURE__ */ M("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = tm), ws.init(e, t);
}), um = /* @__PURE__ */ M("$ZodCheckIncludes", (e, t) => {
  ft.init(e, t);
  const r = vn(t.includes);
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
}), fm = /* @__PURE__ */ M("$ZodCheckStartsWith", (e, t) => {
  ft.init(e, t);
  const r = new RegExp(`^${vn(t.prefix)}.*`);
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
}), dm = /* @__PURE__ */ M("$ZodCheckEndsWith", (e, t) => {
  ft.init(e, t);
  const r = new RegExp(`.*${vn(t.suffix)}$`);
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
}), hm = /* @__PURE__ */ M("$ZodCheckOverwrite", (e, t) => {
  ft.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), pm = class {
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
}, vm = {
  major: 4,
  minor: 6,
  patch: 7
}, $e = /* @__PURE__ */ M("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = vm;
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
          if (Jp(a) || !d._zod.def.when(a)) continue;
        } else if (u) continue;
        const m = a.issues.length, h = d._zod.check(a);
        if (h instanceof Promise && c?.async === !1) throw new Vr();
        if (f || h instanceof Promise) f = (f ?? Promise.resolve()).then(async () => {
          await h, a.issues.length !== m && (Oo(a.issues, m, e), u || (u = cr(a, m)));
        });
        else {
          if (a.issues.length === m) continue;
          Oo(a.issues, m, e), u || (u = cr(a, m));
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
    return xu(this, "~standard", zu(this));
  },
  set "~standard"(e) {
    zr(this, "~standard", e);
  }
}), Nu = (e, t) => e.issues.length ? { issues: e.issues.map((r) => Nr(r, t, tr())) } : { value: e.value };
async function mm(e, t) {
  const r = { async: !0 };
  return Nu(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function zu(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return Nu(n, r);
      } catch {
      }
      return mm(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var Ta = /* @__PURE__ */ M("$ZodString", (e, t) => {
  $e.init(e, t), e._zod.pattern = t.pattern ?? Kv, e._zod.parse = (r, n) => {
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
  ws.init(e, t), Ta.init(e, t);
}), gm = /* @__PURE__ */ M("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Cv), Pe.init(e, t);
}), wm = /* @__PURE__ */ M("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = El(r));
  } else t.pattern ?? (t.pattern = El());
  Pe.init(e, t);
}), _m = /* @__PURE__ */ M("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Dv), Pe.init(e, t);
});
function $u(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function bm(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? $u(e) || 2 : ym(e, t);
}
function ym(e, t) {
  if (!t.normalize && t.protocol?.source === Wv.source && !/^https?:\/\//i.test(e)) return 1;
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
var km = /[\t\n\r]/g;
function Tl(e) {
  return e.replace(km, "");
}
function Sm(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function Am(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var xm = /* @__PURE__ */ M("$ZodURL", (e, t) => {
  Pe.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), i = bm(n, t);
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
        r.value = Tl(n);
        return;
      }
      t.hostname && !Sm(i, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !Am(i, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? i.href : Tl(n);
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
}), Em = /* @__PURE__ */ M("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Rv()), Pe.init(e, t);
}), Tm = /* @__PURE__ */ M("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? Nv : zv(t.length)), Pe.init(e, t);
}), Om = /* @__PURE__ */ M("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = Tv), Pe.init(e, t);
}), Im = /* @__PURE__ */ M("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Ov), Pe.init(e, t);
}), Pm = /* @__PURE__ */ M("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = Iv), Pe.init(e, t);
}), Mm = /* @__PURE__ */ M("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = Pv), Pe.init(e, t);
}), Nm = /* @__PURE__ */ M("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = Mv), Pe.init(e, t);
}), zm = /* @__PURE__ */ M("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Yv(t)), Pe.init(e, t);
}), $m = /* @__PURE__ */ M("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Vv), Pe.init(e, t);
}), Cm = /* @__PURE__ */ M("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Jv(t)), Pe.init(e, t);
}), Dm = /* @__PURE__ */ M("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = $v), Pe.init(e, t);
}), Lm = /* @__PURE__ */ M("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Hv), Pe.init(e, t);
}), Rm = /^[0-9a-fA-F:.]+$/;
function Cu(e) {
  return Rm.test(e) ? $u(`http://[${e}]`) : !1;
}
var Hm = /* @__PURE__ */ M("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = jv), Pe.init(e, t), e._zod.check = (r) => {
    Cu(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), jm = /* @__PURE__ */ M("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Fv), Pe.init(e, t);
});
function Fm(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const i = Number(n);
  return `${i}` !== n || i < 0 || i > 128 ? !1 : Cu(r);
}
var Zm = /* @__PURE__ */ M("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Zv), Pe.init(e, t), e._zod.check = (r) => {
    Fm(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function Du(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var Lu = /^[0-9a-zA-Z+/]*={0,2}$/, Um = /* @__PURE__ */ M("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = Lu), Pe.init(e, t), e._zod.check = (r) => {
    Du(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Oa = /^[A-Za-z0-9_-]*$/;
function Bm(e) {
  if (!Oa.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return Du(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var Wm = /* @__PURE__ */ M("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Oa), Pe.init(e, t), e._zod.check = (r) => {
    Bm(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Gm = /* @__PURE__ */ M("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Gv), Pe.init(e, t);
});
function qm(e, t = null) {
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
var Vm = /* @__PURE__ */ M("$ZodJWT", (e, t) => {
  Pe.init(e, t), e._zod.check = (r) => {
    qm(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ru = /* @__PURE__ */ M("$ZodNumber", (e, t) => {
  $e.init(e, t), e._zod.pattern = xa, e._zod.parse = (r, n) => {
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
}), Jm = /* @__PURE__ */ M("$ZodNumberFormat", (e, t) => {
  nm.init(e, t), Ru.init(e, t);
}), Ym = /* @__PURE__ */ M("$ZodBoolean", (e, t) => {
  $e.init(e, t), e._zod.pattern = Qv, e._zod.parse = (r, n) => {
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
}), Km = /* @__PURE__ */ M("$ZodUnknown", (e, t) => {
  $e.init(e, t), e._zod.parse = (r) => r;
}), Xm = /* @__PURE__ */ M("$ZodNever", (e, t) => {
  $e.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function Qm(e, t) {
  const r = kl(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((s) => s[0])), i = e._zod.parse;
  e._zod.parse = (s, o) => {
    const a = t(s.value);
    if (a > n && !o?.skipChecks && o?.direction !== "backward") {
      for (const [l, c] of kl(e._zod.def.checks)) if (a > l && c._zod.def.when(s)) {
        const u = s.issues.length;
        return c._zod.check(s), s.issues[u].continue = !1, Oo(s.issues, u, e), s;
      }
    }
    return i(s, o);
  };
}
var eg = (e) => Array.isArray(e) ? e.length : -1;
function Ol(e, t, r) {
  e.issues.length && t.issues.push(...sn(r, e.issues)), t.value[r] = e.value;
}
var tg = /* @__PURE__ */ M("$ZodArray", (e, t) => {
  $e.init(e, t);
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
      if (u instanceof Promise) o.push(u.then((f) => Ol(f, n, l)));
      else if (Ol(u, n, l), a && u.issues.length !== 0 && cr(u)) break;
    }
    return o.length ? Promise.all(o).then(() => n) : n;
  }, Qm(e, eg);
});
function Vi(e, t, r, n, i, s) {
  const o = r in n, a = s === "optional";
  if (!(!o && a && i === "optional")) {
    if (e.issues.length) {
      if (i !== void 0 && a && !o) return;
      t.issues.push(...sn(r, e.issues));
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
var rg = [];
function Hu(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : rg, i = n.length ? [...t, ...n] : t;
  for (const o of i) if (!e.shape?.[o]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(o)}": expected a Zod schema`);
  const s = Fp(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(s)
  };
}
function ju(e, t, r, n, i, s, o) {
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
    v instanceof Promise ? e.push(v.then((g) => Vi(g, r, h, t, f, d))) : Vi(v, r, h, t, f, d);
  }
  return a.length && r.issues.push({
    code: "unrecognized_keys",
    keys: a,
    input: t,
    inst: s,
    continue: !0
  }), e.length ? Promise.all(e).then(() => r) : r;
}
var ng = /* @__PURE__ */ M("$ZodObject", (e, t) => {
  $e.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const c = () => {
      const u = { ...n };
      return Object.defineProperty(t, "shape", { value: u }), c.raw = u, u;
    };
    c.raw = n, Object.defineProperty(t, "shape", { get: c });
  }
  const i = ga(() => Hu(t));
  xe(e, "propValues", (c) => {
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
  const s = Gi, o = t.catchall;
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
      S instanceof Promise ? d.push(S.then((y) => Vi(y, c, g, f, b, _))) : Vi(S, c, g, f, b, _);
    }
    return o ? ju(d, f, c, u, i.value, e, h === !0) : d.length ? Promise.all(d).then(() => c) : c;
  };
}), ig = /* @__PURE__ */ M("$ZodObjectJIT", (e, t) => {
  ng.init(e, t);
  const r = e._zod.parse, n = ga(() => Hu(t)), i = Zt.memoizer, s = (m) => {
    const h = n.value, v = h.symbolKeys, g = new pm(["payload", "ctx"], {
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
      const x = _[y], O = typeof y == "symbol" ? `syms[${v.indexOf(y)}]` : Lp(y), N = `${O} in input`, z = m[y], L = z?._zod?.optin, R = L !== void 0, ne = z?._zod?.optout === "optional";
      if (g.write(`const ${x} = ${w(O)};`), R && ne) {
        const se = L === "optional" ? `${x}_present` : `${x}.value !== undefined || ${x}_present`;
        g.write(`
        const ${x}_present = ${N};
        if (!${x}.issues.length || ${x}_present) {
          if (${x}.issues.length) {${b(x, O)}
          }

          if (${se}) {
            newResult[${O}] = ${x}.value;
          }
        }

      `);
      } else R ? (g.write(`
        if (${x}.issues.length) {${b(x, O)}
        }
      `), L === "defaulted" ? g.write(`newResult[${O}] = ${x}.value;`) : g.write(`
        if (${x}.value !== undefined || ${N}) {
          newResult[${O}] = ${x}.value;
        }
      `)) : g.write(`
        const ${x}_present = ${N};
        if (${x}.issues.length) {${b(x, O)}
        }
        if (!${x}_present && !${x}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${O}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${x}_present) {
          newResult[${O}] = ${x}.value;
        }

      `);
    }
    return g.write("payload.value = newResult;"), g.write("return payload;"), g.compile();
  };
  let o;
  const a = Gi, l = !Zt.jitless, u = l && Hp.value, f = t.catchall;
  let d;
  e._zod.parse = (m, h) => {
    d ?? (d = n.value);
    const v = m.value;
    return a(v) ? l && u && h?.async === !1 && h.jitless !== !0 ? (o || (o = s(t.shape)), m = o(m, h), f ? ju([], v, m, h, d, e, h?.abortEarly === !0) : m) : r(m, h) : (m.issues.push({
      expected: "object",
      code: "invalid_type",
      input: v,
      inst: e
    }), m);
  };
});
function Il(e, t, r, n) {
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
var sg = /* @__PURE__ */ M("$ZodUnion", (e, t) => {
  $e.init(e, t), xe(e, "optin", (n) => n.def.options.some((i) => i._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((i) => i._zod.optin !== void 0) ? "optional" : void 0), xe(e, "optout", (n) => n.def.options.some((i) => i._zod.optout === "optional") ? "optional" : void 0), xe(e, "values", (n) => {
    if (n.def.options.every((i) => i._zod.values)) return new Set(n.def.options.flatMap((i) => Array.from(i._zod.values)));
  }), xe(e, "pattern", (n) => {
    if (n.def.options.every((i) => i._zod.pattern)) {
      const i = n.def.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${i.map((s) => wa(s.source)).join("|")})$`);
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
    return s ? Promise.all(o).then((a) => Il(a, n, e, i)) : Il(o, n, e, i);
  };
}), og = /* @__PURE__ */ M("$ZodIntersection", (e, t) => {
  $e.init(e, t), e._zod.parse = (r, n) => {
    const i = r.value, s = t.left._zod.run({
      value: i,
      issues: []
    }, n), o = t.right._zod.run({
      value: i,
      issues: []
    }, n);
    return s instanceof Promise || o instanceof Promise ? Promise.all([s, o]).then(([a, l]) => Pl(r, a, l)) : Pl(r, s, o);
  };
});
function Po(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (pn(e) && pn(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((s) => r.indexOf(s) !== -1), i = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
    for (const s of n) {
      if (s === "__proto__") continue;
      const o = Po(e[s], t[s]);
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
      const i = Po(e[n], t[n]);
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
function Pl(e, t, r) {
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
  const l = Po(t.value, r.value);
  if (!l.valid) {
    if (cr(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(l.mergeErrorPath)}`);
  }
  return e.value = l.data, e;
}
var ag = /* @__PURE__ */ M("$ZodRecord", (e, t) => {
  $e.init(e, t);
  const r = Zt.memoizer;
  r?.attach(e), e._zod.parse = (n, i) => {
    const s = n.value;
    if (!pn(s))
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
          h.issues.length && n.issues.push(...sn(u, h.issues)), n.value[d] = h.value;
        })) : (m.issues.length && n.issues.push(...sn(u, m.issues)), n.value[d] = m.value);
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
        if (typeof c == "string" && xa.test(c) && u.issues.length) {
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
          m.issues.length && n.issues.push(...sn(c, m.issues)), n.value[f] = m.value;
        })) : (d.issues.length && n.issues.push(...sn(c, d.issues)), n.value[f] = d.value);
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
}), lg = /* @__PURE__ */ M("$ZodEnum", (e, t) => {
  $e.init(e, t);
  const r = Eo(t.entries), n = new Set(r);
  e._zod.values = n, xe(e, "pattern", (i) => {
    const s = Eo(i.def.entries).filter((o) => jp.has(typeof o));
    return new RegExp(s.length ? `^(${s.map((o) => vn(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (i, s) => {
    const o = i.value;
    return n.has(o) || i.issues.push({
      code: "invalid_value",
      values: r,
      input: o,
      inst: e
    }), i;
  };
}), cg = /* @__PURE__ */ M("$ZodLiteral", (e, t) => {
  $e.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, xe(e, "pattern", (n) => {
    const i = n.def.values;
    return new RegExp(i.length ? `^(${i.map((s) => typeof s == "string" ? vn(s) : s ? vn(s.toString()) : String(s)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, i) => {
    const s = n.value;
    return r.has(s) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: s,
      inst: e
    }), n;
  };
}), ug = /* @__PURE__ */ M("$ZodTransform", (e, t) => {
  $e.init(e, t), e._zod.optin = "optional", Zt.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Tu(e.constructor.name);
    const i = t.transform(r.value, r);
    if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((s) => (r.value = s, r));
    if (i instanceof Promise) throw new Vr();
    return r.value = i, r;
  };
});
function Ml(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var Fu = /* @__PURE__ */ M("$ZodOptional", (e, t) => {
  $e.init(e, t), xe(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", xe(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), xe(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${wa(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const i = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return i instanceof Promise ? i.then((s) => Ml(r, s)) : Ml(r, i);
    }
    return t.innerType._zod.run(r, n);
  };
}), fg = /* @__PURE__ */ M("$ZodExactOptional", (e, t) => {
  Fu.init(e, t), xe(e, "values", (r) => r.def.innerType._zod.values), xe(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), dg = /* @__PURE__ */ M("$ZodNullable", (e, t) => {
  $e.init(e, t), xe(e, "optin", (r) => r.def.innerType._zod.optin), xe(e, "optout", (r) => r.def.innerType._zod.optout), xe(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${wa(n.source)}|null)$`) : void 0;
  }), xe(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), hg = /* @__PURE__ */ M("$ZodDefault", (e, t) => {
  $e.init(e, t), e._zod.optin = "defaulted", xe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => Nl(s, t)) : Nl(i, t);
  };
});
function Nl(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var pg = /* @__PURE__ */ M("$ZodPrefault", (e, t) => {
  $e.init(e, t), e._zod.optin = "defaulted", xe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), vg = /* @__PURE__ */ M("$ZodNonOptional", (e, t) => {
  $e.init(e, t), xe(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => zl(s, e)) : zl(i, e);
  };
});
function zl(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function $l(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((i) => Nr(i, n, tr())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var mg = /* @__PURE__ */ M("$ZodCatch", (e, t) => {
  $e.init(e, t), xe(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), xe(e, "optout", (r) => r.def.innerType._zod.optout), xe(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return i instanceof Promise ? i.then((s) => $l(r, s, t, n)) : $l(r, i, t, n);
  };
}), gg = /* @__PURE__ */ M("$ZodPipe", (e, t) => {
  $e.init(e, t), xe(e, "values", (r) => r.def.in._zod.values), xe(e, "optin", (r) => r.def.in._zod.optin), xe(e, "optout", (r) => r.def.out._zod.optout), xe(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const s = t.out._zod.run(r, n);
      return s instanceof Promise ? s.then((o) => ki(o, t.in, n)) : ki(s, t.in, n);
    }
    const i = t.in._zod.run(r, n);
    return i instanceof Promise ? i.then((s) => ki(s, t.out, n)) : ki(i, t.out, n);
  };
});
function ki(e, t, r) {
  return e.issues.some((n) => n.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, r);
}
var wg = /* @__PURE__ */ M("$ZodReadonly", (e, t) => {
  $e.init(e, t), xe(e, "propValues", (r) => r.def.innerType._zod.propValues), xe(e, "values", (r) => r.def.innerType._zod.values), xe(e, "optin", (r) => r.def.innerType?._zod?.optin), xe(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const i = t.innerType._zod.run(r, n);
    return i instanceof Promise ? i.then(Cl) : Cl(i);
  };
});
function Cl(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var _g = /* @__PURE__ */ M("$ZodCustom", (e, t) => {
  ft.init(e, t), $e.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, i = t.fn(n);
    if (i instanceof Promise) return i.then((s) => Dl(s, r, n, e));
    Dl(i, r, n, e);
  };
});
function Dl(e, t, r, n) {
  if (!e) {
    const i = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (i.params = n._zod.def.params), t.issues.push(oi(i));
  }
}
var bg = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, Mo = "~memo", Ll = [];
function Zu(e) {
  return e !== null && typeof e == "object";
}
function Vs(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var Uu = /* @__PURE__ */ new WeakMap(), Hn = 0, Mi = 1, qn = 2;
function Ni(e, t, r) {
  const n = Uu.get(e);
  if (n !== void 0) return n ? qn : Hn;
  if (t.has(e)) return qn;
  t.add(e);
  let i = Hn;
  const s = (c) => {
    if (i !== qn && c?._zod) {
      const u = Ni(c, t, r);
      u > i && (i = u);
    }
  }, o = (c, u) => {
    let f = Hn;
    for (const d of Reflect.ownKeys(c)) {
      const m = Object.getOwnPropertyDescriptor(c, d);
      if (u && !m.enumerable) continue;
      const h = m.get ? Mi : m.value?._zod ? Ni(m.value, t, r) : Hn;
      h > f && (f = h);
    }
    return f;
  }, a = (c) => {
    c > i && (i = c);
  }, l = e._zod.def;
  switch (l.type) {
    case "object": {
      const c = gu(l);
      a(c ? o(c, !0) : Mi), s(l.catchall);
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
      a(c ? Ni(c, t, !1) : Mi);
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
  return t.delete(e), yg(e, i);
}
function yg(e, t) {
  return t !== Mi && Uu.set(e, t === qn), t;
}
function kg(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var Si, Ai = [], Sg = {
  alloc(e, t, r) {
    const n = Si;
    if (!n) return r;
    Si = void 0;
    const i = {
      value: r,
      issues: null
    };
    return n.set(t.value, i), Ai.push(i), r;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const r = e._zod.parse, n = (i, s) => {
        if (s.direction !== "backward" && xg(s, i.value)) throw new bg();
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
          const w = Ni(e, /* @__PURE__ */ new Set(), !1);
          if (w === Hn)
            return e._zod.parse = o, e._zod.run === a && (e._zod.run = o), o(l, c);
          w === qn || n ? r = !0 : n = !0;
        }
        const u = l.value;
        if (!Zu(u)) return o(l, c);
        let f = c[Mo];
        f || (f = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, c[Mo] = f);
        let d;
        i === c ? d = s : (d = kg(f, e), i = c, s = d);
        const m = d.get(u);
        if (m)
          return l.value = m.value, m.issues ? m.issues.length && l.issues.push(...Vs(m.issues)) : (l.memo = !0, f.backEdges ?? (f.backEdges = /* @__PURE__ */ new WeakSet()), f.backEdges.add(m.value)), l;
        Si = d;
        const h = Ai.length, v = o(l, c);
        Si = void 0;
        const g = Ai.length > h ? Ai.pop() : void 0;
        return v instanceof Promise ? v.then((w) => (g && (g.issues = w.issues.length ? Vs(w.issues) : Ll), w)) : (g && (g.issues = v.issues.length ? Vs(v.issues) : Ll), v);
      };
      e._zod.parse = a, e._zod.run === o && (e._zod.run = a);
    });
  }
};
function Ag() {
  return Sg;
}
function xg(e, t) {
  const r = e[Mo]?.backEdges;
  return r !== void 0 && Zu(t) && r.has(t);
}
var Eg = () => {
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
        return `Invalid input: expected ${i(s.expected)}, received ${i(Kp(s.input), s.input)}`;
      case "invalid_value":
        return s.values.length === 1 ? `Invalid input: expected ${ku(s.values[0])}` : `Invalid option: expected one of ${bl(s.values, "|")}`;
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
        return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${bl(s.keys, ", ")}`;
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
function Tg() {
  return { localeError: Eg() };
}
var Rl, Og = class {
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
function Ig() {
  return new Og();
}
(Rl = globalThis).__zod_globalRegistry ?? (Rl.__zod_globalRegistry = Ig());
var jn = globalThis.__zod_globalRegistry;
function Bu(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function Pg(e, t) {
  return new e(Bu({
    type: "string",
    ...Q(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function Mg(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ng(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function zg(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $g(e, t) {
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
function Cg(e, t) {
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
function Dg(e, t) {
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
function Lg(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Rg(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Hg(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function jg(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Fg(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Zg(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ug(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Bg(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Wg(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Gg(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function qg(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Vg(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Jg(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Yg(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Kg(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Xg(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Qg(e, t) {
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
function ew(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function tw(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function rw(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function nw(e, t) {
  return new e(Bu({
    type: "number",
    checks: [],
    ...Q(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function iw(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function sw(e, t) {
  return new e({
    type: "boolean",
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ow(e) {
  return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function aw(e, t) {
  return new e({
    type: "never",
    ...Q(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Hl(e, t) {
  return new Pu({
    check: "less_than",
    ...Q(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Js(e, t) {
  return new Pu({
    check: "less_than",
    ...Q(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function jl(e, t) {
  return new Mu({
    check: "greater_than",
    ...Q(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Ys(e, t) {
  return new Mu({
    check: "greater_than",
    ...Q(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Fl(e, t) {
  return new rm({
    check: "multiple_of",
    ...Q(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function Wu(e, t) {
  return new im({
    check: "max_length",
    ...Q(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ji(e, t) {
  return new sm({
    check: "min_length",
    ...Q(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Gu(e, t) {
  return new om({
    check: "length_equals",
    ...Q(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function lw(e, t) {
  return new am({
    check: "string_format",
    format: "regex",
    ...Q(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function cw(e) {
  return new lm({
    check: "string_format",
    format: "lowercase",
    ...Q(e)
  });
}
// @__NO_SIDE_EFFECTS__
function uw(e) {
  return new cm({
    check: "string_format",
    format: "uppercase",
    ...Q(e)
  });
}
// @__NO_SIDE_EFFECTS__
function fw(e, t) {
  return new um({
    check: "string_format",
    format: "includes",
    ...Q(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function dw(e, t) {
  return new fm({
    check: "string_format",
    format: "starts_with",
    ...Q(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function hw(e, t) {
  return new dm({
    check: "string_format",
    format: "ends_with",
    ...Q(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function An(e) {
  return new hm({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function pw(e) {
  return /* @__PURE__ */ An((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function vw() {
  return /* @__PURE__ */ An((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function mw() {
  return /* @__PURE__ */ An((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function gw() {
  return /* @__PURE__ */ An((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function ww() {
  return /* @__PURE__ */ An((e) => Rp(e));
}
// @__NO_SIDE_EFFECTS__
function _w(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ...Q(r)
  });
}
// @__NO_SIDE_EFFECTS__
function bw(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...Q(r)
  });
}
// @__NO_SIDE_EFFECTS__
function yw(e, t) {
  const r = /* @__PURE__ */ kw((n) => (n.addIssue = (i) => {
    if (typeof i == "string") n.issues.push(oi(i, n.value, r._zod.def));
    else {
      const s = i;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = n.value), s.inst ?? (s.inst = r), s.continue ?? (s.continue = !r._zod.def.abort), n.issues.push(oi(s));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function kw(e, t) {
  const r = new ft({
    check: "custom",
    ...Q(t)
  });
  return r._zod.check = e, r;
}
function Vn(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && Dr(e, n, r[n]);
  return e;
}
function qu(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? jn,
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
  return l && Vn(o.schema, l), t.io === "input" && ot(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((n = o.schema).default ?? (n.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function Zl(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function Vu(e, t) {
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
        ref: `${d("__shared")}#/${a}/${Zl(m)}`
      };
    }
    const l = "#", c = `${l}/${a}/`;
    if (o[1] === r && !o[1].schema.id) return { ref: l };
    const u = o[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: u,
      ref: c + Zl(u)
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
function Ju(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    Ju(n);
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
var Yu = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), Ul = ["oneOf", "anyOf"];
function Bl(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function No(e) {
  const t = [];
  for (const s of e) {
    if (typeof s != "object" || s.type !== "object") return null;
    for (const o in s) if (!Yu.has(o)) return null;
    t.push(s);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const s of t) {
    for (const o in s.properties) {
      if (Object.prototype.hasOwnProperty.call(r, o)) continue;
      const a = [];
      for (const c of t) {
        const u = c.properties?.[o] ?? Bl(c);
        u != null && (a.some((f) => JSON.stringify(f) === JSON.stringify(u)) || a.push(u));
      }
      const l = a.length === 1 ? a[0] : No(a) ?? { allOf: a };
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
      const a = Bl(o);
      a && !s.some((l) => JSON.stringify(l) === JSON.stringify(a)) && s.push(a);
    }
    s.length === 1 ? i.additionalProperties = s[0] : s.length > 1 && (i.additionalProperties = { allOf: s });
  }
  return i;
}
function Sw(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const i of Yu) if (i in e) return;
  const r = t.filter((i) => Ul.some((s) => Array.isArray(i[s])));
  let n = null;
  if (!r.length) n = No(t);
  else {
    const i = r[0], s = Ul.find((l) => Array.isArray(i[l]));
    if (Object.keys(i).length !== 1) return;
    const o = t.filter((l) => l !== i), a = i[s].map((l) => No([...o, l]));
    if (a.some((l) => !l)) return;
    n = { [s]: a };
  }
  n && (delete e.allOf, Vn(e, n));
}
function Ku(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (a) => {
    const l = e.seen.get(a);
    if (l.ref === null) return;
    const c = l.def ?? l.schema, u = { ...c }, f = l.ref;
    if (l.ref = null, f) {
      n(f);
      const m = e.seen.get(f), h = m.schema;
      if (h.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (c.allOf = c.allOf ?? [], c.allOf.push(h)) : Vn(c, h), Vn(c, u), a._zod.parent === f) for (const v in c)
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
    if (e.target !== "openapi-3.0") for (const a of e.seen.entries()) Ju(a[1].def ?? a[1].schema);
    for (const a of e.deferred) a();
    if (e.intersections.length) {
      const a = /* @__PURE__ */ new Map();
      for (const l of e.seen.values()) for (const c of [l.schema, l.def]) {
        const u = c?.allOf;
        if (!Array.isArray(u)) continue;
        const f = a.get(u);
        f ? f.push(c) : a.set(u, [c]);
      }
      for (const l of e.intersections) for (const c of a.get(l) ?? []) Sw(c);
    }
  }
  const i = {};
  if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const a = e.external.registry.get(t)?.id;
    if (!a) throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(a);
  }
  Vn(i, r.defId ? r.schema : r.def ?? r.schema);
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
          input: Yi(t, "input", e.processors),
          output: Yi(t, "output", e.processors)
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
var Aw = (e, t = {}) => (r) => {
  const n = qu({
    ...r,
    processors: t
  });
  return Ge(e, n), Vu(n, e), Ku(n, e);
}, Yi = (e, t, r = {}) => (n) => {
  const { libraryOptions: i, target: s } = n ?? {}, o = qu({
    ...i ?? {},
    target: s,
    io: t,
    processors: r
  });
  return Ge(e, o), Vu(o, e), Ku(o, e);
}, mn = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, gn = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, Wl = (e, t) => {
  mn(e, "minimum", t), gn(e, "maximum", t);
}, Xu = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Qu = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, ef = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, tf = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, Gl = (e, t) => mn(e, "minimum", t.minimum), ql = (e, t) => gn(e, "maximum", t.maximum), Vl = (e) => (t, r) => {
  tf(t, r.format);
  const [n, i] = e[r.format];
  mn(t, "minimum", n), gn(t, "maximum", i);
}, xw = {
  greater_than: (e, t) => mn(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => gn(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => Xu(e, t.value),
  number_format: Vl(Su),
  bigint_format: Vl(Zp),
  min_length: Gl,
  max_length: ql,
  length_equals: (e, t) => Wl(e, t.length),
  min_size: Gl,
  max_size: ql,
  size_equals: (e, t) => Wl(e, t.size),
  string_format: (e, t) => {
    tf(e, t.format), t.pattern && Qu(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => ef(e, t.mime)
};
function Ht(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const s of n) xw[s._zod.def.check]?.(t, s._zod.def);
  const i = e._zod.bag;
  i.minimum !== void 0 && mn(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && mn(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && gn(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && gn(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && Xu(t, i.multipleOf), i.format !== void 0 && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)), i.mime && ef(t, i.mime);
  for (const s of i.patterns ?? []) Qu(t, s);
  return t;
}
var Ew = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, Tw = /* @__PURE__ */ new Map([[Lu, Uv], [Oa, Bv]]), rf = (e) => Tw.get(e) ?? e, Ow = (e, t, r, n) => {
  const i = r;
  i.type = "string";
  const { minimum: s, maximum: o, format: a, patterns: l, contentEncoding: c, laxFormat: u } = Ht(e);
  if (typeof s == "number" && (i.minLength = s), typeof o == "number" && (i.maxLength = o), a && (i.format = Ew[a] ?? a, i.format === "" && delete i.format, (a === "time" || u) && delete i.format), c && (i.contentEncoding = c), l && l.size > 0) {
    const f = [...l].map(rf);
    f.length === 1 ? i.pattern = f[0].source : f.length > 1 && (i.allOf = [...f.map((d) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: d.source
    }))]);
  }
}, Iw = (e, t, r, n) => {
  const i = r, { minimum: s, maximum: o, multipleOf: a, exclusiveMaximum: l, exclusiveMinimum: c, isInt: u } = Ht(e);
  i.type = u ? "integer" : "number";
  const f = typeof c == "number" && c >= (s ?? Number.NEGATIVE_INFINITY), d = typeof l == "number" && l <= (o ?? Number.POSITIVE_INFINITY), m = t.target === "draft-04" || t.target === "openapi-3.0";
  if (f ? m ? (i.minimum = c, i.exclusiveMinimum = !0) : i.exclusiveMinimum = c : typeof s == "number" && (i.minimum = s), d ? m ? (i.maximum = l, i.exclusiveMaximum = !0) : i.exclusiveMaximum = l : typeof o == "number" && (i.maximum = o), a) {
    const h = /* @__PURE__ */ new Set();
    for (const w of a) Number.isFinite(w) && w !== 0 ? h.add(Math.abs(w)) : $r(e, t, i, n, `A multipleOf divisor of ${w} cannot be represented in JSON Schema`);
    const [v, ...g] = h;
    v !== void 0 && (i.multipleOf = v), g.length && (i.allOf = [...i.allOf ?? [], ...g.map((w) => ({ multipleOf: w }))]);
  }
}, Pw = (e, t, r, n) => {
  r.type = "boolean";
}, Mw = (e, t, r, n) => {
  r.not = {};
}, Nw = (e, t, r, n) => {
}, zw = (e, t, r, n) => {
  const i = e._zod.def, s = Eo(i.entries);
  if (s.length === 0) {
    r.not = {};
    return;
  }
  s.every((o) => typeof o == "number") && (r.type = "number"), s.every((o) => typeof o == "string") && (r.type = "string"), r.enum = s;
}, $w = (e, t, r, n) => {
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
}, Cw = (e, t, r, n) => {
  $r(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, Dw = (e, t, r, n) => {
  $r(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, Lw = (e, t, r, n) => {
  const i = r, s = e._zod.def, { minimum: o, maximum: a } = Ht(e);
  typeof o == "number" && (i.minItems = o), typeof a == "number" && (i.maxItems = a), i.type = "array", i.items = Ge(s.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function Ki(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? Ki(t.out) : t.type === "catch" ? Ki(t.innerType) : e._zod.optin;
}
var Rw = (e, t, r, n) => {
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
    (t.io === "input" ? Ki(c) === void 0 : c._zod.optout === void 0) && a.push(l);
  }
  a.length > 0 && (i.required = a), s.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : s.catchall ? s.catchall && (i.additionalProperties = Ge(s.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, Hw = (e, t, r, n) => {
  const i = e._zod.def, s = i.inclusive === !1, o = i.options.map((a, l) => Ge(a, t, {
    ...n,
    path: [
      ...n.path,
      s ? "oneOf" : "anyOf",
      l
    ]
  }));
  s ? r.oneOf = o : r.anyOf = o;
}, jw = (e, t, r, n) => {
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
function zo(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const h = e.get(t)?.def;
    if (!h) return t;
    const v = zo(e, h, r);
    return v === h ? t : v;
  }
  for (const h of ["anyOf", "oneOf"]) {
    const v = t[h];
    if (!Array.isArray(v)) continue;
    const g = v.map((w) => zo(e, w, r));
    g.some((w, b) => w !== v[b]) && (t = {
      ...t,
      [h]: g
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], i = !n.includes("string") && n.some((h) => h === "number" || h === "integer"), s = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!i && !s?.some((h) => typeof h == "number")) return t;
  const { minimum: o, maximum: a, exclusiveMinimum: l, exclusiveMaximum: c, multipleOf: u, format: f, id: d, ...m } = t;
  return m.enum ? m.enum = m.enum.map((h) => typeof h == "number" ? String(h) : h) : typeof m.const == "number" && (m.const = String(m.const)), i && (m.type = "string", s || (m.pattern = (n.includes("number") ? xa : Xv).source)), m;
}
var $o = /* @__PURE__ */ new WeakMap();
function Fw(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of $o.get(e) ?? []) {
    const i = e.seen.get(n), s = (i?.def ?? i?.schema)?.propertyNames;
    if (!s || s === !0 || r.has(s)) continue;
    const o = zo(t, s, /* @__PURE__ */ new Set());
    o !== s && r.set(s, o);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const i of [n.schema, n.def]) {
      const s = i && r.get(i.propertyNames);
      s && (i.propertyNames = s);
    }
}
var Zw = (e, t, r, n) => {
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
    for (const f of a) Dr(i.patternProperties, rf(f).source, u);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      i.propertyNames = Ge(s.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let u = $o.get(t);
      u || (u = [], $o.set(t, u), t.deferred.push(() => Fw(t))), u.push(e);
    }
    i.additionalProperties = Ge(s.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const l = o._zod.values, c = t.io === "input" && Ki(s.valueType) !== void 0;
  if (l && !s.partial && !c) {
    const u = [...l].filter((f) => typeof f == "string" || typeof f == "number");
    u.length > 0 && (i.required = u.map(String));
  }
}, Uw = (e, t, r, n) => {
  const i = e._zod.def, s = Ge(i.innerType, t, n), o = t.seen.get(e);
  t.target === "openapi-3.0" ? (o.ref = i.innerType, r.nullable = !0) : r.anyOf = [s, { type: "null" }];
}, Bw = (e, t, r, n) => {
  const i = e._zod.def;
  Ge(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, Ia = /* @__PURE__ */ Symbol();
function nf(e, t, r, n, i) {
  let s = !1;
  const o = JSON.stringify(e, (a, l) => typeof l != "bigint" ? l : (s = !0, null));
  return s ? ($r(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), Ia) : JSON.parse(o);
}
var Ww = (e, t, r, n) => {
  const i = e._zod.def;
  Ge(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
  const o = nf(i.defaultValue, e, t, r, n);
  o !== Ia && (r.default = o);
}, Gw = (e, t, r, n) => {
  const i = e._zod.def;
  Ge(i.innerType, t, n);
  const s = t.seen.get(e);
  if (s.ref = i.innerType, t.io !== "input") return;
  const o = nf(i.defaultValue, e, t, r, n);
  o !== Ia && (r._prefault = o);
}, qw = (e, t, r, n) => {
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
}, Vw = (e, t, r, n) => {
  const i = e._zod.def, s = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? s ? i.out : i.in : i.out;
  Ge(o, t, n);
  const a = t.seen.get(e);
  a.ref = o;
}, Jw = (e, t, r, n) => {
  const i = e._zod.def;
  Ge(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType, r.readOnly = !0;
}, sf = (e, t, r, n) => {
  const i = e._zod.def;
  Ge(i.innerType, t, n);
  const s = t.seen.get(e);
  s.ref = i.innerType;
}, Jl = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function xi(e, t, r) {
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
var Yw = (e, t) => {
  uv.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  Jl.has(r) || (Jl.add(r), xi(r, "format", (n) => (i) => hv(n, i)), xi(r, "flatten", (n) => (i) => dv(n, i)), xi(r, "addIssue", (n) => (i) => {
    n.issues.push(i), n.message = JSON.stringify(n.issues, To, 2);
  }), xi(r, "addIssues", (n) => (i) => {
    n.issues.push(...i), n.message = JSON.stringify(n.issues, To, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, Mt = /* @__PURE__ */ M("ZodError", Yw, void 0, { Parent: Error }), Kw = /* @__PURE__ */ ya(Mt), Xw = /* @__PURE__ */ ka(Mt), Qw = /* @__PURE__ */ Sa(Mt), e_ = /* @__PURE__ */ Aa(Mt), t_ = /* @__PURE__ */ _v(Mt), r_ = /* @__PURE__ */ bv(Mt), n_ = /* @__PURE__ */ yv(Mt), i_ = /* @__PURE__ */ kv(Mt), s_ = /* @__PURE__ */ Sv(Mt), o_ = /* @__PURE__ */ Av(Mt), a_ = /* @__PURE__ */ xv(Mt), l_ = /* @__PURE__ */ Ev(Mt);
function c_() {
  Zt.localeError || tr(Tg());
}
function _s() {
  Zt.memoizer || tr({ memoizer: Ag() });
}
var Ce = /* @__PURE__ */ M("ZodType", (e, t) => (c_(), $e.init(e, t), e.def = t, e.type = t.type, e), {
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
    return this.check(ob(e, t));
  },
  superRefine(e, t) {
    return this.check(ab(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ An(e));
  },
  optional() {
    return Xl(this);
  },
  exactOptional() {
    return q_(this);
  },
  nullable() {
    return Ql(this);
  },
  nullish() {
    return Xl(Ql(this));
  },
  nonoptional(e) {
    return Q_(this, e);
  },
  array() {
    return xt(this);
  },
  or(e) {
    return F_([this, e]);
  },
  and(e) {
    return U_(this, e);
  },
  transform(e) {
    return ec(this, G_(e));
  },
  default(e) {
    return Y_(this, e);
  },
  prefault(e) {
    return X_(this, e);
  },
  catch(e) {
    return tb(this, e);
  },
  pipe(e) {
    return ec(this, e);
  },
  readonly() {
    return ib(this);
  },
  describe(e) {
    const t = this.clone();
    return jn.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0) return jn.get(this);
    const t = this.clone();
    return jn.add(t, e[0]), t;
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
    return xu(this, "~standard", {
      ...zu(this),
      jsonSchema: {
        input: Yi(this, "input"),
        output: Yi(this, "output")
      }
    });
  },
  set "~standard"(e) {
    zr(this, "~standard", e);
  },
  parse: function e(t, r) {
    return Kw(this, t, r, { callee: e });
  },
  parseAsync: async function e(t, r) {
    return await Xw(this, t, r, { callee: e });
  },
  safeParse(e, t) {
    return Qw(this, e, t);
  },
  async safeParseAsync(e, t) {
    return e_(this, e, t);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    zr(this, "spa", e);
  },
  validate(e, t) {
    return mv(this, e, t);
  },
  validateAsync(e, t) {
    return wv(this, e, t);
  },
  encode: function e(t, r) {
    return t_(this, t, r, { callee: e });
  },
  decode: function e(t, r) {
    return r_(this, t, r, { callee: e });
  },
  encodeAsync: async function e(t, r) {
    return await n_(this, t, r, { callee: e });
  },
  decodeAsync: async function e(t, r) {
    return await i_(this, t, r, { callee: e });
  },
  safeEncode(e, t) {
    return s_(this, e, t);
  },
  safeDecode(e, t) {
    return o_(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return a_(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return l_(this, e, t);
  },
  toJSONSchema(e) {
    return Aw(this, {})(e);
  },
  get description() {
    return jn.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), of = /* @__PURE__ */ M("_ZodString", (e, t) => {
  Ta.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ow(e, r, n, i);
}, /* @__PURE__ */ Eu({
  format: (e) => Ht(e).format ?? null,
  minLength: (e) => Ht(e).minimum ?? null,
  maxLength: (e) => Ht(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ lw(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ fw(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ dw(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ hw(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ Ji(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ Wu(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ Gu(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ Ji(1, ...e));
  },
  lowercase(e) {
    return this.check(/* @__PURE__ */ cw(e));
  },
  uppercase(e) {
    return this.check(/* @__PURE__ */ uw(e));
  },
  trim() {
    return this.check(/* @__PURE__ */ vw());
  },
  normalize(...e) {
    return this.check(/* @__PURE__ */ pw(...e));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ mw());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ gw());
  },
  slugify() {
    return this.check(/* @__PURE__ */ ww());
  }
})), u_ = /* @__PURE__ */ M("ZodString", (e, t) => {
  Ta.init(e, t), of.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ Mg(v_, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ Lg(g_, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ Xg(N_, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ Rg(w_, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ Ng(m_, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ zg(Ei, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ $g(Ei, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ Cg(Ei, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ Dg(Ei, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ Hg(__, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ jg(b_, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ Fg(y_, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ Zg(k_, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ Jg(I_, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ Yg(P_, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ Ug(S_, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ Bg(A_, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ Wg(x_, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ Gg(E_, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ qg(T_, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ Vg(O_, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ Kg(M_, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ Qg(f_, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ ew(d_, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ tw(h_, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ rw(p_, e));
  }
});
function _e(e) {
  return /* @__PURE__ */ Pg(u_, e);
}
var De = /* @__PURE__ */ M("ZodStringFormat", (e, t) => {
  Pe.init(e, t), of.init(e, t);
}), f_ = /* @__PURE__ */ M("ZodISODateTime", (e, t) => {
  zm.init(e, t), De.init(e, t);
}), d_ = /* @__PURE__ */ M("ZodISODate", (e, t) => {
  $m.init(e, t), De.init(e, t);
}), h_ = /* @__PURE__ */ M("ZodISOTime", (e, t) => {
  Cm.init(e, t), De.init(e, t);
}), p_ = /* @__PURE__ */ M("ZodISODuration", (e, t) => {
  Dm.init(e, t), De.init(e, t);
}), v_ = /* @__PURE__ */ M("ZodEmail", (e, t) => {
  _m.init(e, t), De.init(e, t);
}), m_ = /* @__PURE__ */ M("ZodGUID", (e, t) => {
  gm.init(e, t), De.init(e, t);
}), Ei = /* @__PURE__ */ M("ZodUUID", (e, t) => {
  wm.init(e, t), De.init(e, t);
}), g_ = /* @__PURE__ */ M("ZodURL", (e, t) => {
  xm.init(e, t), De.init(e, t);
}), w_ = /* @__PURE__ */ M("ZodEmoji", (e, t) => {
  Em.init(e, t), De.init(e, t);
}), __ = /* @__PURE__ */ M("ZodNanoID", (e, t) => {
  Tm.init(e, t), De.init(e, t);
}), b_ = /* @__PURE__ */ M("ZodCUID", (e, t) => {
  Om.init(e, t), De.init(e, t);
}), y_ = /* @__PURE__ */ M("ZodCUID2", (e, t) => {
  Im.init(e, t), De.init(e, t);
}), k_ = /* @__PURE__ */ M("ZodULID", (e, t) => {
  Pm.init(e, t), De.init(e, t);
}), S_ = /* @__PURE__ */ M("ZodXID", (e, t) => {
  Mm.init(e, t), De.init(e, t);
}), A_ = /* @__PURE__ */ M("ZodKSUID", (e, t) => {
  Nm.init(e, t), De.init(e, t);
}), x_ = /* @__PURE__ */ M("ZodIPv4", (e, t) => {
  Lm.init(e, t), De.init(e, t);
}), E_ = /* @__PURE__ */ M("ZodIPv6", (e, t) => {
  Hm.init(e, t), De.init(e, t);
}), T_ = /* @__PURE__ */ M("ZodCIDRv4", (e, t) => {
  jm.init(e, t), De.init(e, t);
}), O_ = /* @__PURE__ */ M("ZodCIDRv6", (e, t) => {
  Zm.init(e, t), De.init(e, t);
}), I_ = /* @__PURE__ */ M("ZodBase64", (e, t) => {
  Um.init(e, t), De.init(e, t);
}), P_ = /* @__PURE__ */ M("ZodBase64URL", (e, t) => {
  Wm.init(e, t), De.init(e, t);
}), M_ = /* @__PURE__ */ M("ZodE164", (e, t) => {
  Gm.init(e, t), De.init(e, t);
}), N_ = /* @__PURE__ */ M("ZodJWT", (e, t) => {
  Vm.init(e, t), De.init(e, t);
}), af = /* @__PURE__ */ M("ZodNumber", (e, t) => {
  Ru.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Iw(e, r, n, i), e.isFinite = !0;
}, /* @__PURE__ */ Eu({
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
    return this.check(/* @__PURE__ */ jl(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ Ys(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ Ys(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ Hl(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ Js(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ Js(e, t));
  },
  int(e) {
    return this.check(Yl(e));
  },
  safe(e) {
    return this.check(Yl(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ jl(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ Ys(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ Hl(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ Js(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ Fl(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ Fl(e, t));
  },
  finite() {
    return this;
  }
}));
function br(e) {
  return /* @__PURE__ */ nw(af, e);
}
var z_ = /* @__PURE__ */ M("ZodNumberFormat", (e, t) => {
  Jm.init(e, t), af.init(e, t);
});
function Yl(e) {
  return /* @__PURE__ */ iw(z_, e);
}
var $_ = /* @__PURE__ */ M("ZodBoolean", (e, t) => {
  Ym.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Pw(e, r, n, i);
});
function qt(e) {
  return /* @__PURE__ */ sw($_, e);
}
var C_ = /* @__PURE__ */ M("ZodUnknown", (e, t) => {
  Km.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Nw(e, r, n, i);
});
function Xi() {
  return /* @__PURE__ */ ow(C_);
}
var D_ = /* @__PURE__ */ M("ZodNever", (e, t) => {
  Xm.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Mw(e, r, n, i);
});
function L_(e) {
  return /* @__PURE__ */ aw(D_, e);
}
var R_ = /* @__PURE__ */ M("ZodArray", (e, t) => {
  _s(), tg.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Lw(e, r, n, i), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ Ji(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ Ji(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ Wu(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ Gu(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function xt(e, t) {
  return /* @__PURE__ */ _w(R_, e, t);
}
var H_ = /* @__PURE__ */ M("ZodObject", (e, t) => {
  _s(), ig.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Rw(e, r, n, i), rv(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return Qi(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(_t(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(_t(this._zod.def, { catchall: Xi() }));
  },
  loose() {
    return this.clone(_t(this._zod.def, { catchall: Xi() }));
  },
  strict() {
    return this.clone(_t(this._zod.def, { catchall: L_() }));
  },
  strip() {
    return this.clone(_t(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return Wp(this, e);
  },
  safeExtend(e) {
    return Gp(this, e);
  },
  merge(e) {
    return qp(this, e);
  },
  pick(e) {
    return Up(this, e);
  },
  omit(e) {
    return Bp(this, e);
  },
  partial(...e) {
    return yl(lf, this, e[0]);
  },
  exactPartial(...e) {
    return yl(cf, this, e[0], "exactPartial");
  },
  required(...e) {
    return Vp(uf, this, e[0]);
  }
});
function Xe(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ...Q(t)
  };
  return new H_(r);
}
var j_ = /* @__PURE__ */ M("ZodUnion", (e, t) => {
  sg.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Hw(e, r, n, i), e.options = t.options;
});
function F_(e, t) {
  return new j_({
    type: "union",
    options: e,
    ...Q(t)
  });
}
var Z_ = /* @__PURE__ */ M("ZodIntersection", (e, t) => {
  og.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => jw(e, r, n, i);
});
function U_(e, t) {
  return new Z_({
    type: "intersection",
    left: e,
    right: t
  });
}
var Kl = /* @__PURE__ */ M("ZodRecord", (e, t) => {
  _s(), ag.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Zw(e, r, n, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function bs(e, t, r) {
  return !t || !t._zod ? new Kl({
    type: "record",
    keyType: _e(),
    valueType: e,
    ...Q(t)
  }) : new Kl({
    type: "record",
    keyType: e,
    valueType: t,
    ...Q(r)
  });
}
var Co = /* @__PURE__ */ M("ZodEnum", (e, t) => {
  lg.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (n, i, s) => zw(e, n, i, s), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, i) => {
    const s = {};
    for (const o of n) if (r.has(o)) s[o] = t.entries[o];
    else throw new Error(`Key ${o} not found in enum`);
    return new Co({
      ...t,
      checks: [],
      ...Q(i),
      entries: s
    });
  }, e.exclude = (n, i) => {
    const s = { ...t.entries };
    for (const o of n) if (r.has(o)) delete s[o];
    else throw new Error(`Key ${o} not found in enum`);
    return new Co({
      ...t,
      checks: [],
      ...Q(i),
      entries: s
    });
  };
});
function Qi(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new Co({
    type: "enum",
    entries: r,
    ...Q(t)
  });
}
var B_ = /* @__PURE__ */ M("ZodLiteral", (e, t) => {
  cg.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => $w(e, r, n, i), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function Do(e, t) {
  return new B_({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...Q(t)
  });
}
var W_ = /* @__PURE__ */ M("ZodTransform", (e, t) => {
  _s(), ug.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Dw(e, r, n, i), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new Tu(e.constructor.name);
    r.addIssue = (s) => {
      if (typeof s == "string") r.issues.push(oi(s, r.value, t));
      else {
        const o = s;
        o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), "input" in o || (o.input = r.value), o.inst ?? (o.inst = e), r.issues.push(oi(o));
      }
    };
    const i = t.transform(r.value, r);
    return i instanceof Promise ? i.then((s) => (r.value = s, r)) : (r.value = i, r);
  };
});
function G_(e) {
  return new W_({
    type: "transform",
    transform: e
  });
}
var lf = /* @__PURE__ */ M("ZodOptional", (e, t) => {
  Fu.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => sf(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Xl(e) {
  return new lf({
    type: "optional",
    innerType: e
  });
}
var cf = /* @__PURE__ */ M("ZodExactOptional", (e, t) => {
  fg.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => sf(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function q_(e) {
  return new cf({
    type: "optional",
    innerType: e
  });
}
var V_ = /* @__PURE__ */ M("ZodNullable", (e, t) => {
  dg.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Uw(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Ql(e) {
  return new V_({
    type: "nullable",
    innerType: e
  });
}
var J_ = /* @__PURE__ */ M("ZodDefault", (e, t) => {
  hg.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Ww(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Y_(e, t) {
  return new J_({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : yu(t);
    }
  });
}
var K_ = /* @__PURE__ */ M("ZodPrefault", (e, t) => {
  pg.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Gw(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function X_(e, t) {
  return new K_({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : yu(t);
    }
  });
}
var uf = /* @__PURE__ */ M("ZodNonOptional", (e, t) => {
  vg.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Bw(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function Q_(e, t) {
  return new uf({
    type: "nonoptional",
    innerType: e,
    ...Q(t)
  });
}
var eb = /* @__PURE__ */ M("ZodCatch", (e, t) => {
  mg.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => qw(e, r, n, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function tb(e, t) {
  return new eb({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : iv(t)
  });
}
var rb = /* @__PURE__ */ M("ZodPipe", (e, t) => {
  gg.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Vw(e, r, n, i), e.in = t.in, e.out = t.out;
});
function ec(e, t) {
  return new rb({
    type: "pipe",
    in: e,
    out: t
  });
}
var nb = /* @__PURE__ */ M("ZodReadonly", (e, t) => {
  wg.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Jw(e, r, n, i), e.unwrap = () => e._zod.def.innerType;
});
function ib(e) {
  return new nb({
    type: "readonly",
    innerType: e
  });
}
var sb = /* @__PURE__ */ M("ZodCustom", (e, t) => {
  _g.init(e, t), Ce.init(e, t), e._zod.processJSONSchema = (r, n, i) => Cw(e, r, n, i);
});
function ob(e, t = {}) {
  return /* @__PURE__ */ bw(sb, e, t);
}
function ab(e, t) {
  return /* @__PURE__ */ yw(e, t);
}
var lb = [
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
], cb = [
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
], ub = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
], fb = [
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
function Lo(e) {
  return cb.find((t) => t.id === e) || null;
}
function ff(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var ar = _e().refine((e) => ff(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), df = Xe({
  html: ar.optional(),
  module: ar.optional(),
  worker: ar.optional(),
  variant: bs(_e().min(1).max(64), Xe({
    html: ar.optional(),
    module: ar.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), db = Xe({
  format: Do("hmng"),
  formatVersion: br().int().min(1),
  id: _e().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: _e().min(1).max(60),
  version: _e().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: _e().max(200).optional(),
  author: _e().max(80).optional(),
  license: _e().max(40).optional(),
  homepage: _e().url().optional(),
  icon: ar.optional(),
  category: Qi(ub).optional(),
  createdAt: _e().optional(),
  entry: df,
  runtimes: xt(_e().min(1).max(48)).min(1),
  requiredRuntimes: xt(_e().min(1).max(48)).optional(),
  window: Xe({
    width: br().int().min(160).max(8192).optional(),
    height: br().int().min(160).max(8192).optional(),
    minWidth: br().int().min(120).max(8192).optional(),
    minHeight: br().int().min(120).max(8192).optional(),
    resizable: qt().optional()
  }).optional(),
  permissions: xt(Qi(lb)).default([]),
  network: Xe({ allowedHosts: xt(_e().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: Xe({ wasm: Xe({
    gc: qt().optional(),
    simd: qt().optional(),
    threads: qt().optional(),
    exceptions: qt().optional(),
    componentModel: qt().optional()
  }).optional() }).optional(),
  compatibility: Xe({ minRuntime: _e().optional() }).optional(),
  imports: bs(_e().min(1).max(120), _e().min(1).max(120)).optional(),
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
  signature: Xe({ path: ar.or(Do("META-INF/signature.json")).optional() }).optional(),
  update: Xe({
    feed: _e().optional(),
    channel: _e().optional()
  }).optional()
}).catchall(Xi()), hb = Xe({
  id: _e().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: Qi(fb),
  path: ar,
  language: _e().max(40).optional(),
  entry: qt().optional(),
  dependencies: xt(_e().min(1).max(120)).optional(),
  features: bs(_e(), qt()).optional(),
  integrity: _e().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(Xi()), pb = Xe({
  path: ar,
  mediaType: _e().min(1).max(120),
  size: br().int().min(0).optional()
}), vb = Xe({
  format: br().int().min(1),
  entry: df,
  modules: xt(hb).default([]),
  assets: xt(pb).default([]),
  packages: xt(_e().min(1)).default([])
}), mb = Xe({
  algorithm: Do("sha256"),
  files: bs(_e(), Xe({
    size: br().int().min(0),
    sha256: _e().regex(/^[0-9a-f]{64}$/)
  }))
});
function gb(e) {
  const t = db.safeParse(e);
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
  return zi(r.entry).length || n.push("entry: no entry path found."), r.icon && !r.icon.startsWith("app/") && n.push("icon: must be under app/."), r.signature?.path && !r.signature.path.startsWith("META-INF/") && n.push("signature.path: must be under META-INF/."), {
    ok: n.length === 0,
    manifest: n.length ? void 0 : r,
    errors: n
  };
}
function zi(e) {
  const t = [];
  if (e.html && t.push(e.html), e.module && t.push(e.module), e.worker && t.push(e.worker), e.variant) for (const r of Object.values(e.variant))
    r.html && t.push(r.html), r.module && t.push(r.module);
  return Array.from(new Set(t));
}
function ys(e) {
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
function wb(e) {
  const t = e.toLowerCase();
  if (/^(text\/|application\/(json|xml|javascript|x-javascript))/.test(t)) return !0;
  if (t.includes("/")) return t === "image/svg+xml";
  const r = ys(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var _b = new TextEncoder(), bb = new TextDecoder("utf-8", { fatal: !1 });
function tc(e) {
  return _b.encode(e);
}
function Rt(e) {
  return bb.decode(e);
}
function yb(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function ai(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function es(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var Bk = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function rc(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new H("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return yb(new Uint8Array(n));
}
function kb(e, t = "path") {
  if (!ff(e)) throw new H("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function nc(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function hf(e, t) {
  if (t.startsWith("/")) return nc("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return nc(r ? `${r}/${t}` : t);
}
function ic(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function Sb(e, t) {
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
var bt = Uint8Array, on = Uint16Array, Ab = Int32Array, pf = new bt([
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
]), vf = new bt([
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
]), xb = new bt([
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
]), mf = function(e, t) {
  for (var r = new on(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var i = new Ab(r[30]), n = 1; n < 30; ++n) for (var s = r[n]; s < r[n + 1]; ++s) i[s] = s - r[n] << 5 | n;
  return {
    b: r,
    r: i
  };
}, gf = mf(pf, 2), wf = gf.b, Eb = gf.r;
wf[28] = 258, Eb[258] = 28;
var _f = mf(vf, 0), Tb = _f.b, Wk = _f.r, Ro = new on(32768);
for (var Oe = 0; Oe < 32768; ++Oe) {
  var mr = (Oe & 43690) >> 1 | (Oe & 21845) << 1;
  mr = (mr & 52428) >> 2 | (mr & 13107) << 2, mr = (mr & 61680) >> 4 | (mr & 3855) << 4, Ro[Oe] = ((mr & 65280) >> 8 | (mr & 255) << 8) >> 1;
}
var Jn = (function(e, t, r) {
  for (var n = e.length, i = 0, s = new on(t); i < n; ++i) e[i] && ++s[e[i] - 1];
  var o = new on(t);
  for (i = 1; i < t; ++i) o[i] = o[i - 1] + s[i - 1] << 1;
  var a;
  if (r) {
    a = new on(1 << t);
    var l = 15 - t;
    for (i = 0; i < n; ++i) if (e[i])
      for (var c = i << 4 | e[i], u = t - e[i], f = o[e[i] - 1]++ << u, d = f | (1 << u) - 1; f <= d; ++f) a[Ro[f] >> l] = c;
  } else
    for (a = new on(n), i = 0; i < n; ++i) e[i] && (a[i] = Ro[o[e[i] - 1]++] >> 15 - e[i]);
  return a;
}), hi = new bt(288);
for (var Oe = 0; Oe < 144; ++Oe) hi[Oe] = 8;
for (var Oe = 144; Oe < 256; ++Oe) hi[Oe] = 9;
for (var Oe = 256; Oe < 280; ++Oe) hi[Oe] = 7;
for (var Oe = 280; Oe < 288; ++Oe) hi[Oe] = 8;
var bf = new bt(32);
for (var Oe = 0; Oe < 32; ++Oe) bf[Oe] = 5;
var Ob = /* @__PURE__ */ Jn(hi, 9, 1), Ib = /* @__PURE__ */ Jn(bf, 5, 1), Ks = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, Ct = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, Xs = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, Pb = function(e) {
  return (e + 7) / 8 | 0;
}, Pa = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new bt(e.subarray(t, r));
}, Mb = [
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
  var n = new Error(t || Mb[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, mt), !r) throw n;
  return n;
}, Nb = function(e, t, r, n) {
  var i = e.length, s = n ? n.length : 0, o = i * 8, a = !r, l = t.i, c = a || l != 2, u = t.f || 0, f = t.p || 0, d = t.b || 0, m = t.l, h = t.d, v = t.m, g = t.n;
  if (!i || u && !m) return a ? new bt(0) : r.subarray(0, t.b || 0);
  a && (r = new bt(i * 3));
  var w = function(re) {
    var te = r.length;
    if (re > te) {
      var we = new bt(Math.max(te * 2, re));
      we.set(r), r = we;
    }
  };
  do {
    if (!m) {
      u = Ct(e, f, 1);
      var b = Ct(e, f + 1, 3);
      if (f += 3, b)
        if (b == 1) m = Ob, h = Ib, v = 9, g = 5;
        else if (b == 2) {
          var x = Ct(e, f, 31) + 257, O = Ct(e, f + 10, 15) + 4, N = x + Ct(e, f + 5, 31) + 1;
          f += 14;
          for (var z = new bt(N), L = new bt(19), R = 0; R < O; ++R) L[xb[R]] = Ct(e, f + R * 3, 7);
          f += O * 3;
          for (var ne = Ks(L), se = (1 << ne) - 1, C = Jn(L, ne, 1), R = 0; R < N; ) {
            var ue = C[Ct(e, f, se)];
            f += ue & 15;
            var _ = ue >> 4;
            if (_ < 16) z[R++] = _;
            else {
              var ie = 0, de = 0;
              for (_ == 16 ? (de = 3 + Ct(e, f, 3), f += 2, ie = z[R - 1]) : _ == 17 ? (de = 3 + Ct(e, f, 7), f += 3) : _ == 18 && (de = 11 + Ct(e, f, 127), f += 7); de--; ) z[R++] = ie;
            }
          }
          var Se = z.subarray(0, x), be = z.subarray(x);
          v = Ks(Se), g = Ks(be), m = Jn(Se, v, 1), h = Jn(be, g, 1);
        } else mt(1);
      else {
        var _ = Pb(f) + 4, S = e[_ - 4] | e[_ - 3] << 8, y = _ + S;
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
      var ie = m[Xs(e, f) & X], U = ie >> 4;
      if (f += ie & 15, f > o) {
        l && mt(0);
        break;
      }
      if (ie || mt(2), U < 256) r[d++] = U;
      else if (U == 256) {
        E = f, m = null;
        break;
      } else {
        var ee = U - 254;
        if (U > 264) {
          var R = U - 257, J = pf[R];
          ee = Ct(e, f, (1 << J) - 1) + wf[R], f += J;
        }
        var he = h[Xs(e, f) & le], Ie = he >> 4;
        he || mt(3), f += he & 15;
        var be = Tb[Ie];
        if (Ie > 3) {
          var J = vf[Ie];
          be += Xs(e, f) & (1 << J) - 1, f += J;
        }
        if (f > o) {
          l && mt(0);
          break;
        }
        c && w(d + 131072);
        var Me = d + ee;
        if (d < be) {
          var tt = s - be, B = Math.min(be, Me);
          for (tt + d < 0 && mt(3); d < B; ++d) r[d] = n[tt + d];
        }
        for (; d < Me; ++d) r[d] = r[d - be];
      }
    }
    t.l = m, t.p = E, t.b = d, t.f = u, m && (u = 1, t.m = v, t.d = h, t.n = g);
  } while (!u && (c || d < r.length));
  return d != r.length && a ? Pa(r, 0, d) : r.subarray(0, d);
}, zb = /* @__PURE__ */ new bt(0), Yt = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, Tt = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, Yn = function(e, t) {
  return Tt(e, t) + Tt(e, t + 4) * 4294967296;
};
function $b(e, t) {
  return Nb(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var Ho = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), Cb = 0;
try {
  Ho.decode(zb, { stream: !0 }), Cb = 1;
} catch {
}
var Db = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], i = (n > 127) + (n > 223) + (n > 239);
    if (r + i > e.length) return {
      s: t,
      r: Pa(e, r - 1)
    };
    i ? i == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : i & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function sc(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (Ho) return Ho.decode(e);
    var i = Db(e), s = i.s, r = i.r;
    return r.length && mt(8), s;
  }
}
var Lb = function(e, t) {
  return t + 30 + Yt(e, t + 26) + Yt(e, t + 28);
}, Rb = function(e, t, r) {
  return t ? sc(e) : r ? r(e) : sc(e, !0);
}, Hb = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, jb = function(e, t, r) {
  var n = Yt(e, t + 28), i = Yt(e, t + 30), s = Rb(e.subarray(t + 46, t + 46 + n), Yt(e, t + 8) & 2048, r), o = t + 46 + n, a = Fb(e, o, i, Tt(e, t + 20), Tt(e, t + 24), Tt(e, t + 42)), l = a[0], c = a[1], u = a[2];
  return [
    Yt(e, t + 10),
    Hb(Tt(e, t + 12)),
    l,
    c,
    s,
    o + i + Yt(e, t + 32),
    Tt(e, t + 38),
    u
  ];
}, Fb = function(e, t, r, n, i, s) {
  var o = n == 4294967295, a = i == 4294967295, l = s == 4294967295, c = t + r;
  if (o + a + l) {
    for (; t + 4 < c; t += 4 + Yt(e, t + 2)) if (Yt(e, t) == 1) return [
      o ? Yn(e, t + 4 + 8 * a) : n,
      a ? Yn(e, t + 4) : i,
      l ? Yn(e, t + 4 + 8 * (a + o)) : s,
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
function Zb(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, i = n - 22; Tt(e, i) != 101010256; --i) (i < 0 || n - i > 65558) && mt(13);
  var s = Yt(e, i + 8), o = Tt(e, i + 16);
  if (Tt(e, i - 20) == 117853008) {
    var a = Yn(e, i - 12);
    Tt(e, a) == 101075792 && (s = Tt(e, a + 32), o = Yn(e, a + 48));
  }
  if (!s) return r;
  for (var l = t && t.filter, c = t && t.filenameDecoder, u = 0; u < s; ++u) {
    var f = jb(e, o, c), d = f[0], m = f[1], h = f[2], v = f[3], g = f[4], w = f[5], b = f[6], _ = Lb(e, f[7]);
    o = w, (o > n || _ + h > n || d == 8 && v > h * 1032) && mt(13), (!l || l({
      name: g,
      compression: d,
      mtime: m,
      attrs: b,
      size: h,
      originalSize: v
    })) && (d ? d == 8 ? r[g] = $b(e.subarray(_, _ + h), { out: new bt(v) }) : mt(14, "unknown compression type " + d) : r[g] = Pa(e, _, _ + h));
  }
  return r;
}
var Ma = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, Ub = 101010256, Bb = 33639248, Wb = 67324752;
function ct(e, t) {
  return e.getUint16(t, !0);
}
function gr(e, t) {
  return e.getUint32(t, !0);
}
function Gb(e, t = Ma) {
  if (!(e instanceof Uint8Array)) throw new H("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new H("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new H("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let i = -1;
  for (let w = e.length - 22; w >= n; w--) if (r.getUint32(w, !0) === Ub) {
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
    if (h + 46 > e.length || gr(r, h) !== Bb) throw new H("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const b = ct(r, h + 8), _ = ct(r, h + 10), S = gr(r, h + 16), y = gr(r, h + 20), x = gr(r, h + 24), O = ct(r, h + 28), N = ct(r, h + 30), z = ct(r, h + 32), L = gr(r, h + 42);
    if (h + 46 + O + N + z > e.length) throw new H("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let R;
    try {
      R = g.decode(e.subarray(h + 46, h + 46 + O));
    } catch {
      throw new H("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (b & 1) throw new H("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${R}".`);
    if (_ !== 0 && _ !== 8) throw new H("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${_} for "${R}".`);
    if (y === 4294967295 || x === 4294967295 || L === 4294967295) throw new H("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (kb(R, "archive entry path"), d.has(R)) throw new H("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${R}".`);
    const ne = R.toLowerCase();
    if (m.has(ne)) throw new H("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${R}".`);
    if (d.add(R), m.add(ne), x > t.maxFileSize) throw new H("HMNG_TOO_LARGE", `Entry "${R}" is too large (${x} bytes).`);
    if (y > e.length) throw new H("HMNG_BAD_ZIP", `Entry "${R}" has an invalid compressed size.`);
    if (_ !== 0 && x > 0) {
      const Se = x / Math.max(y, 1);
      if (Se > t.maxRatio) throw new H("HMNG_TOO_LARGE", `Entry "${R}" exceeds the maximum compression ratio (${Math.round(Se)}:1).`);
    }
    if (v += x, v > t.maxTotalSize) throw new H("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (L + 30 > e.length || gr(r, L) !== Wb) throw new H("HMNG_BAD_ZIP", `The local header for "${R}" is damaged.`);
    const se = ct(r, L + 6), C = ct(r, L + 8), ue = ct(r, L + 26), ie = ct(r, L + 28);
    if (se & 1) throw new H("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${R}".`);
    if (C !== _) throw new H("HMNG_BAD_ZIP", `Compression method mismatch for "${R}".`);
    if (L + 30 + ue + ie > e.length) throw new H("HMNG_BAD_ZIP", `The local header for "${R}" is truncated.`);
    let de;
    try {
      de = g.decode(e.subarray(L + 30, L + 30 + ue));
    } catch {
      throw new H("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (de !== R) throw new H("HMNG_BAD_ZIP", `Local and central entry names differ for "${R}".`);
    if (L + 30 + ue + ie + y > e.length) throw new H("HMNG_BAD_ZIP", `Entry "${R}" data extends past the end of the file.`);
    f.push({
      name: R,
      flags: b,
      method: _,
      crc32: S,
      compressedSize: y,
      uncompressedSize: x,
      localHeaderOffset: L
    }), h += 46 + O + N + z;
  }
  return {
    entries: f,
    totalUncompressed: v
  };
}
function qb(e, t, r = Ma) {
  let n;
  try {
    n = Zb(e);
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
var Vb = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
function ts(e) {
  if (Array.isArray(e)) return e.map(ts);
  if (e && typeof e == "object") {
    const t = {};
    for (const r of Object.keys(e).sort()) {
      const n = e[r];
      n !== void 0 && (t[r] = ts(n));
    }
    return t;
  }
  return e;
}
function Jb(e, t) {
  return JSON.stringify(ts(e)) === JSON.stringify(ts(t));
}
async function Jr(e, t = {}) {
  const r = {
    ...Ma,
    ...t.limits || {}
  }, n = Gb(e, r), i = n.entries.map((C) => C.name);
  if (i[0] !== "mimetype") throw new H("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new H("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const C of i) if (!Vb.test(C)) throw new H("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${C}".`);
  if (!i.includes("hmng.json")) throw new H("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!i.includes("index/modules.json")) throw new H("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!i.includes("integrity.json")) throw new H("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const s = qb(e, n, r), o = s.mimetype;
  if (Rt(o) !== "application/x-hummingos-package") throw new H("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const a = s["hmng.json"];
  if (a.byteLength > r.maxManifestSize) throw new H("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let l;
  try {
    l = JSON.parse(Rt(a));
  } catch (C) {
    throw new H("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${C instanceof Error ? C.message : String(C)}`);
  }
  if (!l || typeof l != "object" || Array.isArray(l)) throw new H("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const c = Number(l.formatVersion);
  if (Number.isFinite(c) && c > 1) throw new H("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${c}. This runtime supports version 1.`);
  const u = gb(l);
  if (!u.ok || !u.manifest) throw new H("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${u.errors.join("; ")}`);
  const f = u.manifest;
  for (const C of zi(f.entry)) if (!s[C]) throw new H("HMNG_MISSING_ENTRY", `The entry file is missing: "${C}".`);
  if (f.icon && !s[f.icon]) throw new H("HMNG_MISSING_ENTRY", `The icon file is missing: "${f.icon}".`);
  const d = s["index/modules.json"];
  let m;
  try {
    m = JSON.parse(Rt(d));
  } catch (C) {
    throw new H("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${C instanceof Error ? C.message : String(C)}`);
  }
  const h = vb.safeParse(m);
  if (!h.success) throw new H("HMNG_INDEX_INVALID", `The module index is not valid: ${h.error.issues.map((C) => C.message).join("; ")}`);
  const v = h.data;
  if (!Jb(v.entry, f.entry)) throw new H("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const g = /* @__PURE__ */ new Set();
  for (const C of v.modules) {
    if (g.has(C.id)) throw new H("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${C.id}".`);
    if (g.add(C.id), !s[C.path]) throw new H("HMNG_INDEX_INVALID", `Index module file is missing: "${C.path}".`);
  }
  for (const C of v.assets) if (!s[C.path]) throw new H("HMNG_INDEX_INVALID", `Index asset file is missing: "${C.path}".`);
  const w = new Set(zi(v.entry));
  for (const C of zi(f.entry)) if (!w.has(C)) throw new H("HMNG_INDEX_INVALID", `The index does not list the entry file "${C}".`);
  const b = new Set(v.packages);
  for (const C of Object.keys(f.imports || {})) if (!b.has(C)) throw new H("HMNG_INDEX_INVALID", `The index packages list must include "${C}".`);
  const _ = s["integrity.json"];
  let S;
  try {
    S = JSON.parse(Rt(_));
  } catch (C) {
    throw new H("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${C instanceof Error ? C.message : String(C)}`);
  }
  const y = mb.safeParse(S);
  if (!y.success) throw new H("HMNG_INTEGRITY", "The integrity record is not valid.");
  const x = y.data, O = i.filter((C) => C !== "mimetype" && C !== "integrity.json" && !C.startsWith("META-INF/"));
  for (const C of O) {
    const ue = x.files[C];
    if (!ue) throw new H("HMNG_INTEGRITY", `No integrity record for "${C}".`);
    const ie = s[C];
    if (ue.size !== ie.byteLength) throw new H("HMNG_INTEGRITY", `Size mismatch for "${C}".`);
    if (await rc(ie) !== ue.sha256) throw new H("HMNG_INTEGRITY", `Checksum mismatch for "${C}". The package is corrupted or was changed.`);
  }
  for (const C of Object.keys(x.files)) if (!O.includes(C)) throw new H("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${C}".`);
  const N = await rc(_), z = [];
  let L = !1, R = null, ne, se;
  if (f.signature) {
    L = !0;
    const C = f.signature.path || "META-INF/signature.json", ue = s[C];
    if (!ue) throw new H("HMNG_SIGNATURE_INVALID", `The signature file "${C}" is missing.`);
    let ie;
    try {
      ie = JSON.parse(Rt(ue));
    } catch {
      throw new H("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (ie.algorithm !== "Ed25519") throw new H("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(ie.algorithm)}".`);
    if (!ie.publicKey || !ie.signature) throw new H("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (ne = typeof ie.publisher == "string" ? ie.publisher : void 0, se = typeof ie.keyId == "string" ? ie.keyId : void 0, t.verifySignature !== !1) {
      const de = globalThis.crypto?.subtle;
      let Se = null;
      try {
        if (!de) throw new Error("WebCrypto is not available.");
        const be = es(ie.publicKey), X = es(ie.signature), le = await de.importKey("raw", be, { name: "Ed25519" }, !1, ["verify"]);
        Se = await de.verify("Ed25519", le, X, _);
      } catch (be) {
        const X = be instanceof Error ? be.message : String(be);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test(X) || !de)
          Se = null, z.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new H("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${X}`);
      }
      if (Se === !1) throw new H("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      R = Se;
    }
  }
  return {
    manifest: f,
    files: s,
    moduleIndex: v,
    integrity: x,
    contentHash: N,
    signed: L,
    signatureValid: R,
    publisher: ne,
    keyId: se,
    warnings: z
  };
}
var Na = [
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
], yf = new Set(Na.map((e) => e.id)), Yb = [
  "browser",
  "files",
  "console"
], Kb = [
  "browser",
  "files",
  "console",
  "settings"
], Xb = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
];
function Qb(e) {
  return e.runtime === "builtin" && e.component ? e.id === "browser" ? "HummingWeb" : e.component.charAt(0).toUpperCase() + e.component.slice(1) : e.id.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app";
}
function kf(e) {
  return e ? e.icon || e.iconFallback || `./assets/apps/${Qb(e)}/img/icon.png` : "";
}
var ey = "hummingos.custom-apps.v1", oc = "legacyCustomAppsMigratedV1", Sf = 524288, ty = 4194304, ry = 64;
function ac(e) {
  return Xb.includes(e) ? e : "Utilities";
}
function lc(e, t) {
  const r = t[e];
  if (!r || r.byteLength > Sf) return "";
  const n = ys(e);
  return /^image\//i.test(n) ? `data:${n};base64,${ai(r)}` : "";
}
function ny(e) {
  const t = {};
  let r = 0, n = 0;
  for (const [i, s] of Object.entries(e || {})) {
    if (typeof s != "string") continue;
    const o = String(i).replace(/\\/g, "/").replace(/^\.?\//, "");
    if (!(!o || o.includes("..") || o.startsWith("/") || /\0/.test(o)) && /\.(html?|css|js|mjs|json|txt|md|svg|png|jpe?g|webp|gif|ico|wasm)$/i.test(o)) {
      if (/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(o) && /^data:/i.test(s) ? r += Math.floor(s.length * 0.75) : r += s.length, ++n > ry) throw new Error("The app has too many files (maximum 64).");
      if (r > ty) throw new Error("The app files are larger than 4 MB. Use an HMNG package for larger apps.");
      t[o] = s;
    }
  }
  return t;
}
var iy = class {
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
      icon: r.icon ? lc(r.icon, t.files) : "",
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
      category: ac(e.category),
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
    if (yf.has(n.id)) throw new H("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const i = this.registry.find(n.id) || null;
    if (i && i.source === "builtin") throw new H("HMNG_BUILTIN_ID", 'The application id "' + n.id + '" belongs to a built-in HummingOS application.');
    const s = n.permissions, o = t.permissions ? s.filter((u) => t.permissions.includes(u)) : i?.grantedPermissions ? s.filter((u) => i.grantedPermissions.includes(u)) : s, a = n.icon ? lc(n.icon, r.files) : "", l = this.recordFromManifest(n, a, e.byteLength, o, i, r.signed && r.signatureValid === !0, r.publisher), c = {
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
    const n = ny(e.files || {});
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
      category: ac(e.category),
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
    if (!this.storage?.storePut || await this.storage.getSystemMetadata?.(oc, !1) === !0) return 0;
    let e = 0;
    try {
      const t = localStorage.getItem(ey), r = t ? JSON.parse(t) : [];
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
    return await this.storage.setSystemMetadata?.(oc, !0), e;
  }
}, Ti = "apps";
function cc(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.id == "string" && typeof t.name == "string" && (t.runtime === "html" || t.runtime === "hmng");
}
var sy = class {
  storage;
  installed = [];
  constructor(e) {
    this.storage = e;
  }
  async load() {
    if (this.installed = [], this.storage?.storeGetAll) try {
      const e = await this.storage.storeGetAll(Ti);
      this.installed = e.filter(cc).filter((t) => t.status !== "installing").sort((t, r) => t.name.localeCompare(r.name));
    } catch (e) {
      console.warn("[HummingOS] Installed application registry could not be read", e);
    }
    return this.installed;
  }
  getInstalled() {
    return this.installed.slice();
  }
  getAll() {
    return [...Na, ...this.installed.filter((e) => !yf.has(e.id))];
  }
  find(e) {
    return this.getAll().find((t) => t.id === e);
  }
  async saveInstalled(e) {
    if (!this.storage?.storePut) throw new Error("Application storage is not available.");
    await this.storage.storePut(Ti, e);
    const t = this.installed.findIndex((r) => r.id === e.id);
    t >= 0 ? this.installed[t] = e : this.installed.push(e), this.installed.sort((r, n) => r.name.localeCompare(n.name));
  }
  async removeInstalled(e) {
    this.storage?.storeDelete && await this.storage.storeDelete(Ti, e), this.installed = this.installed.filter((t) => t.id !== e);
  }
  async listIncomplete() {
    if (!this.storage?.storeGetAll) return [];
    try {
      return (await this.storage.storeGetAll(Ti)).filter(cc).filter((e) => e.status === "installing");
    } catch {
      return [];
    }
  }
};
function oy(e) {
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
var Kn = [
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
], ay = {
  "blue-hour": "blue-abstract",
  "mountain-dusk": "cloudy-lake-mountains",
  pine: "foggy-forest",
  plum: "sunset",
  slate: "ocean-horizon"
}, ly = [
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
], cy = [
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
], uy = [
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
], fy = {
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
function dy(e) {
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
function za(e) {
  return Kn.find((t) => t.id === e) || Kn.find((t) => t.id === ay[e]) || Kn[0];
}
function xf(e) {
  return `./assets/wallpapers/${za(e).file}`;
}
function Fr(e) {
  return e && typeof e == "object" && "message" in e ? String(e.message || "Unknown error") : String(e);
}
function uc(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var hy = class {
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
  #r = /* @__PURE__ */ Y(ze(Af()));
  get prefs() {
    return p(this.#r);
  }
  set prefs(e) {
    P(this.#r, e, !0);
  }
  #e = /* @__PURE__ */ Y(ze(Na.slice()));
  get apps() {
    return p(this.#e);
  }
  set apps(e) {
    P(this.#e, e, !0);
  }
  #o = /* @__PURE__ */ Y(ze([]));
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
  #s = /* @__PURE__ */ Y(ze([]));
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
  #a = /* @__PURE__ */ Y(ze([]));
  get files() {
    return p(this.#a);
  }
  set files(e) {
    P(this.#a, e, !0);
  }
  #l = /* @__PURE__ */ Y(ze({}));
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
  #v = /* @__PURE__ */ Y(ze({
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
  #c = /* @__PURE__ */ Y(ze({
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
  #h = /* @__PURE__ */ Y(ze([]));
  get notifications() {
    return p(this.#h);
  }
  set notifications(e) {
    P(this.#h, e, !0);
  }
  #_ = /* @__PURE__ */ Y(ze({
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
  #b = /* @__PURE__ */ Y(ze({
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
    }), this.bootLog = Array.isArray(e.bootLog) ? e.bootLog : [], this.mode = String(e.mode || "javascript"), this.version = String(e.version || "2.0.0"), this.registry = new sy(this.storage), this.installer = new iy(this.registry, this.storage), this.accountService = new Op(this.storage);
    const t = dy(e.initialState?.prefs);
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
    return Kb.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
  }
  get desktopApps() {
    return Yb.map((e) => this.apps.find((t) => t.id === e)).filter((e) => !!e);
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
    this.prefs.wallpaper = za(e).id, this.savePrefs();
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
    const t = fy[e.component];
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
    const r = await Mp(t);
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
    return oy({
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
          if (o) return "data:text/javascript;charset=utf-8;base64," + uc(new TextEncoder().encode(o));
        } catch {
        }
        const i = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: "force-cache" });
        if (!i.ok) throw new Error("HTTP " + i.status);
        const s = await i.text();
        return "data:text/javascript;charset=utf-8;base64," + uc(new TextEncoder().encode(s));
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
}, $a = /* @__PURE__ */ new Map();
function py(e, t) {
  $a.set(e, t);
}
function vy(e) {
  $a.delete(e);
}
function Qs(e) {
  return e ? $a.get(e) : void 0;
}
var my = /* @__PURE__ */ q('<header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/><span>HummingOS</span></div> <button class="os-top-button">Activities</button> <span class="os-top-separator"></span> <span class="os-workspace-label">Desktop</span></div> <div class="os-top-right"><button class="os-top-button os-status"><span>◖◗</span> <span>Browser mode</span></button> <button class="os-clock" aria-label="Quick settings and clock"><strong> </strong> <small> </small></button></div></header>');
function gy(e, t) {
  je(t, !0);
  var r = my(), n = T(r), i = k(T(n), 2);
  yt(4), A(n);
  var s = k(n, 2), o = T(s), a = k(o, 2), l = T(a), c = W(l, !0), u = k(l, 2), f = W(u, !0);
  A(a), A(s), A(r), K(() => {
    F(c, t.controller.clock.time), F(f, t.controller.clock.date);
  }), D("click", i, () => t.controller.toggleLauncher()), D("click", o, () => t.controller.toggleQuick()), D("click", a, () => t.controller.toggleQuick()), j(e, r), Fe();
}
it(["click"]);
var wy = /* @__PURE__ */ q('<img alt="" draggable="false"/>');
function wn(e, t) {
  je(t, !0);
  const r = /* @__PURE__ */ Ee(() => kf(t.app));
  var n = qr(), i = It(n), s = (o) => {
    var a = wy();
    K(() => ce(a, "src", p(r))), j(o, a);
  };
  me(i, (o) => {
    p(r) && o(s);
  }), j(e, n), Fe();
}
function Ca() {
  const e = document.querySelector("#os-workspace");
  return e ? {
    width: e.clientWidth,
    height: e.clientHeight
  } : {
    width: window.innerWidth,
    height: Math.max(200, window.innerHeight - 44)
  };
}
function rs(e, t, r = 82, n = 88) {
  const i = Ca(), s = 4, o = Math.max(s, i.width - r - s), a = Math.max(s, i.height - n - s);
  return {
    x: Math.round(Math.max(s, Math.min(o, e))),
    y: Math.round(Math.max(s, Math.min(a, t)))
  };
}
function Ef(e, t) {
  const r = Ca(), n = 82, i = 88, s = Math.max(1, Math.floor((r.width - 36 + 12) / 94)), o = Math.max(1, Math.floor((r.height - 36 + 12) / 100)), a = {};
  return e.forEach((l, c) => {
    let u = 18, f = 18;
    t === "right" ? (u = r.width - 18 - n - Math.floor(c / o) * 94, f = 18 + c % o * 100) : t === "left" ? (u = 18 + Math.floor(c / o) * 94, f = 18 + c % o * 100) : (u = 18 + c % s * 94, f = 18 + Math.floor(c / s) * 100), a[l] = rs(u, f, n, i);
  }), a;
}
function _y(e, t) {
  if (!(t && e.every((n) => t[n] && Number.isFinite(Number(t[n].x)) && Number.isFinite(Number(t[n].y))))) return Ef(e, "left");
  const r = {};
  for (const n of e) r[n] = rs(Number(t[n].x), Number(t[n].y));
  return r;
}
var by = /* @__PURE__ */ q('<button><span class="os-app-icon"><!></span> <small> </small></button>'), yy = /* @__PURE__ */ q('<div class="os-desktop-icons"></div>');
function ky(e, t) {
  je(t, !0);
  const r = /* @__PURE__ */ Ee(() => t.controller.desktopApps.map((w) => w.id));
  let n = /* @__PURE__ */ Y(null), i = /* @__PURE__ */ Y(ze({})), s = /* @__PURE__ */ Y(null), o = null, a = null, l;
  function c(w, b) {
    return p(r).every((_) => w[_] && b[_] && w[_].x === b[_].x && w[_].y === b[_].y);
  }
  Ir(() => {
    const w = _y(p(r), t.controller.iconPositions);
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
    const S = rs(p(s).originX + b, p(s).originY + _, 82, 88);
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
      w[b] = rs(_.x, _.y, 82, 88);
    }
    c(w, p(i)) || u(w);
  }
  ir(() => {
    window.addEventListener("resize", v);
  }), Sn(() => {
    window.removeEventListener("resize", v), a && clearTimeout(a);
  });
  var g = yy();
  Qe(g, 21, () => t.controller.desktopApps, (w) => w.id, (w, b) => {
    const _ = /* @__PURE__ */ Ee(() => p(i)[p(b).id] || {
      x: 18,
      y: 18
    });
    var S = by();
    let y;
    var x = T(S), O = T(x);
    wn(O, { get app() {
      return p(b);
    } }), A(x);
    var N = k(x, 2), z = W(N, !0);
    A(S), K(() => {
      y = Ye(S, 1, "os-desktop-icon", null, y, { dragging: p(n) === p(b).id }), ce(S, "data-desktop-app", p(b).id), kn(S, `left:${p(_).x}px;top:${p(_).y}px`), ce(S, "aria-label", p(b).name), ce(x, "data-app-icon", p(b).id), F(z, p(b).name);
    }), D("pointerdown", S, (L) => f(L, p(b).id)), D("pointermove", S, d), D("pointerup", S, m), dn("pointercancel", S, m), dn("dragstart", S, (L) => L.preventDefault()), D("dblclick", S, () => h(p(b).id)), j(w, S);
  }), A(g), We(g, (w) => l = w, () => l), j(e, g), Fe();
}
it([
  "pointerdown",
  "pointermove",
  "pointerup",
  "dblclick"
]);
var Sy = /* @__PURE__ */ q('<iframe class="hummingweb-app-frame" title="HummingWeb Browser" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>');
function Ay(e, t) {
  je(t, !0);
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
  ir(() => {
    py(t.win.id, s), window.addEventListener("message", o);
  }), Sn(() => {
    vy(t.win.id), window.removeEventListener("message", o);
    try {
      r && (r.src = "about:blank");
    } catch {
    }
  });
  var a = Sy();
  ce(a, "src", `./assets/apps/HummingWeb/index.html?v=${n}`), We(a, (l) => r = l, () => r), j(e, a), Fe();
}
var xy = /* @__PURE__ */ q('<button type="button"><span> </span> <small> </small></button>'), Ey = /* @__PURE__ */ q('<div class="file-row-head"><span>Name</span><span>Modified</span></div> <!>', 1), Ty = /* @__PURE__ */ q('<div class="files-empty"><span>▱</span><b>No files yet</b><small>Create a text file or import one from your device.</small></div>'), Oy = /* @__PURE__ */ q("<span>▤</span> <p>Select a file to preview it.</p>", 1), Iy = /* @__PURE__ */ q("<span>◌</span> <p>Loading file from virtual storage…</p>", 1), Py = /* @__PURE__ */ q("<span>⚠</span> <p>Could not read this file.</p> <small> </small>", 1), My = /* @__PURE__ */ q('<div class="file-detail-top"><b> </b> <span><button type="button" data-file-download="">↓ Download</button> <button type="button" data-file-delete="">Delete</button></span></div> <textarea id="file-text" spellcheck="false"></textarea> <div class="file-detail-bottom"><small id="file-status"> </small> <button type="button" data-file-save="">Save</button></div>', 1), Ny = /* @__PURE__ */ q('<div class="files-app"><div class="files-toolbar"><span>⌂　Home</span> <div class="files-toolbar-actions"><input class="files-search" type="search" placeholder="Search workspace" aria-label="Search workspace"/> <button type="button" data-file-new="">＋ New file</button> <button type="button" data-file-import="">Import</button> <input id="file-import" type="file" multiple="" accept=".txt,.md,.json,.html,.css,.js,.csv,.xml" hidden=""/></div></div> <div class="files-content"><aside><b>Places</b> <span>⌂　Home</span> <span>▤　Workspace</span> <small>Storage</small> <em> </em> <em>IndexedDB metadata + search</em></aside> <section class="files-list" id="files-list"><!></section> <section id="file-detail"><!></section></div> <div class="files-foot"><span> </span><span>OPFS · IndexedDB</span></div></div>');
function zy(e, t) {
  je(t, !0);
  let r = /* @__PURE__ */ Y(null), n = /* @__PURE__ */ Y(null), i = /* @__PURE__ */ Y(""), s = /* @__PURE__ */ Y(!1), o = /* @__PURE__ */ Y(""), a = /* @__PURE__ */ Y(""), l = /* @__PURE__ */ Y(""), c, u = null;
  const f = /* @__PURE__ */ Ee(() => p(n) ?? t.controller.files), d = /* @__PURE__ */ Ee(() => t.controller.files.find((B) => B.id === p(r)) || null), m = /* @__PURE__ */ Ee(() => t.controller.storage?.opfsAvailable ? "OPFS file contents" : "IndexedDB file contents");
  async function h(B) {
    P(r, B, !0), P(i, ""), P(o, "");
    const re = t.controller.files.find((te) => te.id === B);
    if (re) {
      if (typeof re.content == "string") {
        P(i, re.content, !0);
        return;
      }
      P(s, !0);
      try {
        const te = await t.controller.readWorkspaceContent(B);
        p(r) === B && P(i, te, !0);
      } catch (te) {
        p(r) === B && P(o, te instanceof Error ? te.message : String(te), !0);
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
    const re = B.currentTarget, te = Array.from(re.files || []);
    if (te.length) {
      for (const we of te) try {
        const Te = await t.controller.importWorkspaceFile(we);
        P(n, null), await h(Te.id);
      } catch (Te) {
        t.controller.showToast(Te instanceof Error ? Te.message : String(Te), "error");
      }
      re.value = "";
    }
  }
  function w() {
    u && clearTimeout(u);
    const B = p(l);
    u = setTimeout(async () => {
      if (p(l) === B)
        try {
          const re = await t.controller.searchWorkspace(B);
          P(n, B.trim() ? re : null, !0);
        } catch {
          P(n, t.controller.files.filter((re) => re.name.toLowerCase().includes(B.toLowerCase())), !0);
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
      } catch (re) {
        t.controller.showToast("Could not save the file: " + (re instanceof Error ? re.message : String(re)), "error");
      }
  }
  async function _() {
    const B = p(d);
    if (B)
      try {
        await t.controller.deleteWorkspaceFile(B.id), P(r, null), P(n, null), P(a, "");
      } catch (re) {
        t.controller.showToast("Could not delete the file: " + (re instanceof Error ? re.message : String(re)), "error");
      }
  }
  async function S() {
    const B = p(d);
    if (B)
      try {
        const re = typeof B.content == "string" ? B.content : p(i) || await t.controller.readWorkspaceContent(B.id), te = B.mime || "text/plain";
        t.controller.downloadBlob(B.name, new Blob([re], { type: te }));
      } catch (re) {
        t.controller.showToast("Could not download the file: " + (re instanceof Error ? re.message : String(re)), "error");
      }
  }
  Sn(() => {
    u && clearTimeout(u);
  });
  var y = Ny(), x = T(y), O = k(T(x), 2), N = T(O);
  wt(N);
  var z = k(N, 2), L = k(z, 2), R = k(L, 2);
  We(R, (B) => c = B, () => c), A(O), A(x);
  var ne = k(x, 2), se = T(ne), C = k(T(se), 8), ue = W(C, !0);
  yt(2), A(se);
  var ie = k(se, 2), de = T(ie), Se = (B) => {
    var re = Ey(), te = k(It(re), 2);
    Qe(te, 17, () => p(f), (we) => we.id, (we, Te) => {
      var st = xy();
      let Ze;
      var Ne = T(st), Ke = W(Ne), I = k(Ne, 2), G = W(I, !0);
      A(st), K((pe) => {
        Ze = Ye(st, 1, "file-row", null, Ze, { selected: p(Te).id === p(r) }), ce(st, "data-file-select", p(Te).id), F(Ke, `▤　${p(Te).name ?? ""}`), F(G, pe);
      }, [() => new Date(p(Te).updated || Date.now()).toLocaleDateString()]), D("click", st, () => h(p(Te).id)), j(we, st);
    }), j(B, re);
  }, be = (B) => {
    var re = Ty();
    j(B, re);
  };
  me(de, (B) => {
    p(f).length ? B(Se) : B(be, -1);
  }), A(ie);
  var X = k(ie, 2);
  let le;
  var E = T(X), U = (B) => {
    var re = Oy();
    yt(2), j(B, re);
  }, ee = (B) => {
    var re = Iy();
    yt(2), j(B, re);
  }, J = (B) => {
    var re = Py(), te = k(It(re), 4), we = W(te, !0);
    K(() => F(we, p(o))), j(B, re);
  }, he = (B) => {
    var re = My(), te = It(re), we = T(te), Te = W(we, !0), st = k(we, 2), Ze = T(st), Ne = k(Ze, 2);
    A(st), A(te);
    var Ke = k(te, 2);
    Th(Ke);
    var I = k(Ke, 2), G = T(I), pe = W(G, !0), qe = k(G, 2);
    A(I), K(() => {
      F(Te, p(d).name), F(pe, p(a) || "Saved in " + (t.controller.storage?.opfsAvailable ? "OPFS" : "IndexedDB"));
    }), D("click", Ze, S), D("click", Ne, _), hn(Ke, () => p(i), (dt) => P(i, dt)), D("click", qe, b), j(B, re);
  };
  me(E, (B) => {
    p(d) ? p(s) ? B(ee, 1) : p(o) ? B(J, 2) : B(he, -1) : B(U);
  }), A(X), A(ne);
  var Ie = k(ne, 2), Me = T(Ie), tt = W(Me);
  yt(), A(Ie), A(y), K((B) => {
    F(ue, p(m)), le = Ye(X, 1, "file-detail", null, le, { "has-file": B }), F(tt, `${t.controller.files.length ?? ""} files`);
  }, [() => !!p(d)]), D("input", N, w), hn(N, () => p(l), (B) => P(l, B)), D("click", z, v), D("click", L, () => c?.click()), D("change", R, g), j(e, y), Fe();
}
it([
  "input",
  "click",
  "change"
]);
var $y = /* @__PURE__ */ q('<button type="button"> </button>'), Cy = /* @__PURE__ */ q('<div class="calculator-app"><input class="calculator-display" id="calc-display" readonly=""/> <div class="calculator-keys"></div></div>');
function Dy(e, t) {
  je(t, !0);
  let r = /* @__PURE__ */ Y("");
  const n = /* @__PURE__ */ Ee(() => p(r) || "0");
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
  var c = Cy(), u = T(c);
  wt(u);
  var f = k(u, 2);
  Qe(f, 21, () => l, (d) => d[0], (d, m) => {
    var h = $y(), v = W(h, !0);
    K(() => {
      Ye(h, 1, cn(p(m)[1])), ce(h, "data-calc", p(m)[0]), F(v, p(m)[0]);
    }), D("click", h, () => s(p(m)[0])), j(d, h);
  }), A(f), A(c), K(() => vu(u, p(o) || p(n))), j(e, c), Fe();
}
it(["click"]);
var Ly = `                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
                                                                                            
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
                                                                      ..`, Ry = "hummingos.terminal.fs.v1", rt = "/home/hummingbird", jo = rt + "/Workspace", eo = [
  "/",
  "/home",
  rt,
  jo,
  rt + "/Downloads",
  rt + "/Documents",
  rt + "/Desktop",
  rt + "/Pictures",
  rt + "/Music",
  rt + "/Videos",
  "/tmp",
  "/etc",
  "/usr",
  "/usr/bin",
  "/var",
  "/apps"
], fc = [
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
], dc = 0;
function Hy() {
  return dc += 1, dc;
}
function jy() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function hc(e, t) {
  return {
    id: Hy(),
    kind: e,
    text: t
  };
}
function Fy(e) {
  return "[" + String(e?.time || "") + "] " + String(e?.level || "INFO").toUpperCase() + " " + String(e?.message || "") + (e?.detail ? "  " + String(e.detail) : "");
}
var Zy = class {
  api;
  home = rt;
  workspace = jo;
  baseDirs = eo;
  commandNames = fc;
  startedAt = Date.now();
  vfs;
  environment;
  cwdPath = rt;
  previousCwd = rt;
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
      HOME: rt,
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
    return eo.includes(e) || this.vfs.directories.includes(e);
  }
  saveVfs() {
    this.vfs.history = this.vfs.history.slice(-300), this.api.write(Ry, {
      directories: this.vfs.directories,
      files: this.vfs.files,
      history: this.vfs.history
    });
  }
  resolvePath(e) {
    let t = String(e ?? "").trim() || this.cwdPath;
    t === "~" ? t = rt : t.startsWith("~/") && (t = rt + t.slice(1)), t = t.split("$HOME").join(rt).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
    for (const r of [...eo, ...this.vfs.directories]) this.parentPath(r) === e && t.set(this.baseName(r) + "/", "directory");
    for (const r of Object.keys(this.vfs.files)) this.parentPath(r) === e && t.set(this.baseName(r), "file");
    if (e === "/home/hummingbird/Workspace") for (const r of this.api.getFiles()) t.set(r.name, "file");
    return [...t].sort((r, n) => r[1] === n[1] ? r[0].localeCompare(n[0]) : r[1] === "directory" ? -1 : 1).map((r) => r[0]);
  }
  tokenize(e) {
    return (e.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || []).map((t) => {
      let r = t;
      return (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'")) && (r = r.slice(1, -1)), r.split("$HOME").join(rt).split("$PWD").join(this.cwdPath).split("$USER").join("hummingbird");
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
          id: jy(),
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
    if (r === "which" || r === "whereis") return i.map((o) => fc.includes(o) ? "/usr/bin/" + o : o + ": not found").join(`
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
        "Workspace: " + jo,
        "Applications: " + this.api.apps.length + " available",
        "Session: " + h,
        "Mode: JavaScript userspace"
      ], g = Ly.split(`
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
      c && l.push(hc(o === "hummingfetch" || o === "neofetch" ? "hummingfetch" : "result", c));
    } catch (c) {
      return l.push(hc("error", c instanceof Error ? c.message : String(c))), {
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
function Uy(e) {
  return new Zy(e);
}
var By = /* @__PURE__ */ q('<p class="terminal-banner">HummingOS terminal</p>'), Wy = /* @__PURE__ */ q('<p class="console-boot"> </p>'), Gy = /* @__PURE__ */ q('<div class="terminal-command-line"><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <span class="terminal-command-text"> </span></div>'), qy = /* @__PURE__ */ q("<pre> </pre>"), Vy = /* @__PURE__ */ q('<div class="console-app" role="application" aria-label="Console"><div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><!> <!> <!> <form><span class="terminal-prompt"><span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path"> </span><span class="terminal-prompt-user">]$</span></span> <input id="console-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"/></form></div> <div class="terminal-context-menu" id="terminal-context-menu" role="menu" tabindex="-1"><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button> <button type="button" data-terminal-action="paste" role="menuitem">Paste</button> <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button> <div class="terminal-context-divider"></div> <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button> <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div> <span aria-hidden="true"></span></div>');
function Jy(e, t) {
  je(t, !0);
  const r = Uy(t.api), n = en(() => Array.isArray(t.api.bootLog) ? t.api.bootLog : []);
  let i = /* @__PURE__ */ Y(ze([])), s = /* @__PURE__ */ Y(!0), o = /* @__PURE__ */ Y(!0), a = /* @__PURE__ */ Y(!1), l = /* @__PURE__ */ Y(""), c = /* @__PURE__ */ Y(ze(r.promptPath())), u = /* @__PURE__ */ Y(!1), f = /* @__PURE__ */ Y(0), d = /* @__PURE__ */ Y(0), m = /* @__PURE__ */ Y(!1), h, v, g, w, b, _ = 0, S = !1;
  function y() {
    v && (v.scrollTop = v.scrollHeight);
  }
  function x() {
    P(u, !1);
  }
  function O(I, G) {
    !b || !h || (b.style.left = Math.max(0, Math.min(h.clientWidth - 9, I)) + "px", b.style.top = Math.max(0, Math.min(h.clientHeight - 18, G)) + "px", P(m, !0));
  }
  function N() {
    const I = g;
    if (!I?.isConnected || !h) return;
    const G = document.createElement("canvas").getContext("2d");
    if (!G) return;
    G.font = getComputedStyle(I).font;
    const pe = I.getBoundingClientRect(), qe = h.getBoundingClientRect(), dt = I.selectionStart ?? I.value.length, kt = I.value.slice(0, dt);
    O(pe.left - qe.left + G.measureText(kt).width - I.scrollLeft, pe.top - qe.top + 1);
  }
  function z() {
    const I = g;
    if (!I || I.disabled) return;
    I.focus({ preventScroll: !0 });
    const G = I.value.length;
    try {
      I.setSelectionRange(G, G);
    } catch {
    }
    requestAnimationFrame(() => {
      S || N();
    });
  }
  function L(I) {
    I.length && P(i, [...p(i), ...I], !0);
  }
  async function R(I) {
    if (I.preventDefault(), p(a) || S) return;
    x();
    const G = p(l).trim();
    if (!G) {
      P(l, ""), await Dt(), y(), z();
      return;
    }
    const pe = r.promptPath();
    P(a, !0);
    const qe = await r.submit(G);
    S || (qe.clear ? (P(i, [], !0), P(s, !!qe.showBanner, !0), P(o, !1)) : (_ += 1, L([{
      id: -_,
      kind: "command",
      text: G,
      promptPath: pe
    }, ...qe.entries])), P(c, r.promptPath(), !0), P(l, ""), P(a, !1), await Dt(), y(), z());
  }
  async function ne(I) {
    if (I.key === "ArrowUp") {
      const G = r.historyUp();
      if (G !== null) {
        I.preventDefault(), P(l, G, !0), await Dt();
        const pe = p(l).length;
        try {
          g.setSelectionRange(pe, pe);
        } catch {
        }
        requestAnimationFrame(() => N());
      }
    } else if (I.key === "ArrowDown") {
      const G = r.historyDown();
      if (G !== null) {
        I.preventDefault(), P(l, G, !0), await Dt();
        const pe = p(l).length;
        try {
          g.setSelectionRange(pe, pe);
        } catch {
        }
        requestAnimationFrame(() => N());
      }
    } else if (I.key === "Tab") {
      I.preventDefault();
      const G = g?.selectionStart ?? p(l).length, pe = r.complete(p(l), G);
      pe.printed && L([{
        id: -++_,
        kind: "muted",
        text: pe.printed
      }]), P(l, pe.value, !0), await Dt();
      try {
        g.setSelectionRange(pe.cursor, pe.cursor);
      } catch {
      }
      y(), N();
    } else (I.ctrlKey || I.metaKey) && I.key.toLowerCase() === "l" ? (I.preventDefault(), P(i, [], !0), P(s, !1), P(o, !1), await Dt(), y(), z()) : I.key === "Escape" && x();
  }
  function se(I) {
    I.key === "Escape" && x();
  }
  async function C(I) {
    if (w?.contains(I.target)) return;
    const G = g;
    if (!(!G || G.disabled)) {
      if (I.target === G) {
        requestAnimationFrame(() => N());
        return;
      }
      window.getSelection()?.toString() || z();
    }
  }
  function ue(I) {
    p(u) && w && !w.contains(I.target) && x();
  }
  function ie() {
    N();
  }
  function de(I) {
    I.target === g && N();
  }
  function Se(I) {
    I.target === g && N();
  }
  function be(I) {
    if (I.preventDefault(), !h) return;
    const G = h.getBoundingClientRect();
    P(f, Math.max(4, Math.min(G.width - 196, I.clientX - G.left)), !0), P(d, Math.max(4, Math.min(G.height - 214, I.clientY - G.top)), !0), P(u, !0);
  }
  async function X() {
    let I = window.getSelection()?.toString() || "";
    const G = g;
    if (!I && G && G.selectionStart !== G.selectionEnd && (I = G.value.slice(G.selectionStart ?? 0, G.selectionEnd ?? 0)), !I) {
      t.api.showToast("Select terminal text to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(I), t.api.showToast("Copied selected text.");
    } catch {
      const pe = document.createElement("textarea");
      pe.value = I, document.body.append(pe), pe.select();
      try {
        document.execCommand("copy"), t.api.showToast("Copied selected text.");
      } catch {
        t.api.showToast("Clipboard access was blocked.");
      }
      pe.remove();
    }
  }
  async function le() {
    const I = g;
    if (I)
      try {
        const G = await navigator.clipboard.readText();
        I.focus();
        const pe = I.selectionStart ?? I.value.length, qe = I.selectionEnd ?? I.value.length;
        I.setRangeText(G, pe, qe, "end"), P(l, I.value, !0), requestAnimationFrame(() => N());
      } catch {
        t.api.showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
  }
  function E() {
    if (!v) return;
    const I = document.createRange();
    I.selectNodeContents(v);
    const G = window.getSelection();
    G && (G.removeAllRanges(), G.addRange(I));
  }
  async function U(I) {
    x(), I === "copy" ? await X() : I === "paste" ? await le() : I === "select-all" ? E() : I === "clear" ? (P(i, [], !0), P(s, !1), P(o, !1)) : I === "reset" && (P(i, [], !0), P(o, !1), P(s, !0), await Dt(), y(), z()), (I === "copy" || I === "paste" || I === "select-all") && (await Dt(), N());
  }
  function ee(I) {
    const G = I.target.closest("[data-terminal-action]");
    G?.dataset.terminalAction && U(G.dataset.terminalAction);
  }
  ir(() => {
    const I = () => {
      g === document.activeElement && N();
    };
    return window.addEventListener("resize", I), y(), z(), () => {
      S = !0, window.removeEventListener("resize", I);
    };
  });
  var J = Vy(), he = T(J), Ie = T(he), Me = (I) => {
    var G = By();
    j(I, G);
  };
  me(Ie, (I) => {
    p(s) && I(Me);
  });
  var tt = k(Ie, 2), B = (I) => {
    var G = qr(), pe = It(G);
    Qe(pe, 17, () => n, op, (qe, dt) => {
      var kt = Wy(), ht = W(kt, !0);
      K((Ve) => F(ht, Ve), [() => Fy(p(dt))]), j(qe, kt);
    }), j(I, G);
  };
  me(tt, (I) => {
    p(o) && I(B);
  });
  var re = k(tt, 2);
  Qe(re, 17, () => p(i), (I) => I.id, (I, G) => {
    var pe = qr(), qe = It(pe), dt = (ht) => {
      var Ve = Gy(), pt = T(Ve), tn = k(T(pt), 2), En = W(tn, !0);
      yt(), A(pt);
      var Tn = k(pt, 2), On = W(Tn, !0);
      A(Ve), K(() => {
        F(En, p(G).promptPath), F(On, p(G).text);
      }), j(ht, Ve);
    }, kt = (ht) => {
      var Ve = qy(), pt = W(Ve, !0);
      K(() => {
        Ye(Ve, 1, "terminal-result" + (p(G).kind === "error" ? " terminal-error" : p(G).kind === "muted" ? " terminal-muted" : p(G).kind === "hummingfetch" ? " hummingfetch-output" : "")), F(pt, p(G).text);
      }), j(ht, Ve);
    };
    me(qe, (ht) => {
      p(G).kind === "command" ? ht(dt) : ht(kt, -1);
    }), j(I, pe);
  });
  var te = k(re, 2), we = T(te), Te = k(T(we), 2), st = W(Te, !0);
  yt(), A(we);
  var Ze = k(we, 2);
  wt(Ze), We(Ze, (I) => g = I, () => g), A(te), A(he), We(he, (I) => v = I, () => v);
  var Ne = k(he, 2);
  We(Ne, (I) => w = I, () => w);
  var Ke = k(Ne, 2);
  We(Ke, (I) => b = I, () => b), A(J), We(J, (I) => h = I, () => h), K(() => {
    Ye(te, 1, cn(p(a) ? "console-form terminal-submitted-line" : "console-form")), F(st, p(c)), Ze.disabled = p(a), Ye(Ze, 1, cn(p(a) ? "terminal-submitted-input" : void 0)), ce(Ne, "hidden", !p(u)), kn(Ne, `left:${p(f) ?? ""}px;top:${p(d) ?? ""}px`), Ye(Ke, 1, cn(p(m) ? "terminal-floating-cursor is-visible" : "terminal-floating-cursor"));
  }), D("contextmenu", J, be), D("click", J, C), D("pointerdown", J, ue), D("keydown", J, se), D("input", J, ie), D("keyup", J, de), D("focusin", J, Se), dn("submit", te, R), D("keydown", Ze, ne), hn(Ze, () => p(l), (I) => P(l, I)), D("click", Ne, ee), D("keydown", Ne, se), j(e, J), Fe();
}
it([
  "contextmenu",
  "click",
  "pointerdown",
  "keydown",
  "input",
  "keyup",
  "focusin"
]);
var to = /* @__PURE__ */ new Map(), Yy = /* @__PURE__ */ q('<img alt=""/>'), Ky = /* @__PURE__ */ q('<button type="button" class="settings-picture-button">Remove picture</button>'), Xy = /* @__PURE__ */ q('<small class="settings-inline-note">Sign in first to save a profile picture for this account.</small>'), Qy = /* @__PURE__ */ q('<p class="settings-avatar-error" role="alert"> </p>'), e0 = /* @__PURE__ */ q("<option> </option>"), t0 = /* @__PURE__ */ q('<button type="button"><i></i> </button>'), r0 = /* @__PURE__ */ q('<button type="button"><img class="wall-swatch" alt="" loading="lazy" decoding="async"/> <b> </b></button>'), n0 = /* @__PURE__ */ q('<div class="settings-storage"><div class="settings-storage-bar"><i></i></div> <small> </small> <button type="button" class="settings-link">Refresh</button></div>'), i0 = /* @__PURE__ */ q('<span class="settings-app-icon"><!></span>'), s0 = /* @__PURE__ */ q('<label><input type="checkbox"/> <span> </span></label>'), o0 = /* @__PURE__ */ q('<div class="settings-app-perms"></div>'), a0 = /* @__PURE__ */ q('<p class="settings-app-noperms">No special permissions requested.</p>'), l0 = /* @__PURE__ */ q('<div class="settings-app-card"><div class="settings-app-head"><!> <div class="settings-app-title"><b> </b> <small> </small></div></div> <p> </p> <!> <div class="settings-app-actions"><button type="button">Open</button> <button type="button" class="settings-uninstall">Uninstall</button></div></div>'), c0 = /* @__PURE__ */ q('<div class="settings-apps"></div>'), u0 = /* @__PURE__ */ q('<p class="settings-apps-empty">No user-installed applications yet. Install a .hmng file or build one in App Studio.</p>'), f0 = /* @__PURE__ */ q('<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b><span class="active">▧　Appearance</span><span>▦　Desktop</span><span>ⓘ　About</span></aside> <div class="settings-page"><section class="settings-account"><h2>Account</h2> <div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true"><!></span> <div class="settings-account-info"><b> </b> <small> </small></div> <button type="button" class="settings-signin" data-action="signin"> </button></div> <div class="settings-picture-actions"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden=""/> <button type="button" class="settings-picture-button"> </button> <!> <!></div> <!> <label class="setting-check"><span><b>Login screen when HummingOS opens</b><small>Show the sign-in screen each time you open the HummingOS website.</small></span> <input id="lock-on-open" type="checkbox"/></label> <label class="setting-check settings-select-row"><span><b>Automatic locking</b><small>Lock the desktop to the login screen after this time without activity. Choose Off to disable automatic locking.</small></span> <select id="auto-lock-minutes"></select></label> <p>Signing in is optional. This account stays in this browser. HummingOS does not check the password. Logging out locks the desktop to the login screen and keeps your account, settings and files.</p></section> <section><h2>Appearance</h2> <p>Choose the interface palette.</p> <div class="theme-grid"></div></section> <section><h2>Desktop background</h2> <p>Choose a wallpaper, then apply it to the desktop.</p> <div class="wall-grid"></div> <div class="wall-apply-row"><span> </span> <button type="button" data-wall-apply="">Apply</button></div></section> <section><h2>Home taskbar</h2> <label class="setting-check"><span><b>Automatically hide Home taskbar</b><small>Move the pointer to the bottom edge to reveal it.</small></span> <input id="taskbar-autohide" type="checkbox"/></label> <label class="setting-range"><span><b>Taskbar transparency</b><small>Increase the percentage to make the panel more transparent.</small></span> <input id="taskbar-transparency" type="range" min="0" max="80" step="1"/> <output id="taskbar-transparency-value"> </output></label></section> <section><h2>Browser opening</h2> <label class="field"><b>Open Browser in</b> <select id="browser-open-mode"><option>Normal page</option><option>about:blank</option><option>blob:</option></select></label> <label class="setting-check"><span><b>Automatically use this opening mode</b><small>Apply the selected wrapper every time Browser opens.</small></span> <input id="browser-auto-open" type="checkbox"/></label> <p>about:blank and blob: use a wrapper page for the browser engine. This may keep the wrapper URL out of a normal address-bar history entry, but it does not hide network requests or records kept by websites or network services. Changes apply the next time Browser opens.</p></section> <section><h2>Applications</h2> <p>Install self-contained <b>.hmng</b> executables or standalone HTML apps. Installed apps appear in the launcher and keep their own storage and permissions.</p> <div class="settings-app-actions"><input type="file" accept=".hmng,application/x-hummingos-package" hidden=""/> <input type="file" accept=".html,.htm,text/html" hidden=""/> <button type="button" class="settings-startup">Install .hmng package</button> <button type="button" class="settings-startup">Import HTML app</button></div> <!> <!></section> <section><h2>Accessibility</h2> <label class="setting-check"><span><b>Reduce motion</b><small>Shorten transitions and animations.</small></span> <input id="reduce-motion" type="checkbox"/></label></section> <section><h2>About this desktop</h2> <p>JavaScript mode uses OPFS for workspace files and downloaded HummingOS assets. IndexedDB stores system metadata, search indexes, app state, installed applications, accounts and cache entries. The configured website proxy provides the browser engine.</p> <div class="settings-action-row"><button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup" class="settings-startup">Return to startup</button></div></section></div></div>');
function d0(e, t) {
  je(t, !0);
  let r = di(t, "controller", 7), n = /* @__PURE__ */ Y(null);
  const i = /* @__PURE__ */ Ee(() => p(n) ?? r().prefs.wallpaper);
  let s = /* @__PURE__ */ Y(ze({})), o, a, l, c = /* @__PURE__ */ Y(""), u = /* @__PURE__ */ Y(!1), f = /* @__PURE__ */ Y(null), d = /* @__PURE__ */ Y(!1);
  const m = /* @__PURE__ */ Ee(() => r().activeAccount), h = /* @__PURE__ */ Ee(() => r().apps.filter(($) => $.source !== "builtin")), v = /* @__PURE__ */ Ee(() => !p(f)?.quota || !p(f)?.usage ? 0 : Math.min(100, Math.round(p(f).usage / p(f).quota * 1e3) / 10));
  function g($) {
    const V = Number($) || 0;
    return V < 1024 ? V + " B" : V < 1048576 ? (V / 1024).toFixed(1) + " KB" : V < 1073741824 ? (V / 1048576).toFixed(1) + " MB" : (V / 1073741824).toFixed(2) + " GB";
  }
  async function w($, V) {
    if (p(s)[$]) return;
    const ae = to.get($);
    if (ae) {
      P(s, {
        ...p(s),
        [$]: ae
      }, !0);
      return;
    }
    const oe = xf($);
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
        const vi = zt.getContext("2d", { alpha: !1 });
        if (vi) {
          vi.drawImage(Wt, 0, 0, zt.width, zt.height), Wt.close?.();
          let Hr = await new Promise((sr) => zt.toBlob(sr, "image/webp", 0.58));
          if (Hr || (Hr = await new Promise((sr) => zt.toBlob(sr, "image/jpeg", 0.58))), Hr) {
            const sr = URL.createObjectURL(Hr);
            to.set($, sr), P(s, {
              ...p(s),
              [$]: sr
            }, !0);
            return;
          }
        }
        Wt.close?.();
      }
      to.set($, oe), P(s, {
        ...p(s),
        [$]: oe
      }, !0);
    } catch {
      P(s, {
        ...p(s),
        [$]: oe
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
    let $ = !1;
    return (async () => {
      for (const V of Kn) {
        if ($) return;
        await w(V.id, V.file);
      }
    })(), b(), () => {
      $ = !0;
    };
  });
  function _() {
    r().setWallpaper(p(i)), r().showToast("Desktop background applied");
  }
  async function S($) {
    const V = $.currentTarget, ae = V.files?.[0];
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
      } catch ($) {
        P(c, $ instanceof Error ? $.message : String($), !0);
      }
    }
  }
  async function x($) {
    const V = $.currentTarget, ae = V.files?.[0];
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
  async function O($) {
    const V = $.currentTarget, ae = V.files?.[0];
    if (V.value = "", !!ae)
      try {
        if (ae.size > 4194304) throw new Error("HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.");
        const oe = await ae.text();
        await r().installHtmlText(oe, ae.name);
      } catch (oe) {
        r().showToast(oe instanceof Error ? oe.message : String(oe), "error");
      }
  }
  function N($, V) {
    const ae = $.grantedPermissions || [], oe = ae.includes(V) ? ae.filter((Ue) => Ue !== V) : [...ae, V];
    r().setAppPermissions($.id, oe);
  }
  function z($) {
    return $.runtime === "hmng" ? "HMNG executable" : "HTML application";
  }
  function L($) {
    r().prefs.taskbarTransparency = Math.max(0, Math.min(80, Number($) || 0));
  }
  var R = f0(), ne = k(T(R), 2), se = T(ne), C = k(T(se), 2), ue = T(C), ie = T(ue), de = ($) => {
    var V = Yy();
    K(() => ce(V, "src", r().avatar)), j($, V);
  }, Se = ($) => {
    var V = nn();
    K((ae) => F(V, ae), [() => Rn(r().displayName)]), j($, V);
  };
  me(ie, ($) => {
    r().avatar ? $(de) : $(Se, -1);
  }), A(ue);
  var be = k(ue, 2), X = T(be), le = W(X, !0), E = k(X, 2), U = W(E, !0);
  A(be);
  var ee = k(be, 2), J = W(ee, !0);
  A(C);
  var he = k(C, 2), Ie = T(he);
  We(Ie, ($) => o = $, () => o);
  var Me = k(Ie, 2), tt = W(Me, !0), B = k(Me, 2), re = ($) => {
    var V = Ky();
    K(() => V.disabled = p(u)), D("click", V, y), j($, V);
  };
  me(B, ($) => {
    p(m)?.avatar && $(re);
  });
  var te = k(B, 2), we = ($) => {
    var V = Xy();
    j($, V);
  };
  me(te, ($) => {
    p(m) || $(we);
  }), A(he);
  var Te = k(he, 2), st = ($) => {
    var V = Qy(), ae = W(V, !0);
    K(() => F(ae, p(c))), j($, V);
  };
  me(Te, ($) => {
    p(c) && $(st);
  });
  var Ze = k(Te, 2), Ne = k(T(Ze), 2);
  wt(Ne), A(Ze);
  var Ke = k(Ze, 2), I = k(T(Ke), 2);
  Qe(I, 21, () => uy, ($) => $.value, ($, V) => {
    var ae = e0(), oe = W(ae, !0), Ue = {};
    K((Nt) => {
      F(oe, p(V).label), Ue !== (Ue = Nt) && (ae.value = (ae.__value = Ue) ?? "");
    }, [() => String(p(V).value)]), j($, ae);
  }), A(I);
  var G;
  wl(I), A(Ke), yt(2), A(se);
  var pe = k(se, 2), qe = k(T(pe), 4);
  Qe(qe, 21, () => ly, ($) => $.id, ($, V) => {
    var ae = t0(), oe = T(ae), Ue = k(oe, 1, !0);
    A(ae), K(() => {
      Ye(ae, 1, cn(r().prefs.theme === p(V).id ? "selected" : "")), ce(ae, "data-theme-choice", p(V).id), Ye(oe, 1, `swatch ${p(V).id ?? ""}`), F(Ue, p(V).label);
    }), D("click", ae, () => r().setTheme(p(V).id)), j($, ae);
  }), A(qe), A(pe);
  var dt = k(pe, 2), kt = k(T(dt), 4);
  Qe(kt, 21, () => Kn, ($) => $.id, ($, V) => {
    var ae = r0(), oe = T(ae), Ue = k(oe, 2), Nt = W(Ue, !0);
    A(ae), K(() => {
      Ye(ae, 1, cn(p(i) === p(V).id ? "selected" : "")), ce(ae, "data-wall-choice", p(V).id), ce(oe, "src", p(s)[p(V).id] || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="), ce(oe, "data-wallpaper-preview", p(V).id), F(Nt, p(V).label);
    }), D("click", ae, () => {
      P(n, p(V).id, !0);
    }), j($, ae);
  }), A(kt);
  var ht = k(kt, 2), Ve = T(ht), pt = W(Ve, !0), tn = k(Ve, 2);
  A(ht), A(dt);
  var En = k(dt, 2), Tn = k(T(En), 2), On = k(T(Tn), 2);
  wt(On), A(Tn);
  var La = k(Tn, 2), In = k(T(La), 2);
  wt(In);
  var Mf = k(In, 2), Nf = W(Mf);
  A(La), A(En);
  var ks = k(En, 2), Ss = k(T(ks), 2), Rr = k(T(Ss), 2), As = T(Rr);
  As.value = As.__value = "normal";
  var xs = k(As);
  xs.value = xs.__value = "about:blank";
  var Ra = k(xs);
  Ra.value = Ra.__value = "blob", A(Rr);
  var pi;
  wl(Rr), A(Ss);
  var Ha = k(Ss, 2), Es = k(T(Ha), 2);
  wt(Es), A(Ha), yt(2), A(ks);
  var Ts = k(ks, 2), Os = k(T(Ts), 4), Is = T(Os);
  We(Is, ($) => a = $, () => a);
  var Ps = k(Is, 2);
  We(Ps, ($) => l = $, () => l);
  var Ms = k(Ps, 2), ja = k(Ms, 2);
  A(Os);
  var Fa = k(Os, 2), zf = ($) => {
    var V = n0(), ae = T(V), oe = W(ae), Ue = k(ae, 2), Nt = W(Ue), Wt = k(Ue, 2);
    A(V), K((zt) => {
      kn(oe, `width:${p(v)}%`), F(Nt, `${zt ?? ""} · ${r().storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"}`);
    }, [() => p(f)?.quota ? `${g(p(f).usage)} used of ${g(p(f).quota)} available (${p(v)}%)` : "Storage usage is not available in this browser."]), D("click", Wt, () => {
      b();
    }), j($, V);
  };
  me(Fa, ($) => {
    r().storage?.storageEstimate && $(zf);
  });
  var $f = k(Fa, 2), Cf = ($) => {
    var V = c0();
    Qe(V, 21, () => p(h), (ae) => ae.id, (ae, oe) => {
      var Ue = l0(), Nt = T(Ue), Wt = T(Nt), zt = (St) => {
        var $t = i0(), Pn = T($t);
        wn(Pn, { get app() {
          return p(oe);
        } }), A($t), j(St, $t);
      }, vi = /* @__PURE__ */ Ee(() => kf(p(oe)));
      me(Wt, (St) => {
        p(vi) && St(zt);
      });
      var Hr = k(Wt, 2), sr = T(Hr), Rf = W(sr, !0), Hf = k(sr, 2), jf = W(Hf);
      A(Hr), A(Nt);
      var Ga = k(Nt, 2), Ff = W(Ga, !0), qa = k(Ga, 2), Zf = (St) => {
        var $t = o0();
        Qe($t, 20, () => p(oe).permissions, (Pn) => Pn, (Pn, Mn) => {
          var mi = s0(), gi = T(mi);
          wt(gi);
          var Wf = k(gi, 2), Gf = W(Wf, !0);
          A(mi), K((qf, Vf, Jf) => {
            ce(mi, "title", qf), rn(gi, Vf), F(Gf, Jf);
          }, [
            () => Lo(Mn)?.description || "",
            () => (p(oe).grantedPermissions || []).includes(Mn),
            () => Lo(Mn)?.title || Mn
          ]), D("change", gi, () => N(p(oe), Mn)), j(Pn, mi);
        }), A($t), j(St, $t);
      }, Uf = (St) => {
        var $t = a0();
        j(St, $t);
      };
      me(qa, (St) => {
        p(oe).permissions.length ? St(Zf) : St(Uf, -1);
      });
      var Va = k(qa, 2), Ja = T(Va), Bf = k(Ja, 2);
      A(Va), A(Ue), K((St, $t) => {
        F(Rf, p(oe).name), F(jf, `v${p(oe).version ?? ""} · ${St ?? ""} · ${$t ?? ""}${p(oe).signed ? " · signed" : ""}`), F(Ff, p(oe).description);
      }, [() => z(p(oe)), () => p(oe).source === "custom" ? "HTML/custom app" : p(oe).packageSize ? g(p(oe).packageSize) : "installed"]), D("click", Ja, () => r().openApp(p(oe).id)), D("click", Bf, () => {
        r().uninstallApp(p(oe).id);
      }), j(ae, Ue);
    }), A(V), j($, V);
  }, Df = ($) => {
    var V = u0();
    j($, V);
  };
  me($f, ($) => {
    p(h).length ? $(Cf) : $(Df, -1);
  }), A(Ts);
  var Ns = k(Ts, 2), Za = k(T(Ns), 2), zs = k(T(Za), 2);
  wt(zs), A(Za), A(Ns);
  var Ua = k(Ns, 2), Ba = k(T(Ua), 4), Wa = T(Ba), Lf = k(Wa, 2);
  A(Ba), A(Ua), A(ne), A(R), K(($) => {
    F(le, r().displayName), F(U, p(m) ? "Signed in on this browser" : "Not signed in — using HummingOS as a guest"), F(J, p(m) ? "Switch account" : "Sign in"), Me.disabled = !p(m) || p(u), F(tt, p(u) ? "Saving picture…" : p(m)?.avatar ? "Change picture" : "Choose profile picture"), rn(Ne, r().prefs.lockOnOpen), G !== (G = $) && (I.value = (I.__value = G) ?? "", Ao(I, G)), F(pt, p(i) === r().prefs.wallpaper ? "Current background" : "Background selected — not applied yet"), tn.disabled = p(i) === r().prefs.wallpaper, rn(On, r().prefs.taskbarAutoHide), vu(In, r().prefs.taskbarTransparency), F(Nf, `${r().prefs.taskbarTransparency ?? ""}%`), pi !== (pi = r().prefs.browserOpenMode) && (Rr.value = (Rr.__value = pi) ?? "", Ao(Rr, pi)), rn(Es, r().prefs.browserAutoOpenMode), Ms.disabled = p(d), ja.disabled = p(d), rn(zs, r().prefs.reduceMotion);
  }, [() => String(r().prefs.autoLockMinutes)]), D("click", ee, () => r().switchAccount()), D("change", Ie, S), D("click", Me, () => o?.click()), D("change", Ne, ($) => r().setLockOnOpen($.currentTarget.checked)), D("change", I, ($) => r().setAutoLockMinutes(Number($.currentTarget.value))), D("click", tn, _), D("change", On, ($) => {
    r().prefs.taskbarAutoHide = $.currentTarget.checked, r().savePrefs();
  }), D("input", In, ($) => L(Number($.currentTarget.value))), D("change", In, () => r().savePrefs()), D("change", Rr, ($) => {
    r().prefs.browserOpenMode = $.currentTarget.value, r().savePrefs();
  }), D("change", Es, ($) => {
    r().prefs.browserAutoOpenMode = $.currentTarget.checked, r().savePrefs();
  }), D("change", Is, x), D("change", Ps, O), D("click", Ms, () => a?.click()), D("click", ja, () => l?.click()), D("change", zs, ($) => r().setReduceMotion($.currentTarget.checked)), D("click", Wa, () => r().logout()), D("click", Lf, () => r().returnToStartup()), j(e, R), Fe();
}
it([
  "click",
  "change",
  "input"
]);
var h0 = /* @__PURE__ */ q('<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"/> <h2>HummingOS</h2> <p>Browser desktop · JavaScript mode</p> <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div> <div><dt>Platform</dt><dd> </dd></div> <div><dt>Storage</dt><dd> </dd></div> <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div> <div><dt>Applications</dt><dd> </dd></div> <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div></dl> <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>');
function p0(e, t) {
  je(t, !0);
  var r = h0(), n = k(T(r), 6), i = k(T(n), 2), s = k(T(i)), o = W(s);
  A(i);
  var a = k(i, 2), l = k(T(a)), c = W(l, !0);
  A(a);
  var u = k(a, 4), f = k(T(u)), d = W(f);
  A(u), yt(2), A(n), yt(2), A(r), K(() => {
    F(o, `HummingOS ${t.controller.version ?? ""}`), F(c, t.controller.storage?.opfsAvailable ? "OPFS + IndexedDB" : "IndexedDB"), F(d, `${t.controller.apps.length ?? ""} registered`);
  }), j(e, r), Fe();
}
var xn = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], v0 = [...xn], m0 = [
  ...xn,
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
], g0 = [
  ...xn,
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
], w0 = [
  ...xn,
  5,
  4,
  1,
  3,
  1,
  1
], _0 = [
  ...xn,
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
], b0 = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], y0 = [
  ...xn,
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
var ro = null;
function Tf(e = !1) {
  if (ro && !e) return ro;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, i = {
    core: t && Zr(v0),
    gc: t && Zr(g0),
    simd: t && Zr(m0),
    threads: t && r && n && Zr(w0),
    exceptions: t && Zr(_0),
    componentModel: t && Zr(b0),
    memory64: t && Zr(y0),
    crossOriginIsolated: n
  };
  return ro = i, i;
}
function k0(e, t) {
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
var no = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, S0 = /* @__PURE__ */ new Set([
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
function A0(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function x0(e, t, r) {
  const n = [], i = [], s = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && Sb("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), i.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const a of A0(e, r)) {
    if (a in no) {
      if (!t[no[a]]) {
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
    S0.has(a) || (n.push(a), i.push(`This application needs the "${a}" runtime, which this version of HummingOS does not support.`));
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
      c && (t[no[l]] || n.includes(l) || (s ? i.push(`${u} is not available in this browser; the fallback build will be used.`) : (n.push(l), i.push(`This application needs ${u}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: i
  };
}
var E0 = [
  "app/",
  "index/",
  "META-INF/"
], T0 = /* @__PURE__ */ new Set([
  "mimetype",
  "hmng.json",
  "integrity.json"
]);
function pc(e) {
  let t = String(e || "").replace(/\\/g, "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  return t = t.replace(/^\/+/, ""), !t || T0.has(t) || E0.some((r) => t.startsWith(r)) ? t : "app/" + t;
}
var O0 = 33554432;
function I0(e, t) {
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
async function P0(e, t) {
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
function M0(e) {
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
        return { data: ai(w) };
      }
      case "fs.writeFile": {
        u("storage");
        const g = String(v.path ?? ""), w = v.data === void 0 || v.data === null ? "" : String(v.data), b = v.encoding === "base64" ? es(w) : w;
        return await t.files.write(g, b), !0;
      }
      case "fs.list":
        return u("storage"), { entries: await t.files.list(v.prefix ? String(v.prefix) : void 0) };
      case "fs.remove":
        return u("storage"), await t.files.remove(String(v.path ?? "")), !0;
      case "downloads.save": {
        u("downloads");
        const g = v.data === void 0 || v.data === null ? "" : String(v.data), w = v.encoding === "base64" ? es(g) : new TextEncoder().encode(g), b = new Blob([w], { type: String(v.mime || "application/octet-stream") });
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
        if (r.allowedHosts && r.allowedHosts.length && !I0(g.hostname, r.allowedHosts)) throw new H("HMNG_PERMISSION_DENIED", `"${g.hostname}" is not in the allowed host list of this application.`);
        const w = {};
        if (v.headers && typeof v.headers == "object") for (const [y, x] of Object.entries(v.headers)) w[y] = String(x);
        const b = {
          method: String(v.method || "GET").toUpperCase(),
          headers: w,
          body: v.body === null || v.body === void 0 ? null : String(v.body)
        }, _ = r.fetch ? await r.fetch(g.href, b) : await P0(g.href, b), S = r.maxFetchBytes || O0;
        if (_.bytes.byteLength > S) throw new H("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: _.ok,
          status: _.status,
          statusText: _.statusText,
          url: _.url,
          headers: _.headers,
          body: ai(_.bytes)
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
        message: mu(S),
        code: Np(S) ? S.code : "HMNG_ERROR"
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
function N0(e) {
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
  return z0.replace("__HUMMINGOS_CONFIG__", r);
}
var z0 = `(function () {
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
})();`, $0 = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, C0 = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, D0 = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function Fo(e, t, r) {
  const n = (s) => {
    if (!s) return s;
    if (s.startsWith("hmng:/")) return "hmng:/" + (s.slice(6).startsWith("app/") ? s.slice(6) : "app/" + s.slice(6).replace(/^\/+/, ""));
    if (!s.startsWith("./") && !s.startsWith("../") && !s.startsWith("/")) return s;
    const o = s.split("#")[0].split("?")[0], a = hf(t, o), l = [
      a,
      a + ".js",
      a + ".mjs",
      a + "/index.js"
    ];
    for (const c of l) if (c && r[c]) return "hmng:/" + c;
    return s;
  };
  let i = e.replace($0, (s, o, a, l) => {
    const c = n(l);
    return c === l ? s : `${o}${a}${c}${a}`;
  });
  return i = i.replace(C0, (s, o, a, l) => {
    const c = n(l);
    return c === l ? s : `${o}${a}${c}${a}`;
  }), i;
}
function Xn(e, t) {
  return `data:${ys(e)};base64,${ai(t[e])}`;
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
  return i.startsWith("app/") ? s = i : i.startsWith("/") ? s = "app/" + i.replace(/^\/+/, "") : s = hf(t, i), s && r[s] ? s : null;
}
function Zo(e, t, r) {
  return e.replace(D0, (n, i, s) => {
    const o = Ur(s, t, r);
    return o ? `url("${Xn(o, r)}")` : n;
  });
}
function L0(e, t, r) {
  return e.split(",").map((n) => {
    const i = n.trim();
    if (!i) return i;
    const s = i.split(/\s+/), o = Ur(s[0], t, r);
    return o && (s[0] = Xn(o, r)), s.join(" ");
  }).join(", ");
}
function R0(e, t) {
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
var H0 = `(function () {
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
function j0(e, t, r) {
  const n = ic(e.name), i = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${ic(i)}';<\/script>
</body>
</html>`;
}
function F0(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let i = n || null;
  const s = n ? n.nextSibling : r.firstChild;
  for (const o of t)
    i ? r.insertBefore(o, i.nextSibling) : r.insertBefore(o, s), i = o;
}
function Z0(e, t, r, n) {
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
    g && v.setAttribute("media", g), v.setAttribute("data-hmng-href", m), v.textContent = Zo(Rt(r[h]), h, r), d.replaceWith(v);
  }
  for (const d of Array.from(s.querySelectorAll("style"))) d.textContent = Zo(d.textContent || "", a, r);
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
      b.textContent = w === "module" || /^(text|application)\/(javascript|ecmascript)/.test(w) || !w ? Fo(_, g, r) : _, d.replaceWith(b);
      continue;
    }
    const h = String(d.getAttribute("type") || "").toLowerCase(), v = d.textContent || "";
    (h === "module" || /\bimport\s*[({'"]/.test(v)) && (d.textContent = Fo(v, a, r));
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
    v && h.setAttribute(m, Xn(v, r));
  }
  for (const d of Array.from(s.querySelectorAll("link[href]"))) {
    if (String(d.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = Ur(d.getAttribute("href") || "", a, r);
    m && d.setAttribute("href", Xn(m, r));
  }
  for (const d of Array.from(s.querySelectorAll("img[srcset], source[srcset]"))) {
    const m = d.getAttribute("srcset") || "";
    d.setAttribute("srcset", L0(m, a, r));
  }
  for (const d of Array.from(s.querySelectorAll("use, image"))) for (const m of ["href", "xlink:href"]) {
    const h = d.getAttribute(m);
    if (!h) continue;
    const v = h.indexOf("#"), g = v >= 0 ? h.slice(0, v) : h, w = v >= 0 ? h.slice(v) : "", b = Ur(g, a, r);
    b && d.setAttribute(m, Xn(b, r) + w);
  }
  const l = s.createElement("meta");
  l.setAttribute("http-equiv", "Content-Security-Policy"), l.setAttribute("content", n.csp);
  const c = s.createElement("script");
  c.setAttribute("type", "application/json"), c.setAttribute("id", "hmng-vfs"), c.textContent = n.payloadJson;
  const u = s.createElement("script");
  u.setAttribute("data-hmng", "bootstrap"), u.textContent = H0;
  const f = s.createElement("script");
  return f.setAttribute("data-hmng", "sdk"), f.textContent = n.sdkSource, F0(s, [
    l,
    c,
    u,
    f
  ]), `<!doctype html>
` + s.documentElement.outerHTML;
}
function U0(e, t, r) {
  const n = {
    token: t,
    files: {},
    imports: r
  };
  for (const i of Object.keys(e).filter((s) => s.startsWith("app/")).sort()) {
    const s = e[i], o = ys(i), a = i.toLowerCase();
    a.endsWith(".css") ? n.files[i] = {
      encoding: "text",
      data: Zo(Rt(s), i, e),
      mime: o
    } : /\.m?js$/i.test(a) ? n.files[i] = {
      encoding: "text",
      data: Fo(Rt(s), i, e),
      mime: "text/javascript"
    } : wb(i) && o !== "application/wasm" ? n.files[i] = {
      encoding: "text",
      data: Rt(s),
      mime: o
    } : n.files[i] = {
      encoding: "base64",
      data: ai(s),
      mime: o
    };
  }
  return n;
}
async function B0(e, t) {
  const r = {};
  for (const [n, i] of Object.entries(e.imports || {})) {
    let s = null;
    if (typeof t == "function" ? s = await t(i) : t && (s = t[i] ?? null), !s) throw new H("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${i}" for "${n}", but it is not available.`);
    r[n] = s;
  }
  return r;
}
function Da(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function If(e, t, r, n, i, s) {
  const { manifest: o, files: a, entry: l, features: c } = e, u = U0(a, n, i), f = JSON.stringify(u).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let d;
  l.kind === "html" ? d = Rt(a[l.path] || /* @__PURE__ */ new Uint8Array()) : d = j0(o, l.kind, l.path);
  const m = N0({
    token: n,
    app: {
      id: o.id,
      name: o.name,
      version: o.version
    },
    permissions: s,
    theme: W0(t.host),
    wasmFeatures: { ...c }
  }), h = Z0(d, l.path, a, {
    manifest: o,
    csp: R0(o, s),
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
    w = M0({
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
      const O = String(x.message || "Application error");
      console.error(`[HMNG] ${o.name}: ${O}`), t.onError?.(O);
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
      const x = Da(o.permissions, y);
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
    throw S.dispose(), new H("HMNG_LAUNCH", `The application page could not be created: ${mu(y)}`);
  }
  return S;
}
function W0(e) {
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
  const r = await Jr(e.packageBytes), n = Tf(), i = x0(r.manifest, n, r.moduleIndex);
  if (!i.ok) throw new H("HMNG_CAPABILITY", i.messages.join(" ") || "This application cannot run in this browser.");
  const s = k0(r.manifest.entry, n), o = await B0(r.manifest, e.sharedModules), a = {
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
  }, l = Da(r.manifest.permissions, e.permissions);
  return If(a, e, t, Of(), o, l);
}
async function G0(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || typeof e.html != "string") throw new H("HMNG_BAD_REQUEST", "launchHtmlApp needs HTML content.");
  if (!e.container) throw new H("HMNG_BAD_REQUEST", "launchHtmlApp needs a container element.");
  const r = pc(e.htmlBasePath || "app/index.html");
  if (!r.startsWith("app/")) throw new H("HMNG_UNSAFE_PATH", `HTML entry must be under app/: "${r}".`);
  const n = {};
  for (const [l, c] of Object.entries(e.files || {})) {
    const u = pc(l);
    u.startsWith("app/") && (n[u] = typeof c == "string" ? tc(c) : new Uint8Array(c));
  }
  n[r] = tc(e.html);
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
  }, a = Da(s.permissions, e.permissions);
  return If(o, e, t, Of(), {}, a);
}
async function q0(e, t) {
  return import(
    /* @vite-ignore */
    new URL(`./assets/platform/${e}.js?v=${encodeURIComponent(t)}`, document.baseURI).href
  );
}
var V0 = /* @__PURE__ */ q('<div class="hmng-overlay" role="status">Loading App Studio…</div>'), J0 = /* @__PURE__ */ q('<div class="hmng-error" role="alert"><b>App Studio could not start</b> <p> </p> <button type="button">Close window</button></div>'), Y0 = /* @__PURE__ */ q('<div class="studio-host-wrap"><div class="studio-host"></div> <!> <!></div>');
function K0(e, t) {
  je(t, !0);
  let r, n = /* @__PURE__ */ Y(!0), i = /* @__PURE__ */ Y(""), s = null, o = !1;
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
  function u(y) {
    return /\.(png|jpe?g|webp|gif|ico|svg)$/i.test(y) ? "image" : /\.(wasm|woff2?|ttf|mp3|mp4|wav|ogg)$/i.test(y) ? "binary" : "text";
  }
  function f(y) {
    return new TextDecoder().decode(y);
  }
  function d(y, x) {
    const O = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Map();
    return {
      app: {
        id: y,
        name: x,
        version: "preview"
      },
      permissions: [],
      storage: {
        get: (z) => O.has(z) ? O.get(z) : null,
        set: (z, L) => {
          O.set(z, L);
        },
        delete: (z) => {
          O.delete(z);
        },
        keys: () => Array.from(O.keys()),
        clear: () => {
          O.clear();
        }
      },
      files: {
        read: (z) => N.get(z) || null,
        write: (z, L) => {
          N.set(z, typeof L == "string" ? new TextEncoder().encode(L) : L);
        },
        list: (z) => Array.from(N.keys()).filter((L) => !z || L.startsWith(z)),
        remove: (z) => {
          N.delete(z);
        }
      },
      notify: (z, L) => t.controller.notify(z, L),
      download: (z, L) => t.controller.downloadBlob(z, L),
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
  function m(y) {
    let x = null, O = null, N = !1;
    const z = () => {
      if (x && (x.remove(), x = null), O) {
        try {
          O.dispose();
        } catch {
        }
        O = null;
      }
      y.replaceChildren();
    }, L = {
      showHtml(ne) {
        N || (z(), x = document.createElement("iframe"), x.className = "aw-preview-frame", x.title = "App preview", x.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups"), x.style.cssText = "display:block;width:100%;height:100%;border:0;background:#fff", x.srcdoc = ne, y.append(x));
      },
      async showHmng(ne) {
        if (!N) {
          z();
          try {
            const se = await Jr(ne);
            if (N) return;
            const C = d(se.manifest.id, se.manifest.name);
            C.permissions = se.manifest.permissions.slice(), O = await Pf({
              packageBytes: ne,
              container: y,
              appId: se.manifest.id,
              title: se.manifest.name,
              permissions: se.manifest.permissions.slice(),
              host: C,
              sharedModules: t.controller.resolveSharedModule,
              dialogMessage: (ue, ie) => t.controller.notify(ue, ie),
              onError: (ue) => console.error("[HummingOS App Studio preview] " + ue)
            }), N && (O.dispose(), O = null);
          } catch (se) {
            throw se instanceof Error ? se : new Error(String(se));
          }
        }
      },
      dispose() {
        N = !0, z(), a.delete(R);
      }
    }, R = () => L.dispose();
    return a.add(R), L;
  }
  const h = {
    listApps: () => t.controller.apps.map(c),
    async readAppFiles(y) {
      const x = t.controller.appFor(y);
      if (!x) return null;
      const O = c(x);
      try {
        if (x.runtime === "html") {
          const z = [];
          for (const [L, R] of Object.entries(x.files || {})) typeof R == "string" && z.push({
            name: L,
            kind: u(L),
            content: R
          });
          return !z.length && typeof x.html == "string" && z.push({
            name: "index.html",
            kind: "text",
            content: x.html
          }), {
            info: O,
            files: z
          };
        }
        if (x.runtime === "hmng" && t.controller.storage?.appReadPackage) {
          const z = await t.controller.storage.appReadPackage(x.id);
          if (z) {
            const L = await Jr(new Uint8Array(await z.arrayBuffer())), R = [];
            for (const [ne, se] of Object.entries(L.files)) {
              const C = ne.replace(/^app\//, ""), ue = u(C);
              R.push(ue === "text" ? {
                name: C,
                kind: ue,
                content: f(se)
              } : {
                name: C,
                kind: ue
              });
            }
            return {
              info: O,
              files: R
            };
          }
        }
        const N = l[x.id];
        if (N) {
          const z = await fetch(`./assets/apps/${N}/index.html?v=${encodeURIComponent(t.controller.version)}`, { cache: "no-cache" });
          if (!z.ok) return {
            info: O,
            files: []
          };
          const L = [{
            name: "index.html",
            kind: "text",
            content: await z.text()
          }], R = x.icon || x.iconFallback || "";
          if (R && !/^data:/i.test(R)) {
            const ne = R.split("/").slice(-2).join("/");
            L.push({
              name: ne,
              kind: "image",
              url: R
            });
          }
          return {
            info: O,
            files: L
          };
        }
        return {
          info: O,
          files: []
        };
      } catch (N) {
        return console.warn("[HummingOS App Studio] Could not read app files", y, N), {
          info: O,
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
      const O = t.controller.windows.find((N) => N.appId === y && N.id !== t.win.id);
      O && t.controller.closeWindow(O.id), await t.controller.installer.uninstall(y), await t.controller.refreshApps();
    },
    openApp(y) {
      t.controller.openApp(y);
    },
    async installHmng(y, x) {
      return t.controller.promptInstallHmng(y, x);
    },
    exportFile(y, x, O) {
      t.controller.downloadBytes(y, x, O);
    },
    createPreview: m,
    showToast(y) {
      t.controller.showToast(y);
    }
  };
  ir(async () => {
    try {
      const y = await q0("studio", t.controller.version);
      if (o) return;
      if (typeof y.mountAppStudio != "function") throw new Error("The App Studio module did not load correctly.");
      s = y.mountAppStudio(r, h), P(n, !1);
    } catch (y) {
      if (o) return;
      P(n, !1), P(i, y instanceof Error ? y.message : String(y), !0), console.error("[HummingOS] App Studio could not load", y);
    }
  }), Sn(() => {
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
  var v = Y0(), g = T(v);
  We(g, (y) => r = y, () => r);
  var w = k(g, 2), b = (y) => {
    var x = V0();
    j(y, x);
  };
  me(w, (y) => {
    p(n) && !p(i) && y(b);
  });
  var _ = k(w, 2), S = (y) => {
    var x = J0(), O = k(T(x), 2), N = W(O, !0), z = k(O, 2);
    A(x), K(() => F(N, p(i))), D("click", z, () => t.controller.closeWindow(t.win.id)), j(y, x);
  };
  me(_, (y) => {
    p(i) && y(S);
  }), A(v), j(e, v), Fe();
}
it(["click"]);
var X0 = /* @__PURE__ */ q('<div class="hmng-overlay" role="status"> </div>'), Q0 = /* @__PURE__ */ q('<div class="hmng-error" role="alert"><b> </b> <p> </p> <button type="button">Close window</button></div>'), ek = /* @__PURE__ */ q('<div class="hmng-app-wrap"><div class="hmng-host"></div> <!> <!></div>');
function tk(e, t) {
  je(t, !0);
  let r, n = /* @__PURE__ */ Y(""), i = /* @__PURE__ */ Y(!0), s = null, o = !1;
  const a = /* @__PURE__ */ Ee(() => t.app.grantedPermissions || []);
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
        s = await G0({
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
  }), Sn(() => {
    o = !0;
    try {
      s?.dispose();
    } catch {
    }
    s = null;
  });
  var l = ek(), c = T(l);
  We(c, (h) => r = h, () => r);
  var u = k(c, 2), f = (h) => {
    var v = X0(), g = W(v);
    K(() => F(g, `Starting ${t.app.name ?? ""}…`)), j(h, v);
  };
  me(u, (h) => {
    p(i) && !p(n) && h(f);
  });
  var d = k(u, 2), m = (h) => {
    var v = Q0(), g = T(v), w = W(g), b = k(g, 2), _ = W(b, !0), S = k(b, 2);
    A(v), K(() => {
      F(w, `${t.app.name ?? ""} could not start`), F(_, p(n));
    }), D("click", S, () => t.controller.closeWindow(t.win.id)), j(h, v);
  };
  me(d, (h) => {
    p(n) && h(m);
  }), A(l), K(() => ce(c, "data-hmng-host", t.app.id)), j(e, l), Fe();
}
it(["click"]);
var rk = /* @__PURE__ */ q('<div class="os-app-missing">This application is not available.</div>');
function nk(e, t) {
  je(t, !0);
  let r = di(t, "controller", 7), n = /* @__PURE__ */ Y(0);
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
      Ay(S, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, h = (S) => {
      zy(S, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    }, v = (S) => {
      Dy(S, {});
    }, g = (S) => {
      var y = qr(), x = It(y);
      tp(x, () => t.win.id, (O) => {
        Jy(O, { get api() {
          return i;
        } });
      }), j(S, y);
    }, w = (S) => {
      d0(S, { get controller() {
        return r();
      } });
    }, b = (S) => {
      p0(S, { get controller() {
        return r();
      } });
    }, _ = (S) => {
      K0(S, {
        get controller() {
          return r();
        },
        get win() {
          return t.win;
        }
      });
    };
    me(d, (S) => {
      t.app.component === "browser" ? S(m) : t.app.component === "files" ? S(h, 1) : t.app.component === "calculator" ? S(v, 2) : t.app.component === "console" ? S(g, 3) : t.app.component === "settings" ? S(w, 4) : t.app.component === "about" ? S(b, 5) : t.app.component === "studio" && S(_, 6);
    }), j(u, f);
  }, l = (u) => {
    tk(u, {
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
    var f = rk();
    j(u, f);
  };
  me(o, (u) => {
    t.app?.runtime === "builtin" ? u(a) : t.app ? u(l, 1) : u(c, -1);
  }), j(e, s), Fe();
}
var ik = /* @__PURE__ */ q('<span class="os-window-app-icon"><!></span>'), sk = /* @__PURE__ */ q('<section role="dialog"><header class="os-window-titlebar"><div class="os-window-caption"><!> <strong> </strong></div> <div class="os-window-controls"><button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"></path></svg></button> <button type="button" data-window-action="maximize"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"></rect></svg></button> <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"></path></svg></button></div></header> <div class="os-window-body"><!></div></section>');
function ok(e, t) {
  je(t, !0);
  const r = /* @__PURE__ */ Ee(() => t.controller.appFor(t.win.appId));
  let n, i = /* @__PURE__ */ Y(!1), s = null, o = {
    width: t.win.width,
    height: t.win.height
  };
  function a(O) {
    if (O.button !== 0 || t.win.maximized) return;
    const N = O.target;
    if (N.closest("button") || N.closest(".humming-browser-tab") || N.closest(".humming-browser-tabbar")) return;
    t.controller.focusWindow(t.win.id);
    const z = O.currentTarget, L = {
      x: O.clientX,
      y: O.clientY,
      left: t.win.left,
      top: t.win.top
    };
    P(i, !0);
    try {
      z.setPointerCapture(O.pointerId);
    } catch {
    }
    const R = (se) => {
      se.pointerId === O.pointerId && t.controller.moveWindow(t.win.id, L.left + se.clientX - L.x, L.top + se.clientY - L.y);
    }, ne = (se) => {
      se.pointerId === O.pointerId && (P(i, !1), z.removeEventListener("pointermove", R), z.removeEventListener("pointerup", ne), z.removeEventListener("pointercancel", ne));
    };
    z.addEventListener("pointermove", R), z.addEventListener("pointerup", ne), z.addEventListener("pointercancel", ne);
  }
  function l() {
    typeof ResizeObserver > "u" || !n || (s = new ResizeObserver(() => {
      if (!n || t.win.maximized) return;
      const O = n.getBoundingClientRect(), N = Math.round(O.width), z = Math.round(O.height);
      Math.abs(N - t.win.width) < 2 && Math.abs(z - t.win.height) < 2 || N === o.width && z === o.height || (o = {
        width: N,
        height: z
      }, t.controller.resizeWindow(t.win.id, N, z));
    }), s.observe(n));
  }
  Ir(() => {
    n && !s && l();
  }), Sn(() => {
    s?.disconnect(), s = null;
  });
  var c = sk();
  let u;
  var f = T(c), d = T(f), m = T(d), h = (O) => {
    var N = ik(), z = T(N);
    wn(z, { get app() {
      return p(r);
    } }), A(N), K(() => ce(N, "data-app-icon", t.win.appId)), j(O, N);
  };
  me(m, (O) => {
    p(r) && O(h);
  });
  var v = k(m, 2), g = W(v, !0);
  A(d);
  var w = k(d, 2), b = T(w), _ = k(b, 2), S = k(_, 2);
  A(w), A(f);
  var y = k(f, 2), x = T(y);
  nk(x, {
    get controller() {
      return t.controller;
    },
    get win() {
      return t.win;
    },
    get app() {
      return p(r);
    }
  }), A(y), A(c), We(c, (O) => n = O, () => n), K((O) => {
    u = Ye(c, 1, "os-window", null, u, {
      maximized: t.win.maximized,
      minimized: t.win.minimized,
      dragging: p(i)
    }), ce(c, "data-app", t.win.appId), ce(c, "data-window", t.win.id), ce(c, "aria-label", t.win.title), kn(c, O), F(g, t.win.title), ce(_, "title", t.win.maximized ? "Restore" : "Maximize"), ce(_, "aria-label", t.win.maximized ? "Restore" : "Maximize"), ce(y, "id", `body-${t.win.id}`);
  }, [() => `left:${t.win.left}px;top:${t.win.top}px;width:${t.win.width}px;height:${t.win.height}px;z-index:${t.win.z};min-width:${Math.max(290, p(r)?.window.minWidth || 0)}px;min-height:${Math.max(210, p(r)?.window.minHeight || 0)}px`]), D("pointerdown", c, () => t.controller.focusWindow(t.win.id)), D("pointerdown", f, a), D("dblclick", f, (O) => {
    O.target.closest("button,.humming-browser-tab,.humming-browser-tabbar") || t.controller.toggleMaximize(t.win.id);
  }), D("click", b, (O) => {
    O.stopPropagation(), t.controller.minimizeWindow(t.win.id);
  }), D("click", _, (O) => {
    O.stopPropagation(), t.controller.toggleMaximize(t.win.id);
  }), D("click", S, (O) => {
    O.stopPropagation(), t.controller.closeWindow(t.win.id);
  }), j(e, c), Fe();
}
it([
  "pointerdown",
  "dblclick",
  "click"
]);
var ak = /* @__PURE__ */ q('<img alt=""/>'), lk = /* @__PURE__ */ q('<button type="button"><span> </span><b> </b></button>'), ck = /* @__PURE__ */ q('<button class="os-launch-item" type="button"><span class="os-app-icon"><!></span> <b> </b> <small> </small></button>'), uk = /* @__PURE__ */ q('<p class="os-no-results"> </p>'), fk = /* @__PURE__ */ q('<section class="os-launcher" id="os-launcher" role="dialog" aria-label="Applications"><div class="os-menu-header"><button class="os-launch-user" id="os-user-button" type="button"><span class="os-user-avatar" id="os-user-avatar"><!></span> <span id="os-user-name"> </span> <small class="os-user-action" id="os-user-action"> </small></button> <label class="os-launch-search"><span>⌕</span> <input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"/></label> <button class="os-menu-close" type="button" aria-label="Close">×</button></div> <div class="os-menu-content"><aside class="os-launch-categories" id="os-launch-categories"></aside> <div class="os-launch-main"><div class="os-launch-section-heading" id="os-launch-section-heading"> </div> <div class="os-launch-grid" id="os-launch-grid"><!></div></div></div> <div class="os-launch-footer"><span>Applications</span> <div class="os-launch-footer-actions"><button type="button" data-action="logout" class="os-logout-button" title="Lock HummingOS and return to the login screen">Log out / Lock screen</button> <button type="button" data-action="startup">Return to startup</button></div></div></section>');
function dk(e, t) {
  je(t, !0);
  let r = di(t, "controller", 7), n, i;
  const s = /* @__PURE__ */ Ee(() => {
    const X = r().launcherQuery.trim().toLowerCase();
    return r().apps.filter((le) => X ? `${le.name} ${le.description} ${le.category}`.toLowerCase().includes(X) : r().launcherCategory === "Favorites" ? le.favorite : r().launcherCategory === "All Applications" || le.category === r().launcherCategory);
  }), o = /* @__PURE__ */ Ee(() => r().launcherQuery.trim() ? "Search Results" : r().launcherCategory);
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
  var c = fk(), u = T(c), f = T(u), d = T(f), m = T(d), h = (X) => {
    var le = ak();
    K(() => ce(le, "src", r().avatar)), j(X, le);
  }, v = (X) => {
    var le = nn();
    K((E) => F(le, E), [() => (r().displayName || "H").charAt(0).toUpperCase()]), j(X, le);
  };
  me(m, (X) => {
    r().avatar ? X(h) : X(v, -1);
  }), A(d);
  var g = k(d, 2), w = W(g, !0), b = k(g, 2), _ = W(b, !0);
  A(f);
  var S = k(f, 2), y = k(T(S), 2);
  wt(y), We(y, (X) => n = X, () => n), A(S);
  var x = k(S, 2);
  A(u);
  var O = k(u, 2), N = T(O);
  Qe(N, 21, () => cy, (X) => X.id, (X, le) => {
    var E = lk();
    let U;
    var ee = T(E), J = W(ee, !0), he = k(ee), Ie = W(he, !0);
    A(E), K((Me) => {
      ce(E, "data-launch-category", p(le).id), U = Ye(E, 1, "", null, U, { active: Me }), F(J, p(le).icon), F(Ie, p(le).label);
    }, [() => !r().launcherQuery.trim() && r().launcherCategory === p(le).id]), D("click", E, () => l(p(le).id)), j(X, E);
  }), A(N);
  var z = k(N, 2), L = T(z), R = W(L, !0), ne = k(L, 2), se = T(ne), C = (X) => {
    var le = qr(), E = It(le);
    Qe(E, 17, () => p(s), (U) => U.id, (U, ee) => {
      var J = ck(), he = T(J), Ie = T(he);
      wn(Ie, { get app() {
        return p(ee);
      } }), A(he);
      var Me = k(he, 2), tt = W(Me, !0), B = k(Me, 2), re = W(B, !0);
      A(J), K(() => {
        ce(J, "data-launch-app", p(ee).id), ce(he, "data-app-icon", p(ee).id), F(tt, p(ee).name), F(re, p(ee).description);
      }), D("click", J, () => r().openApp(p(ee).id)), j(U, J);
    }), j(X, le);
  }, ue = (X) => {
    var le = uk(), E = W(le, !0);
    K((U) => F(E, U), [() => r().launcherQuery.trim() ? "No applications match your search." : "No applications in this category yet."]), j(X, le);
  };
  me(se, (X) => {
    p(s).length ? X(C) : X(ue, -1);
  }), A(ne), A(z), A(O);
  var ie = k(O, 2), de = k(T(ie), 2), Se = T(de), be = k(Se, 2);
  A(de), A(ie), A(c), We(c, (X) => i = X, () => i), K(() => {
    ce(f, "title", r().activeAccount ? "Signed in as " + r().activeAccount.name + ". Click to open the sign-in screen." : "Open the sign-in screen to sign in."), F(w, r().displayName), F(_, r().activeAccount ? "Switch" : "Sign in"), F(R, p(o));
  }), D("click", f, () => r().switchAccount()), hn(y, () => r().launcherQuery, (X) => r().launcherQuery = X), D("click", x, () => r().toggleLauncher(!1)), D("click", Se, () => r().logout()), D("click", be, () => r().returnToStartup()), j(e, c), Fe();
}
it(["click"]);
var hk = /* @__PURE__ */ q('<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings"><div class="os-panel-heading"><strong>Quick settings</strong> <small> </small></div> <div class="os-quick-grid"><button type="button"><span>◐</span><b>Appearance</b><small>Change theme</small></button> <button type="button"><span>▧</span><b>Wallpaper</b><small>Desktop background</small></button> <button type="button"><span>◎</span><b>Browser</b><small>Open a window</small></button> <button type="button"><span>⚙</span><b>Settings</b><small>Desktop settings</small></button></div> <div class="os-panel-foot"><span>JavaScript desktop</span><span>Browser environment</span></div></section>');
function pk(e, t) {
  je(t, !0);
  var r = hk(), n = T(r), i = k(T(n), 2), s = W(i, !0);
  A(n);
  var o = k(n, 2), a = T(o), l = k(a, 2), c = k(l, 2), u = k(c, 2);
  A(o), yt(2), A(r), K(() => F(s, t.controller.clock.date)), D("click", a, () => t.controller.toggleTheme()), D("click", l, () => t.controller.openApp("settings")), D("click", c, () => t.controller.openApp("browser")), D("click", u, () => t.controller.openApp("settings")), j(e, r), Fe();
}
it(["click"]);
var vk = /* @__PURE__ */ q('<section class="os-context-menu" id="os-context" role="menu"><button type="button" role="menuitem">Arrange icons to top</button> <button type="button" role="menuitem">Arrange icons to left</button> <button type="button" role="menuitem">Arrange icons to right</button> <div class="os-context-divider"></div> <button type="button" role="menuitem">Change wallpaper</button> <button type="button" role="menuitem">Refresh desktop</button></section>');
function mk(e, t) {
  je(t, !0);
  let r, n = /* @__PURE__ */ Y(0), i = /* @__PURE__ */ Y(0);
  function s(d) {
    const m = t.controller.desktopApps.map((h) => h.id);
    t.controller.saveIconPositions(Ef(m, d)), t.controller.closePanels();
  }
  ir(() => {
    const d = Ca(), m = r?.offsetWidth || 200, h = r?.offsetHeight || 190;
    P(n, Math.round(Math.max(6, Math.min(t.controller.contextMenu.x, d.width - m - 6))), !0), P(i, Math.round(Math.max(6, Math.min(t.controller.contextMenu.y, d.height - h - 6))), !0);
  });
  var o = vk(), a = T(o), l = k(a, 2), c = k(l, 2), u = k(c, 4), f = k(u, 2);
  A(o), We(o, (d) => r = d, () => r), K(() => kn(o, `left:${p(n)}px;top:${p(i)}px`)), D("click", a, () => s("top")), D("click", l, () => s("left")), D("click", c, () => s("right")), D("click", u, () => {
    t.controller.closePanels(), t.controller.openApp("settings");
  }), D("click", f, () => {
    t.controller.closePanels(), t.controller.showToast("Desktop refreshed");
  }), j(e, o), Fe();
}
it(["click"]);
var gk = /* @__PURE__ */ q('<button type="button"><span class="os-pinned-icon"><!></span></button>'), wk = /* @__PURE__ */ q('<span class="os-task-icon"><!></span>'), _k = /* @__PURE__ */ q('<button type="button"><!> <small> </small></button>'), bk = /* @__PURE__ */ q('<nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" type="button" aria-label="Applications"><img src="./assets/humming.png" alt=""/></button> <span class="os-task-separator"></span> <div class="os-pinned-apps"></div> <span class="os-task-separator"></span> <div class="os-running-apps" id="os-running-apps"></div> <div class="os-tray"><button type="button" title="Quick settings">⌃</button> <button type="button" class="os-tray-clock"><strong> </strong> <small> </small></button></div></nav>');
function yk(e, t) {
  je(t, !0);
  var r = bk(), n = T(r), i = k(n, 4);
  Qe(i, 21, () => t.controller.pinnedApps, (m) => m.id, (m, h) => {
    var v = gk(), g = T(v), w = T(g);
    wn(w, { get app() {
      return p(h);
    } }), A(g), A(v), K(() => {
      ce(v, "data-open-app", p(h).id), ce(v, "title", p(h).name), ce(v, "aria-label", p(h).name), ce(g, "data-app-icon", p(h).id);
    }), D("click", v, () => t.controller.openApp(p(h).id)), j(m, v);
  }), A(i);
  var s = k(i, 4);
  Qe(s, 21, () => t.controller.windows, (m) => m.id, (m, h) => {
    const v = /* @__PURE__ */ Ee(() => t.controller.appFor(p(h).appId));
    var g = _k();
    let w;
    var b = T(g), _ = (x) => {
      var O = wk(), N = T(O);
      wn(N, { get app() {
        return p(v);
      } }), A(O), K(() => ce(O, "data-app-icon", p(h).appId)), j(x, O);
    };
    me(b, (x) => {
      p(v) && x(_);
    });
    var S = k(b, 2), y = W(S, !0);
    A(g), K(() => {
      w = Ye(g, 1, "os-running-item", null, w, {
        active: p(h).id === t.controller.focusedId,
        minimized: p(h).minimized
      }), ce(g, "data-task-window", p(h).id), ce(g, "title", p(h).title), F(y, p(h).title);
    }), D("click", g, () => t.controller.toggleTaskbarWindow(p(h).id)), j(m, g);
  }), A(s);
  var o = k(s, 2), a = T(o), l = k(a, 2), c = T(l), u = W(c, !0), f = k(c, 2), d = W(f, !0);
  A(l), A(o), A(r), K(() => {
    F(u, t.controller.clock.time), F(d, t.controller.clock.date);
  }), D("click", n, () => t.controller.toggleLauncher()), D("click", a, () => t.controller.toggleQuick()), D("click", l, () => t.controller.toggleQuick()), j(e, r), Fe();
}
it(["click"]);
var io = /* @__PURE__ */ q('<img alt=""/>'), kk = /* @__PURE__ */ q('<button type="button"><span class="os-lock-account-avatar"><!></span> <b> </b></button>'), Sk = /* @__PURE__ */ q('<div class="os-lock-accounts" aria-label="Saved accounts"><!> <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name"><span class="os-lock-account-avatar">＋</span> <b>Other user</b></button></div>'), Ak = /* @__PURE__ */ q('<p class="os-lock-error" id="os-lock-error" role="alert"> </p>'), xk = /* @__PURE__ */ q('<!> <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true"><!></div> <h1 id="os-lock-title"> </h1> <p class="os-lock-subtitle" id="os-lock-subtitle"> </p> <form class="os-lock-form" id="os-lock-form" autocomplete="off"><label class="os-lock-field"><span>User name</span> <input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"/></label> <label class="os-lock-field"><span>Password <small>optional</small></span> <input id="os-lock-password" type="password" maxlength="80" autocomplete="off"/></label> <!> <p class="os-lock-note">This profile stays in this browser. HummingOS does not check the password.</p> <div class="os-lock-actions"><button type="button" class="os-lock-skip" data-lock-action="skip">Skip</button> <button type="submit" class="os-lock-submit"> </button></div></form>', 1), Ek = /* @__PURE__ */ q('<div class="os-lock-ask" id="os-lock-ask"><div class="os-lock-avatar" id="os-lock-ask-avatar" aria-hidden="true"><!></div> <h2>Add a login screen when HummingOS opens?</h2> <p>Show this sign-in screen each time you open the HummingOS website. You can change this later in Settings.</p> <div class="os-lock-actions"><button type="button" class="os-lock-skip" data-lock-action="no-login">Not now</button> <button type="button" class="os-lock-submit" data-lock-action="use-login">Use login screen</button></div></div>'), Tk = /* @__PURE__ */ q('<section class="os-lock" id="os-lock" aria-label="Sign in"><div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""/><span>HummingOS</span></div> <div class="os-lock-clock"><strong> </strong><span> </span></div> <div class="os-lock-panel"><!></div></section>');
function Ok(e, t) {
  je(t, !0);
  let r = di(t, "controller", 7), n = /* @__PURE__ */ Y(ze(r().activeAccount?.name || r().prefs.userName || "")), i = /* @__PURE__ */ Y(""), s;
  const o = /* @__PURE__ */ Ee(() => r().lock.reason), a = /* @__PURE__ */ Ee(() => r().activeAccount), l = /* @__PURE__ */ Ee(() => r().accounts.find((N) => N.name.toLowerCase() === p(n).trim().toLowerCase()) || null), c = /* @__PURE__ */ Ee(() => p(l) || (p(n).trim() ? null : p(a))), u = /* @__PURE__ */ Ee(() => p(o) === "startup" && p(a) || p(o) === "lock" && p(a) ? "Welcome back, " + p(a).name : "Sign in to HummingOS"), f = /* @__PURE__ */ Ee(() => p(o) === "startup" ? "Sign in to open the desktop. You can also choose Skip." : p(o) === "lock" ? "The desktop is locked. Sign in, or choose Skip to continue." : "Sign in with a local profile. Signing in is optional.");
  async function d(N) {
    if (N.preventDefault(), r().lock.busy) return;
    const z = p(n).replace(/\s+/g, " ").trim();
    if (!z) {
      r().lock.error = "Enter a user name, or choose Skip.", s?.focus({ preventScroll: !0 });
      return;
    }
    const L = r().accounts.find((R) => R.name.toLowerCase() === z.toLowerCase());
    L ? await r().signInAccount(L.id) : await r().signIn(z), P(i, "");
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
  var h = Tk(), v = k(T(h), 2), g = T(v), w = W(g, !0), b = k(g), _ = W(b, !0);
  A(v);
  var S = k(v, 2), y = T(S), x = (N) => {
    var z = xk(), L = It(z), R = (te) => {
      var we = Sk(), Te = T(we);
      Qe(Te, 17, () => r().accounts, (Ze) => Ze.id, (Ze, Ne) => {
        var Ke = kk();
        let I;
        var G = T(Ke), pe = T(G), qe = (Ve) => {
          var pt = io();
          K(() => ce(pt, "src", p(Ne).avatar)), j(Ve, pt);
        }, dt = (Ve) => {
          var pt = nn();
          K((tn) => F(pt, tn), [() => Rn(p(Ne).name)]), j(Ve, pt);
        };
        me(pe, (Ve) => {
          p(Ne).avatar ? Ve(qe) : Ve(dt, -1);
        }), A(G);
        var kt = k(G, 2), ht = W(kt, !0);
        A(Ke), K(() => {
          I = Ye(Ke, 1, "os-lock-account", null, I, { selected: p(Ne).id === r().activeAccountId }), ce(Ke, "title", "Sign in as " + p(Ne).name), F(ht, p(Ne).name);
        }), D("click", Ke, () => r().signInAccount(p(Ne).id)), j(Ze, Ke);
      });
      var st = k(Te, 2);
      A(we), D("click", st, m), j(te, we);
    };
    me(L, (te) => {
      r().accounts.length && te(R);
    });
    var ne = k(L, 2), se = T(ne), C = (te) => {
      var we = io();
      K(() => ce(we, "src", p(c).avatar)), j(te, we);
    }, ue = (te) => {
      var we = nn();
      K((Te) => F(we, Te), [() => Rn(p(c).name)]), j(te, we);
    }, ie = (te) => {
      var we = nn();
      K((Te) => F(we, Te), [() => Rn(p(n))]), j(te, we);
    };
    me(se, (te) => {
      p(c)?.avatar ? te(C) : p(c) ? te(ue, 1) : te(ie, -1);
    }), A(ne);
    var de = k(ne, 2), Se = W(de, !0), be = k(de, 2), X = W(be, !0), le = k(be, 2), E = T(le), U = k(T(E), 2);
    wt(U), We(U, (te) => s = te, () => s), A(E);
    var ee = k(E, 2), J = k(T(ee), 2);
    wt(J), A(ee);
    var he = k(ee, 2), Ie = (te) => {
      var we = Ak(), Te = W(we, !0);
      K(() => F(Te, r().lock.error)), j(te, we);
    };
    me(he, (te) => {
      r().lock.error && te(Ie);
    });
    var Me = k(he, 4), tt = T(Me), B = k(tt, 2), re = W(B, !0);
    A(Me), A(le), K(() => {
      F(Se, p(u)), F(X, p(f)), U.disabled = r().lock.busy, J.disabled = r().lock.busy, B.disabled = r().lock.busy, F(re, r().lock.busy ? "Signing in…" : "Sign in");
    }), dn("submit", le, d), hn(U, () => p(n), (te) => P(n, te)), hn(J, () => p(i), (te) => P(i, te)), D("click", tt, () => r().skipLock()), j(N, z);
  }, O = (N) => {
    var z = Ek(), L = T(z), R = T(L), ne = (de) => {
      var Se = io();
      K(() => ce(Se, "src", p(a).avatar)), j(de, Se);
    }, se = (de) => {
      var Se = nn();
      K((be) => F(Se, be), [() => Rn(p(a)?.name || p(n))]), j(de, Se);
    };
    me(R, (de) => {
      p(a)?.avatar ? de(ne) : de(se, -1);
    }), A(L);
    var C = k(L, 6), ue = T(C), ie = k(ue, 2);
    A(C), A(z), D("click", ue, () => r().finishSignInAsk(!1)), D("click", ie, () => r().finishSignInAsk(!0)), j(N, z);
  };
  me(y, (N) => {
    r().lock.ask ? N(O, -1) : N(x);
  }), A(S), A(h), K(() => {
    F(w, r().clock.time), F(_, r().clock.date);
  }), j(e, h), Fe();
}
it(["click"]);
var Ik = /* @__PURE__ */ q("<span> </span>"), Pk = /* @__PURE__ */ q('<div role="status"><div class="os-notification-copy"><b> </b> <!></div> <button type="button" aria-label="Dismiss notification">×</button></div>'), Mk = /* @__PURE__ */ q('<label class="os-permission-row"><input type="checkbox"/> <span><b> </b> <small> </small></span></label>'), Nk = /* @__PURE__ */ q('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions"><h2> </h2> <p class="os-dialog-sub"> </p> <dl class="os-dialog-meta"><div><dt>Version</dt><dd> </dd></div> <div><dt>Package size</dt><dd> </dd></div> <div><dt>Publisher</dt><dd> </dd></div> <div><dt>Signature</dt><dd> </dd></div></dl> <div class="os-permission-list"><strong>Permissions</strong> <!></div> <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button" class="os-dialog-primary"> </button></div></section></div>'), zk = /* @__PURE__ */ q('<div class="os-dialog-scrim" role="presentation"><section class="os-dialog os-dialog-small" role="dialog" aria-modal="true"><h2> </h2> <p class="os-dialog-sub"> </p> <div class="os-dialog-actions"><button type="button" class="os-dialog-cancel">Cancel</button> <button type="button"> </button></div></section></div>'), $k = /* @__PURE__ */ q('<div class="os-notifications" aria-live="polite"></div> <!> <!>', 1);
function Ck(e, t) {
  je(t, !0);
  function r(c) {
    return !Number.isFinite(c) || c <= 0 ? "0 KB" : c < 1048576 ? Math.max(1, Math.round(c / 1024)) + " KB" : (c / 1048576).toFixed(2) + " MB";
  }
  var n = $k(), i = It(n);
  Qe(i, 21, () => t.controller.notifications, (c) => c.id, (c, u) => {
    var f = Pk();
    let d;
    var m = T(f), h = T(m), v = W(h, !0), g = k(h, 2), w = (_) => {
      var S = Ik(), y = W(S, !0);
      K(() => F(y, p(u).body)), j(_, S);
    };
    me(g, (_) => {
      p(u).body && _(w);
    }), A(m);
    var b = k(m, 2);
    A(f), K(() => {
      d = Ye(f, 1, "os-notification", null, d, {
        success: p(u).tone === "success",
        error: p(u).tone === "error"
      }), F(v, p(u).title);
    }), D("click", b, () => t.controller.dismissNotification(p(u).id)), j(c, f);
  }), A(i);
  var s = k(i, 2), o = (c) => {
    const u = /* @__PURE__ */ Ee(() => t.controller.installPrompt);
    var f = Nk(), d = T(f), m = T(d), h = W(m), v = k(m, 2), g = W(v, !0), w = k(v, 2), b = T(w), _ = k(T(b)), S = W(_);
    A(b);
    var y = k(b, 2), x = k(T(y)), O = W(x, !0);
    A(y);
    var N = k(y, 2), z = k(T(N)), L = W(z, !0);
    A(N);
    var R = k(N, 2), ne = k(T(R)), se = W(ne, !0);
    A(R), A(w);
    var C = k(w, 2), ue = k(T(C), 2);
    Qe(ue, 16, () => p(u).requested, (X) => X, (X, le) => {
      const E = /* @__PURE__ */ Ee(() => Lo(le)), U = /* @__PURE__ */ Ee(() => p(u).updating && (p(u).inspection.existing?.grantedPermissions || []).includes(le));
      var ee = Mk(), J = T(ee);
      wt(J);
      var he = k(J, 2), Ie = T(he), Me = W(Ie, !0), tt = k(Ie, 2), B = W(tt);
      A(he), A(ee), K((re) => {
        rn(J, re), J.disabled = p(U), F(Me, p(E)?.title || le), F(B, `${(p(E)?.description || "Access to this part of HummingOS.") ?? ""}${p(U) ? " Already granted." : ""}`);
      }, [() => p(u).selected.includes(le) || p(U)]), D("change", J, () => t.controller.toggleInstallPermission(le)), j(X, ee);
    }), A(C);
    var ie = k(C, 4), de = T(ie), Se = k(de, 2), be = W(Se, !0);
    A(ie), A(d), A(f), K((X) => {
      F(h, `${p(u).updating ? "Update " : "Install "}${p(u).manifest.name ?? ""}?`), F(g, p(u).manifest.description || "This application asks for permission before it can use part of HummingOS."), F(S, `${p(u).updating && p(u).inspection.existing ? p(u).inspection.existing.version + " → " : ""}${p(u).manifest.version ?? ""}`), F(O, X), F(L, p(u).manifest.author || p(u).inspection.publisher || "Not stated"), F(se, p(u).inspection.signed && p(u).inspection.signatureValid ? "Signed and verified" : "Not signed"), F(be, p(u).updating ? "Update" : "Install");
    }, [() => r(p(u).bytes.byteLength)]), D("click", de, () => t.controller.cancelInstallPrompt()), D("click", Se, () => t.controller.confirmInstallPrompt()), j(c, f);
  };
  me(s, (c) => {
    t.controller.installPrompt && c(o);
  });
  var a = k(s, 2), l = (c) => {
    const u = /* @__PURE__ */ Ee(() => t.controller.confirmPrompt);
    var f = zk(), d = T(f), m = T(d), h = W(m, !0), v = k(m, 2), g = W(v, !0), w = k(v, 2), b = T(w), _ = k(b, 2);
    let S;
    var y = W(_, !0);
    A(w), A(d), A(f), K(() => {
      ce(d, "aria-label", p(u).title), F(h, p(u).title), F(g, p(u).message), S = Ye(_, 1, "os-dialog-primary", null, S, { danger: p(u).danger }), F(y, p(u).confirmLabel);
    }), D("click", b, () => t.controller.resolveConfirm(!1)), D("click", _, () => t.controller.resolveConfirm(!0)), j(c, f);
  };
  me(a, (c) => {
    t.controller.confirmPrompt && c(l);
  }), j(e, n), Fe();
}
it(["click", "change"]);
var Dk = /* @__PURE__ */ q('<section><div class="os-wallpaper"></div> <!> <div class="os-workspace" id="os-workspace"><!> <div class="os-window-layer" id="os-window-layer"></div> <!> <!> <!></div> <!> <!> <!> <div id="os-toast" role="status"> </div></section>');
function Lk(e, t) {
  je(t, !0);
  let r = di(t, "controller", 7);
  xp(r());
  let n, i, s = /* @__PURE__ */ Y(!1), o = !1, a = null;
  const l = /* @__PURE__ */ Ee(() => za(r().prefs.wallpaper).id);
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
    const ee = i.getBoundingClientRect();
    r().openContextMenu(Math.max(6, E.clientX - ee.left), Math.max(6, E.clientY - ee.top));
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
    const ee = Qs(E.id);
    if (!ee) return;
    const J = String(U.key || "").toLowerCase(), he = U.ctrlKey || U.metaKey;
    if (he && (J === "t" || J === "n")) {
      J === "t" && U.shiftKey ? ee.reopenTab() : ee.newTab();
      return;
    }
    if (he && J === "w") {
      ee.closeTab();
      return;
    }
    if (he && J === "l") {
      ee.focusAddress();
      return;
    }
    if (he && J === "d") {
      ee.bookmark();
      return;
    }
    if (he && J === "h") {
      ee.history();
      return;
    }
    if (he && J === "r") {
      ee.reload();
      return;
    }
    if (he && J === "tab") {
      ee.cycle(U.shiftKey ? -1 : 1);
      return;
    }
    if (U.key === "F5") {
      ee.reload();
      return;
    }
    if (U.altKey && U.key === "ArrowLeft") {
      ee.back();
      return;
    }
    if (U.altKey && U.key === "ArrowRight") {
      ee.forward();
      return;
    }
  }
  function h(E, U) {
    a && clearInterval(a);
    let ee = 0;
    a = setInterval(() => {
      ee += 1;
      const J = Qs(E);
      J ? (a && clearInterval(a), a = null, U ? J.reopenTab() : J.newTab()) : ee > 100 && (a && clearInterval(a), a = null);
    }, 100);
  }
  function v(E = !1) {
    const U = r().windows.find((J) => J.appId === "browser");
    if (U) {
      r().focusWindow(U.id);
      const J = Qs(U.id);
      if (J) {
        E ? J.reopenTab() : J.newTab();
        return;
      }
      h(U.id, E);
      return;
    }
    r().openApp("browser");
    const ee = r().windows.find((J) => J.appId === "browser");
    ee && h(ee.id, E);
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
    const U = r().focusedWindow, ee = E.ctrlKey || E.metaKey, J = String(E.key || "").toLowerCase(), he = J === "t" || E.code === "KeyT";
    if (E.ctrlKey && E.altKey && he && !E.metaKey) {
      E.preventDefault(), E.stopPropagation(), E.stopImmediatePropagation(), r().openApp("console");
      return;
    }
    if (ee && he && !E.altKey) {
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
    ]), Me = E.shiftKey && [
      "i",
      "j",
      "c"
    ].includes(J);
    if (ee && (Ie.has(J) || Me)) {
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
  var _ = Dk();
  let S;
  var y = k(T(_), 2);
  gy(y, { get controller() {
    return r();
  } });
  var x = k(y, 2), O = T(x);
  ky(O, { get controller() {
    return r();
  } });
  var N = k(O, 2);
  Qe(N, 21, () => r().windows, (E) => E.id, (E, U) => {
    ok(E, {
      get controller() {
        return r();
      },
      get win() {
        return p(U);
      }
    });
  }), A(N);
  var z = k(N, 2), L = (E) => {
    dk(E, { get controller() {
      return r();
    } });
  };
  me(z, (E) => {
    r().launcherOpen && E(L);
  });
  var R = k(z, 2), ne = (E) => {
    pk(E, { get controller() {
      return r();
    } });
  };
  me(R, (E) => {
    r().quickOpen && E(ne);
  });
  var se = k(R, 2), C = (E) => {
    mk(E, { get controller() {
      return r();
    } });
  };
  me(se, (E) => {
    r().contextMenu.open && E(C);
  }), A(x), We(x, (E) => i = E, () => i);
  var ue = k(x, 2);
  yk(ue, { get controller() {
    return r();
  } });
  var ie = k(ue, 2), de = (E) => {
    Ok(E, { get controller() {
      return r();
    } });
  };
  me(ie, (E) => {
    r().lock.visible && E(de);
  });
  var Se = k(ie, 2);
  Ck(Se, { get controller() {
    return r();
  } });
  var be = k(Se, 2);
  let X;
  var le = W(be, !0);
  A(_), We(_, (E) => n = E, () => n), K((E, U, ee) => {
    S = Ye(_, 1, "os-root", null, S, { "os-taskbar-revealed": p(s) }), ce(_, "data-theme", r().prefs.theme), ce(_, "data-wallpaper", p(l)), ce(_, "data-reduce-motion", E), ce(_, "data-taskbar-autohide", U), kn(_, ee), X = Ye(be, 1, "os-toast", null, X, {
      visible: r().toast.visible,
      "os-toast-error": r().toast.tone === "error"
    }), F(le, r().toast.message);
  }, [
    () => String(r().prefs.reduceMotion),
    () => String(r().prefs.taskbarAutoHide),
    () => `--taskbar-alpha:${1 - r().prefs.taskbarTransparency / 100};--wallpaper-image:url("${xf(r().prefs.wallpaper)}")`
  ]), dn("pointerdown", _, c, !0), D("pointermove", _, f), dn("pointerleave", _, () => {
    P(s, !1);
  }), D("keydown", _, b), D("contextmenu", _, (E) => {
    r().lock.visible && E.preventDefault();
  }), D("contextmenu", x, u), j(e, _), Fe();
}
it([
  "pointermove",
  "keydown",
  "contextmenu"
]);
function Rk(e) {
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
function Gk(e = {}) {
  const t = new hy(e);
  t.startClock();
  const r = document.querySelector("#app") || document.body;
  document.documentElement.classList.add("os-desktop-active");
  let n = null;
  try {
    r.replaceChildren(), n = va(Lk, {
      target: r,
      props: { controller: t }
    });
  } catch (i) {
    throw console.error("[HummingOS] The desktop could not be mounted", i), i;
  }
  return Rk(t), {
    controller: t,
    destroy() {
      try {
        n && du(n);
      } catch {
      }
      t.destroy(), document.documentElement.classList.remove("os-desktop-active");
    }
  };
}
export {
  hy as DesktopController,
  Gk as startDesktop
};
