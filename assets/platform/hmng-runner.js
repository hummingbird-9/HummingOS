var y = class extends Error {
  code;
  details;
  constructor(e, t, r) {
    super(t), this.name = "HmngError", this.code = e, this.details = r;
  }
};
function ao(e) {
  return !!(e && typeof e == "object" && e.name === "HmngError");
}
function Qr(e) {
  return e instanceof Error ? e.message : String(e);
}
function Nt(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, n]) => t.indexOf(+r) === -1).map(([r, n]) => n);
}
function pr(e, t = "|") {
  return e.map((r) => sn(r)).join(t);
}
function xt(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var uo = class {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
};
function Jt(e) {
  return new uo(e);
}
function co(e) {
  return e == null;
}
function Vt(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function lo(e, t) {
  const r = e / t, n = Math.round(r), o = 4 * Number.EPSILON * Math.max(Math.abs(r), 1);
  return Math.abs(r - n) < o ? 0 : r - n;
}
function be(e, t, r) {
  Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function en(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function fe(e) {
  return en(e._zod.def) ?? e._zod.def.shape;
}
function tn(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      const n = r();
      return be(this, t, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function rn(e, t, r) {
  t in e ? be(e, t, r) : e[t] = r;
}
function ze(e, t, r, n) {
  const o = fe(t);
  for (const i of r) {
    const s = Object.getOwnPropertyDescriptor(o, i);
    s.enumerable && (s.get ? tn(e, i, () => {
      const a = t._zod.def.shape[i];
      return n ? n(a, i) : a;
    }) : rn(e, i, n ? n(s.value, i) : s.value));
  }
}
function fo(e, t) {
  for (const r of Reflect.ownKeys(t)) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.enumerable && (n.get ? tn(e, r, () => t[r]) : rn(e, r, n.value));
  }
}
function V(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function ho(e) {
  return JSON.stringify(e);
}
function po(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var nn = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function tt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var mo = /* @__PURE__ */ Jt(() => {
  if (ne.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function Ae(e) {
  if (tt(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const r = t.prototype;
  return !(tt(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function on(e) {
  return Ae(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var vo = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function Ne(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function _e(e, t, r) {
  const n = new e._zod.constr(t ?? e._zod.def);
  return (!t || r?.parent) && (n._zod.parent = e), n;
}
function b(e) {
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
function sn(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function go(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var an = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, yo = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function wo(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const o = {};
  return ze(o, e, dt(e, t)), _e(e, V(r, {
    shape: o,
    checks: []
  }));
}
function dt(e, t) {
  const r = fe(e), n = [];
  for (const o of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(r, o)?.enumerable) throw new Error(`Unrecognized key: "${String(o)}"`);
    t[o] && n.push(o);
  }
  return n;
}
function bo(e, t) {
  const r = e._zod.def, n = r.checks;
  if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const o = new Set(dt(e, t)), i = {};
  return ze(i, e, Reflect.ownKeys(fe(e)).filter((s) => !o.has(s))), _e(e, V(r, {
    shape: i,
    checks: []
  }));
}
function _o(e, t) {
  if (!Ae(t)) throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0) {
    const n = fe(e);
    for (const o of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, o) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return _e(e, V(e._zod.def, { shape: un(e, t) }));
}
function un(e, t) {
  const r = {};
  return ze(r, e, Reflect.ownKeys(fe(e))), fo(r, t), r;
}
function ko(e, t) {
  if (!Ae(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return _e(e, V(e._zod.def, { shape: un(e, t) }));
}
function So(e, t) {
  if (!t?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const r = {};
  return ze(r, e, Reflect.ownKeys(fe(e))), ze(r, t, Reflect.ownKeys(fe(t))), _e(e, V(e._zod.def, {
    shape: r,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  }));
}
function mr(e, t, r, n = "partial") {
  const o = t._zod.def.checks;
  if (o && o.length > 0) throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const i = r ? new Set(dt(t, r)) : void 0, s = {};
  return ze(s, t, Reflect.ownKeys(fe(t)), e && ((a, u) => i && !i.has(u) ? a : new e({
    type: "optional",
    innerType: a
  }))), _e(t, V(t._zod.def, {
    shape: s,
    checks: []
  }));
}
function Eo(e, t, r) {
  const n = r ? new Set(dt(t, r)) : void 0, o = {};
  return ze(o, t, Reflect.ownKeys(fe(t)), (i, s) => n && !n.has(s) ? i : new e({
    type: "nonoptional",
    innerType: i
  })), _e(t, V(t._zod.def, { shape: o }));
}
function le(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0;
  return !1;
}
function zo(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0;
  return !1;
}
function Ie(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function je(e) {
  return typeof e == "string" ? e : e?.message;
}
function vr(e) {
  const t = [];
  for (const r of e ?? []) {
    const n = r._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check)) break;
    const o = n.maximum ?? n.length ?? n.size;
    o >= 0 && t.push([o, r]);
  }
  return t;
}
function Pt(e, t, r) {
  var n;
  for (let o = t; o < e.length; o++) (n = e[o]).schema ?? (n.schema = r);
}
function ge(e, t, r) {
  var n;
  const o = e.inst?._zod?.traits;
  o?.has("$ZodType") && (o.has("$ZodCheck") ? (n = e).schema ?? (n.schema = e.inst) : e.schema = e.inst);
  const i = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, s = e.message ? e.message : je(e.inst?._zod.def?.error?.(e)) ?? je(i?.(e)) ?? je(t?.error?.(e)) ?? je(r.customError?.(e)) ?? je(r.localeError?.(e)) ?? "Invalid input", a = {};
  for (const u of Object.keys(e))
    u === "inst" || u === "schema" || u === "continue" || u === "input" || u === "__proto__" || (a[u] = e[u]);
  return a.path ?? (a.path = []), a.message = s, t?.reportInput && (a.input = e.input), a;
}
var Oo = /[\uD800-\uDBFF]/;
function Wt(e) {
  const t = e.length;
  if (!Oo.test(e)) return t;
  let r = t;
  for (let n = 0; n < t - 1; n++) (e.charCodeAt(n) & 64512) === 55296 && (e.charCodeAt(n + 1) & 64512) === 56320 && (r--, n++);
  return r;
}
function Kt(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function $o(e) {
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
function Be(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
function Io(e, t) {
  for (const r in t) {
    const n = Object.getOwnPropertyDescriptor(t, r);
    n.get ? Object.defineProperty(e, r, {
      ...n,
      enumerable: !1
    }) : To(e, r, n.value);
  }
}
function ye(e, t, r, n = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: n,
    value: r
  }), r;
}
function cn(e, t, r) {
  return ye(e, t, r, !1);
}
// @__NO_SIDE_EFFECTS__
function ln(e, t) {
  for (const r in e) {
    const n = e[r];
    Object.defineProperty(t, r, {
      configurable: !0,
      enumerable: !0,
      get() {
        return ye(this, r, n(this));
      },
      set(o) {
        ye(this, r, o);
      }
    });
  }
  return t;
}
function To(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? r : ye(this, t, r.bind(this));
    },
    set(n) {
      ye(this, t, n);
    }
  });
}
function Ao(e, t) {
  const r = Object.getPrototypeOf(e);
  return t in r ? void 0 : r;
}
var _t, me = !1, No = {
  configurable: !0,
  get() {
    me = !0;
  }
};
function I(e, t, r) {
  const n = Object.getPrototypeOf(e._zod);
  if (t in n && _t !== e._zod) {
    _t = void 0;
    return;
  }
  _t = e._zod, Object.defineProperty(n, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, No);
      const o = me;
      me = !1;
      try {
        const i = r(this);
        return me ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: i
        }), me = me || o, i;
      } catch (i) {
        throw delete this[t], me = me || o, i;
      }
    },
    set(o) {
      Object.defineProperty(this, t, {
        configurable: !0,
        writable: !0,
        value: o
      });
    }
  });
}
function xo(e, t, r, n) {
  const o = Ao(e, t);
  o && Object.defineProperty(o, t, {
    configurable: !0,
    get() {
      const i = {
        configurable: !0,
        writable: !0,
        enumerable: n,
        value: void 0
      };
      return Object.defineProperty(this, t, i), i.value = r(this), Object.defineProperty(this, t, i), i.value;
    },
    set(i) {
      Object.defineProperty(this, t, {
        configurable: !0,
        writable: !0,
        enumerable: n,
        value: i
      });
    }
  });
}
var Po = "~constantCatch";
function Zo(e) {
  const t = () => e;
  return t[Po] = !0, t;
}
var gr, kt = {
  value: void 0,
  enumerable: !1
}, yr = "captureStackTrace" in Error ? Error : null;
function Mo(e) {
  const t = yr;
  if (t) {
    const r = t.stackTraceLimit;
    if (typeof r == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return yr = null, new e();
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
function v(e, t, r, n) {
  function o(f) {
    this.def = f, this.constr = l, this.traits = /* @__PURE__ */ new Set();
  }
  o.prototype = {};
  const i = r, s = i && /* @__PURE__ */ new WeakSet();
  function a(f, d) {
    if (f._zod) {
      if (f._zod.traits.has(e)) return;
    } else {
      kt.value = new o(d);
      try {
        Object.defineProperty(f, "_zod", kt);
      } finally {
        kt.value = void 0;
      }
    }
    if (f._zod.traits.add(e), t(f, d), s) {
      const p = Object.getPrototypeOf(f), h = f._zod.constr.prototype;
      let g = p;
      for (; g && g !== h; ) g = Object.getPrototypeOf(g);
      const w = g ?? p;
      s.has(w) || (s.add(w), Io(w, i));
    }
    const m = l.prototype;
    for (const p in m)
      Object.prototype.hasOwnProperty.call(m, p) && (p in f || (f[p] = m[p].bind(f)));
  }
  const u = n?.Parent ?? Object;
  class c extends u {
  }
  Object.defineProperty(c, "name", { value: e });
  function l(f) {
    const d = n?.Parent ? Mo(c) : this;
    a(d, f);
    const m = d._zod.deferred;
    if (m) {
      for (const h of m) h();
      d._zod.deferred = void 0;
    }
    const p = globalThis.__zod_globalConfig?.postProcessor;
    return p && p(d), d;
  }
  return Object.defineProperty(l, "init", { value: a }), Object.defineProperty(l, Symbol.hasInstance, { value: (f) => n?.Parent && f instanceof n.Parent ? !0 : f?._zod?.traits?.has(e) }), Object.defineProperty(l, "name", { value: e }), l;
}
var Ee = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, fn = class extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
};
(gr = globalThis).__zod_globalConfig ?? (gr.__zod_globalConfig = {});
var ne = globalThis.__zod_globalConfig;
function ue(e) {
  return e && Object.assign(ne, e), ne;
}
function Ro() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, xt, 2)), e.message;
}
function jo(e) {
  this._zod.message = e;
}
var Do = {
  get: Ro,
  set: jo,
  enumerable: !0,
  configurable: !0
}, St = {
  value: void 0,
  enumerable: !1
}, wr = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), Co = (e, t) => {
  e.name = "$ZodError", St.value = t, Object.defineProperty(e, "issues", St), St.value = void 0, Object.defineProperty(e, "message", Do);
  const r = Object.getPrototypeOf(e);
  wr.has(r) || (wr.add(r), Object.defineProperty(r, "toString", {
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
}, Uo = /* @__PURE__ */ v("$ZodError", Co);
function Ho(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
    value: r(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r()), e[t];
}
function Fo(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const o of e.issues) o.path.length > 0 ? Ho(r, o.path[0], () => []).push(t(o)) : n.push(t(o));
  return {
    formErrors: n,
    fieldErrors: r
  };
}
function Lo(e, t = (r) => r.message) {
  const r = { _errors: [] }, n = (o, i = []) => {
    for (const s of o.issues) if (s.code === "invalid_union" && s.errors.length) s.errors.map((a) => n({ issues: a }, [...i, ...s.path]));
    else if (s.code === "invalid_key") n({ issues: s.issues }, [...i, ...s.path]);
    else if (s.code === "invalid_element") n({ issues: s.issues }, [...i, ...s.path]);
    else {
      const a = [...i, ...s.path];
      if (a.length === 0) r._errors.push(t(s));
      else {
        let u = r, c = 0;
        for (; c < a.length; ) {
          const l = a[c], f = c === a.length - 1;
          if (l === "_errors") {
            f && u._errors.push(t(s)), c++;
            continue;
          }
          Object.prototype.hasOwnProperty.call(u, l) || Object.defineProperty(u, l, {
            value: { _errors: [] },
            enumerable: !0,
            writable: !0,
            configurable: !0
          });
          const d = u[l];
          f && d._errors.push(t(s)), u = d, c++;
        }
      }
    }
  };
  return n(e), r;
}
function ht(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err
  };
}
var qt = (e) => {
  const t = (r, n, o, i) => {
    const s = o ? {
      ...o,
      async: !1
    } : { async: !1 }, a = r._zod.run({
      value: n,
      issues: []
    }, s);
    if (a instanceof Promise) throw new Ee();
    if (a.issues.length) {
      const u = new (i?.Err ?? e)(a.issues.map((c) => ge(c, s, ue())));
      throw nn(u, i?.callee ?? t), u;
    }
    return a.value;
  };
  return t;
}, Yt = (e) => {
  const t = async (r, n, o, i) => {
    const s = o ? {
      ...o,
      async: !0
    } : { async: !0 };
    let a = r._zod.run({
      value: n,
      issues: []
    }, s);
    if (a instanceof Promise && (a = await a), a.issues.length) {
      const u = new (i?.Err ?? e)(a.issues.map((c) => ge(c, s, ue())));
      throw nn(u, i?.callee ?? t), u;
    }
    return a.value;
  };
  return t;
}, Xt = (e) => (t, r, n) => {
  const o = n ? {
    ...n,
    async: !1
  } : { async: !1 }, i = t._zod.run({
    value: r,
    issues: []
  }, o);
  if (i instanceof Promise) throw new Ee();
  return i.issues.length ? dn(e, i.issues, o) : {
    success: !0,
    data: i.value
  };
};
function dn(e, t, r) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new e(t.map((o) => ge(o, r, ue()))), t = void 0, r = void 0), n;
    },
    set error(o) {
      n = o, t = void 0, r = void 0;
    }
  };
}
var Qt = (e) => async (t, r, n) => {
  const o = n ? {
    ...n,
    async: !0
  } : { async: !0 };
  let i = t._zod.run({
    value: r,
    issues: []
  }, o);
  return i instanceof Promise && (i = await i), i.issues.length ? dn(e, i.issues, o) : {
    success: !0,
    data: i.value
  };
}, Go = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), Bo = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), Jo = ((e, t, r) => {
  const n = e._zod.bag.validator;
  if (n !== void 0) {
    if (n(t) !== Go) return !0;
    if (n.definite === !0 && r === void 0) return !1;
  }
  return Vo(e, t, r);
});
function Vo(e, t, r) {
  const n = r ? {
    ...r,
    async: !1,
    abortEarly: !0
  } : {
    async: !1,
    abortEarly: !0
  }, o = e._zod.bag.fallbackRun;
  let i;
  if (o ? (n[Bo] = !0, i = o({
    value: t,
    issues: []
  }, n)) : i = e._zod.run({
    value: t,
    issues: []
  }, n), i instanceof Promise) throw new Ee();
  return i.issues.length === 0;
}
var Wo = async (e, t, r) => {
  const n = r ? {
    ...r,
    async: !0,
    abortEarly: !0
  } : {
    async: !0,
    abortEarly: !0
  };
  let o = e._zod.run({
    value: t,
    issues: []
  }, n);
  return o instanceof Promise && (o = await o), o.issues.length === 0;
}, Ko = (e) => {
  const t = qt(e), r = (n, o, i, s) => {
    const a = i ? {
      ...i,
      direction: "backward"
    } : { direction: "backward" };
    return t(n, o, a, ht(r, s));
  };
  return r;
}, qo = (e) => {
  const t = qt(e), r = (n, o, i, s) => t(n, o, i, ht(r, s));
  return r;
}, Yo = (e) => {
  const t = Yt(e), r = async (n, o, i, s) => {
    const a = i ? {
      ...i,
      direction: "backward"
    } : { direction: "backward" };
    return await t(n, o, a, ht(r, s));
  };
  return r;
}, Xo = (e) => {
  const t = Yt(e), r = async (n, o, i, s) => await t(n, o, i, ht(r, s));
  return r;
}, Qo = (e) => (t, r, n) => {
  const o = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Xt(e)(t, r, o);
}, ei = (e) => (t, r, n) => Xt(e)(t, r, n), ti = (e) => async (t, r, n) => {
  const o = n ? {
    ...n,
    direction: "backward"
  } : { direction: "backward" };
  return Qt(e)(t, r, o);
}, ri = (e) => async (t, r, n) => Qt(e)(t, r, n), ni = /^[cC][0-9a-z]{6,}$/, oi = /^[0-9a-z]+$/, ii = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, si = /^[0-9a-vA-V]{20}$/, ai = /^[A-Za-z0-9]{27}$/, ui = /^[a-zA-Z0-9_-]{21}$/;
function ci(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var li = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, fi = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, br = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, di = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, hi = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function pi() {
  return new RegExp(hi, "u");
}
var mi = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, vi = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, gi = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, yi = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, wi = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, bi = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, _i = /^https?$/, ki = /^\+[1-9]\d{6,14}$/, hn = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Si(e) {
  return new RegExp(`^${e}$`);
}
var Ei = /* @__PURE__ */ Si(hn);
function Zt(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function zi(e) {
  return new RegExp(`^${Zt(e)}$`);
}
function Oi(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${Zt({
    precision: e.precision,
    seconds: !0
  })}(?:${t.join("|")})`, n = e.local ? `${r}|${Zt({ precision: e.precision })}` : r;
  return new RegExp(`^${hn}T(?:${n})$`);
}
var $i = /^[\s\S]{0,}$/, Ii = /^-?\d+$/, er = /^-?\d+(?:\.\d+)?$/, Ti = /^(?:true|false)$/i, Ai = /^[^A-Z]*$/, Ni = /^[^a-z]*$/, G = /* @__PURE__ */ v("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), tr = (e) => {
  const t = e.value;
  return !co(t) && t.length !== void 0;
}, rt = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, pn = /* @__PURE__ */ v("$ZodCheckLessThan", (e, t) => {
  G.init(e, t);
  const r = rt[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: rt[typeof n.value] ?? r,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), mn = /* @__PURE__ */ v("$ZodCheckGreaterThan", (e, t) => {
  G.init(e, t);
  const r = rt[typeof t.value];
  e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: rt[typeof n.value] ?? r,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), xi = /* @__PURE__ */ v("$ZodCheckMultipleOf", (e, t) => {
  G.init(e, t), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? t.value !== BigInt(0) && r.value % t.value === BigInt(0) : lo(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Pi = /* @__PURE__ */ v("$ZodCheckNumberFormat", (e, t) => {
  G.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [o, i] = an[t.format];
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
    a < o && s.issues.push({
      origin: "number",
      input: a,
      code: "too_small",
      minimum: o,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), a > i && s.issues.push({
      origin: "number",
      input: a,
      code: "too_big",
      maximum: i,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    });
  };
}), Zi = /* @__PURE__ */ v("$ZodCheckMaxLength", (e, t) => {
  var r;
  G.init(e, t), (r = e._zod.def).when ?? (r.when = tr), e._zod.check = (n) => {
    const o = n.value, i = o.length;
    if ((typeof o == "string" && i > t.maximum ? Wt(o) : i) <= t.maximum) return;
    const s = Kt(o);
    n.issues.push({
      origin: s,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), Mi = /* @__PURE__ */ v("$ZodCheckMinLength", (e, t) => {
  var r;
  G.init(e, t), (r = e._zod.def).when ?? (r.when = tr), e._zod.check = (n) => {
    const o = n.value, i = o.length;
    if ((typeof o == "string" && i >= t.minimum && i < t.minimum * 2 ? Wt(o) : i) >= t.minimum) return;
    const s = Kt(o);
    n.issues.push({
      origin: s,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), Ri = /* @__PURE__ */ v("$ZodCheckLengthEquals", (e, t) => {
  var r;
  G.init(e, t), (r = e._zod.def).when ?? (r.when = tr), e._zod.check = (n) => {
    const o = n.value, i = o.length, s = typeof o == "string" && i >= t.length && i <= t.length * 2 ? Wt(o) : i;
    if (s === t.length) return;
    const a = Kt(o), u = s > t.length;
    n.issues.push({
      origin: a,
      ...u ? {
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
}), pt = /* @__PURE__ */ v("$ZodCheckStringFormat", (e, t) => {
  var r, n;
  G.init(e, t), t.pattern ? (r = e._zod).check ?? (r.check = (o) => {
    t.pattern.lastIndex = 0, !t.pattern.test(o.value) && o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: t.format,
      input: o.value,
      ...t.pattern ? { pattern: t.pattern.toString() } : {},
      inst: e,
      continue: !t.abort
    });
  }) : (n = e._zod).check ?? (n.check = () => {
  });
}), ji = /* @__PURE__ */ v("$ZodCheckRegex", (e, t) => {
  pt.init(e, t), e._zod.check = (r) => {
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
}), Di = /* @__PURE__ */ v("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = Ai), pt.init(e, t);
}), Ci = /* @__PURE__ */ v("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = Ni), pt.init(e, t);
}), Ui = /* @__PURE__ */ v("$ZodCheckIncludes", (e, t) => {
  G.init(e, t);
  const r = Ne(t.includes);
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
}), Hi = /* @__PURE__ */ v("$ZodCheckStartsWith", (e, t) => {
  G.init(e, t);
  const r = new RegExp(`^${Ne(t.prefix)}.*`);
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
}), Fi = /* @__PURE__ */ v("$ZodCheckEndsWith", (e, t) => {
  G.init(e, t);
  const r = new RegExp(`.*${Ne(t.suffix)}$`);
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
}), Li = /* @__PURE__ */ v("$ZodCheckOverwrite", (e, t) => {
  G.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
}), Gi = class {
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
`).filter((o) => o), r = Math.min(...t.map((o) => o.length - o.trimStart().length)), n = t.map((o) => o.slice(r)).map((o) => " ".repeat(this.indent * 2) + o);
    for (const o of n) this.content.push(o);
  }
  compile() {
    const e = Function, t = this?.content ?? [""];
    return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed));
  }
}, Bi = {
  major: 4,
  minor: 6,
  patch: 7
}, M = /* @__PURE__ */ v("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = Bi;
  const n = e._zod.def.checks, o = e._zod.traits.has("$ZodCheck") ? [e, ...n ?? []] : n?.length ? [...n] : [];
  for (const i of o) for (const s of i._zod.onattach) s(e);
  if (o.length === 0)
    (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const i = (a, u, c) => {
      if (a.memo) return a;
      let l = le(a), f;
      for (const d of u) {
        if (d._zod.def.when) {
          if (zo(a) || !d._zod.def.when(a)) continue;
        } else if (l) continue;
        const m = a.issues.length, p = d._zod.check(a);
        if (p instanceof Promise && c?.async === !1) throw new Ee();
        if (f || p instanceof Promise) f = (f ?? Promise.resolve()).then(async () => {
          await p, a.issues.length !== m && (Pt(a.issues, m, e), l || (l = le(a, m)));
        });
        else {
          if (a.issues.length === m) continue;
          Pt(a.issues, m, e), l || (l = le(a, m));
        }
      }
      return f ? f.then(() => a) : a;
    }, s = (a, u, c) => {
      if (le(a))
        return a.aborted = !0, a;
      const l = i(u, o, c);
      if (l instanceof Promise) {
        if (c.async === !1) throw new Ee();
        return l.then((f) => e._zod.parse(f, c));
      }
      return e._zod.parse(l, c);
    };
    e._zod.run = (a, u) => {
      if (u.skipChecks) return e._zod.parse(a, u);
      if (u.direction === "backward") {
        const l = e._zod.parse({
          value: a.value,
          issues: []
        }, {
          ...u,
          skipChecks: !0
        });
        return l instanceof Promise ? l.then((f) => s(f, a, u)) : s(l, a, u);
      }
      const c = e._zod.parse(a, u);
      if (c instanceof Promise) {
        if (u.async === !1) throw new Ee();
        return c.then((l) => i(l, o, u));
      }
      return i(c, o, u);
    };
  }
}, {
  get "~standard"() {
    return cn(this, "~standard", gn(this));
  },
  set "~standard"(e) {
    ye(this, "~standard", e);
  }
}), vn = (e, t) => e.issues.length ? { issues: e.issues.map((r) => ge(r, t, ue())) } : { value: e.value };
async function Ji(e, t) {
  const r = { async: !0 };
  return vn(await e._zod.run({
    value: t,
    issues: []
  }, r), r);
}
function gn(e) {
  return {
    validate: (t) => {
      const r = { async: !1 };
      try {
        const n = e._zod.run({
          value: t,
          issues: []
        }, r);
        if (!(n instanceof Promise)) return vn(n, r);
      } catch {
      }
      return Ji(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var rr = /* @__PURE__ */ v("$ZodString", (e, t) => {
  M.init(e, t), e._zod.pattern = t.pattern ?? $i, e._zod.parse = (r, n) => {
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
}), x = /* @__PURE__ */ v("$ZodStringFormat", (e, t) => {
  pt.init(e, t), rr.init(e, t);
}), Vi = /* @__PURE__ */ v("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = fi), x.init(e, t);
}), Wi = /* @__PURE__ */ v("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = br(r));
  } else t.pattern ?? (t.pattern = br());
  x.init(e, t);
}), Ki = /* @__PURE__ */ v("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = di), x.init(e, t);
});
function yn(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function qi(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? yn(e) || 2 : Yi(e, t);
}
function Yi(e, t) {
  if (!t.normalize && t.protocol?.source === _i.source && !/^https?:\/\//i.test(e)) return 1;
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
var Xi = /[\t\n\r]/g;
function _r(e) {
  return e.replace(Xi, "");
}
function Qi(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function es(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var ts = /* @__PURE__ */ v("$ZodURL", (e, t) => {
  x.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), o = qi(n, t);
      if (o === 1) {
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
      if (o === 2) {
        r.issues.push({
          code: "invalid_format",
          format: "url",
          input: r.value,
          inst: e,
          continue: !t.abort
        });
        return;
      }
      if (o === !0) {
        r.value = _r(n);
        return;
      }
      t.hostname && !Qi(o, t.hostname) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !es(o, t.protocol) && r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      }), r.value = t.normalize ? o.href : _r(n);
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
}), rs = /* @__PURE__ */ v("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = pi()), x.init(e, t);
}), ns = /* @__PURE__ */ v("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? ui : ci(t.length)), x.init(e, t);
}), os = /* @__PURE__ */ v("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = ni), x.init(e, t);
}), is = /* @__PURE__ */ v("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = oi), x.init(e, t);
}), ss = /* @__PURE__ */ v("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = ii), x.init(e, t);
}), as = /* @__PURE__ */ v("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = si), x.init(e, t);
}), us = /* @__PURE__ */ v("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = ai), x.init(e, t);
}), cs = /* @__PURE__ */ v("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Oi(t)), x.init(e, t);
}), ls = /* @__PURE__ */ v("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Ei), x.init(e, t);
}), fs = /* @__PURE__ */ v("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = zi(t)), x.init(e, t);
}), ds = /* @__PURE__ */ v("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = li), x.init(e, t);
}), hs = /* @__PURE__ */ v("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = mi), x.init(e, t);
}), ps = /^[0-9a-fA-F:.]+$/;
function wn(e) {
  return ps.test(e) ? yn(`http://[${e}]`) : !1;
}
var ms = /* @__PURE__ */ v("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = vi), x.init(e, t), e._zod.check = (r) => {
    wn(r.value) || r.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), vs = /* @__PURE__ */ v("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = gi), x.init(e, t);
});
function gs(e) {
  const t = e.split("/");
  if (t.length !== 2) return !1;
  const [r, n] = t;
  if (!n) return !1;
  const o = Number(n);
  return `${o}` !== n || o < 0 || o > 128 ? !1 : wn(r);
}
var ys = /* @__PURE__ */ v("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = yi), x.init(e, t), e._zod.check = (r) => {
    gs(r.value) || r.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function bn(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var _n = /^[0-9a-zA-Z+/]*={0,2}$/, ws = /* @__PURE__ */ v("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = _n), x.init(e, t), e._zod.check = (r) => {
    bn(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), nr = /^[A-Za-z0-9_-]*$/;
function bs(e) {
  if (!nr.test(e)) return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/");
  return bn(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var _s = /* @__PURE__ */ v("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = nr), x.init(e, t), e._zod.check = (r) => {
    bs(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), ks = /* @__PURE__ */ v("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = ki), x.init(e, t);
});
function Ss(e, t = null) {
  try {
    const r = e.split(".");
    if (r.length !== 3) return !1;
    const [n] = r;
    if (!n) return !1;
    const o = JSON.parse(atob(n));
    return !("typ" in o && o?.typ !== "JWT" || !o.alg || t && (!("alg" in o) || o.alg !== t));
  } catch {
    return !1;
  }
}
var Es = /* @__PURE__ */ v("$ZodJWT", (e, t) => {
  x.init(e, t), e._zod.check = (r) => {
    Ss(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), kn = /* @__PURE__ */ v("$ZodNumber", (e, t) => {
  M.init(e, t), e._zod.pattern = er, e._zod.parse = (r, n) => {
    if (t.coerce) try {
      r.value = Number(r.value);
    } catch {
    }
    const o = r.value;
    if (typeof o == "number" && !Number.isNaN(o) && Number.isFinite(o)) return r;
    const i = typeof o == "number" ? Number.isNaN(o) ? "NaN" : Number.isFinite(o) ? void 0 : String(o) : void 0;
    return r.issues.push({
      expected: "number",
      code: "invalid_type",
      input: o,
      inst: e,
      ...i ? { received: i } : {}
    }), r;
  };
}), zs = /* @__PURE__ */ v("$ZodNumberFormat", (e, t) => {
  Pi.init(e, t), kn.init(e, t);
}), Os = /* @__PURE__ */ v("$ZodBoolean", (e, t) => {
  M.init(e, t), e._zod.pattern = Ti, e._zod.parse = (r, n) => {
    if (t.coerce) try {
      r.value = !!r.value;
    } catch {
    }
    const o = r.value;
    return typeof o == "boolean" || r.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: o,
      inst: e
    }), r;
  };
}), $s = /* @__PURE__ */ v("$ZodUnknown", (e, t) => {
  M.init(e, t), e._zod.parse = (r) => r;
}), Is = /* @__PURE__ */ v("$ZodNever", (e, t) => {
  M.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function Ts(e, t) {
  const r = vr(e._zod.def.checks);
  if (!r.length) return;
  const n = Math.min(...r.map((i) => i[0])), o = e._zod.parse;
  e._zod.parse = (i, s) => {
    const a = t(i.value);
    if (a > n && !s?.skipChecks && s?.direction !== "backward") {
      for (const [u, c] of vr(e._zod.def.checks)) if (a > u && c._zod.def.when(i)) {
        const l = i.issues.length;
        return c._zod.check(i), i.issues[l].continue = !1, Pt(i.issues, l, e), i;
      }
    }
    return o(i, s);
  };
}
var As = (e) => Array.isArray(e) ? e.length : -1;
function kr(e, t, r) {
  e.issues.length && t.issues.push(...Ie(r, e.issues)), t.value[r] = e.value;
}
var Ns = /* @__PURE__ */ v("$ZodArray", (e, t) => {
  M.init(e, t);
  const r = ne.memoizer;
  r?.attach(e), e._zod.parse = (n, o) => {
    const i = n.value;
    if (!Array.isArray(i))
      return n.issues.push({
        expected: "array",
        code: "invalid_type",
        input: i,
        inst: e
      }), n;
    n.value = r ? r.alloc(e, n, Array(i.length), o) : Array(i.length);
    const s = [], a = o?.abortEarly;
    for (let u = 0; u < i.length; u++) {
      const c = i[u], l = t.element._zod.run({
        value: c,
        issues: []
      }, o);
      if (l instanceof Promise) s.push(l.then((f) => kr(f, n, u)));
      else if (kr(l, n, u), a && l.issues.length !== 0 && le(l)) break;
    }
    return s.length ? Promise.all(s).then(() => n) : n;
  }, Ts(e, As);
});
function nt(e, t, r, n, o, i) {
  const s = r in n, a = i === "optional";
  if (!(!s && a && o === "optional")) {
    if (e.issues.length) {
      if (o !== void 0 && a && !s) return;
      t.issues.push(...Ie(r, e.issues));
    }
    if (!s && o === void 0) {
      e.issues.length || t.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [r]
      });
      return;
    }
    e.value === void 0 ? (s || o === "defaulted" && !a) && (t.value[r] = void 0) : t.value[r] = e.value;
  }
}
var xs = [];
function Sn(e) {
  const t = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), n = r.length ? r : xs, o = n.length ? [...t, ...n] : t;
  for (const s of o) if (!e.shape?.[s]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(s)}": expected a Zod schema`);
  const i = go(e.shape);
  return {
    ...e,
    allKeys: o,
    symbolKeys: n,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(i)
  };
}
function En(e, t, r, n, o, i, s) {
  const a = [], u = o.keySet, c = o.catchall._zod, l = c.def.type, f = c.optin, d = c.optout;
  let m = 0;
  for (const p in t) {
    if (s && r.issues.length !== m) {
      if (le(r, m)) break;
      m = r.issues.length;
    }
    if (u.has(p)) continue;
    if (p === "__proto__") {
      l === "never" && a.push(p);
      continue;
    }
    if (l === "never") {
      a.push(p);
      continue;
    }
    const h = c.run({
      value: t[p],
      issues: []
    }, n);
    h instanceof Promise ? e.push(h.then((g) => nt(g, r, p, t, f, d))) : nt(h, r, p, t, f, d);
  }
  return a.length && r.issues.push({
    code: "unrecognized_keys",
    keys: a,
    input: t,
    inst: i,
    continue: !0
  }), e.length ? Promise.all(e).then(() => r) : r;
}
var Ps = /* @__PURE__ */ v("$ZodObject", (e, t) => {
  M.init(e, t);
  const r = Object.getOwnPropertyDescriptor(t, "shape"), n = r?.get ? r.get.raw : t.shape ?? {};
  if (n) {
    const c = () => {
      const l = { ...n };
      return Object.defineProperty(t, "shape", { value: l }), c.raw = l, l;
    };
    c.raw = n, Object.defineProperty(t, "shape", { get: c });
  }
  const o = Jt(() => Sn(t));
  I(e, "propValues", (c) => {
    const l = c.def.shape, f = {};
    for (const d in l) {
      const m = l[d]._zod;
      if (m.values) {
        Object.prototype.hasOwnProperty.call(f, d) || be(f, d, /* @__PURE__ */ new Set());
        for (const p of m.values) f[d].add(p);
        m.optin !== void 0 && f[d].add(void 0);
      }
    }
    return f;
  });
  const i = tt, s = t.catchall;
  let a;
  const u = ne.memoizer;
  u?.attach(e), e._zod.parse = (c, l) => {
    a ?? (a = o.value);
    const f = c.value;
    if (!i(f))
      return c.issues.push({
        expected: "object",
        code: "invalid_type",
        input: f,
        inst: e
      }), c;
    c.value = u ? u.alloc(e, c, {}, l) : {};
    const d = [], m = a.shape, p = l?.abortEarly;
    let h = c.issues.length;
    for (const g of a.allKeys) {
      if (p && c.issues.length !== h) {
        if (le(c, h)) break;
        h = c.issues.length;
      }
      if (g === "__proto__") continue;
      const w = m[g], z = w._zod.optin, S = w._zod.optout, T = w._zod.run({
        value: f[g],
        issues: []
      }, l);
      T instanceof Promise ? d.push(T.then((E) => nt(E, c, g, f, z, S))) : nt(T, c, g, f, z, S);
    }
    return s ? En(d, f, c, l, o.value, e, p === !0) : d.length ? Promise.all(d).then(() => c) : c;
  };
}), Zs = /* @__PURE__ */ v("$ZodObjectJIT", (e, t) => {
  Ps.init(e, t);
  const r = e._zod.parse, n = Jt(() => Sn(t)), o = ne.memoizer, i = (m) => {
    const p = n.value, h = p.symbolKeys, g = new Gi(["payload", "ctx"], {
      shape: m,
      inst: e,
      memo: o,
      syms: h
    }), w = (E) => `shape[${E}]._zod.run({ value: input[${E}], issues: [] }, ctx)`, z = (E, k) => `
          let ${E}_ab = false;
          for (let i = 0; i < ${E}.issues.length; i++) {
            const iss = ${E}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${E}_ab = true;
          }
          if (${E}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    g.write("const input = payload.value;");
    const S = /* @__PURE__ */ Object.create(null);
    let T = 0;
    for (const E of p.allKeys) S[E] = `key_${T++}`;
    g.write(o ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const E of p.allKeys) {
      if (E === "__proto__") continue;
      const k = S[E], P = typeof E == "symbol" ? `syms[${h.indexOf(E)}]` : ho(E), Q = `${P} in input`, H = m[E], Z = H?._zod?.optin, O = Z !== void 0, oe = H?._zod?.optout === "optional";
      if (g.write(`const ${k} = ${w(P)};`), O && oe) {
        const de = Z === "optional" ? `${k}_present` : `${k}.value !== undefined || ${k}_present`;
        g.write(`
        const ${k}_present = ${Q};
        if (!${k}.issues.length || ${k}_present) {
          if (${k}.issues.length) {${z(k, P)}
          }

          if (${de}) {
            newResult[${P}] = ${k}.value;
          }
        }

      `);
      } else O ? (g.write(`
        if (${k}.issues.length) {${z(k, P)}
        }
      `), Z === "defaulted" ? g.write(`newResult[${P}] = ${k}.value;`) : g.write(`
        if (${k}.value !== undefined || ${Q}) {
          newResult[${P}] = ${k}.value;
        }
      `)) : g.write(`
        const ${k}_present = ${Q};
        if (${k}.issues.length) {${z(k, P)}
        }
        if (!${k}_present && !${k}.issues.length) {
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

        if (${k}_present) {
          newResult[${P}] = ${k}.value;
        }

      `);
    }
    return g.write("payload.value = newResult;"), g.write("return payload;"), g.compile();
  };
  let s;
  const a = tt, u = !ne.jitless, l = u && mo.value, f = t.catchall;
  let d;
  e._zod.parse = (m, p) => {
    d ?? (d = n.value);
    const h = m.value;
    return a(h) ? u && l && p?.async === !1 && p.jitless !== !0 ? (s || (s = i(t.shape)), m = s(m, p), f ? En([], h, m, p, d, e, p?.abortEarly === !0) : m) : r(m, p) : (m.issues.push({
      expected: "object",
      code: "invalid_type",
      input: h,
      inst: e
    }), m);
  };
});
function Sr(e, t, r, n) {
  for (const i of e) if (i.issues.length === 0)
    return t.value = i.value, t;
  const o = e.filter((i) => !le(i));
  return o.length === 1 ? (t.value = o[0].value, o[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((i) => i.issues.map((s) => ge(s, n, ue())))
  }), t);
}
var Ms = /* @__PURE__ */ v("$ZodUnion", (e, t) => {
  M.init(e, t), I(e, "optin", (n) => n.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0), I(e, "optout", (n) => n.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0), I(e, "values", (n) => {
    if (n.def.options.every((o) => o._zod.values)) return new Set(n.def.options.flatMap((o) => Array.from(o._zod.values)));
  }), I(e, "pattern", (n) => {
    if (n.def.options.every((o) => o._zod.pattern)) {
      const o = n.def.options.map((i) => i._zod.pattern);
      return new RegExp(`^(${o.map((i) => Vt(i.source)).join("|")})$`);
    }
  });
  const r = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (n, o) => {
    if (r) return r(n, o);
    let i = !1;
    const s = [];
    for (const a of t.options) {
      const u = a._zod.run({
        value: n.value,
        issues: []
      }, o);
      if (u instanceof Promise)
        s.push(u), i = !0;
      else {
        if (u.issues.length === 0) return u;
        s.push(u);
      }
    }
    return i ? Promise.all(s).then((a) => Sr(a, n, e, o)) : Sr(s, n, e, o);
  };
}), Rs = /* @__PURE__ */ v("$ZodIntersection", (e, t) => {
  M.init(e, t), e._zod.parse = (r, n) => {
    const o = r.value, i = t.left._zod.run({
      value: o,
      issues: []
    }, n), s = t.right._zod.run({
      value: o,
      issues: []
    }, n);
    return i instanceof Promise || s instanceof Promise ? Promise.all([i, s]).then(([a, u]) => Er(r, a, u)) : Er(r, i, s);
  };
});
function Mt(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (Ae(e) && Ae(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((i) => r.indexOf(i) !== -1), o = {
      ...e,
      ...t
    };
    Object.prototype.hasOwnProperty.call(o, "__proto__") && delete o.__proto__;
    for (const i of n) {
      if (i === "__proto__") continue;
      const s = Mt(e[i], t[i]);
      if (!s.valid) return {
        valid: !1,
        mergeErrorPath: [i, ...s.mergeErrorPath]
      };
      o[i] = s.data;
    }
    return {
      valid: !0,
      data: o
    };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return {
      valid: !1,
      mergeErrorPath: []
    };
    const r = [];
    for (let n = 0; n < e.length; n++) {
      const o = Mt(e[n], t[n]);
      if (!o.valid) return {
        valid: !1,
        mergeErrorPath: [n, ...o.mergeErrorPath]
      };
      r.push(o.data);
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
function Er(e, t, r) {
  const n = /* @__PURE__ */ new Map();
  let o;
  const i = /* @__PURE__ */ new Map(), s = (c, l) => {
    let f;
    if (c.code === "unrecognized_keys" && !c.path?.length)
      o ?? (o = c), f = c.keys;
    else if (c.code === "invalid_key" && c.origin === "record" && c.path?.length === 1) {
      const d = String(c.path[0]);
      i.has(d) || i.set(d, c), f = [d];
    } else return !1;
    for (const d of f)
      n.has(d) || n.set(d, {}), n.get(d)[l] = !0;
    return !0;
  };
  for (const c of t.issues) s(c, "l") || e.issues.push(c);
  for (const c of r.issues) s(c, "r") || e.issues.push(c);
  const a = [...n].filter(([, c]) => c.l && c.r).map(([c]) => c);
  if (a.length) {
    const c = o ? a.filter((l) => o.keys.includes(l)) : [];
    c.length && e.issues.push({
      ...o,
      keys: c
    });
    for (const l of a) !c.includes(l) && i.has(l) && e.issues.push(i.get(l));
  }
  const u = Mt(t.value, r.value);
  if (!u.valid) {
    if (le(e)) return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(u.mergeErrorPath)}`);
  }
  return e.value = u.data, e;
}
var js = /* @__PURE__ */ v("$ZodRecord", (e, t) => {
  M.init(e, t);
  const r = ne.memoizer;
  r?.attach(e), e._zod.parse = (n, o) => {
    const i = n.value;
    if (!Ae(i))
      return n.issues.push({
        expected: "record",
        code: "invalid_type",
        input: i,
        inst: e
      }), n;
    const s = [], a = t.keyType._zod.values;
    if (a && !t.partial) {
      n.value = r ? r.alloc(e, n, {}, o) : {};
      const u = /* @__PURE__ */ new Set();
      for (const l of a) if (typeof l == "string" || typeof l == "number" || typeof l == "symbol") {
        if (u.add(typeof l == "number" ? l.toString() : l), l === "__proto__") continue;
        const f = t.keyType._zod.run({
          value: l,
          issues: []
        }, o);
        if (f instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
        if (f.issues.length) {
          n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: f.issues.map((p) => ge(p, o, ue())),
            input: l,
            path: [l],
            inst: e
          });
          continue;
        }
        const d = f.value;
        if (d === "__proto__") continue;
        const m = t.valueType._zod.run({
          value: i[l],
          issues: []
        }, o);
        m instanceof Promise ? s.push(m.then((p) => {
          p.issues.length && n.issues.push(...Ie(l, p.issues)), n.value[d] = p.value;
        })) : (m.issues.length && n.issues.push(...Ie(l, m.issues)), n.value[d] = m.value);
      }
      let c;
      for (const l in i) if (!u.has(l))
        if (t.mode === "loose") {
          if (l === "__proto__") continue;
          n.value[l] = i[l];
        } else
          c = c ?? [], c.push(l);
      c && c.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: i,
        inst: e,
        keys: c,
        continue: !0
      });
    } else {
      n.value = r ? r.alloc(e, n, {}, o) : {};
      let u;
      for (const c of Reflect.ownKeys(i)) {
        if (c === "__proto__" || !Object.prototype.propertyIsEnumerable.call(i, c)) continue;
        let l = t.keyType._zod.run({
          value: c,
          issues: []
        }, o);
        if (l instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
        if (typeof c == "string" && er.test(c) && l.issues.length) {
          const m = t.keyType._zod.run({
            value: Number(c),
            issues: []
          }, o);
          if (m instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
          m.issues.length === 0 && (l = m);
        }
        if (l.issues.length) {
          t.mode === "loose" ? n.value[c] = i[c] : a ? (u = u ?? [], u.push(c)) : n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: l.issues.map((m) => ge(m, o, ue())),
            input: c,
            path: [c],
            inst: e
          });
          continue;
        }
        const f = l.value;
        if (f === "__proto__") continue;
        const d = t.valueType._zod.run({
          value: i[c],
          issues: []
        }, o);
        d instanceof Promise ? s.push(d.then((m) => {
          m.issues.length && n.issues.push(...Ie(c, m.issues)), n.value[f] = m.value;
        })) : (d.issues.length && n.issues.push(...Ie(c, d.issues)), n.value[f] = d.value);
      }
      u && u.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: i,
        inst: e,
        keys: u,
        continue: !0
      });
    }
    return s.length ? Promise.all(s).then(() => n) : n;
  };
}), Ds = /* @__PURE__ */ v("$ZodEnum", (e, t) => {
  M.init(e, t);
  const r = Nt(t.entries), n = new Set(r);
  e._zod.values = n, I(e, "pattern", (o) => {
    const i = Nt(o.def.entries).filter((s) => vo.has(typeof s));
    return new RegExp(i.length ? `^(${i.map((s) => Ne(s.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (o, i) => {
    const s = o.value;
    return n.has(s) || o.issues.push({
      code: "invalid_value",
      values: r,
      input: s,
      inst: e
    }), o;
  };
}), Cs = /* @__PURE__ */ v("$ZodLiteral", (e, t) => {
  M.init(e, t);
  const r = new Set(t.values);
  e._zod.values = r, I(e, "pattern", (n) => {
    const o = n.def.values;
    return new RegExp(o.length ? `^(${o.map((i) => typeof i == "string" ? Ne(i) : i ? Ne(i.toString()) : String(i)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (n, o) => {
    const i = n.value;
    return r.has(i) || n.issues.push({
      code: "invalid_value",
      values: t.values,
      input: i,
      inst: e
    }), n;
  };
}), Us = /* @__PURE__ */ v("$ZodTransform", (e, t) => {
  M.init(e, t), e._zod.optin = "optional", ne.memoizer?.guard(e), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new fn(e.constructor.name);
    const o = t.transform(r.value, r);
    if (n.async) return (o instanceof Promise ? o : Promise.resolve(o)).then((i) => (r.value = i, r));
    if (o instanceof Promise) throw new Ee();
    return r.value = o, r;
  };
});
function zr(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var zn = /* @__PURE__ */ v("$ZodOptional", (e, t) => {
  M.init(e, t), I(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", I(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), I(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Vt(n.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (r.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted") return r;
      const o = t.innerType._zod.run({
        value: r.value,
        issues: []
      }, n);
      return o instanceof Promise ? o.then((i) => zr(r, i)) : zr(r, o);
    }
    return t.innerType._zod.run(r, n);
  };
}), Hs = /* @__PURE__ */ v("$ZodExactOptional", (e, t) => {
  zn.init(e, t), I(e, "values", (r) => r.def.innerType._zod.values), I(e, "pattern", (r) => r.def.innerType._zod.pattern), e._zod.parse = (r, n) => t.innerType._zod.run(r, n);
}), Fs = /* @__PURE__ */ v("$ZodNullable", (e, t) => {
  M.init(e, t), I(e, "optin", (r) => r.def.innerType._zod.optin), I(e, "optout", (r) => r.def.innerType._zod.optout), I(e, "pattern", (r) => {
    const n = r.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Vt(n.source)}|null)$`) : void 0;
  }), I(e, "values", (r) => r.def.innerType._zod.values ? /* @__PURE__ */ new Set([...r.def.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), Ls = /* @__PURE__ */ v("$ZodDefault", (e, t) => {
  M.init(e, t), e._zod.optin = "defaulted", I(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const o = t.innerType._zod.run(r, n);
    return o instanceof Promise ? o.then((i) => Or(i, t)) : Or(o, t);
  };
});
function Or(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var Gs = /* @__PURE__ */ v("$ZodPrefault", (e, t) => {
  M.init(e, t), e._zod.optin = "defaulted", I(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), Bs = /* @__PURE__ */ v("$ZodNonOptional", (e, t) => {
  M.init(e, t), I(e, "values", (r) => {
    const n = r.def.innerType._zod.values;
    return n ? new Set([...n].filter((o) => o !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const o = t.innerType._zod.run(r, n);
    return o instanceof Promise ? o.then((i) => $r(i, e)) : $r(o, e);
  };
});
function $r(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function Ir(e, t, r, n) {
  return t.issues.length ? (e.value = r.catchValue({
    ...t,
    value: e.value,
    error: { issues: t.issues.map((o) => ge(o, n, ue())) },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var Js = /* @__PURE__ */ v("$ZodCatch", (e, t) => {
  M.init(e, t), I(e, "optin", (r) => r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), I(e, "optout", (r) => r.def.innerType._zod.optout), I(e, "values", (r) => r.def.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const o = t.innerType._zod.run({
      value: r.value,
      issues: []
    }, n);
    return o instanceof Promise ? o.then((i) => Ir(r, i, t, n)) : Ir(r, o, t, n);
  };
}), Vs = /* @__PURE__ */ v("$ZodPipe", (e, t) => {
  M.init(e, t), I(e, "values", (r) => r.def.in._zod.values), I(e, "optin", (r) => r.def.in._zod.optin), I(e, "optout", (r) => r.def.out._zod.optout), I(e, "propValues", (r) => r.def.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const i = t.out._zod.run(r, n);
      return i instanceof Promise ? i.then((s) => Ve(s, t.in, n)) : Ve(i, t.in, n);
    }
    const o = t.in._zod.run(r, n);
    return o instanceof Promise ? o.then((i) => Ve(i, t.out, n)) : Ve(o, t.out, n);
  };
});
function Ve(e, t, r) {
  return e.issues.some((n) => n.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, r);
}
var Ws = /* @__PURE__ */ v("$ZodReadonly", (e, t) => {
  M.init(e, t), I(e, "propValues", (r) => r.def.innerType._zod.propValues), I(e, "values", (r) => r.def.innerType._zod.values), I(e, "optin", (r) => r.def.innerType?._zod?.optin), I(e, "optout", (r) => r.def.innerType?._zod?.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward") return t.innerType._zod.run(r, n);
    const o = t.innerType._zod.run(r, n);
    return o instanceof Promise ? o.then(Tr) : Tr(o);
  };
});
function Tr(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var Ks = /* @__PURE__ */ v("$ZodCustom", (e, t) => {
  G.init(e, t), M.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, o = t.fn(n);
    if (o instanceof Promise) return o.then((i) => Ar(i, r, n, e));
    Ar(o, r, n, e);
  };
});
function Ar(e, t, r, n) {
  if (!e) {
    const o = {
      code: "custom",
      input: r,
      inst: n,
      path: [...n._zod.def.path ?? []],
      continue: !n._zod.def.abort
    };
    n._zod.def.params && (o.params = n._zod.def.params), t.issues.push(Be(o));
  }
}
var qs = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, Rt = "~memo", Nr = [];
function On(e) {
  return e !== null && typeof e == "object";
}
function Et(e) {
  return e.map((t) => t.path ? {
    ...t,
    path: t.path.slice()
  } : { ...t });
}
var $n = /* @__PURE__ */ new WeakMap(), De = 0, Xe = 1, Ue = 2;
function Qe(e, t, r) {
  const n = $n.get(e);
  if (n !== void 0) return n ? Ue : De;
  if (t.has(e)) return Ue;
  t.add(e);
  let o = De;
  const i = (c) => {
    if (o !== Ue && c?._zod) {
      const l = Qe(c, t, r);
      l > o && (o = l);
    }
  }, s = (c, l) => {
    let f = De;
    for (const d of Reflect.ownKeys(c)) {
      const m = Object.getOwnPropertyDescriptor(c, d);
      if (l && !m.enumerable) continue;
      const p = m.get ? Xe : m.value?._zod ? Qe(m.value, t, r) : De;
      p > f && (f = p);
    }
    return f;
  }, a = (c) => {
    c > o && (o = c);
  }, u = e._zod.def;
  switch (u.type) {
    case "object": {
      const c = en(u);
      a(c ? s(c, !0) : Xe), i(u.catchall);
      break;
    }
    case "array":
      i(u.element);
      break;
    case "tuple":
      for (const c of u.items) i(c);
      i(u.rest);
      break;
    case "record":
    case "map":
      i(u.keyType), i(u.valueType);
      break;
    case "set":
      i(u.valueType);
      break;
    case "union":
      for (const c of u.options) i(c);
      break;
    case "intersection":
      i(u.left), i(u.right);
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
      i(u.innerType);
      break;
    case "pipe":
      i(u.in), i(u.out);
      break;
    case "function":
      i(u.input), i(u.output);
      break;
    case "lazy": {
      const c = u._cachedInner ?? (r ? e._zod.innerType : void 0);
      a(c ? Qe(c, t, !1) : Xe);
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
      for (const c in u) {
        const l = Object.getOwnPropertyDescriptor(u, c);
        if (!l || l.get) continue;
        const f = l.value;
        if (!(!f || typeof f != "object")) {
          if (f._zod) i(f);
          else if (Array.isArray(f)) for (const d of f) i(d);
        }
      }
  }
  return t.delete(e), Ys(e, o);
}
function Ys(e, t) {
  return t !== Xe && $n.set(e, t === Ue), t;
}
function Xs(e, t) {
  let r = e.buckets.get(t);
  return r || (r = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, r)), r;
}
var We, Ke = [], Qs = {
  alloc(e, t, r) {
    const n = We;
    if (!n) return r;
    We = void 0;
    const o = {
      value: r,
      issues: null
    };
    return n.set(t.value, o), Ke.push(o), r;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const r = e._zod.parse, n = (o, i) => {
        if (i.direction !== "backward" && ta(i, o.value)) throw new qs();
        return r(o, i);
      };
      e._zod.parse = n, e._zod.run === r && (e._zod.run = n);
    });
  },
  attach(e) {
    var t;
    let r, n = !1, o, i;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const s = e._zod.parse, a = (u, c) => {
        if (r === void 0) {
          const w = Qe(e, /* @__PURE__ */ new Set(), !1);
          if (w === De)
            return e._zod.parse = s, e._zod.run === a && (e._zod.run = s), s(u, c);
          w === Ue || n ? r = !0 : n = !0;
        }
        const l = u.value;
        if (!On(l)) return s(u, c);
        let f = c[Rt];
        f || (f = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, c[Rt] = f);
        let d;
        o === c ? d = i : (d = Xs(f, e), o = c, i = d);
        const m = d.get(l);
        if (m)
          return u.value = m.value, m.issues ? m.issues.length && u.issues.push(...Et(m.issues)) : (u.memo = !0, f.backEdges ?? (f.backEdges = /* @__PURE__ */ new WeakSet()), f.backEdges.add(m.value)), u;
        We = d;
        const p = Ke.length, h = s(u, c);
        We = void 0;
        const g = Ke.length > p ? Ke.pop() : void 0;
        return h instanceof Promise ? h.then((w) => (g && (g.issues = w.issues.length ? Et(w.issues) : Nr), w)) : (g && (g.issues = h.issues.length ? Et(h.issues) : Nr), h);
      };
      e._zod.parse = a, e._zod.run === s && (e._zod.run = a);
    });
  }
};
function ea() {
  return Qs;
}
function ta(e, t) {
  const r = e[Rt]?.backEdges;
  return r !== void 0 && On(t) && r.has(t);
}
var ra = () => {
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
  function t(i) {
    return e[i] ?? null;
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
  function o(i, s) {
    return i === "number" && typeof s == "number" && !Number.isFinite(s) ? String(s) : n[i] ?? i;
  }
  return (i) => {
    switch (i.code) {
      case "invalid_type":
        return `Invalid input: expected ${o(i.expected)}, received ${o($o(i.input), i.input)}`;
      case "invalid_value":
        return i.values.length === 1 ? `Invalid input: expected ${sn(i.values[0])}` : `Invalid option: expected one of ${pr(i.values, "|")}`;
      case "too_big": {
        const s = i.exact ? "exactly " : i.inclusive ? "<=" : "<", a = t(i.origin);
        return a ? `Too big: expected ${i.origin ?? "value"} to have ${s}${i.maximum.toString()} ${a.unit ?? "elements"}` : `Too big: expected ${i.origin ?? "value"} to be ${s}${i.maximum.toString()}`;
      }
      case "too_small": {
        const s = i.exact ? "exactly " : i.inclusive ? ">=" : ">", a = t(i.origin);
        return a ? `Too small: expected ${i.origin} to have ${s}${i.minimum.toString()} ${a.unit}` : `Too small: expected ${i.origin} to be ${s}${i.minimum.toString()}`;
      }
      case "invalid_format": {
        const s = i;
        return s.format === "starts_with" ? `Invalid string: must start with "${s.prefix}"` : s.format === "ends_with" ? `Invalid string: must end with "${s.suffix}"` : s.format === "includes" ? `Invalid string: must include "${s.includes}"` : s.format === "regex" ? `Invalid string: must match pattern ${s.pattern}` : `Invalid ${r[s.format] ?? i.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${i.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${i.keys.length > 1 ? "s" : ""}: ${pr(i.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${i.origin}`;
      case "invalid_union":
        return i.options && Array.isArray(i.options) && i.options.length > 0 ? `Invalid discriminator value. Expected ${i.options.map((s) => `'${s}'`).join(" | ")}` : i.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${i.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function na() {
  return { localeError: ra() };
}
var xr, oa = class {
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
function ia() {
  return new oa();
}
(xr = globalThis).__zod_globalRegistry ?? (xr.__zod_globalRegistry = ia());
var Ce = globalThis.__zod_globalRegistry;
function In(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function sa(e, t) {
  return new e(In({
    type: "string",
    ...b(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function aa(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ua(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ca(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function la(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function fa(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function da(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ha(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function pa(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ma(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function va(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ga(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ya(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function wa(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ba(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function _a(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ka(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Sa(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ea(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function za(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Oa(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $a(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ia(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ta(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Aa(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Na(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function xa(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Pa(e, t) {
  return new e(In({
    type: "number",
    checks: [],
    ...b(t)
  }));
}
// @__NO_SIDE_EFFECTS__
function Za(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ma(e, t) {
  return new e({
    type: "boolean",
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ra(e) {
  return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function ja(e, t) {
  return new e({
    type: "never",
    ...b(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Pr(e, t) {
  return new pn({
    check: "less_than",
    ...b(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function zt(e, t) {
  return new pn({
    check: "less_than",
    ...b(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Zr(e, t) {
  return new mn({
    check: "greater_than",
    ...b(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Ot(e, t) {
  return new mn({
    check: "greater_than",
    ...b(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Mr(e, t) {
  return new xi({
    check: "multiple_of",
    ...b(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function Tn(e, t) {
  return new Zi({
    check: "max_length",
    ...b(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function ot(e, t) {
  return new Mi({
    check: "min_length",
    ...b(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function An(e, t) {
  return new Ri({
    check: "length_equals",
    ...b(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function Da(e, t) {
  return new ji({
    check: "string_format",
    format: "regex",
    ...b(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ca(e) {
  return new Di({
    check: "string_format",
    format: "lowercase",
    ...b(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Ua(e) {
  return new Ci({
    check: "string_format",
    format: "uppercase",
    ...b(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Ha(e, t) {
  return new Ui({
    check: "string_format",
    format: "includes",
    ...b(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function Fa(e, t) {
  return new Hi({
    check: "string_format",
    format: "starts_with",
    ...b(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function La(e, t) {
  return new Fi({
    check: "string_format",
    format: "ends_with",
    ...b(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ze(e) {
  return new Li({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ga(e) {
  return /* @__PURE__ */ Ze((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function Ba() {
  return /* @__PURE__ */ Ze((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function Ja() {
  return /* @__PURE__ */ Ze((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function Va() {
  return /* @__PURE__ */ Ze((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function Wa() {
  return /* @__PURE__ */ Ze((e) => po(e));
}
// @__NO_SIDE_EFFECTS__
function Ka(e, t, r) {
  return new e({
    type: "array",
    element: t,
    ...b(r)
  });
}
// @__NO_SIDE_EFFECTS__
function qa(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...b(r)
  });
}
// @__NO_SIDE_EFFECTS__
function Ya(e, t) {
  const r = /* @__PURE__ */ Xa((n) => (n.addIssue = (o) => {
    if (typeof o == "string") n.issues.push(Be(o, n.value, r._zod.def));
    else {
      const i = o;
      i.fatal && (i.continue = !1), i.code ?? (i.code = "custom"), "input" in i || (i.input = n.value), i.inst ?? (i.inst = r), i.continue ?? (i.continue = !r._zod.def.abort), n.issues.push(Be(i));
    }
  }, e(n.value, n)), t);
  return r;
}
// @__NO_SIDE_EFFECTS__
function Xa(e, t) {
  const r = new G({
    check: "custom",
    ...b(t)
  });
  return r._zod.check = e, r;
}
function He(e, ...t) {
  for (const r of t) for (const n of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, n) && be(e, n, r[n]);
  return e;
}
function Nn(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? Ce,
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
function we(e, t, r, n, o) {
  const i = typeof t.unrepresentable == "function" ? t.unrepresentable({
    zodSchema: e,
    path: n.path,
    message: o
  }) : t.unrepresentable;
  if (i === "any") return !1;
  if (i === void 0 || i === "throw") throw new Error(o);
  return Object.assign(r, i), !0;
}
function D(e, t, r = {
  path: [],
  schemaPath: []
}) {
  var n;
  const o = e._zod.def, i = t.seen.get(e);
  if (i)
    return i.count++, r.schemaPath.includes(e) && (i.cycle = r.path), i.schema;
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
      const f = s.schema, d = t.processors[o.type];
      if (!d) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);
      d(e, t, f, c);
    }
    const l = e._zod.parent;
    l && (s.ref || (s.ref = l), D(l, t, c), t.seen.get(l).isParent = !0);
  }
  const u = t.metadataRegistry.get(e);
  return u && He(s.schema, u), t.io === "input" && U(e) && (delete s.schema.examples, delete s.schema.default), t.io === "input" && "_prefault" in s.schema && ((n = s.schema).default ?? (n.default = s.schema._prefault)), delete s.schema._prefault, t.seen.get(e).schema;
}
function Rr(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function xn(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (e.external && e.sharedDefsExtractedFor === e.external) return;
  const n = /* @__PURE__ */ new Map();
  for (const s of e.seen.entries()) {
    const a = e.metadataRegistry.get(s[0])?.id;
    if (a) {
      const u = n.get(a);
      if (u && u !== s[0]) throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      n.set(a, s[0]);
    }
  }
  const o = (s) => {
    const a = e.target === "draft-2020-12" ? "$defs" : "definitions";
    if (e.external) {
      const f = e.external.registry.get(s[0])?.id, d = e.external.uri ?? ((p) => p);
      if (f) return { ref: d(f) };
      const m = s[1].defId ?? s[1].schema.id ?? `schema${e.counter++}`;
      return s[1].defId = m, {
        defId: m,
        ref: `${d("__shared")}#/${a}/${Rr(m)}`
      };
    }
    const u = "#", c = `${u}/${a}/`;
    if (s[1] === r && !s[1].schema.id) return { ref: u };
    const l = s[1].schema.id ?? `__schema${e.counter++}`;
    return {
      defId: l,
      ref: c + Rr(l)
    };
  }, i = (s) => {
    if (s[1].schema.$ref) return;
    const a = s[1], { ref: u, defId: c } = o(s);
    a.def = { ...a.schema }, c && (a.defId = c);
    const l = a.schema;
    for (const f in l) delete l[f];
    l.$ref = u;
  };
  if (e.cycles === "throw") for (const s of e.seen.entries()) {
    const a = s[1];
    if (a.cycle) throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
  }
  for (const s of e.seen.entries()) {
    const a = s[1];
    if (t === s[0]) {
      i(s);
      continue;
    }
    if (e.external) {
      const u = e.external.registry.get(s[0])?.id;
      if (t !== s[0] && u) {
        i(s);
        continue;
      }
    }
    if (e.metadataRegistry.get(s[0])?.id) {
      i(s);
      continue;
    }
    if (a.cycle) {
      i(s);
      continue;
    }
    a.count > 1 && e.reused === "ref" && i(s);
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
function Pn(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  const r = [];
  for (const n of t) {
    if (!n || typeof n != "object") return;
    Pn(n);
    const o = Object.keys(n);
    if (o.length !== 1 || o[0] !== "type") return;
    const i = n.type;
    for (const s of Array.isArray(i) ? i : [i]) {
      if (typeof s != "string") return;
      r.includes(s) || r.push(s);
    }
  }
  delete e.anyOf, e.type = r.length === 1 ? r[0] : r;
}
var Zn = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), jr = ["oneOf", "anyOf"];
function Dr(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function jt(e) {
  const t = [];
  for (const i of e) {
    if (typeof i != "object" || i.type !== "object") return null;
    for (const s in i) if (!Zn.has(s)) return null;
    t.push(i);
  }
  const r = {}, n = /* @__PURE__ */ new Set();
  for (const i of t) {
    for (const s in i.properties) {
      if (Object.prototype.hasOwnProperty.call(r, s)) continue;
      const a = [];
      for (const c of t) {
        const l = c.properties?.[s] ?? Dr(c);
        l != null && (a.some((f) => JSON.stringify(f) === JSON.stringify(l)) || a.push(l));
      }
      const u = a.length === 1 ? a[0] : jt(a) ?? { allOf: a };
      be(r, s, u);
    }
    for (const s of i.required ?? []) n.add(s);
  }
  const o = {
    type: "object",
    properties: r
  };
  if (n.size && (o.required = [...n]), t.every((i) => i.additionalProperties === !1)) o.additionalProperties = !1;
  else {
    const i = [];
    for (const s of t) {
      const a = Dr(s);
      a && !i.some((u) => JSON.stringify(u) === JSON.stringify(a)) && i.push(a);
    }
    i.length === 1 ? o.additionalProperties = i[0] : i.length > 1 && (o.additionalProperties = { allOf: i });
  }
  return o;
}
function Qa(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (const o of Zn) if (o in e) return;
  const r = t.filter((o) => jr.some((i) => Array.isArray(o[i])));
  let n = null;
  if (!r.length) n = jt(t);
  else {
    const o = r[0], i = jr.find((u) => Array.isArray(o[u]));
    if (Object.keys(o).length !== 1) return;
    const s = t.filter((u) => u !== o), a = o[i].map((u) => jt([...s, u]));
    if (a.some((u) => !u)) return;
    n = { [i]: a };
  }
  n && (delete e.allOf, He(e, n));
}
function Mn(e, t) {
  const r = e.seen.get(t);
  if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (a) => {
    const u = e.seen.get(a);
    if (u.ref === null) return;
    const c = u.def ?? u.schema, l = { ...c }, f = u.ref;
    if (u.ref = null, f) {
      n(f);
      const m = e.seen.get(f), p = m.schema;
      if (p.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (c.allOf = c.allOf ?? [], c.allOf.push(p)) : He(c, p), He(c, l), a._zod.parent === f) for (const h in c)
        h === "$ref" || h === "allOf" || h in l || delete c[h];
      if (p.$ref && m.def) for (const h in c)
        h === "$ref" || h === "allOf" || h in m.def && JSON.stringify(c[h]) === JSON.stringify(m.def[h]) && delete c[h];
    }
    const d = a._zod.parent;
    if (d && d !== f) {
      n(d);
      const m = e.seen.get(d);
      if (m?.schema.$ref && (c.$ref = m.schema.$ref, m.def))
        for (const p in c)
          p === "$ref" || p === "allOf" || p in m.def && JSON.stringify(c[p]) === JSON.stringify(m.def[p]) && delete c[p];
    }
    e.override({
      zodSchema: a,
      jsonSchema: c,
      path: u.path ?? []
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (const a of [...e.seen.entries()].reverse()) n(a[0]);
    if (e.target !== "openapi-3.0") for (const a of e.seen.entries()) Pn(a[1].def ?? a[1].schema);
    for (const a of e.deferred) a();
    if (e.intersections.length) {
      const a = /* @__PURE__ */ new Map();
      for (const u of e.seen.values()) for (const c of [u.schema, u.def]) {
        const l = c?.allOf;
        if (!Array.isArray(l)) continue;
        const f = a.get(l);
        f ? f.push(c) : a.set(l, [c]);
      }
      for (const u of e.intersections) for (const c of a.get(u) ?? []) Qa(c);
    }
  }
  const o = {};
  if (e.target === "draft-2020-12" ? o.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? o.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? o.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const a = e.external.registry.get(t)?.id;
    if (!a) throw new Error("Schema is missing an `id` property");
    o.$id = e.external.uri(a);
  }
  He(o, r.defId ? r.schema : r.def ?? r.schema);
  const i = e.metadataRegistry.get(t)?.id;
  i !== void 0 && o.id === i && delete o.id;
  const s = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external) for (const a of e.seen.entries()) {
    const u = a[1];
    u.def && u.defId && (u.def.id === u.defId && delete u.def.id, be(s, u.defId, u.def));
  }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(s).length > 0 && (e.target === "draft-2020-12" ? o.$defs = s : o.definitions = s);
  try {
    const a = JSON.parse(JSON.stringify(o));
    return Object.defineProperty(a, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: it(t, "input", e.processors),
          output: it(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), a;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function U(e, t) {
  const r = t ?? { seen: /* @__PURE__ */ new Set() };
  if (r.seen.has(e)) return !1;
  r.seen.add(e);
  const n = e._zod.def;
  if (n.type === "transform") return !0;
  if (n.type === "array") return U(n.element, r);
  if (n.type === "set") return U(n.valueType, r);
  if (n.type === "lazy") return U(n.getter(), r);
  if (n.type === "promise" || n.type === "optional" || n.type === "nonoptional" || n.type === "nullable" || n.type === "readonly" || n.type === "default" || n.type === "prefault" || n.type === "catch") return U(n.innerType, r);
  if (n.type === "intersection") return U(n.left, r) || U(n.right, r);
  if (n.type === "record" || n.type === "map") return U(n.keyType, r) || U(n.valueType, r);
  if (n.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : U(n.in, r) || U(n.out, r);
  if (n.type === "object") {
    for (const o in n.shape) if (U(n.shape[o], r)) return !0;
    return !1;
  }
  if (n.type === "union") {
    for (const o of n.options) if (U(o, r)) return !0;
    return !1;
  }
  if (n.type === "tuple") {
    for (const o of n.items) if (U(o, r)) return !0;
    return !!(n.rest && U(n.rest, r));
  }
  return !1;
}
var eu = (e, t = {}) => (r) => {
  const n = Nn({
    ...r,
    processors: t
  });
  return D(e, n), xn(n, e), Mn(n, e);
}, it = (e, t, r = {}) => (n) => {
  const { libraryOptions: o, target: i } = n ?? {}, s = Nn({
    ...o ?? {},
    target: i,
    io: t,
    processors: r
  });
  return D(e, s), xn(s, e), Mn(s, e);
}, xe = (e, t, r) => {
  (e[t] === void 0 || r > e[t]) && (e[t] = r);
}, Pe = (e, t, r) => {
  (e[t] === void 0 || r < e[t]) && (e[t] = r);
}, Cr = (e, t) => {
  xe(e, "minimum", t), Pe(e, "maximum", t);
}, Rn = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, jn = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, Dn = (e, t) => {
  e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
}, Cn = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, Ur = (e, t) => xe(e, "minimum", t.minimum), Hr = (e, t) => Pe(e, "maximum", t.maximum), Fr = (e) => (t, r) => {
  Cn(t, r.format);
  const [n, o] = e[r.format];
  xe(t, "minimum", n), Pe(t, "maximum", o);
}, tu = {
  greater_than: (e, t) => xe(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => Pe(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => Rn(e, t.value),
  number_format: Fr(an),
  bigint_format: Fr(yo),
  min_length: Ur,
  max_length: Hr,
  length_equals: (e, t) => Cr(e, t.length),
  min_size: Ur,
  max_size: Hr,
  size_equals: (e, t) => Cr(e, t.size),
  string_format: (e, t) => {
    Cn(e, t.format), t.pattern && jn(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => Dn(e, t.mime)
};
function re(e) {
  const t = {}, r = e._zod.def, n = e._zod.traits.has("$ZodCheck") ? [e, ...r.checks ?? []] : r.checks ?? [];
  for (const i of n) tu[i._zod.def.check]?.(t, i._zod.def);
  const o = e._zod.bag;
  o.minimum !== void 0 && xe(t, "minimum", o.minimum), o.exclusiveMinimum !== void 0 && xe(t, "exclusiveMinimum", o.exclusiveMinimum), o.maximum !== void 0 && Pe(t, "maximum", o.maximum), o.exclusiveMaximum !== void 0 && Pe(t, "exclusiveMaximum", o.exclusiveMaximum), o.multipleOf !== void 0 && Rn(t, o.multipleOf), o.format !== void 0 && (t.format ?? (t.format = o.format), o.format.includes("int") && (t.isInt = !0)), o.mime && Dn(t, o.mime);
  for (const i of o.patterns ?? []) jn(t, i);
  return t;
}
var ru = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, nu = /* @__PURE__ */ new Map([[_n, wi], [nr, bi]]), Un = (e) => nu.get(e) ?? e, ou = (e, t, r, n) => {
  const o = r;
  o.type = "string";
  const { minimum: i, maximum: s, format: a, patterns: u, contentEncoding: c, laxFormat: l } = re(e);
  if (typeof i == "number" && (o.minLength = i), typeof s == "number" && (o.maxLength = s), a && (o.format = ru[a] ?? a, o.format === "" && delete o.format, (a === "time" || l) && delete o.format), c && (o.contentEncoding = c), u && u.size > 0) {
    const f = [...u].map(Un);
    f.length === 1 ? o.pattern = f[0].source : f.length > 1 && (o.allOf = [...f.map((d) => ({
      ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: d.source
    }))]);
  }
}, iu = (e, t, r, n) => {
  const o = r, { minimum: i, maximum: s, multipleOf: a, exclusiveMaximum: u, exclusiveMinimum: c, isInt: l } = re(e);
  o.type = l ? "integer" : "number";
  const f = typeof c == "number" && c >= (i ?? Number.NEGATIVE_INFINITY), d = typeof u == "number" && u <= (s ?? Number.POSITIVE_INFINITY), m = t.target === "draft-04" || t.target === "openapi-3.0";
  if (f ? m ? (o.minimum = c, o.exclusiveMinimum = !0) : o.exclusiveMinimum = c : typeof i == "number" && (o.minimum = i), d ? m ? (o.maximum = u, o.exclusiveMaximum = !0) : o.exclusiveMaximum = u : typeof s == "number" && (o.maximum = s), a) {
    const p = /* @__PURE__ */ new Set();
    for (const w of a) Number.isFinite(w) && w !== 0 ? p.add(Math.abs(w)) : we(e, t, o, n, `A multipleOf divisor of ${w} cannot be represented in JSON Schema`);
    const [h, ...g] = p;
    h !== void 0 && (o.multipleOf = h), g.length && (o.allOf = [...o.allOf ?? [], ...g.map((w) => ({ multipleOf: w }))]);
  }
}, su = (e, t, r, n) => {
  r.type = "boolean";
}, au = (e, t, r, n) => {
  r.not = {};
}, uu = (e, t, r, n) => {
}, cu = (e, t, r, n) => {
  const o = e._zod.def, i = Nt(o.entries);
  if (i.length === 0) {
    r.not = {};
    return;
  }
  i.every((s) => typeof s == "number") && (r.type = "number"), i.every((s) => typeof s == "string") && (r.type = "string"), r.enum = i;
}, lu = (e, t, r, n) => {
  const o = e._zod.def;
  if (o.values.length === 0) {
    r.not = {};
    return;
  }
  const i = [];
  for (const s of o.values) if (s === void 0) {
    if (we(e, t, r, n, "Literal `undefined` cannot be represented in JSON Schema")) return;
  } else if (typeof s == "bigint") {
    if (we(e, t, r, n, "BigInt literals cannot be represented in JSON Schema")) return;
    i.push(Number(s));
  } else i.push(s);
  if (i.length !== 0)
    if (i.length === 1) {
      const s = i[0];
      r.type = s === null ? "null" : typeof s, t.target === "draft-04" || t.target === "openapi-3.0" ? r.enum = [s] : r.const = s;
    } else
      i.every((s) => typeof s == "number") && (r.type = "number"), i.every((s) => typeof s == "string") && (r.type = "string"), i.every((s) => typeof s == "boolean") && (r.type = "boolean"), i.every((s) => s === null) && (r.type = "null"), r.enum = i;
}, fu = (e, t, r, n) => {
  we(e, t, r, n, "Custom types cannot be represented in JSON Schema");
}, du = (e, t, r, n) => {
  we(e, t, r, n, "Transforms cannot be represented in JSON Schema");
}, hu = (e, t, r, n) => {
  const o = r, i = e._zod.def, { minimum: s, maximum: a } = re(e);
  typeof s == "number" && (o.minItems = s), typeof a == "number" && (o.maxItems = a), o.type = "array", o.items = D(i.element, t, {
    ...n,
    path: [...n.path, "items"]
  });
};
function st(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? st(t.out) : t.type === "catch" ? st(t.innerType) : e._zod.optin;
}
var pu = (e, t, r, n) => {
  const o = r, i = e._zod.def, s = i.shape;
  if (Object.getOwnPropertySymbols(s).length && we(e, t, o, n, "Symbol keys cannot be represented in JSON Schema")) return;
  o.type = "object", o.properties = {};
  for (const u in s) be(o.properties, u, D(s[u], t, {
    ...n,
    path: [
      ...n.path,
      "properties",
      u
    ]
  }));
  const a = [];
  for (const u of Object.keys(s)) {
    const c = i.shape[u];
    (t.io === "input" ? st(c) === void 0 : c._zod.optout === void 0) && a.push(u);
  }
  a.length > 0 && (o.required = a), i.catchall?._zod.def.type === "never" ? o.additionalProperties = !1 : i.catchall ? i.catchall && (o.additionalProperties = D(i.catchall, t, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : t.io === "output" && (o.additionalProperties = !1);
}, mu = (e, t, r, n) => {
  const o = e._zod.def, i = o.inclusive === !1, s = o.options.map((a, u) => D(a, t, {
    ...n,
    path: [
      ...n.path,
      i ? "oneOf" : "anyOf",
      u
    ]
  }));
  i ? r.oneOf = s : r.anyOf = s;
}, vu = (e, t, r, n) => {
  const o = e._zod.def, i = D(o.left, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      0
    ]
  }), s = D(o.right, t, {
    ...n,
    path: [
      ...n.path,
      "allOf",
      1
    ]
  }), a = (c) => "allOf" in c && Object.keys(c).length === 1, u = [...a(i) ? i.allOf : [i], ...a(s) ? s.allOf : [s]];
  r.allOf = u, t.intersections.push(u);
};
function Dt(e, t, r) {
  if (t.$ref) {
    if (r.has(t)) return t;
    r.add(t);
    const p = e.get(t)?.def;
    if (!p) return t;
    const h = Dt(e, p, r);
    return h === p ? t : h;
  }
  for (const p of ["anyOf", "oneOf"]) {
    const h = t[p];
    if (!Array.isArray(h)) continue;
    const g = h.map((w) => Dt(e, w, r));
    g.some((w, z) => w !== h[z]) && (t = {
      ...t,
      [p]: g
    });
  }
  const n = Array.isArray(t.type) ? t.type : [t.type], o = !n.includes("string") && n.some((p) => p === "number" || p === "integer"), i = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!o && !i?.some((p) => typeof p == "number")) return t;
  const { minimum: s, maximum: a, exclusiveMinimum: u, exclusiveMaximum: c, multipleOf: l, format: f, id: d, ...m } = t;
  return m.enum ? m.enum = m.enum.map((p) => typeof p == "number" ? String(p) : p) : typeof m.const == "number" && (m.const = String(m.const)), o && (m.type = "string", i || (m.pattern = (n.includes("number") ? er : Ii).source)), m;
}
var Ct = /* @__PURE__ */ new WeakMap();
function gu(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  const r = /* @__PURE__ */ new Map();
  for (const n of Ct.get(e) ?? []) {
    const o = e.seen.get(n), i = (o?.def ?? o?.schema)?.propertyNames;
    if (!i || i === !0 || r.has(i)) continue;
    const s = Dt(t, i, /* @__PURE__ */ new Set());
    s !== i && r.set(i, s);
  }
  if (r.size)
    for (const n of e.seen.values()) for (const o of [n.schema, n.def]) {
      const i = o && r.get(o.propertyNames);
      i && (o.propertyNames = i);
    }
}
var yu = (e, t, r, n) => {
  const o = r, i = e._zod.def;
  o.type = "object";
  const s = i.keyType, a = re(s).patterns;
  if (i.mode === "loose" && a && a.size > 0) {
    const l = D(i.valueType, t, {
      ...n,
      path: [
        ...n.path,
        "patternProperties",
        "*"
      ]
    });
    o.patternProperties = {};
    for (const f of a) be(o.patternProperties, Un(f).source, l);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      o.propertyNames = D(i.keyType, t, {
        ...n,
        path: [...n.path, "propertyNames"]
      });
      let l = Ct.get(t);
      l || (l = [], Ct.set(t, l), t.deferred.push(() => gu(t))), l.push(e);
    }
    o.additionalProperties = D(i.valueType, t, {
      ...n,
      path: [...n.path, "additionalProperties"]
    });
  }
  const u = s._zod.values, c = t.io === "input" && st(i.valueType) !== void 0;
  if (u && !i.partial && !c) {
    const l = [...u].filter((f) => typeof f == "string" || typeof f == "number");
    l.length > 0 && (o.required = l.map(String));
  }
}, wu = (e, t, r, n) => {
  const o = e._zod.def, i = D(o.innerType, t, n), s = t.seen.get(e);
  t.target === "openapi-3.0" ? (s.ref = o.innerType, r.nullable = !0) : r.anyOf = [i, { type: "null" }];
}, bu = (e, t, r, n) => {
  const o = e._zod.def;
  D(o.innerType, t, n);
  const i = t.seen.get(e);
  i.ref = o.innerType;
}, or = /* @__PURE__ */ Symbol();
function Hn(e, t, r, n, o) {
  let i = !1;
  const s = JSON.stringify(e, (a, u) => typeof u != "bigint" ? u : (i = !0, null));
  return i ? (we(t, r, n, o, "BigInt defaults cannot be represented in JSON Schema"), or) : JSON.parse(s);
}
var _u = (e, t, r, n) => {
  const o = e._zod.def;
  D(o.innerType, t, n);
  const i = t.seen.get(e);
  i.ref = o.innerType;
  const s = Hn(o.defaultValue, e, t, r, n);
  s !== or && (r.default = s);
}, ku = (e, t, r, n) => {
  const o = e._zod.def;
  D(o.innerType, t, n);
  const i = t.seen.get(e);
  if (i.ref = o.innerType, t.io !== "input") return;
  const s = Hn(o.defaultValue, e, t, r, n);
  s !== or && (r._prefault = s);
}, Su = (e, t, r, n) => {
  const o = e._zod.def;
  D(o.innerType, t, n);
  const i = t.seen.get(e);
  i.ref = o.innerType;
  let s;
  try {
    s = o.catchValue(void 0);
  } catch {
    we(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  r.default = s;
}, Eu = (e, t, r, n) => {
  const o = e._zod.def, i = o.in._zod.traits.has("$ZodTransform"), s = t.io === "input" ? i ? o.out : o.in : o.out;
  D(s, t, n);
  const a = t.seen.get(e);
  a.ref = s;
}, zu = (e, t, r, n) => {
  const o = e._zod.def;
  D(o.innerType, t, n);
  const i = t.seen.get(e);
  i.ref = o.innerType, r.readOnly = !0;
}, Fn = (e, t, r, n) => {
  const o = e._zod.def;
  D(o.innerType, t, n);
  const i = t.seen.get(e);
  i.ref = o.innerType;
}, Lr = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function qe(e, t, r) {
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
var Ou = (e, t) => {
  Uo.init(e, t), e.name = "ZodError";
  const r = Object.getPrototypeOf(e);
  Lr.has(r) || (Lr.add(r), qe(r, "format", (n) => (o) => Lo(n, o)), qe(r, "flatten", (n) => (o) => Fo(n, o)), qe(r, "addIssue", (n) => (o) => {
    n.issues.push(o), n.message = JSON.stringify(n.issues, xt, 2);
  }), qe(r, "addIssues", (n) => (o) => {
    n.issues.push(...o), n.message = JSON.stringify(n.issues, xt, 2);
  }), Object.defineProperty(r, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, X = /* @__PURE__ */ v("ZodError", Ou, void 0, { Parent: Error }), $u = /* @__PURE__ */ qt(X), Iu = /* @__PURE__ */ Yt(X), Tu = /* @__PURE__ */ Xt(X), Au = /* @__PURE__ */ Qt(X), Nu = /* @__PURE__ */ Ko(X), xu = /* @__PURE__ */ qo(X), Pu = /* @__PURE__ */ Yo(X), Zu = /* @__PURE__ */ Xo(X), Mu = /* @__PURE__ */ Qo(X), Ru = /* @__PURE__ */ ei(X), ju = /* @__PURE__ */ ti(X), Du = /* @__PURE__ */ ri(X);
function Cu() {
  ne.localeError || ue(na());
}
function mt() {
  ne.memoizer || ue({ memoizer: ea() });
}
var R = /* @__PURE__ */ v("ZodType", (e, t) => (Cu(), M.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(V(t, { checks: [...t.checks ?? [], ...e.map((r) => typeof r == "function" ? { _zod: {
      check: r,
      def: { check: "custom" },
      onattach: []
    } } : r)] }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return _e(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(Rc(e, t));
  },
  superRefine(e, t) {
    return this.check(jc(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ Ze(e));
  },
  optional() {
    return Jr(this);
  },
  exactOptional() {
    return Sc(this);
  },
  nullable() {
    return Vr(this);
  },
  nullish() {
    return Jr(Vr(this));
  },
  nonoptional(e) {
    return Tc(this, e);
  },
  array() {
    return q(this);
  },
  or(e) {
    return gc([this, e]);
  },
  and(e) {
    return wc(this, e);
  },
  transform(e) {
    return Wr(this, kc(e));
  },
  default(e) {
    return Oc(this, e);
  },
  prefault(e) {
    return Ic(this, e);
  },
  catch(e) {
    return Nc(this, e);
  },
  pipe(e) {
    return Wr(this, e);
  },
  readonly() {
    return Zc(this);
  },
  describe(e) {
    const t = this.clone();
    return Ce.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0) return Ce.get(this);
    const t = this.clone();
    return Ce.add(t, e[0]), t;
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
    return cn(this, "~standard", {
      ...gn(this),
      jsonSchema: {
        input: it(this, "input"),
        output: it(this, "output")
      }
    });
  },
  set "~standard"(e) {
    ye(this, "~standard", e);
  },
  parse: function e(t, r) {
    return $u(this, t, r, { callee: e });
  },
  parseAsync: async function e(t, r) {
    return await Iu(this, t, r, { callee: e });
  },
  safeParse(e, t) {
    return Tu(this, e, t);
  },
  async safeParseAsync(e, t) {
    return Au(this, e, t);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    ye(this, "spa", e);
  },
  validate(e, t) {
    return Jo(this, e, t);
  },
  validateAsync(e, t) {
    return Wo(this, e, t);
  },
  encode: function e(t, r) {
    return Nu(this, t, r, { callee: e });
  },
  decode: function e(t, r) {
    return xu(this, t, r, { callee: e });
  },
  encodeAsync: async function e(t, r) {
    return await Pu(this, t, r, { callee: e });
  },
  decodeAsync: async function e(t, r) {
    return await Zu(this, t, r, { callee: e });
  },
  safeEncode(e, t) {
    return Mu(this, e, t);
  },
  safeDecode(e, t) {
    return Ru(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return ju(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return Du(this, e, t);
  },
  toJSONSchema(e) {
    return eu(this, {})(e);
  },
  get description() {
    return Ce.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), Ln = /* @__PURE__ */ v("_ZodString", (e, t) => {
  rr.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => ou(e, r, n, o);
}, /* @__PURE__ */ ln({
  format: (e) => re(e).format ?? null,
  minLength: (e) => re(e).minimum ?? null,
  maxLength: (e) => re(e).maximum ?? null
}, {
  regex(...e) {
    return this.check(/* @__PURE__ */ Da(...e));
  },
  includes(...e) {
    return this.check(/* @__PURE__ */ Ha(...e));
  },
  startsWith(...e) {
    return this.check(/* @__PURE__ */ Fa(...e));
  },
  endsWith(...e) {
    return this.check(/* @__PURE__ */ La(...e));
  },
  min(...e) {
    return this.check(/* @__PURE__ */ ot(...e));
  },
  max(...e) {
    return this.check(/* @__PURE__ */ Tn(...e));
  },
  length(...e) {
    return this.check(/* @__PURE__ */ An(...e));
  },
  nonempty(...e) {
    return this.check(/* @__PURE__ */ ot(1, ...e));
  },
  lowercase(e) {
    return this.check(/* @__PURE__ */ Ca(e));
  },
  uppercase(e) {
    return this.check(/* @__PURE__ */ Ua(e));
  },
  trim() {
    return this.check(/* @__PURE__ */ Ba());
  },
  normalize(...e) {
    return this.check(/* @__PURE__ */ Ga(...e));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ Ja());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ Va());
  },
  slugify() {
    return this.check(/* @__PURE__ */ Wa());
  }
})), Uu = /* @__PURE__ */ v("ZodString", (e, t) => {
  rr.init(e, t), Ln.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ aa(Bu, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ ha(Vu, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ Ia(uc, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ pa(Wu, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ ua(Ju, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ ca(Ye, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ la(Ye, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ fa(Ye, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ da(Ye, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ ma(Ku, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ va(qu, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ ga(Yu, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ ya(Xu, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ za(ic, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ Oa(sc, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ wa(Qu, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ ba(ec, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ _a(tc, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ ka(rc, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ Sa(nc, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ Ea(oc, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ $a(ac, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ Ta(Hu, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ Aa(Fu, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ Na(Lu, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ xa(Gu, e));
  }
});
function $(e) {
  return /* @__PURE__ */ sa(Uu, e);
}
var j = /* @__PURE__ */ v("ZodStringFormat", (e, t) => {
  x.init(e, t), Ln.init(e, t);
}), Hu = /* @__PURE__ */ v("ZodISODateTime", (e, t) => {
  cs.init(e, t), j.init(e, t);
}), Fu = /* @__PURE__ */ v("ZodISODate", (e, t) => {
  ls.init(e, t), j.init(e, t);
}), Lu = /* @__PURE__ */ v("ZodISOTime", (e, t) => {
  fs.init(e, t), j.init(e, t);
}), Gu = /* @__PURE__ */ v("ZodISODuration", (e, t) => {
  ds.init(e, t), j.init(e, t);
}), Bu = /* @__PURE__ */ v("ZodEmail", (e, t) => {
  Ki.init(e, t), j.init(e, t);
}), Ju = /* @__PURE__ */ v("ZodGUID", (e, t) => {
  Vi.init(e, t), j.init(e, t);
}), Ye = /* @__PURE__ */ v("ZodUUID", (e, t) => {
  Wi.init(e, t), j.init(e, t);
}), Vu = /* @__PURE__ */ v("ZodURL", (e, t) => {
  ts.init(e, t), j.init(e, t);
}), Wu = /* @__PURE__ */ v("ZodEmoji", (e, t) => {
  rs.init(e, t), j.init(e, t);
}), Ku = /* @__PURE__ */ v("ZodNanoID", (e, t) => {
  ns.init(e, t), j.init(e, t);
}), qu = /* @__PURE__ */ v("ZodCUID", (e, t) => {
  os.init(e, t), j.init(e, t);
}), Yu = /* @__PURE__ */ v("ZodCUID2", (e, t) => {
  is.init(e, t), j.init(e, t);
}), Xu = /* @__PURE__ */ v("ZodULID", (e, t) => {
  ss.init(e, t), j.init(e, t);
}), Qu = /* @__PURE__ */ v("ZodXID", (e, t) => {
  as.init(e, t), j.init(e, t);
}), ec = /* @__PURE__ */ v("ZodKSUID", (e, t) => {
  us.init(e, t), j.init(e, t);
}), tc = /* @__PURE__ */ v("ZodIPv4", (e, t) => {
  hs.init(e, t), j.init(e, t);
}), rc = /* @__PURE__ */ v("ZodIPv6", (e, t) => {
  ms.init(e, t), j.init(e, t);
}), nc = /* @__PURE__ */ v("ZodCIDRv4", (e, t) => {
  vs.init(e, t), j.init(e, t);
}), oc = /* @__PURE__ */ v("ZodCIDRv6", (e, t) => {
  ys.init(e, t), j.init(e, t);
}), ic = /* @__PURE__ */ v("ZodBase64", (e, t) => {
  ws.init(e, t), j.init(e, t);
}), sc = /* @__PURE__ */ v("ZodBase64URL", (e, t) => {
  _s.init(e, t), j.init(e, t);
}), ac = /* @__PURE__ */ v("ZodE164", (e, t) => {
  ks.init(e, t), j.init(e, t);
}), uc = /* @__PURE__ */ v("ZodJWT", (e, t) => {
  Es.init(e, t), j.init(e, t);
}), Gn = /* @__PURE__ */ v("ZodNumber", (e, t) => {
  kn.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => iu(e, r, n, o), e.isFinite = !0;
}, /* @__PURE__ */ ln({
  minValue: (e) => {
    const { minimum: t, exclusiveMinimum: r } = re(e);
    return Math.max(t ?? Number.NEGATIVE_INFINITY, r ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (e) => {
    const { maximum: t, exclusiveMaximum: r } = re(e);
    return Math.min(t ?? Number.POSITIVE_INFINITY, r ?? Number.POSITIVE_INFINITY);
  },
  isInt: (e) => {
    const { isInt: t, multipleOf: r } = re(e);
    return !!t || !!r?.some(Number.isSafeInteger);
  },
  format: (e) => re(e).format ?? null
}, {
  gt(e, t) {
    return this.check(/* @__PURE__ */ Zr(e, t));
  },
  gte(e, t) {
    return this.check(/* @__PURE__ */ Ot(e, t));
  },
  min(e, t) {
    return this.check(/* @__PURE__ */ Ot(e, t));
  },
  lt(e, t) {
    return this.check(/* @__PURE__ */ Pr(e, t));
  },
  lte(e, t) {
    return this.check(/* @__PURE__ */ zt(e, t));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ zt(e, t));
  },
  int(e) {
    return this.check(Gr(e));
  },
  safe(e) {
    return this.check(Gr(e));
  },
  positive(e) {
    return this.check(/* @__PURE__ */ Zr(0, e));
  },
  nonnegative(e) {
    return this.check(/* @__PURE__ */ Ot(0, e));
  },
  negative(e) {
    return this.check(/* @__PURE__ */ Pr(0, e));
  },
  nonpositive(e) {
    return this.check(/* @__PURE__ */ zt(0, e));
  },
  multipleOf(e, t) {
    return this.check(/* @__PURE__ */ Mr(e, t));
  },
  step(e, t) {
    return this.check(/* @__PURE__ */ Mr(e, t));
  },
  finite() {
    return this;
  }
}));
function ve(e) {
  return /* @__PURE__ */ Pa(Gn, e);
}
var cc = /* @__PURE__ */ v("ZodNumberFormat", (e, t) => {
  zs.init(e, t), Gn.init(e, t);
});
function Gr(e) {
  return /* @__PURE__ */ Za(cc, e);
}
var lc = /* @__PURE__ */ v("ZodBoolean", (e, t) => {
  Os.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => su(e, r, n, o);
});
function se(e) {
  return /* @__PURE__ */ Ma(lc, e);
}
var fc = /* @__PURE__ */ v("ZodUnknown", (e, t) => {
  $s.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => uu(e, r, n, o);
});
function at() {
  return /* @__PURE__ */ Ra(fc);
}
var dc = /* @__PURE__ */ v("ZodNever", (e, t) => {
  Is.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => au(e, r, n, o);
});
function hc(e) {
  return /* @__PURE__ */ ja(dc, e);
}
var pc = /* @__PURE__ */ v("ZodArray", (e, t) => {
  mt(), Ns.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => hu(e, r, n, o), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ ot(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ ot(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ Tn(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ An(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function q(e, t) {
  return /* @__PURE__ */ Ka(pc, e, t);
}
var mc = /* @__PURE__ */ v("ZodObject", (e, t) => {
  mt(), Zs.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => pu(e, r, n, o), xo(e, "shape", (r) => r._zod.def.shape, !1);
}, {
  keyof() {
    return ut(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(V(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(V(this._zod.def, { catchall: at() }));
  },
  loose() {
    return this.clone(V(this._zod.def, { catchall: at() }));
  },
  strict() {
    return this.clone(V(this._zod.def, { catchall: hc() }));
  },
  strip() {
    return this.clone(V(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return _o(this, e);
  },
  safeExtend(e) {
    return ko(this, e);
  },
  merge(e) {
    return So(this, e);
  },
  pick(e) {
    return wo(this, e);
  },
  omit(e) {
    return bo(this, e);
  },
  partial(...e) {
    return mr(Bn, this, e[0]);
  },
  exactPartial(...e) {
    return mr(Jn, this, e[0], "exactPartial");
  },
  required(...e) {
    return Eo(Vn, this, e[0]);
  }
});
function C(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ...b(t)
  };
  return new mc(r);
}
var vc = /* @__PURE__ */ v("ZodUnion", (e, t) => {
  Ms.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => mu(e, r, n, o), e.options = t.options;
});
function gc(e, t) {
  return new vc({
    type: "union",
    options: e,
    ...b(t)
  });
}
var yc = /* @__PURE__ */ v("ZodIntersection", (e, t) => {
  Rs.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => vu(e, r, n, o);
});
function wc(e, t) {
  return new yc({
    type: "intersection",
    left: e,
    right: t
  });
}
var Br = /* @__PURE__ */ v("ZodRecord", (e, t) => {
  mt(), js.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => yu(e, r, n, o), e.keyType = t.keyType, e.valueType = t.valueType;
});
function vt(e, t, r) {
  return !t || !t._zod ? new Br({
    type: "record",
    keyType: $(),
    valueType: e,
    ...b(t)
  }) : new Br({
    type: "record",
    keyType: e,
    valueType: t,
    ...b(r)
  });
}
var Ut = /* @__PURE__ */ v("ZodEnum", (e, t) => {
  Ds.init(e, t), R.init(e, t), e._zod.processJSONSchema = (n, o, i) => cu(e, n, o, i), e.enum = t.entries, e.options = [...e._zod.values];
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, o) => {
    const i = {};
    for (const s of n) if (r.has(s)) i[s] = t.entries[s];
    else throw new Error(`Key ${s} not found in enum`);
    return new Ut({
      ...t,
      checks: [],
      ...b(o),
      entries: i
    });
  }, e.exclude = (n, o) => {
    const i = { ...t.entries };
    for (const s of n) if (r.has(s)) delete i[s];
    else throw new Error(`Key ${s} not found in enum`);
    return new Ut({
      ...t,
      checks: [],
      ...b(o),
      entries: i
    });
  };
});
function ut(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new Ut({
    type: "enum",
    entries: r,
    ...b(t)
  });
}
var bc = /* @__PURE__ */ v("ZodLiteral", (e, t) => {
  Cs.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => lu(e, r, n, o), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
    if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
    return t.values[0];
  } });
});
function Ht(e, t) {
  return new bc({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...b(t)
  });
}
var _c = /* @__PURE__ */ v("ZodTransform", (e, t) => {
  mt(), Us.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => du(e, r, n, o), e._zod.parse = (r, n) => {
    if (n.direction === "backward") throw new fn(e.constructor.name);
    r.addIssue = (i) => {
      if (typeof i == "string") r.issues.push(Be(i, r.value, t));
      else {
        const s = i;
        s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = r.value), s.inst ?? (s.inst = e), r.issues.push(Be(s));
      }
    };
    const o = t.transform(r.value, r);
    return o instanceof Promise ? o.then((i) => (r.value = i, r)) : (r.value = o, r);
  };
});
function kc(e) {
  return new _c({
    type: "transform",
    transform: e
  });
}
var Bn = /* @__PURE__ */ v("ZodOptional", (e, t) => {
  zn.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => Fn(e, r, n, o), e.unwrap = () => e._zod.def.innerType;
});
function Jr(e) {
  return new Bn({
    type: "optional",
    innerType: e
  });
}
var Jn = /* @__PURE__ */ v("ZodExactOptional", (e, t) => {
  Hs.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => Fn(e, r, n, o), e.unwrap = () => e._zod.def.innerType;
});
function Sc(e) {
  return new Jn({
    type: "optional",
    innerType: e
  });
}
var Ec = /* @__PURE__ */ v("ZodNullable", (e, t) => {
  Fs.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => wu(e, r, n, o), e.unwrap = () => e._zod.def.innerType;
});
function Vr(e) {
  return new Ec({
    type: "nullable",
    innerType: e
  });
}
var zc = /* @__PURE__ */ v("ZodDefault", (e, t) => {
  Ls.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => _u(e, r, n, o), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Oc(e, t) {
  return new zc({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : on(t);
    }
  });
}
var $c = /* @__PURE__ */ v("ZodPrefault", (e, t) => {
  Gs.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => ku(e, r, n, o), e.unwrap = () => e._zod.def.innerType;
});
function Ic(e, t) {
  return new $c({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : on(t);
    }
  });
}
var Vn = /* @__PURE__ */ v("ZodNonOptional", (e, t) => {
  Bs.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => bu(e, r, n, o), e.unwrap = () => e._zod.def.innerType;
});
function Tc(e, t) {
  return new Vn({
    type: "nonoptional",
    innerType: e,
    ...b(t)
  });
}
var Ac = /* @__PURE__ */ v("ZodCatch", (e, t) => {
  Js.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => Su(e, r, n, o), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Nc(e, t) {
  return new Ac({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : Zo(t)
  });
}
var xc = /* @__PURE__ */ v("ZodPipe", (e, t) => {
  Vs.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => Eu(e, r, n, o), e.in = t.in, e.out = t.out;
});
function Wr(e, t) {
  return new xc({
    type: "pipe",
    in: e,
    out: t
  });
}
var Pc = /* @__PURE__ */ v("ZodReadonly", (e, t) => {
  Ws.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => zu(e, r, n, o), e.unwrap = () => e._zod.def.innerType;
});
function Zc(e) {
  return new Pc({
    type: "readonly",
    innerType: e
  });
}
var Mc = /* @__PURE__ */ v("ZodCustom", (e, t) => {
  Ks.init(e, t), R.init(e, t), e._zod.processJSONSchema = (r, n, o) => fu(e, r, n, o);
});
function Rc(e, t = {}) {
  return /* @__PURE__ */ qa(Mc, e, t);
}
function jc(e, t) {
  return /* @__PURE__ */ Ya(e, t);
}
var Dc = [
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
], Cc = [
  "Development",
  "Graphics",
  "Help",
  "Internet",
  "Multimedia",
  "Office",
  "System",
  "Utilities"
], Uc = [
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
function Wn(e) {
  if (!e || e.length > 1024 || e.startsWith("/") || e.endsWith("/") || /[\u0000-\u001f\u007f\\]/.test(e) || /^[A-Za-z]:/.test(e)) return !1;
  for (const t of e.split("/"))
    if (!t || t === "." || t === ".." || new TextEncoder().encode(t).length > 255) return !1;
  return !0;
}
var ce = $().refine((e) => Wn(e), { message: "Path must be a safe relative package path." }).refine((e) => e.startsWith("app/"), { message: "Application paths must be under app/." }), Kn = C({
  html: ce.optional(),
  module: ce.optional(),
  worker: ce.optional(),
  variant: vt($().min(1).max(64), C({
    html: ce.optional(),
    module: ce.optional()
  })).optional()
}).refine((e) => !!(e.html || e.module || e.worker || e.variant && Object.keys(e.variant).length), { message: "Entry must define html, module, worker or at least one variant." }), Hc = C({
  format: Ht("hmng"),
  formatVersion: ve().int().min(1),
  id: $().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, "Invalid application id.").min(3).max(128),
  name: $().min(1).max(60),
  version: $().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, "Invalid semantic version."),
  description: $().max(200).optional(),
  author: $().max(80).optional(),
  license: $().max(40).optional(),
  homepage: $().url().optional(),
  icon: ce.optional(),
  category: ut(Cc).optional(),
  createdAt: $().optional(),
  entry: Kn,
  runtimes: q($().min(1).max(48)).min(1),
  requiredRuntimes: q($().min(1).max(48)).optional(),
  window: C({
    width: ve().int().min(160).max(8192).optional(),
    height: ve().int().min(160).max(8192).optional(),
    minWidth: ve().int().min(120).max(8192).optional(),
    minHeight: ve().int().min(120).max(8192).optional(),
    resizable: se().optional()
  }).optional(),
  permissions: q(ut(Dc)).default([]),
  network: C({ allowedHosts: q($().min(1).max(253)).max(64).optional() }).optional(),
  capabilities: C({ wasm: C({
    gc: se().optional(),
    simd: se().optional(),
    threads: se().optional(),
    exceptions: se().optional(),
    componentModel: se().optional()
  }).optional() }).optional(),
  compatibility: C({ minRuntime: $().optional() }).optional(),
  imports: vt($().min(1).max(120), $().min(1).max(120)).optional(),
  dependencies: q(C({
    name: $().min(1).max(120),
    version: $().max(60).optional(),
    shared: se().optional(),
    bundled: se().optional()
  })).optional(),
  source: C({
    languages: q($()).optional(),
    adapters: q($()).optional()
  }).optional(),
  build: C({
    compiler: $().optional(),
    compilerVersion: $().optional(),
    builtAt: $().optional()
  }).optional(),
  signature: C({ path: ce.or(Ht("META-INF/signature.json")).optional() }).optional(),
  update: C({
    feed: $().optional(),
    channel: $().optional()
  }).optional()
}).catchall(at()), Fc = C({
  id: $().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "Invalid module id."),
  type: ut(Uc),
  path: ce,
  language: $().max(40).optional(),
  entry: se().optional(),
  dependencies: q($().min(1).max(120)).optional(),
  features: vt($(), se()).optional(),
  integrity: $().regex(/^sha256-[0-9a-f]{64}$/).optional()
}).catchall(at()), Lc = C({
  path: ce,
  mediaType: $().min(1).max(120),
  size: ve().int().min(0).optional()
}), Gc = C({
  format: ve().int().min(1),
  entry: Kn,
  modules: q(Fc).default([]),
  assets: q(Lc).default([]),
  packages: q($().min(1)).default([])
}), Bc = C({
  algorithm: Ht("sha256"),
  files: vt($(), C({
    size: ve().int().min(0),
    sha256: $().regex(/^[0-9a-f]{64}$/)
  }))
});
function Jc(e) {
  const t = Hc.safeParse(e);
  if (!t.success) return {
    ok: !1,
    errors: t.error.issues.map((o) => `${o.path.join(".") || "manifest"}: ${o.message}`)
  };
  const r = t.data;
  if (r.formatVersion > 1) return {
    ok: !1,
    errors: [`Unsupported HMNG format version ${r.formatVersion}. This runtime supports version 1.`]
  };
  const n = [];
  return et(r.entry).length || n.push("entry: no entry path found."), r.icon && !r.icon.startsWith("app/") && n.push("icon: must be under app/."), r.signature?.path && !r.signature.path.startsWith("META-INF/") && n.push("signature.path: must be under META-INF/."), {
    ok: n.length === 0,
    manifest: n.length ? void 0 : r,
    errors: n
  };
}
function et(e) {
  const t = [];
  if (e.html && t.push(e.html), e.module && t.push(e.module), e.worker && t.push(e.worker), e.variant) for (const r of Object.values(e.variant))
    r.html && t.push(r.html), r.module && t.push(r.module);
  return Array.from(new Set(t));
}
function ir(e) {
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
function Vc(e) {
  const t = e.toLowerCase();
  if (/^(text\/|application\/(json|xml|javascript|x-javascript))/.test(t)) return !0;
  if (t.includes("/")) return t === "image/svg+xml";
  const r = ir(t);
  return /^(text\/|application\/(json|xml|javascript))/.test(r) || r === "image/svg+xml";
}
var uf = new TextEncoder(), Wc = new TextDecoder("utf-8", { fatal: !1 });
function te(e) {
  return Wc.decode(e);
}
function Kc(e) {
  let t = "";
  for (let r = 0; r < e.length; r++) t += e[r].toString(16).padStart(2, "0");
  return t;
}
function ct(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode.apply(null, Array.from(e.subarray(n, n + 32768)));
  return btoa(t);
}
function lt(e) {
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}
var cf = (() => {
  const e = /* @__PURE__ */ new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let r = t;
    for (let n = 0; n < 8; n++) r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    e[t] = r >>> 0;
  }
  return e;
})();
async function Kr(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new y("HMNG_INTEGRITY", "SHA-256 is not available in this environment.");
  const r = new Uint8Array(e.byteLength);
  r.set(e);
  const n = await t.digest("SHA-256", r.buffer);
  return Kc(new Uint8Array(n));
}
function qc(e, t = "path") {
  if (!Wn(e)) throw new y("HMNG_UNSAFE_PATH", `Unsafe ${t}: "${e}".`);
}
function qr(e) {
  const t = [];
  for (const r of e.replace(/\\/g, "/").split("/"))
    if (!(!r || r === "."))
      if (r === "..") {
        if (!t.length) return "";
        t.pop();
      } else t.push(r);
  return t.join("/");
}
function qn(e, t) {
  if (t.startsWith("/")) return qr("app/" + t.replace(/^\/+/, ""));
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
  return qr(r ? `${r}/${t}` : t);
}
function Yr(e) {
  return String(e).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function Yc(e, t) {
  const r = (i) => {
    const [s] = String(i).split(/[+-]/);
    return s.split(".").map((a) => Number.parseInt(a, 10) || 0);
  }, n = r(e), o = r(t);
  for (let i = 0; i < 3; i++) {
    const s = (n[i] || 0) - (o[i] || 0);
    if (s !== 0) return s > 0 ? 1 : -1;
  }
  return 0;
}
var W = Uint8Array, Te = Uint16Array, Xc = Int32Array, Yn = new W([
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
]), Xn = new W([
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
]), Qc = new W([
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
]), Qn = function(e, t) {
  for (var r = new Te(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
  for (var o = new Xc(r[30]), n = 1; n < 30; ++n) for (var i = r[n]; i < r[n + 1]; ++i) o[i] = i - r[n] << 5 | n;
  return {
    b: r,
    r: o
  };
}, eo = Qn(Yn, 2), to = eo.b, el = eo.r;
to[28] = 258, el[258] = 28;
var ro = Qn(Xn, 0), tl = ro.b, lf = ro.r, Ft = new Te(32768);
for (var A = 0; A < 32768; ++A) {
  var he = (A & 43690) >> 1 | (A & 21845) << 1;
  he = (he & 52428) >> 2 | (he & 13107) << 2, he = (he & 61680) >> 4 | (he & 3855) << 4, Ft[A] = ((he & 65280) >> 8 | (he & 255) << 8) >> 1;
}
var Fe = (function(e, t, r) {
  for (var n = e.length, o = 0, i = new Te(t); o < n; ++o) e[o] && ++i[e[o] - 1];
  var s = new Te(t);
  for (o = 1; o < t; ++o) s[o] = s[o - 1] + i[o - 1] << 1;
  var a;
  if (r) {
    a = new Te(1 << t);
    var u = 15 - t;
    for (o = 0; o < n; ++o) if (e[o])
      for (var c = o << 4 | e[o], l = t - e[o], f = s[e[o] - 1]++ << l, d = f | (1 << l) - 1; f <= d; ++f) a[Ft[f] >> u] = c;
  } else
    for (a = new Te(n), o = 0; o < n; ++o) e[o] && (a[o] = Ft[s[e[o] - 1]++] >> 15 - e[o]);
  return a;
}), Je = new W(288);
for (var A = 0; A < 144; ++A) Je[A] = 8;
for (var A = 144; A < 256; ++A) Je[A] = 9;
for (var A = 256; A < 280; ++A) Je[A] = 7;
for (var A = 280; A < 288; ++A) Je[A] = 8;
var no = new W(32);
for (var A = 0; A < 32; ++A) no[A] = 5;
var rl = /* @__PURE__ */ Fe(Je, 9, 1), nl = /* @__PURE__ */ Fe(no, 5, 1), $t = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
  return t;
}, ee = function(e, t, r) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8) >> (t & 7) & r;
}, It = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, ol = function(e) {
  return (e + 7) / 8 | 0;
}, sr = function(e, t, r) {
  return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new W(e.subarray(t, r));
}, il = [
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
], J = function(e, t, r) {
  var n = new Error(t || il[e]);
  if (n.code = e, Error.captureStackTrace && Error.captureStackTrace(n, J), !r) throw n;
  return n;
}, sl = function(e, t, r, n) {
  var o = e.length, i = n ? n.length : 0, s = o * 8, a = !r, u = t.i, c = a || u != 2, l = t.f || 0, f = t.p || 0, d = t.b || 0, m = t.l, p = t.d, h = t.m, g = t.n;
  if (!o || l && !m) return a ? new W(0) : r.subarray(0, t.b || 0);
  a && (r = new W(o * 3));
  var w = function(fr) {
    var dr = r.length;
    if (fr > dr) {
      var hr = new W(Math.max(dr * 2, fr));
      hr.set(r), r = hr;
    }
  };
  do {
    if (!m) {
      l = ee(e, f, 1);
      var z = ee(e, f + 1, 3);
      if (f += 3, z)
        if (z == 1) m = rl, p = nl, h = 9, g = 5;
        else if (z == 2) {
          var k = ee(e, f, 31) + 257, P = ee(e, f + 10, 15) + 4, Q = k + ee(e, f + 5, 31) + 1;
          f += 14;
          for (var H = new W(Q), Z = new W(19), O = 0; O < P; ++O) Z[Qc[O]] = ee(e, f + O * 3, 7);
          f += P * 3;
          for (var oe = $t(Z), de = (1 << oe) - 1, _ = Fe(Z, oe, 1), O = 0; O < Q; ) {
            var B = _[ee(e, f, de)];
            f += B & 15;
            var S = B >> 4;
            if (S < 16) H[O++] = S;
            else {
              var N = 0, K = 0;
              for (S == 16 ? (K = 3 + ee(e, f, 3), f += 2, N = H[O - 1]) : S == 17 ? (K = 3 + ee(e, f, 7), f += 3) : S == 18 && (K = 11 + ee(e, f, 127), f += 7); K--; ) H[O++] = N;
            }
          }
          var ie = H.subarray(0, k), F = H.subarray(k);
          h = $t(ie), g = $t(F), m = Fe(ie, h, 1), p = Fe(F, g, 1);
        } else J(1);
      else {
        var S = ol(f) + 4, T = e[S - 4] | e[S - 3] << 8, E = S + T;
        if (E > o) {
          u && J(0);
          break;
        }
        c && w(d + T), r.set(e.subarray(S, Math.min(E, S + r.length - d)), d), t.b = d += T, t.p = f = E * 8, t.f = l;
        continue;
      }
      if (f > s) {
        u && J(0);
        break;
      }
    }
    c && w(d + 131072);
    for (var Oe = (1 << h) - 1, gt = (1 << g) - 1, yt = f; ; yt = f) {
      var N = m[It(e, f) & Oe], $e = N >> 4;
      if (f += N & 15, f > s) {
        u && J(0);
        break;
      }
      if (N || J(2), $e < 256) r[d++] = $e;
      else if ($e == 256) {
        yt = f, m = null;
        break;
      } else {
        var ur = $e - 254;
        if ($e > 264) {
          var O = $e - 257, Re = Yn[O];
          ur = ee(e, f, (1 << Re) - 1) + to[O], f += Re;
        }
        var wt = p[It(e, f) & gt], bt = wt >> 4;
        wt || J(3), f += wt & 15;
        var F = tl[bt];
        if (bt > 3) {
          var Re = Xn[bt];
          F += It(e, f) & (1 << Re) - 1, f += Re;
        }
        if (f > s) {
          u && J(0);
          break;
        }
        c && w(d + 131072);
        var cr = d + ur;
        if (d < F) {
          var lr = i - F, so = Math.min(F, cr);
          for (lr + d < 0 && J(3); d < so; ++d) r[d] = n[lr + d];
        }
        for (; d < cr; ++d) r[d] = r[d - F];
      }
    }
    t.l = m, t.p = yt, t.b = d, t.f = l, m && (l = 1, t.m = h, t.d = p, t.n = g);
  } while (!l && (c || d < r.length));
  return d != r.length && a ? sr(r, 0, d) : r.subarray(0, d);
}, al = /* @__PURE__ */ new W(0), ae = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, Y = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, Le = function(e, t) {
  return Y(e, t) + Y(e, t + 4) * 4294967296;
};
function ul(e, t) {
  return sl(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var Lt = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), cl = 0;
try {
  Lt.decode(al, { stream: !0 }), cl = 1;
} catch {
}
var ll = function(e) {
  for (var t = "", r = 0; ; ) {
    var n = e[r++], o = (n > 127) + (n > 223) + (n > 239);
    if (r + o > e.length) return {
      s: t,
      r: sr(e, r - 1)
    };
    o ? o == 3 ? (n = ((n & 15) << 18 | (e[r++] & 63) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) - 65536, t += String.fromCharCode(55296 | n >> 10, 56320 | n & 1023)) : o & 1 ? t += String.fromCharCode((n & 31) << 6 | e[r++] & 63) : t += String.fromCharCode((n & 15) << 12 | (e[r++] & 63) << 6 | e[r++] & 63) : t += String.fromCharCode(n);
  }
};
function Xr(e, t) {
  if (t) {
    for (var r = "", n = 0; n < e.length; n += 16384) r += String.fromCharCode.apply(null, e.subarray(n, n + 16384));
    return r;
  } else {
    if (Lt) return Lt.decode(e);
    var o = ll(e), i = o.s, r = o.r;
    return r.length && J(8), i;
  }
}
var fl = function(e, t) {
  return t + 30 + ae(e, t + 26) + ae(e, t + 28);
}, dl = function(e, t, r) {
  return t ? Xr(e) : r ? r(e) : Xr(e, !0);
}, hl = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, pl = function(e, t, r) {
  var n = ae(e, t + 28), o = ae(e, t + 30), i = dl(e.subarray(t + 46, t + 46 + n), ae(e, t + 8) & 2048, r), s = t + 46 + n, a = ml(e, s, o, Y(e, t + 20), Y(e, t + 24), Y(e, t + 42)), u = a[0], c = a[1], l = a[2];
  return [
    ae(e, t + 10),
    hl(Y(e, t + 12)),
    u,
    c,
    i,
    s + o + ae(e, t + 32),
    Y(e, t + 38),
    l
  ];
}, ml = function(e, t, r, n, o, i) {
  var s = n == 4294967295, a = o == 4294967295, u = i == 4294967295, c = t + r;
  if (s + a + u) {
    for (; t + 4 < c; t += 4 + ae(e, t + 2)) if (ae(e, t) == 1) return [
      s ? Le(e, t + 4 + 8 * a) : n,
      a ? Le(e, t + 4) : o,
      u ? Le(e, t + 4 + 8 * (a + s)) : i,
      1
    ];
  }
  return [
    n,
    o,
    i,
    0
  ];
};
function vl(e, t) {
  for (var r = /* @__PURE__ */ Object.create(null), n = e.length, o = n - 22; Y(e, o) != 101010256; --o) (o < 0 || n - o > 65558) && J(13);
  var i = ae(e, o + 8), s = Y(e, o + 16);
  if (Y(e, o - 20) == 117853008) {
    var a = Le(e, o - 12);
    Y(e, a) == 101075792 && (i = Y(e, a + 32), s = Le(e, a + 48));
  }
  if (!i) return r;
  for (var u = t && t.filter, c = t && t.filenameDecoder, l = 0; l < i; ++l) {
    var f = pl(e, s, c), d = f[0], m = f[1], p = f[2], h = f[3], g = f[4], w = f[5], z = f[6], S = fl(e, f[7]);
    s = w, (s > n || S + p > n || d == 8 && h > p * 1032) && J(13), (!u || u({
      name: g,
      compression: d,
      mtime: m,
      attrs: z,
      size: p,
      originalSize: h
    })) && (d ? d == 8 ? r[g] = ul(e.subarray(S, S + p), { out: new W(h) }) : J(14, "unknown compression type " + d) : r[g] = sr(e, S, S + p));
  }
  return r;
}
var ar = {
  maxEntries: 4096,
  maxFileSize: 134217728,
  maxTotalSize: 402653184,
  maxRatio: 200,
  maxPackageSize: 536870912,
  maxManifestSize: 2097152
}, gl = 101010256, yl = 33639248, wl = 67324752;
function L(e, t) {
  return e.getUint16(t, !0);
}
function pe(e, t) {
  return e.getUint32(t, !0);
}
function bl(e, t = ar) {
  if (!(e instanceof Uint8Array)) throw new y("HMNG_BAD_ZIP", "The package is not a byte buffer.");
  if (e.length < 22) throw new y("HMNG_BAD_ZIP", "The file is too small to be an HMNG package.");
  if (e.length > t.maxPackageSize) throw new y("HMNG_TOO_LARGE", `The package is ${(e.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(t.maxPackageSize / 1048576)} MB.`);
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Math.max(0, e.length - 65557);
  let o = -1;
  for (let w = e.length - 22; w >= n; w--) if (r.getUint32(w, !0) === gl) {
    const z = L(r, w + 20);
    if (w + 22 + z === e.length) {
      o = w;
      break;
    }
  }
  if (o < 0) throw new y("HMNG_BAD_ZIP", "The file is not a ZIP-compatible HMNG package.");
  const i = L(r, o + 4), s = L(r, o + 6), a = L(r, o + 8), u = L(r, o + 10), c = pe(r, o + 12), l = pe(r, o + 16);
  if (i !== 0 || s !== 0 || a !== u) throw new y("HMNG_BAD_ZIP", "Multi-disk archives are not supported.");
  if (u === 65535 || l === 4294967295 || c === 4294967295) throw new y("HMNG_BAD_ZIP", "ZIP64 archives are not supported. Rebuild the package without ZIP64.");
  if (u > t.maxEntries) throw new y("HMNG_TOO_LARGE", `The package has ${u} entries; the limit is ${t.maxEntries}.`);
  if (l + c > o) throw new y("HMNG_BAD_ZIP", "The ZIP central directory is outside the file.");
  const f = [], d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  let p = l, h = 0;
  const g = new TextDecoder("utf-8", { fatal: !0 });
  for (let w = 0; w < u; w++) {
    if (p + 46 > e.length || pe(r, p) !== yl) throw new y("HMNG_BAD_ZIP", "The ZIP central directory is damaged.");
    const z = L(r, p + 8), S = L(r, p + 10), T = pe(r, p + 16), E = pe(r, p + 20), k = pe(r, p + 24), P = L(r, p + 28), Q = L(r, p + 30), H = L(r, p + 32), Z = pe(r, p + 42);
    if (p + 46 + P + Q + H > e.length) throw new y("HMNG_BAD_ZIP", "The ZIP central directory entry is truncated.");
    let O;
    try {
      O = g.decode(e.subarray(p + 46, p + 46 + P));
    } catch {
      throw new y("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (z & 1) throw new y("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${O}".`);
    if (S !== 0 && S !== 8) throw new y("HMNG_UNSUPPORTED_METHOD", `Unsupported compression method ${S} for "${O}".`);
    if (E === 4294967295 || k === 4294967295 || Z === 4294967295) throw new y("HMNG_BAD_ZIP", "ZIP64 entries are not supported.");
    if (qc(O, "archive entry path"), d.has(O)) throw new y("HMNG_DUPLICATE_ENTRY", `Duplicate archive entry: "${O}".`);
    const oe = O.toLowerCase();
    if (m.has(oe)) throw new y("HMNG_DUPLICATE_ENTRY", `Archive entries differ only by case: "${O}".`);
    if (d.add(O), m.add(oe), k > t.maxFileSize) throw new y("HMNG_TOO_LARGE", `Entry "${O}" is too large (${k} bytes).`);
    if (E > e.length) throw new y("HMNG_BAD_ZIP", `Entry "${O}" has an invalid compressed size.`);
    if (S !== 0 && k > 0) {
      const ie = k / Math.max(E, 1);
      if (ie > t.maxRatio) throw new y("HMNG_TOO_LARGE", `Entry "${O}" exceeds the maximum compression ratio (${Math.round(ie)}:1).`);
    }
    if (h += k, h > t.maxTotalSize) throw new y("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
    if (Z + 30 > e.length || pe(r, Z) !== wl) throw new y("HMNG_BAD_ZIP", `The local header for "${O}" is damaged.`);
    const de = L(r, Z + 6), _ = L(r, Z + 8), B = L(r, Z + 26), N = L(r, Z + 28);
    if (de & 1) throw new y("HMNG_ENCRYPTED", `Encrypted entries are not supported: "${O}".`);
    if (_ !== S) throw new y("HMNG_BAD_ZIP", `Compression method mismatch for "${O}".`);
    if (Z + 30 + B + N > e.length) throw new y("HMNG_BAD_ZIP", `The local header for "${O}" is truncated.`);
    let K;
    try {
      K = g.decode(e.subarray(Z + 30, Z + 30 + B));
    } catch {
      throw new y("HMNG_BAD_ZIP", "An archive entry name is not valid UTF-8.");
    }
    if (K !== O) throw new y("HMNG_BAD_ZIP", `Local and central entry names differ for "${O}".`);
    if (Z + 30 + B + N + E > e.length) throw new y("HMNG_BAD_ZIP", `Entry "${O}" data extends past the end of the file.`);
    f.push({
      name: O,
      flags: z,
      method: S,
      crc32: T,
      compressedSize: E,
      uncompressedSize: k,
      localHeaderOffset: Z
    }), p += 46 + P + Q + H;
  }
  return {
    entries: f,
    totalUncompressed: h
  };
}
function _l(e, t, r = ar) {
  let n;
  try {
    n = vl(e);
  } catch (i) {
    throw new y("HMNG_BAD_ZIP", `The package could not be decompressed: ${i instanceof Error ? i.message : String(i)}`);
  }
  if (Object.keys(n).length !== t.entries.length) throw new y("HMNG_BAD_ZIP", "The archive entry count changed while reading.");
  let o = 0;
  for (const i of t.entries) {
    const s = n[i.name];
    if (!(s instanceof Uint8Array)) throw new y("HMNG_BAD_ZIP", `Entry "${i.name}" is missing after extraction.`);
    if (s.byteLength !== i.uncompressedSize) throw new y("HMNG_BAD_ZIP", `Entry "${i.name}" has an unexpected size.`);
    if (o += s.byteLength, o > r.maxTotalSize) throw new y("HMNG_TOO_LARGE", "The package expands beyond the maximum total size.");
  }
  return n;
}
var kl = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;
function ft(e) {
  if (Array.isArray(e)) return e.map(ft);
  if (e && typeof e == "object") {
    const t = {};
    for (const r of Object.keys(e).sort()) {
      const n = e[r];
      n !== void 0 && (t[r] = ft(n));
    }
    return t;
  }
  return e;
}
function Sl(e, t) {
  return JSON.stringify(ft(e)) === JSON.stringify(ft(t));
}
async function El(e, t = {}) {
  const r = {
    ...ar,
    ...t.limits || {}
  }, n = bl(e, r), o = n.entries.map((_) => _.name);
  if (o[0] !== "mimetype") throw new y("HMNG_BAD_MIMETYPE", 'The first archive entry must be "mimetype".');
  if (n.entries[0].method !== 0) throw new y("HMNG_BAD_MIMETYPE", 'The "mimetype" entry must be stored without compression.');
  for (const _ of o) if (!kl.test(_)) throw new y("HMNG_UNKNOWN_ENTRY", `Unknown top-level entry in package: "${_}".`);
  if (!o.includes("hmng.json")) throw new y("HMNG_MISSING_ENTRY", 'The package is missing "hmng.json".');
  if (!o.includes("index/modules.json")) throw new y("HMNG_MISSING_ENTRY", 'The package is missing "index/modules.json".');
  if (!o.includes("integrity.json")) throw new y("HMNG_MISSING_ENTRY", 'The package is missing "integrity.json".');
  const i = _l(e, n, r), s = i.mimetype;
  if (te(s) !== "application/x-hummingos-package") throw new y("HMNG_BAD_MIMETYPE", 'The "mimetype" entry does not match the HMNG media type.');
  const a = i["hmng.json"];
  if (a.byteLength > r.maxManifestSize) throw new y("HMNG_TOO_LARGE", "The manifest is larger than the allowed limit.");
  let u;
  try {
    u = JSON.parse(te(a));
  } catch (_) {
    throw new y("HMNG_MANIFEST_INVALID", `"hmng.json" is not valid JSON: ${_ instanceof Error ? _.message : String(_)}`);
  }
  if (!u || typeof u != "object" || Array.isArray(u)) throw new y("HMNG_MANIFEST_INVALID", "The manifest must be a JSON object.");
  const c = Number(u.formatVersion);
  if (Number.isFinite(c) && c > 1) throw new y("HMNG_UNSUPPORTED_VERSION", `Unsupported HMNG format version ${c}. This runtime supports version 1.`);
  const l = Jc(u);
  if (!l.ok || !l.manifest) throw new y("HMNG_MANIFEST_INVALID", `The manifest is not valid: ${l.errors.join("; ")}`);
  const f = l.manifest;
  for (const _ of et(f.entry)) if (!i[_]) throw new y("HMNG_MISSING_ENTRY", `The entry file is missing: "${_}".`);
  if (f.icon && !i[f.icon]) throw new y("HMNG_MISSING_ENTRY", `The icon file is missing: "${f.icon}".`);
  const d = i["index/modules.json"];
  let m;
  try {
    m = JSON.parse(te(d));
  } catch (_) {
    throw new y("HMNG_INDEX_INVALID", `"index/modules.json" is not valid JSON: ${_ instanceof Error ? _.message : String(_)}`);
  }
  const p = Gc.safeParse(m);
  if (!p.success) throw new y("HMNG_INDEX_INVALID", `The module index is not valid: ${p.error.issues.map((_) => _.message).join("; ")}`);
  const h = p.data;
  if (!Sl(h.entry, f.entry)) throw new y("HMNG_INDEX_INVALID", "The module index entry does not match the manifest entry.");
  const g = /* @__PURE__ */ new Set();
  for (const _ of h.modules) {
    if (g.has(_.id)) throw new y("HMNG_INDEX_INVALID", `Duplicate module id in the index: "${_.id}".`);
    if (g.add(_.id), !i[_.path]) throw new y("HMNG_INDEX_INVALID", `Index module file is missing: "${_.path}".`);
  }
  for (const _ of h.assets) if (!i[_.path]) throw new y("HMNG_INDEX_INVALID", `Index asset file is missing: "${_.path}".`);
  const w = new Set(et(h.entry));
  for (const _ of et(f.entry)) if (!w.has(_)) throw new y("HMNG_INDEX_INVALID", `The index does not list the entry file "${_}".`);
  const z = new Set(h.packages);
  for (const _ of Object.keys(f.imports || {})) if (!z.has(_)) throw new y("HMNG_INDEX_INVALID", `The index packages list must include "${_}".`);
  const S = i["integrity.json"];
  let T;
  try {
    T = JSON.parse(te(S));
  } catch (_) {
    throw new y("HMNG_INTEGRITY", `"integrity.json" is not valid JSON: ${_ instanceof Error ? _.message : String(_)}`);
  }
  const E = Bc.safeParse(T);
  if (!E.success) throw new y("HMNG_INTEGRITY", "The integrity record is not valid.");
  const k = E.data, P = o.filter((_) => _ !== "mimetype" && _ !== "integrity.json" && !_.startsWith("META-INF/"));
  for (const _ of P) {
    const B = k.files[_];
    if (!B) throw new y("HMNG_INTEGRITY", `No integrity record for "${_}".`);
    const N = i[_];
    if (B.size !== N.byteLength) throw new y("HMNG_INTEGRITY", `Size mismatch for "${_}".`);
    if (await Kr(N) !== B.sha256) throw new y("HMNG_INTEGRITY", `Checksum mismatch for "${_}". The package is corrupted or was changed.`);
  }
  for (const _ of Object.keys(k.files)) if (!P.includes(_)) throw new y("HMNG_INTEGRITY", `The integrity record lists an unexpected file "${_}".`);
  const Q = await Kr(S), H = [];
  let Z = !1, O = null, oe, de;
  if (f.signature) {
    Z = !0;
    const _ = f.signature.path || "META-INF/signature.json", B = i[_];
    if (!B) throw new y("HMNG_SIGNATURE_INVALID", `The signature file "${_}" is missing.`);
    let N;
    try {
      N = JSON.parse(te(B));
    } catch {
      throw new y("HMNG_SIGNATURE_INVALID", "The signature file is not valid JSON.");
    }
    if (N.algorithm !== "Ed25519") throw new y("HMNG_SIGNATURE_INVALID", `Unsupported signature algorithm "${String(N.algorithm)}".`);
    if (!N.publicKey || !N.signature) throw new y("HMNG_SIGNATURE_INVALID", "The signature record is incomplete.");
    if (oe = typeof N.publisher == "string" ? N.publisher : void 0, de = typeof N.keyId == "string" ? N.keyId : void 0, t.verifySignature !== !1) {
      const K = globalThis.crypto?.subtle;
      let ie = null;
      try {
        if (!K) throw new Error("WebCrypto is not available.");
        const F = lt(N.publicKey), Oe = lt(N.signature), gt = await K.importKey("raw", F, { name: "Ed25519" }, !1, ["verify"]);
        ie = await K.verify("Ed25519", gt, Oe, S);
      } catch (F) {
        const Oe = F instanceof Error ? F.message : String(F);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test(Oe) || !K)
          ie = null, H.push("Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.");
        else throw new y("HMNG_SIGNATURE_INVALID", `The package signature is not valid: ${Oe}`);
      }
      if (ie === !1) throw new y("HMNG_SIGNATURE_INVALID", "The package signature is not valid.");
      O = ie;
    }
  }
  return {
    manifest: f,
    files: i,
    moduleIndex: h,
    integrity: k,
    contentHash: Q,
    signed: Z,
    signatureValid: O,
    publisher: oe,
    keyId: de,
    warnings: H
  };
}
var Me = [
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0
], zl = [...Me], Ol = [
  ...Me,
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
], $l = [
  ...Me,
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
], Il = [
  ...Me,
  5,
  4,
  1,
  3,
  1,
  1
], Tl = [
  ...Me,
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
], Al = [
  0,
  97,
  115,
  109,
  13,
  0,
  1,
  0
], Nl = [
  ...Me,
  5,
  3,
  1,
  4,
  1
];
function ke(e) {
  try {
    return typeof WebAssembly > "u" || typeof WebAssembly.validate != "function" ? !1 : WebAssembly.validate(new Uint8Array(e));
  } catch {
    return !1;
  }
}
var Tt = null;
function xl(e = !1) {
  if (Tt && !e) return Tt;
  const t = typeof WebAssembly < "u", r = typeof SharedArrayBuffer < "u", n = typeof globalThis < "u" && globalThis.crossOriginIsolated === !0, o = {
    core: t && ke(zl),
    gc: t && ke($l),
    simd: t && ke(Ol),
    threads: t && r && n && ke(Il),
    exceptions: t && ke(Tl),
    componentModel: t && ke(Al),
    memory64: t && ke(Nl),
    crossOriginIsolated: n
  };
  return Tt = o, o;
}
function Pl(e, t) {
  if (e.variant && Object.keys(e.variant).length) {
    const r = [];
    t.gc && r.push("wasm-gc"), t.simd && r.push("simd"), t.threads && r.push("threads"), r.push("default", "no-wasm-gc");
    for (const n of r) {
      const o = e.variant[n];
      if (o) {
        if (o.html) return {
          kind: "html",
          path: o.html
        };
        if (o.module) return {
          kind: "module",
          path: o.module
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
    throw new y("HMNG_CAPABILITY", "No entry variant matches the capabilities of this browser.");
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
  throw new y("HMNG_MANIFEST_INVALID", "The manifest does not define an entry point.");
}
var At = {
  wasm: "core",
  "wasm-gc": "gc",
  "wasm-simd": "simd",
  "wasm-threads": "threads",
  "wasm-exceptions": "exceptions",
  "wasm-component": "componentModel"
}, Zl = /* @__PURE__ */ new Set([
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
function Ml(e, t) {
  if (e.requiredRuntimes?.length) return e.requiredRuntimes;
  const r = /* @__PURE__ */ new Set();
  if (e.entry.html && r.add("html"), (e.entry.module || e.entry.worker) && r.add("esm"), e.entry.worker && r.add("worker"), e.entry.variant) for (const n of Object.values(e.entry.variant))
    n.html && r.add("html"), n.module && r.add("esm");
  for (const n of t?.modules || [])
    n.type.startsWith("wasm") && r.add("wasm"), (n.type === "wasm-gc" || n.type === "wasmgc") && r.add("wasm-gc"), n.type === "wasm-component" && r.add("wasm-component"), n.type === "webcomponent" && r.add("webcomponents");
  return Array.from(r);
}
function Rl(e, t, r) {
  const n = [], o = [], i = !!(e.entry.variant && (e.entry.variant.default || e.entry.variant["no-wasm-gc"]));
  e.compatibility?.minRuntime && Yc("1.0.0", e.compatibility.minRuntime) < 0 && (n.push("runtime"), o.push(`This application needs HummingOS runtime ${e.compatibility.minRuntime} or newer.`));
  for (const a of Ml(e, r)) {
    if (a in At) {
      if (!t[At[a]]) {
        const u = a === "wasm" ? "WebAssembly" : a.replace("wasm-", "WebAssembly ").toUpperCase();
        if (i && a !== "wasm") {
          o.push(`${u} is not available in this browser; the fallback build will be used.`);
          continue;
        }
        n.push(a);
        const c = a === "wasm-threads" && !t.crossOriginIsolated ? "it needs a cross-origin isolated page for shared memory" : "this browser does not support it";
        o.push(`This application needs ${u}, but ${c}.`);
      }
      continue;
    }
    Zl.has(a) || (n.push(a), o.push(`This application needs the "${a}" runtime, which this version of HummingOS does not support.`));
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
    for (const [u, c, l] of a)
      c && (t[At[u]] || n.includes(u) || (i ? o.push(`${l} is not available in this browser; the fallback build will be used.`) : (n.push(u), o.push(`This application needs ${l}, which this browser does not support.`))));
  }
  return {
    ok: n.length === 0,
    missing: n,
    messages: o
  };
}
var jl = 33554432;
function Dl(e, t) {
  const r = String(e || "").toLowerCase();
  return t.some((n) => {
    const o = String(n || "").toLowerCase().trim();
    if (!o) return !1;
    if (o.startsWith("*.")) {
      const i = o.slice(1), s = o.slice(2);
      return r.endsWith(i) || r === s;
    }
    return r === o;
  });
}
async function Cl(e, t) {
  const r = (t.method || "GET").toUpperCase(), n = await fetch(e, {
    method: r,
    headers: t.headers,
    body: r === "GET" || r === "HEAD" ? void 0 : t.body ?? void 0
  }), o = new Uint8Array(await n.arrayBuffer()), i = [];
  return n.headers.forEach((s, a) => i.push([a, s])), {
    ok: n.ok,
    status: n.status,
    statusText: n.statusText,
    url: n.url || e,
    headers: i,
    bytes: o
  };
}
function Ul(e) {
  const { host: t } = e, r = e.extras || {};
  let n = e.iframe, o = e.token, i = new Set(e.permissions || []), s = !1;
  const a = () => {
    try {
      return n.contentWindow;
    } catch {
      return null;
    }
  }, u = (p) => {
    if (s) return;
    const h = a();
    if (h)
      try {
        h.postMessage(p, "*");
      } catch {
      }
  }, c = (p, h) => {
    u({
      __hummingosEvent: !0,
      token: o,
      name: p,
      detail: h === void 0 ? null : h
    });
  }, l = (p) => {
    if (!i.has(p)) throw new y("HMNG_PERMISSION_DENIED", `Permission "${p}" is not granted to "${e.app.name}". Enable it in HummingOS application settings.`);
  }, f = async (p, h) => {
    switch (p) {
      case "window.setTitle":
        return t.window.setTitle(String(h.title ?? "").slice(0, 120)), !0;
      case "window.minimize":
        return t.window.minimize(), !0;
      case "window.maximize":
        return t.window.maximize(), !0;
      case "window.restore":
        return t.window.restore(), !0;
      case "window.close":
        return t.window.close(), !0;
      case "window.resize": {
        const g = Math.max(160, Math.min(8192, Math.round(Number(h.width) || 0))), w = Math.max(160, Math.min(8192, Math.round(Number(h.height) || 0)));
        if (!Number.isFinite(g) || !Number.isFinite(w) || g <= 0 || w <= 0) throw new y("HMNG_BAD_REQUEST", "Window size must be a positive number.");
        return t.window.resize(g, w), !0;
      }
      case "notify":
        return l("notifications"), t.notify(String(h.title ?? "").slice(0, 120), h.body === void 0 || h.body === null ? void 0 : String(h.body).slice(0, 400)), !0;
      case "storage.get": {
        l("storage");
        const g = await t.storage.get(String(h.key ?? ""));
        return { value: g === void 0 ? null : g };
      }
      case "storage.set":
        return l("storage"), await t.storage.set(String(h.key ?? ""), h.value === void 0 ? null : h.value), !0;
      case "storage.delete":
        return l("storage"), await t.storage.delete(String(h.key ?? "")), !0;
      case "storage.keys":
        return l("storage"), { keys: await t.storage.keys() };
      case "storage.clear":
        return l("storage"), await t.storage.clear(), !0;
      case "fs.readFile": {
        l("storage");
        const g = await t.files.read(String(h.path ?? ""));
        if (g == null) return { data: null };
        const w = g instanceof Uint8Array ? g : new Uint8Array(g);
        return { data: ct(w) };
      }
      case "fs.writeFile": {
        l("storage");
        const g = String(h.path ?? ""), w = h.data === void 0 || h.data === null ? "" : String(h.data), z = h.encoding === "base64" ? lt(w) : w;
        return await t.files.write(g, z), !0;
      }
      case "fs.list":
        return l("storage"), { entries: await t.files.list(h.prefix ? String(h.prefix) : void 0) };
      case "fs.remove":
        return l("storage"), await t.files.remove(String(h.path ?? "")), !0;
      case "downloads.save": {
        l("downloads");
        const g = h.data === void 0 || h.data === null ? "" : String(h.data), w = h.encoding === "base64" ? lt(g) : new TextEncoder().encode(g), z = new Blob([w], { type: String(h.mime || "application/octet-stream") });
        return t.download(String(h.name || "download").replace(/[\\/:*?"<>|]/g, "_"), z), !0;
      }
      case "clipboard.readText":
        return l("clipboard.read"), { text: await t.clipboard.readText() };
      case "clipboard.writeText":
        return l("clipboard.write"), await t.clipboard.writeText(String(h.text ?? "")), !0;
      case "apps.open":
        return l("apps"), t.openApp(String(h.appId ?? "")), !0;
      case "apps.send":
        return l("apps"), t.messages.send(String(h.targetAppId ?? ""), h.payload === void 0 ? null : h.payload), !0;
      case "account.get":
        return l("account"), { account: await t.account() };
      case "theme.get":
        return { theme: t.theme() };
      case "permissions.request": {
        const g = String(h.permission || "");
        return i.has(g) ? { granted: !0 } : {
          granted: !1,
          reason: "Permissions are granted by the user when the application is installed. Enable this permission in HummingOS application settings."
        };
      }
      case "wasm.features":
        return { features: r.wasmFeatures ? await r.wasmFeatures() : { core: typeof WebAssembly < "u" } };
      case "network.fetch": {
        l("network");
        let g;
        try {
          g = new URL(String(h.url ?? ""));
        } catch {
          throw new y("HMNG_BAD_REQUEST", "Network requests need an absolute http or https URL.");
        }
        if (g.protocol !== "http:" && g.protocol !== "https:") throw new y("HMNG_PERMISSION_DENIED", `The "${g.protocol}" URL scheme is not allowed for network requests.`);
        if (r.allowedHosts && r.allowedHosts.length && !Dl(g.hostname, r.allowedHosts)) throw new y("HMNG_PERMISSION_DENIED", `"${g.hostname}" is not in the allowed host list of this application.`);
        const w = {};
        if (h.headers && typeof h.headers == "object") for (const [E, k] of Object.entries(h.headers)) w[E] = String(k);
        const z = {
          method: String(h.method || "GET").toUpperCase(),
          headers: w,
          body: h.body === null || h.body === void 0 ? null : String(h.body)
        }, S = r.fetch ? await r.fetch(g.href, z) : await Cl(g.href, z), T = r.maxFetchBytes || jl;
        if (S.bytes.byteLength > T) throw new y("HMNG_BAD_REQUEST", "The network response is too large for a sandboxed application.");
        return {
          ok: S.ok,
          status: S.status,
          statusText: S.statusText,
          url: S.url,
          headers: S.headers,
          body: ct(S.bytes)
        };
      }
      case "dialog.message": {
        const g = String(h.title ?? "").slice(0, 120), w = String(h.text ?? "").slice(0, 2e3);
        return r.dialogMessage ? await r.dialogMessage(g, w) : t.notify(g || e.app.name, w), { ok: !0 };
      }
      default:
        throw new y("HMNG_BAD_REQUEST", `Unknown HummingOS SDK method: "${p}".`);
    }
  }, d = (p) => {
    if (s) return;
    const h = a();
    if (!h || p.source !== h) return;
    const g = p.data;
    if (!g || typeof g != "object" || g.__hummingos !== !0 || g.token !== o) return;
    const w = g.id, z = String(g.method || ""), S = g.params && typeof g.params == "object" ? g.params : {};
    Promise.resolve().then(() => f(z, S)).then((T) => u({
      __hummingosReply: !0,
      token: o,
      id: w,
      ok: !0,
      result: T === void 0 ? null : T
    }), (T) => u({
      __hummingosReply: !0,
      token: o,
      id: w,
      ok: !1,
      error: {
        message: Qr(T),
        code: ao(T) ? T.code : "HMNG_ERROR"
      }
    }));
  };
  window.addEventListener("message", d);
  const m = [];
  try {
    if (typeof t.onThemeChange == "function") {
      const p = t.onThemeChange((h) => c("theme", { theme: h }));
      typeof p == "function" && m.push(p);
    }
  } catch {
  }
  try {
    if (t.messages && typeof t.messages.subscribe == "function") {
      const p = t.messages.subscribe((h, g) => c("app-message", {
        from: h,
        payload: g
      }));
      typeof p == "function" && m.push(p);
    }
  } catch {
  }
  return {
    attach(p, h) {
      n = p, o = h;
    },
    setPermissions(p) {
      i = new Set(p || []), c("permissions", { permissions: Array.from(i) });
    },
    sendEvent: c,
    dispose() {
      if (!s) {
        s = !0, window.removeEventListener("message", d);
        for (const p of m.splice(0)) try {
          p();
        } catch {
        }
      }
    }
  };
}
function Hl(e) {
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
  return Fl.replace("__HUMMINGOS_CONFIG__", r);
}
var Fl = `(function () {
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
})();`, Ll = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g, Gl = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g, Bl = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
function Gt(e, t, r) {
  const n = (i) => {
    if (!i) return i;
    if (i.startsWith("hmng:/")) return "hmng:/" + (i.slice(6).startsWith("app/") ? i.slice(6) : "app/" + i.slice(6).replace(/^\/+/, ""));
    if (!i.startsWith("./") && !i.startsWith("../") && !i.startsWith("/")) return i;
    const s = i.split("#")[0].split("?")[0], a = qn(t, s), u = [
      a,
      a + ".js",
      a + ".mjs",
      a + "/index.js"
    ];
    for (const c of u) if (c && r[c]) return "hmng:/" + c;
    return i;
  };
  let o = e.replace(Ll, (i, s, a, u) => {
    const c = n(u);
    return c === u ? i : `${s}${a}${c}${a}`;
  });
  return o = o.replace(Gl, (i, s, a, u) => {
    const c = n(u);
    return c === u ? i : `${s}${a}${c}${a}`;
  }), o;
}
function Ge(e, t) {
  return `data:${ir(e)};base64,${ct(t[e])}`;
}
function Se(e, t, r) {
  if (!e) return null;
  const n = e.trim();
  if (!n || /^(data:|blob:|https?:|mailto:|javascript:|about:|#|\/\/)/i.test(n)) return null;
  if (n.startsWith("hmng:/")) {
    const s = n.slice(6).replace(/^\/+/, ""), a = s.startsWith("app/") ? s : "app/" + s;
    return r[a] ? a : null;
  }
  const o = n.split("#")[0].split("?")[0];
  if (!o) return null;
  let i;
  return o.startsWith("app/") ? i = o : o.startsWith("/") ? i = "app/" + o.replace(/^\/+/, "") : i = qn(t, o), i && r[i] ? i : null;
}
function Bt(e, t, r) {
  return e.replace(Bl, (n, o, i) => {
    const s = Se(i, t, r);
    return s ? `url("${Ge(s, r)}")` : n;
  });
}
function Jl(e, t, r) {
  return e.split(",").map((n) => {
    const o = n.trim();
    if (!o) return o;
    const i = o.split(/\s+/), s = Se(i[0], t, r);
    return s && (i[0] = Ge(s, r)), i.join(" ");
  }).join(", ");
}
function Vl(e, t) {
  const r = t.includes("network"), n = e.network?.allowedHosts || [], o = r ? ["https:"] : [], i = [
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
    ...o
  ], u = [
    "blob:",
    "data:",
    ...o
  ], c = [
    "blob:",
    "data:",
    ...o
  ], l = ["blob:", "data:"];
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
    `script-src ${i.join(" ")}`,
    `style-src ${s.join(" ")}`,
    `img-src ${a.join(" ")}`,
    `media-src ${u.join(" ")}`,
    `font-src ${c.join(" ")}`,
    `connect-src ${f.join(" ")}`,
    `worker-src ${l.join(" ")}`,
    `child-src ${l.join(" ")}`,
    `frame-src ${d.join(" ")}`,
    "object-src 'none'"
  ].join("; ");
}
var Wl = `(function () {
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
function Kl() {
  const e = globalThis.crypto;
  if (e?.getRandomValues) {
    const t = /* @__PURE__ */ new Uint8Array(16);
    return e.getRandomValues(t), Array.from(t, (r) => r.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function ql(e, t, r) {
  const n = Yr(e.name), o = "hmng:/" + r;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${n}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${t}"><div id="hmng-root"></div>
<script type="module">import '${Yr(o)}';<\/script>
</body>
</html>`;
}
function Yl(e, t) {
  const r = e.head, n = r.querySelector("meta[charset]");
  let o = n || null;
  const i = n ? n.nextSibling : r.firstChild;
  for (const s of t)
    o ? r.insertBefore(s, o.nextSibling) : r.insertBefore(s, i), o = s;
}
function Xl(e, t, r, n) {
  const o = new DOMParser();
  let i;
  try {
    i = o.parseFromString(e || "<!doctype html><html><head></head><body></body></html>", "text/html");
  } catch {
    i = o.parseFromString("<!doctype html><html><head></head><body></body></html>", "text/html");
  }
  if (i.head || i.documentElement, !i.head) {
    const d = i.createElement("head");
    i.documentElement.insertBefore(d, i.documentElement.firstChild);
  }
  const s = i.head;
  if (s.querySelectorAll("meta[http-equiv]").forEach((d) => {
    String(d.getAttribute("http-equiv")).toLowerCase() === "content-security-policy" && d.remove();
  }), i.querySelectorAll("base").forEach((d) => d.remove()), !s.querySelector("meta[charset]")) {
    const d = i.createElement("meta");
    d.setAttribute("charset", "utf-8"), s.insertBefore(d, s.firstChild);
  }
  if (!i.querySelector("title")) {
    const d = i.createElement("title");
    d.textContent = n.manifest.name || n.manifest.id, s.appendChild(d);
  }
  const a = t;
  for (const d of Array.from(i.querySelectorAll("link[href]"))) {
    if (!String(d.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = d.getAttribute("href") || "", p = Se(m, a, r);
    if (!p) {
      /^(https?:)?\/\//i.test(m) && d.remove();
      continue;
    }
    const h = i.createElement("style"), g = d.getAttribute("media");
    g && h.setAttribute("media", g), h.setAttribute("data-hmng-href", m), h.textContent = Bt(te(r[p]), p, r), d.replaceWith(h);
  }
  for (const d of Array.from(i.querySelectorAll("style"))) d.textContent = Bt(d.textContent || "", a, r);
  for (const d of Array.from(i.querySelectorAll("script"))) {
    const m = d.getAttribute("src");
    if (m) {
      const g = Se(m, a, r);
      if (!g) {
        /^(https?:)?\/\//i.test(m) && d.remove();
        continue;
      }
      const w = String(d.getAttribute("type") || "").toLowerCase(), z = i.createElement("script");
      w === "module" && z.setAttribute("type", "module");
      const S = te(r[g]);
      z.textContent = w === "module" || /^(text|application)\/(javascript|ecmascript)/.test(w) || !w ? Gt(S, g, r) : S, d.replaceWith(z);
      continue;
    }
    const p = String(d.getAttribute("type") || "").toLowerCase(), h = d.textContent || "";
    (p === "module" || /\bimport\s*[({'"]/.test(h)) && (d.textContent = Gt(h, a, r));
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
  ]) for (const p of Array.from(i.querySelectorAll(`${d}[${m}]`))) {
    const h = Se(p.getAttribute(m) || "", a, r);
    h && p.setAttribute(m, Ge(h, r));
  }
  for (const d of Array.from(i.querySelectorAll("link[href]"))) {
    if (String(d.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const m = Se(d.getAttribute("href") || "", a, r);
    m && d.setAttribute("href", Ge(m, r));
  }
  for (const d of Array.from(i.querySelectorAll("img[srcset], source[srcset]"))) {
    const m = d.getAttribute("srcset") || "";
    d.setAttribute("srcset", Jl(m, a, r));
  }
  for (const d of Array.from(i.querySelectorAll("use, image"))) for (const m of ["href", "xlink:href"]) {
    const p = d.getAttribute(m);
    if (!p) continue;
    const h = p.indexOf("#"), g = h >= 0 ? p.slice(0, h) : p, w = h >= 0 ? p.slice(h) : "", z = Se(g, a, r);
    z && d.setAttribute(m, Ge(z, r) + w);
  }
  const u = i.createElement("meta");
  u.setAttribute("http-equiv", "Content-Security-Policy"), u.setAttribute("content", n.csp);
  const c = i.createElement("script");
  c.setAttribute("type", "application/json"), c.setAttribute("id", "hmng-vfs"), c.textContent = n.payloadJson;
  const l = i.createElement("script");
  l.setAttribute("data-hmng", "bootstrap"), l.textContent = Wl;
  const f = i.createElement("script");
  return f.setAttribute("data-hmng", "sdk"), f.textContent = n.sdkSource, Yl(i, [
    u,
    c,
    l,
    f
  ]), `<!doctype html>
` + i.documentElement.outerHTML;
}
function Ql(e, t, r) {
  const n = {
    token: t,
    files: {},
    imports: r
  };
  for (const o of Object.keys(e).filter((i) => i.startsWith("app/")).sort()) {
    const i = e[o], s = ir(o), a = o.toLowerCase();
    a.endsWith(".css") ? n.files[o] = {
      encoding: "text",
      data: Bt(te(i), o, e),
      mime: s
    } : /\.m?js$/i.test(a) ? n.files[o] = {
      encoding: "text",
      data: Gt(te(i), o, e),
      mime: "text/javascript"
    } : Vc(o) && s !== "application/wasm" ? n.files[o] = {
      encoding: "text",
      data: te(i),
      mime: s
    } : n.files[o] = {
      encoding: "base64",
      data: ct(i),
      mime: s
    };
  }
  return n;
}
async function ef(e, t) {
  const r = {};
  for (const [n, o] of Object.entries(e.imports || {})) {
    let i = null;
    if (typeof t == "function" ? i = await t(o) : t && (i = t[o] ?? null), !i) throw new y("HMNG_UNSUPPORTED_RUNTIME", `This application needs the shared runtime module "${o}" for "${n}", but it is not available.`);
    r[n] = i;
  }
  return r;
}
function oo(e, t) {
  if (!t) return e.slice();
  const r = new Set(e);
  return Array.from(new Set(t.filter((n) => r.has(n))));
}
function tf(e, t, r, n, o, i) {
  const { manifest: s, files: a, entry: u, features: c } = e, l = Ql(a, n, o), f = JSON.stringify(l).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  let d;
  u.kind === "html" ? d = te(a[u.path] || /* @__PURE__ */ new Uint8Array()) : d = ql(s, u.kind, u.path);
  const m = Hl({
    token: n,
    app: {
      id: s.id,
      name: s.name,
      version: s.version
    },
    permissions: i,
    theme: rf(t.host),
    wasmFeatures: { ...c }
  }), p = Xl(d, u.path, a, {
    manifest: s,
    csp: Vl(s, i),
    payloadJson: f,
    sdkSource: m
  }), h = document.createElement("iframe");
  h.className = "hmng-app-frame", h.title = t.title || s.name || s.id, h.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-popups allow-downloads"), h.setAttribute("allow", "fullscreen; autoplay; clipboard-read; clipboard-write"), h.dataset.hmngApp = s.id, h.style.cssText = "display:block;width:100%;height:100%;border:0;background:#fff;color-scheme:normal", t.container.appendChild(h);
  const g = {
    ...t.host,
    app: {
      id: s.id,
      name: s.name,
      version: s.version
    },
    permissions: i
  };
  let w;
  try {
    w = Ul({
      iframe: h,
      token: n,
      app: g.app,
      host: g,
      permissions: i,
      extras: {
        wasmFeatures: () => ({ ...c }),
        fetch: t.fetch,
        dialogMessage: t.dialogMessage,
        allowedHosts: s.network?.allowedHosts,
        maxFetchBytes: t.maxFetchBytes
      }
    });
  } catch (E) {
    throw h.remove(), E;
  }
  const z = (E) => {
    try {
      if (E.source !== h.contentWindow) return;
    } catch {
      return;
    }
    const k = E.data;
    if (!(!k || k.__hummingosRuntime !== !0 || k.token !== n) && k.type === "error") {
      const P = String(k.message || "Application error");
      console.error(`[HMNG] ${s.name}: ${P}`), t.onError?.(P);
    }
  };
  window.addEventListener("message", z);
  let S = !1;
  const T = {
    iframe: h,
    manifest: s,
    features: c,
    launchTimeMs: Math.round((typeof performance < "u" ? performance.now() : Date.now()) - r),
    signed: e.signed,
    signatureValid: e.signatureValid,
    publisher: e.publisher,
    keyId: e.keyId,
    warnings: e.warnings.slice(),
    contentHash: e.contentHash,
    sendEvent(E, k) {
      w.sendEvent(E, k);
    },
    setPermissions(E) {
      const k = oo(s.permissions, E);
      g.permissions = k, w.setPermissions(k);
    },
    dispose() {
      if (!S) {
        S = !0, window.removeEventListener("message", z), w.dispose();
        try {
          h.src = "about:blank";
        } catch {
        }
        h.remove(), t.onDispose?.();
      }
    }
  };
  try {
    h.srcdoc = p;
  } catch (E) {
    throw T.dispose(), new y("HMNG_LAUNCH", `The application page could not be created: ${Qr(E)}`);
  }
  return T;
}
function rf(e) {
  try {
    return e.theme ? e.theme() : "light";
  } catch {
    return "light";
  }
}
async function nf(e) {
  const t = typeof performance < "u" ? performance.now() : Date.now();
  if (!e || !(e.packageBytes instanceof Uint8Array)) throw new y("HMNG_BAD_REQUEST", "launchHmngApp needs package bytes.");
  if (!e.container) throw new y("HMNG_BAD_REQUEST", "launchHmngApp needs a container element.");
  const r = await El(e.packageBytes), n = xl(), o = Rl(r.manifest, n, r.moduleIndex);
  if (!o.ok) throw new y("HMNG_CAPABILITY", o.messages.join(" ") || "This application cannot run in this browser.");
  const i = Pl(r.manifest.entry, n), s = await ef(r.manifest, e.sharedModules), a = {
    manifest: r.manifest,
    files: r.files,
    entry: i,
    features: n,
    signed: r.signed,
    signatureValid: r.signatureValid,
    publisher: r.publisher,
    keyId: r.keyId,
    warnings: [...r.warnings, ...o.messages],
    contentHash: r.contentHash
  }, u = oo(r.manifest.permissions, e.permissions);
  return tf(a, e, t, Kl(), s, u);
}
function of(e) {
  if (typeof e == "string") {
    const t = document.querySelector(e);
    if (!t) throw new Error(`Standalone HummingOS runner: container "${e}" was not found.`);
    return t;
  }
  return e;
}
function sf(e, t) {
  const r = `hmng.standalone.${e}.kv.`, n = `hmng.standalone.${e}.fs.`, o = typeof window < "u" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null, i = () => o && o.matches ? "night" : "light", s = () => {
    const u = [];
    for (let c = 0; c < localStorage.length; c++) {
      const l = localStorage.key(c);
      l && l.startsWith(r) && u.push(l.slice(r.length));
    }
    return u;
  };
  return {
    app: {
      id: e,
      name: e,
      version: "0.0.0"
    },
    permissions: [],
    storage: {
      get(u) {
        try {
          const c = localStorage.getItem(r + u);
          return c === null ? null : JSON.parse(c);
        } catch {
          return null;
        }
      },
      set(u, c) {
        localStorage.setItem(r + u, JSON.stringify(c === void 0 ? null : c));
      },
      delete(u) {
        localStorage.removeItem(r + u);
      },
      keys() {
        return s();
      },
      clear() {
        for (const u of s()) localStorage.removeItem(r + u);
      }
    },
    files: {
      read(u) {
        const c = localStorage.getItem(n + u);
        if (c === null) return null;
        if (c.startsWith("b64:")) {
          const l = atob(c.slice(4)), f = new Uint8Array(l.length);
          for (let d = 0; d < l.length; d++) f[d] = l.charCodeAt(d);
          return f;
        }
        return new TextEncoder().encode(c.slice(4));
      },
      write(u, c) {
        if (typeof c == "string") {
          localStorage.setItem(n + u, "txt:" + c);
          return;
        }
        let l = "";
        for (let f = 0; f < c.length; f++) l += String.fromCharCode(c[f]);
        localStorage.setItem(n + u, "b64:" + btoa(l));
      },
      list(u = "") {
        const c = [];
        for (let l = 0; l < localStorage.length; l++) {
          const f = localStorage.key(l);
          if (f && f.startsWith(n)) {
            const d = f.slice(n.length);
            (!u || d.startsWith(u)) && c.push(d);
          }
        }
        return c.sort();
      },
      remove(u) {
        localStorage.removeItem(n + u);
      }
    },
    notify: (u, c) => {
      const l = document.createElement("div");
      l.setAttribute("role", "status"), l.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:2147483647;max-width:320px;padding:10px 14px;border-radius:8px;background:#1c1f26;color:#f2f3f5;font:13px/1.4 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35)", l.textContent = c ? `${u} — ${c}` : u, document.body.appendChild(l), setTimeout(() => l.remove(), 3200);
    },
    download(u, c) {
      const l = URL.createObjectURL(c), f = document.createElement("a");
      f.href = l, f.download = u, document.body.appendChild(f), f.click(), f.remove(), setTimeout(() => URL.revokeObjectURL(l), 1e3);
    },
    clipboard: {
      async readText() {
        if (!navigator.clipboard?.readText) throw new Error("Clipboard access is not available.");
        return navigator.clipboard.readText();
      },
      async writeText(u) {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard access is not available.");
        await navigator.clipboard.writeText(u);
      }
    },
    window: {
      setTitle(u) {
        document.title = u || "HummingOS application";
      },
      minimize() {
      },
      maximize() {
      },
      restore() {
      },
      close() {
        t.style.display = "none";
      },
      resize(u, c) {
        const l = t.querySelector("iframe");
        l && (l.style.width = `${u}px`, l.style.height = `${c}px`);
      }
    },
    openApp(u) {
      console.info(`[HummingOS standalone] Application requested to open "${u}".`);
    },
    theme: i,
    onThemeChange(u) {
      if (!o) return () => {
      };
      const c = () => u(i());
      return o.addEventListener("change", c), () => o.removeEventListener("change", c);
    },
    async account() {
      return null;
    },
    messages: {
      send(u, c) {
        console.info("[HummingOS standalone] App message", u, c);
      },
      subscribe() {
        return () => {
        };
      }
    }
  };
}
function af(e) {
  if (e === "@hummingos/react") try {
    return new URL("assets/platform/react.js", document.baseURI).href;
  } catch {
    return null;
  }
  return null;
}
async function io(e) {
  const t = of(e.container);
  let r = e.bytes;
  if (!r) {
    if (!e.url) throw new Error("Standalone HummingOS runner needs a URL or package bytes.");
    const i = await fetch(e.url);
    if (!i.ok) throw new Error(`Could not load ${e.url}: HTTP ${i.status}`);
    r = new Uint8Array(await i.arrayBuffer());
  }
  !t.style.minHeight && t.clientHeight < 60 && (t.style.minHeight = "420px");
  const n = sf("standalone", t), o = await nf({
    packageBytes: r,
    container: t,
    host: n,
    permissions: void 0,
    title: e.title,
    sharedModules: (i) => af(i),
    dialogMessage: (i, s) => n.notify(i, s)
  });
  return n.app = {
    id: o.manifest.id,
    name: o.manifest.name,
    version: o.manifest.version
  }, o;
}
typeof window < "u" && (window.HummingOSStandalone = { launch: io });
var ff = { launch: io };
export {
  ff as default,
  io as launchStandalone
};
