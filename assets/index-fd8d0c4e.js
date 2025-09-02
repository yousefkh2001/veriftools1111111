var Um = Object.defineProperty;
var Vm = (e, t, r) => t in e ? Um(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: r
}) : e[t] = r;
var st = (e, t, r) => (Vm(e, typeof t != "symbol" ? t + "" : t, r),
r);
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const n of document.querySelectorAll('link[rel="modulepreload"]'))
        u(n);
    new MutationObserver(n => {
        for (const a of n)
            if (a.type === "childList")
                for (const s of a.addedNodes)
                    s.tagName === "LINK" && s.rel === "modulepreload" && u(s)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function r(n) {
        const a = {};
        return n.integrity && (a.integrity = n.integrity),
        n.referrerPolicy && (a.referrerPolicy = n.referrerPolicy),
        n.crossOrigin === "use-credentials" ? a.credentials = "include" : n.crossOrigin === "anonymous" ? a.credentials = "omit" : a.credentials = "same-origin",
        a
    }
    function u(n) {
        if (n.ep)
            return;
        n.ep = !0;
        const a = r(n);
        fetch(n.href, a)
    }
}
)();
/**
* @vue/shared v3.4.31
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
/*! #__NO_SIDE_EFFECTS__ */
function ei(e, t) {
    const r = new Set(e.split(","));
    return t ? u => r.has(u.toLowerCase()) : u => r.has(u)
}
const Ne = {}
  , tn = []
  , gt = () => {}
  , Hm = () => !1
  , La = e => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97)
  , Cc = e => e.startsWith("onUpdate:")
  , $e = Object.assign
  , xc = (e, t) => {
    const r = e.indexOf(t);
    r > -1 && e.splice(r, 1)
}
  , Gm = Object.prototype.hasOwnProperty
  , Te = (e, t) => Gm.call(e, t)
  , ie = Array.isArray
  , rn = e => Sn(e) === "[object Map]"
  , Fu = e => Sn(e) === "[object Set]"
  , Gl = e => Sn(e) === "[object Date]"
  , Wm = e => Sn(e) === "[object RegExp]"
  , ge = e => typeof e == "function"
  , Ue = e => typeof e == "string"
  , ir = e => typeof e == "symbol"
  , Pe = e => e !== null && typeof e == "object"
  , Tc = e => (Pe(e) || ge(e)) && ge(e.then) && ge(e.catch)
  , Wd = Object.prototype.toString
  , Sn = e => Wd.call(e)
  , zm = e => Sn(e).slice(8, -1)
  , zd = e => Sn(e) === "[object Object]"
  , Oc = e => Ue(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e
  , un = ei(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted")
  , ti = e => {
    const t = Object.create(null);
    return r => t[r] || (t[r] = e(r))
}
  , Km = /-(\w)/g
  , bt = ti(e => e.replace(Km, (t, r) => r ? r.toUpperCase() : ""))
  , Ym = /\B([A-Z])/g
  , Lt = ti(e => e.replace(Ym, "-$1").toLowerCase())
  , Na = ti(e => e.charAt(0).toUpperCase() + e.slice(1))
  , Zn = ti(e => e ? `on${Na(e)}` : "")
  , Wt = (e, t) => !Object.is(e, t)
  , nn = (e, ...t) => {
    for (let r = 0; r < e.length; r++)
        e[r](...t)
}
  , Kd = (e, t, r, u=!1) => {
    Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !1,
        writable: u,
        value: r
    })
}
  , xs = e => {
    const t = parseFloat(e);
    return isNaN(t) ? e : t
}
  , Ts = e => {
    const t = Ue(e) ? Number(e) : NaN;
    return isNaN(t) ? e : t
}
;
let Wl;
const Yd = () => Wl || (Wl = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {})
  , Jm = "Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error"
  , Xm = ei(Jm);
function or(e) {
    if (ie(e)) {
        const t = {};
        for (let r = 0; r < e.length; r++) {
            const u = e[r]
              , n = Ue(u) ? tg(u) : or(u);
            if (n)
                for (const a in n)
                    t[a] = n[a]
        }
        return t
    } else if (Ue(e) || Pe(e))
        return e
}
const Zm = /;(?![^(]*\))/g
  , Qm = /:([^]+)/
  , eg = /\/\*[^]*?\*\//g;
function tg(e) {
    const t = {};
    return e.replace(eg, "").split(Zm).forEach(r => {
        if (r) {
            const u = r.split(Qm);
            u.length > 1 && (t[u[0].trim()] = u[1].trim())
        }
    }
    ),
    t
}
function We(e) {
    let t = "";
    if (Ue(e))
        t = e;
    else if (ie(e))
        for (let r = 0; r < e.length; r++) {
            const u = We(e[r]);
            u && (t += u + " ")
        }
    else if (Pe(e))
        for (const r in e)
            e[r] && (t += r + " ");
    return t.trim()
}
function rg(e) {
    if (!e)
        return null;
    let {class: t, style: r} = e;
    return t && !Ue(t) && (e.class = We(t)),
    r && (e.style = or(r)),
    e
}
const ug = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly"
  , ng = ei(ug);
function Jd(e) {
    return !!e || e === ""
}
function ag(e, t) {
    if (e.length !== t.length)
        return !1;
    let r = !0;
    for (let u = 0; r && u < e.length; u++)
        r = Zr(e[u], t[u]);
    return r
}
function Zr(e, t) {
    if (e === t)
        return !0;
    let r = Gl(e)
      , u = Gl(t);
    if (r || u)
        return r && u ? e.getTime() === t.getTime() : !1;
    if (r = ir(e),
    u = ir(t),
    r || u)
        return e === t;
    if (r = ie(e),
    u = ie(t),
    r || u)
        return r && u ? ag(e, t) : !1;
    if (r = Pe(e),
    u = Pe(t),
    r || u) {
        if (!r || !u)
            return !1;
        const n = Object.keys(e).length
          , a = Object.keys(t).length;
        if (n !== a)
            return !1;
        for (const s in e) {
            const i = e.hasOwnProperty(s)
              , c = t.hasOwnProperty(s);
            if (i && !c || !i && c || !Zr(e[s], t[s]))
                return !1
        }
    }
    return String(e) === String(t)
}
function ri(e, t) {
    return e.findIndex(r => Zr(r, t))
}
const Xd = e => !!(e && e.__v_isRef === !0)
  , ve = e => Ue(e) ? e : e == null ? "" : ie(e) || Pe(e) && (e.toString === Wd || !ge(e.toString)) ? Xd(e) ? ve(e.value) : JSON.stringify(e, Zd, 2) : String(e)
  , Zd = (e, t) => Xd(t) ? Zd(e, t.value) : rn(t) ? {
    [`Map(${t.size})`]: [...t.entries()].reduce( (r, [u,n], a) => (r[Ki(u, a) + " =>"] = n,
    r), {})
} : Fu(t) ? {
    [`Set(${t.size})`]: [...t.values()].map(r => Ki(r))
} : ir(t) ? Ki(t) : Pe(t) && !ie(t) && !zd(t) ? String(t) : t
  , Ki = (e, t="") => {
    var r;
    return ir(e) ? `Symbol(${(r = e.description) != null ? r : t})` : e
}
;
/**
* @vue/reactivity v3.4.31
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Tt;
class Sc {
    constructor(t=!1) {
        this.detached = t,
        this._active = !0,
        this.effects = [],
        this.cleanups = [],
        this.parent = Tt,
        !t && Tt && (this.index = (Tt.scopes || (Tt.scopes = [])).push(this) - 1)
    }
    get active() {
        return this._active
    }
    run(t) {
        if (this._active) {
            const r = Tt;
            try {
                return Tt = this,
                t()
            } finally {
                Tt = r
            }
        }
    }
    on() {
        Tt = this
    }
    off() {
        Tt = this.parent
    }
    stop(t) {
        if (this._active) {
            let r, u;
            for (r = 0,
            u = this.effects.length; r < u; r++)
                this.effects[r].stop();
            for (r = 0,
            u = this.cleanups.length; r < u; r++)
                this.cleanups[r]();
            if (this.scopes)
                for (r = 0,
                u = this.scopes.length; r < u; r++)
                    this.scopes[r].stop(!0);
            if (!this.detached && this.parent && !t) {
                const n = this.parent.scopes.pop();
                n && n !== this && (this.parent.scopes[this.index] = n,
                n.index = this.index)
            }
            this.parent = void 0,
            this._active = !1
        }
    }
}
function ui(e) {
    return new Sc(e)
}
function Qd(e, t=Tt) {
    t && t.active && t.effects.push(e)
}
function Lc() {
    return Tt
}
function e2(e) {
    Tt && Tt.cleanups.push(e)
}
let Au;
class dn {
    constructor(t, r, u, n) {
        this.fn = t,
        this.trigger = r,
        this.scheduler = u,
        this.active = !0,
        this.deps = [],
        this._dirtyLevel = 4,
        this._trackId = 0,
        this._runnings = 0,
        this._shouldSchedule = !1,
        this._depsLength = 0,
        Qd(this, n)
    }
    get dirty() {
        if (this._dirtyLevel === 2 || this._dirtyLevel === 3) {
            this._dirtyLevel = 1,
            su();
            for (let t = 0; t < this._depsLength; t++) {
                const r = this.deps[t];
                if (r.computed && (sg(r.computed),
                this._dirtyLevel >= 4))
                    break
            }
            this._dirtyLevel === 1 && (this._dirtyLevel = 0),
            iu()
        }
        return this._dirtyLevel >= 4
    }
    set dirty(t) {
        this._dirtyLevel = t ? 4 : 0
    }
    run() {
        if (this._dirtyLevel = 0,
        !this.active)
            return this.fn();
        let t = Jr
          , r = Au;
        try {
            return Jr = !0,
            Au = this,
            this._runnings++,
            zl(this),
            this.fn()
        } finally {
            Kl(this),
            this._runnings--,
            Au = r,
            Jr = t
        }
    }
    stop() {
        this.active && (zl(this),
        Kl(this),
        this.onStop && this.onStop(),
        this.active = !1)
    }
}
function sg(e) {
    return e.value
}
function zl(e) {
    e._trackId++,
    e._depsLength = 0
}
function Kl(e) {
    if (e.deps.length > e._depsLength) {
        for (let t = e._depsLength; t < e.deps.length; t++)
            t2(e.deps[t], e);
        e.deps.length = e._depsLength
    }
}
function t2(e, t) {
    const r = e.get(t);
    r !== void 0 && t._trackId !== r && (e.delete(t),
    e.size === 0 && e.cleanup())
}
function ig(e, t) {
    e.effect instanceof dn && (e = e.effect.fn);
    const r = new dn(e,gt, () => {
        r.dirty && r.run()
    }
    );
    t && ($e(r, t),
    t.scope && Qd(r, t.scope)),
    (!t || !t.lazy) && r.run();
    const u = r.run.bind(r);
    return u.effect = r,
    u
}
function og(e) {
    e.effect.stop()
}
let Jr = !0
  , xo = 0;
const r2 = [];
function su() {
    r2.push(Jr),
    Jr = !1
}
function iu() {
    const e = r2.pop();
    Jr = e === void 0 ? !0 : e
}
function Nc() {
    xo++
}
function Rc() {
    for (xo--; !xo && To.length; )
        To.shift()()
}
function u2(e, t, r) {
    if (t.get(e) !== e._trackId) {
        t.set(e, e._trackId);
        const u = e.deps[e._depsLength];
        u !== t ? (u && t2(u, e),
        e.deps[e._depsLength++] = t) : e._depsLength++
    }
}
const To = [];
function n2(e, t, r) {
    Nc();
    for (const u of e.keys()) {
        let n;
        u._dirtyLevel < t && (n ?? (n = e.get(u) === u._trackId)) && (u._shouldSchedule || (u._shouldSchedule = u._dirtyLevel === 0),
        u._dirtyLevel = t),
        u._shouldSchedule && (n ?? (n = e.get(u) === u._trackId)) && (u.trigger(),
        (!u._runnings || u.allowRecurse) && u._dirtyLevel !== 2 && (u._shouldSchedule = !1,
        u.scheduler && To.push(u.scheduler)))
    }
    Rc()
}
const a2 = (e, t) => {
    const r = new Map;
    return r.cleanup = e,
    r.computed = t,
    r
}
  , Os = new WeakMap
  , Du = Symbol("")
  , Oo = Symbol("");
function wt(e, t, r) {
    if (Jr && Au) {
        let u = Os.get(e);
        u || Os.set(e, u = new Map);
        let n = u.get(r);
        n || u.set(r, n = a2( () => u.delete(r))),
        u2(Au, n)
    }
}
function Cr(e, t, r, u, n, a) {
    const s = Os.get(e);
    if (!s)
        return;
    let i = [];
    if (t === "clear")
        i = [...s.values()];
    else if (r === "length" && ie(e)) {
        const c = Number(u);
        s.forEach( (o, l) => {
            (l === "length" || !ir(l) && l >= c) && i.push(o)
        }
        )
    } else
        switch (r !== void 0 && i.push(s.get(r)),
        t) {
        case "add":
            ie(e) ? Oc(r) && i.push(s.get("length")) : (i.push(s.get(Du)),
            rn(e) && i.push(s.get(Oo)));
            break;
        case "delete":
            ie(e) || (i.push(s.get(Du)),
            rn(e) && i.push(s.get(Oo)));
            break;
        case "set":
            rn(e) && i.push(s.get(Du));
            break
        }
    Nc();
    for (const c of i)
        c && n2(c, 4);
    Rc()
}
function cg(e, t) {
    const r = Os.get(e);
    return r && r.get(t)
}
const lg = ei("__proto__,__v_isRef,__isVue")
  , s2 = new Set(Object.getOwnPropertyNames(Symbol).filter(e => e !== "arguments" && e !== "caller").map(e => Symbol[e]).filter(ir))
  , Yl = fg();
function fg() {
    const e = {};
    return ["includes", "indexOf", "lastIndexOf"].forEach(t => {
        e[t] = function(...r) {
            const u = De(this);
            for (let a = 0, s = this.length; a < s; a++)
                wt(u, "get", a + "");
            const n = u[t](...r);
            return n === -1 || n === !1 ? u[t](...r.map(De)) : n
        }
    }
    ),
    ["push", "pop", "shift", "unshift", "splice"].forEach(t => {
        e[t] = function(...r) {
            su(),
            Nc();
            const u = De(this)[t].apply(this, r);
            return Rc(),
            iu(),
            u
        }
    }
    ),
    e
}
function dg(e) {
    ir(e) || (e = String(e));
    const t = De(this);
    return wt(t, "has", e),
    t.hasOwnProperty(e)
}
class i2 {
    constructor(t=!1, r=!1) {
        this._isReadonly = t,
        this._isShallow = r
    }
    get(t, r, u) {
        const n = this._isReadonly
          , a = this._isShallow;
        if (r === "__v_isReactive")
            return !n;
        if (r === "__v_isReadonly")
            return n;
        if (r === "__v_isShallow")
            return a;
        if (r === "__v_raw")
            return u === (n ? a ? p2 : d2 : a ? f2 : l2).get(t) || Object.getPrototypeOf(t) === Object.getPrototypeOf(u) ? t : void 0;
        const s = ie(t);
        if (!n) {
            if (s && Te(Yl, r))
                return Reflect.get(Yl, r, u);
            if (r === "hasOwnProperty")
                return dg
        }
        const i = Reflect.get(t, r, u);
        return (ir(r) ? s2.has(r) : lg(r)) || (n || wt(t, "get", r),
        a) ? i : Be(i) ? s && Oc(r) ? i : i.value : Pe(i) ? n ? si(i) : Yt(i) : i
    }
}
class o2 extends i2 {
    constructor(t=!1) {
        super(!1, t)
    }
    set(t, r, u, n) {
        let a = t[r];
        if (!this._isShallow) {
            const c = Lu(a);
            if (!fa(u) && !Lu(u) && (a = De(a),
            u = De(u)),
            !ie(t) && Be(a) && !Be(u))
                return c ? !1 : (a.value = u,
                !0)
        }
        const s = ie(t) && Oc(r) ? Number(r) < t.length : Te(t, r)
          , i = Reflect.set(t, r, u, n);
        return t === De(n) && (s ? Wt(u, a) && Cr(t, "set", r, u) : Cr(t, "add", r, u)),
        i
    }
    deleteProperty(t, r) {
        const u = Te(t, r);
        t[r];
        const n = Reflect.deleteProperty(t, r);
        return n && u && Cr(t, "delete", r, void 0),
        n
    }
    has(t, r) {
        const u = Reflect.has(t, r);
        return (!ir(r) || !s2.has(r)) && wt(t, "has", r),
        u
    }
    ownKeys(t) {
        return wt(t, "iterate", ie(t) ? "length" : Du),
        Reflect.ownKeys(t)
    }
}
class c2 extends i2 {
    constructor(t=!1) {
        super(!0, t)
    }
    set(t, r) {
        return !0
    }
    deleteProperty(t, r) {
        return !0
    }
}
const pg = new o2
  , hg = new c2
  , mg = new o2(!0)
  , gg = new c2(!0)
  , Pc = e => e
  , ni = e => Reflect.getPrototypeOf(e);
function Xa(e, t, r=!1, u=!1) {
    e = e.__v_raw;
    const n = De(e)
      , a = De(t);
    r || (Wt(t, a) && wt(n, "get", t),
    wt(n, "get", a));
    const {has: s} = ni(n)
      , i = u ? Pc : r ? kc : da;
    if (s.call(n, t))
        return i(e.get(t));
    if (s.call(n, a))
        return i(e.get(a));
    e !== n && e.get(t)
}
function Za(e, t=!1) {
    const r = this.__v_raw
      , u = De(r)
      , n = De(e);
    return t || (Wt(e, n) && wt(u, "has", e),
    wt(u, "has", n)),
    e === n ? r.has(e) : r.has(e) || r.has(n)
}
function Qa(e, t=!1) {
    return e = e.__v_raw,
    !t && wt(De(e), "iterate", Du),
    Reflect.get(e, "size", e)
}
function Jl(e) {
    e = De(e);
    const t = De(this);
    return ni(t).has.call(t, e) || (t.add(e),
    Cr(t, "add", e, e)),
    this
}
function Xl(e, t) {
    t = De(t);
    const r = De(this)
      , {has: u, get: n} = ni(r);
    let a = u.call(r, e);
    a || (e = De(e),
    a = u.call(r, e));
    const s = n.call(r, e);
    return r.set(e, t),
    a ? Wt(t, s) && Cr(r, "set", e, t) : Cr(r, "add", e, t),
    this
}
function Zl(e) {
    const t = De(this)
      , {has: r, get: u} = ni(t);
    let n = r.call(t, e);
    n || (e = De(e),
    n = r.call(t, e)),
    u && u.call(t, e);
    const a = t.delete(e);
    return n && Cr(t, "delete", e, void 0),
    a
}
function Ql() {
    const e = De(this)
      , t = e.size !== 0
      , r = e.clear();
    return t && Cr(e, "clear", void 0, void 0),
    r
}
function es(e, t) {
    return function(u, n) {
        const a = this
          , s = a.__v_raw
          , i = De(s)
          , c = t ? Pc : e ? kc : da;
        return !e && wt(i, "iterate", Du),
        s.forEach( (o, l) => u.call(n, c(o), c(l), a))
    }
}
function ts(e, t, r) {
    return function(...u) {
        const n = this.__v_raw
          , a = De(n)
          , s = rn(a)
          , i = e === "entries" || e === Symbol.iterator && s
          , c = e === "keys" && s
          , o = n[e](...u)
          , l = r ? Pc : t ? kc : da;
        return !t && wt(a, "iterate", c ? Oo : Du),
        {
            next() {
                const {value: f, done: p} = o.next();
                return p ? {
                    value: f,
                    done: p
                } : {
                    value: i ? [l(f[0]), l(f[1])] : l(f),
                    done: p
                }
            },
            [Symbol.iterator]() {
                return this
            }
        }
    }
}
function Pr(e) {
    return function(...t) {
        return e === "delete" ? !1 : e === "clear" ? void 0 : this
    }
}
function bg() {
    const e = {
        get(a) {
            return Xa(this, a)
        },
        get size() {
            return Qa(this)
        },
        has: Za,
        add: Jl,
        set: Xl,
        delete: Zl,
        clear: Ql,
        forEach: es(!1, !1)
    }
      , t = {
        get(a) {
            return Xa(this, a, !1, !0)
        },
        get size() {
            return Qa(this)
        },
        has: Za,
        add: Jl,
        set: Xl,
        delete: Zl,
        clear: Ql,
        forEach: es(!1, !0)
    }
      , r = {
        get(a) {
            return Xa(this, a, !0)
        },
        get size() {
            return Qa(this, !0)
        },
        has(a) {
            return Za.call(this, a, !0)
        },
        add: Pr("add"),
        set: Pr("set"),
        delete: Pr("delete"),
        clear: Pr("clear"),
        forEach: es(!0, !1)
    }
      , u = {
        get(a) {
            return Xa(this, a, !0, !0)
        },
        get size() {
            return Qa(this, !0)
        },
        has(a) {
            return Za.call(this, a, !0)
        },
        add: Pr("add"),
        set: Pr("set"),
        delete: Pr("delete"),
        clear: Pr("clear"),
        forEach: es(!0, !0)
    };
    return ["keys", "values", "entries", Symbol.iterator].forEach(a => {
        e[a] = ts(a, !1, !1),
        r[a] = ts(a, !0, !1),
        t[a] = ts(a, !1, !0),
        u[a] = ts(a, !0, !0)
    }
    ),
    [e, r, t, u]
}
const [vg,_g,yg,Eg] = bg();
function ai(e, t) {
    const r = t ? e ? Eg : yg : e ? _g : vg;
    return (u, n, a) => n === "__v_isReactive" ? !e : n === "__v_isReadonly" ? e : n === "__v_raw" ? u : Reflect.get(Te(r, n) && n in u ? r : u, n, a)
}
const Ag = {
    get: ai(!1, !1)
}
  , Dg = {
    get: ai(!1, !0)
}
  , wg = {
    get: ai(!0, !1)
}
  , Cg = {
    get: ai(!0, !0)
}
  , l2 = new WeakMap
  , f2 = new WeakMap
  , d2 = new WeakMap
  , p2 = new WeakMap;
function xg(e) {
    switch (e) {
    case "Object":
    case "Array":
        return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
        return 2;
    default:
        return 0
    }
}
function Tg(e) {
    return e.__v_skip || !Object.isExtensible(e) ? 0 : xg(zm(e))
}
function Yt(e) {
    return Lu(e) ? e : ii(e, !1, pg, Ag, l2)
}
function Fc(e) {
    return ii(e, !1, mg, Dg, f2)
}
function si(e) {
    return ii(e, !0, hg, wg, d2)
}
function Og(e) {
    return ii(e, !0, gg, Cg, p2)
}
function ii(e, t, r, u, n) {
    if (!Pe(e) || e.__v_raw && !(t && e.__v_isReactive))
        return e;
    const a = n.get(e);
    if (a)
        return a;
    const s = Tg(e);
    if (s === 0)
        return e;
    const i = new Proxy(e,s === 2 ? u : r);
    return n.set(e, i),
    i
}
function nr(e) {
    return Lu(e) ? nr(e.__v_raw) : !!(e && e.__v_isReactive)
}
function Lu(e) {
    return !!(e && e.__v_isReadonly)
}
function fa(e) {
    return !!(e && e.__v_isShallow)
}
function Bc(e) {
    return e ? !!e.__v_raw : !1
}
function De(e) {
    const t = e && e.__v_raw;
    return t ? De(t) : e
}
function pn(e) {
    return Object.isExtensible(e) && Kd(e, "__v_skip", !0),
    e
}
const da = e => Pe(e) ? Yt(e) : e
  , kc = e => Pe(e) ? si(e) : e;
class h2 {
    constructor(t, r, u, n) {
        this.getter = t,
        this._setter = r,
        this.dep = void 0,
        this.__v_isRef = !0,
        this.__v_isReadonly = !1,
        this.effect = new dn( () => t(this._value), () => an(this, this.effect._dirtyLevel === 2 ? 2 : 3)),
        this.effect.computed = this,
        this.effect.active = this._cacheable = !n,
        this.__v_isReadonly = u
    }
    get value() {
        const t = De(this);
        return (!t._cacheable || t.effect.dirty) && Wt(t._value, t._value = t.effect.run()) && an(t, 4),
        Ic(t),
        t.effect._dirtyLevel >= 2 && an(t, 2),
        t._value
    }
    set value(t) {
        this._setter(t)
    }
    get _dirty() {
        return this.effect.dirty
    }
    set _dirty(t) {
        this.effect.dirty = t
    }
}
function Sg(e, t, r=!1) {
    let u, n;
    const a = ge(e);
    return a ? (u = e,
    n = gt) : (u = e.get,
    n = e.set),
    new h2(u,n,a || !n,r)
}
function Ic(e) {
    var t;
    Jr && Au && (e = De(e),
    u2(Au, (t = e.dep) != null ? t : e.dep = a2( () => e.dep = void 0, e instanceof h2 ? e : void 0)))
}
function an(e, t=4, r, u) {
    e = De(e);
    const n = e.dep;
    n && n2(n, t)
}
function Be(e) {
    return !!(e && e.__v_isRef === !0)
}
function le(e) {
    return m2(e, !1)
}
function oi(e) {
    return m2(e, !0)
}
function m2(e, t) {
    return Be(e) ? e : new Lg(e,t)
}
class Lg {
    constructor(t, r) {
        this.__v_isShallow = r,
        this.dep = void 0,
        this.__v_isRef = !0,
        this._rawValue = r ? t : De(t),
        this._value = r ? t : da(t)
    }
    get value() {
        return Ic(this),
        this._value
    }
    set value(t) {
        const r = this.__v_isShallow || fa(t) || Lu(t);
        t = r ? t : De(t),
        Wt(t, this._rawValue) && (this._rawValue,
        this._rawValue = t,
        this._value = r ? t : da(t),
        an(this, 4))
    }
}
function Ng(e) {
    an(e, 4)
}
function I(e) {
    return Be(e) ? e.value : e
}
function Rg(e) {
    return ge(e) ? e() : I(e)
}
const Pg = {
    get: (e, t, r) => I(Reflect.get(e, t, r)),
    set: (e, t, r, u) => {
        const n = e[t];
        return Be(n) && !Be(r) ? (n.value = r,
        !0) : Reflect.set(e, t, r, u)
    }
};
function $c(e) {
    return nr(e) ? e : new Proxy(e,Pg)
}
class Fg {
    constructor(t) {
        this.dep = void 0,
        this.__v_isRef = !0;
        const {get: r, set: u} = t( () => Ic(this), () => an(this));
        this._get = r,
        this._set = u
    }
    get value() {
        return this._get()
    }
    set value(t) {
        this._set(t)
    }
}
function g2(e) {
    return new Fg(e)
}
function b2(e) {
    const t = ie(e) ? new Array(e.length) : {};
    for (const r in e)
        t[r] = _2(e, r);
    return t
}
class Bg {
    constructor(t, r, u) {
        this._object = t,
        this._key = r,
        this._defaultValue = u,
        this.__v_isRef = !0
    }
    get value() {
        const t = this._object[this._key];
        return t === void 0 ? this._defaultValue : t
    }
    set value(t) {
        this._object[this._key] = t
    }
    get dep() {
        return cg(De(this._object), this._key)
    }
}
class kg {
    constructor(t) {
        this._getter = t,
        this.__v_isRef = !0,
        this.__v_isReadonly = !0
    }
    get value() {
        return this._getter()
    }
}
function v2(e, t, r) {
    return Be(e) ? e : ge(e) ? new kg(e) : Pe(e) && arguments.length > 1 ? _2(e, t, r) : le(e)
}
function _2(e, t, r) {
    const u = e[t];
    return Be(u) ? u : new Bg(e,t,r)
}
const Ig = {
    GET: "get",
    HAS: "has",
    ITERATE: "iterate"
}
  , $g = {
    SET: "set",
    ADD: "add",
    DELETE: "delete",
    CLEAR: "clear"
};
/**
* @vue/runtime-core v3.4.31
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Mg(e, t) {}
const qg = {
    SETUP_FUNCTION: 0,
    0: "SETUP_FUNCTION",
    RENDER_FUNCTION: 1,
    1: "RENDER_FUNCTION",
    WATCH_GETTER: 2,
    2: "WATCH_GETTER",
    WATCH_CALLBACK: 3,
    3: "WATCH_CALLBACK",
    WATCH_CLEANUP: 4,
    4: "WATCH_CLEANUP",
    NATIVE_EVENT_HANDLER: 5,
    5: "NATIVE_EVENT_HANDLER",
    COMPONENT_EVENT_HANDLER: 6,
    6: "COMPONENT_EVENT_HANDLER",
    VNODE_HOOK: 7,
    7: "VNODE_HOOK",
    DIRECTIVE_HOOK: 8,
    8: "DIRECTIVE_HOOK",
    TRANSITION_HOOK: 9,
    9: "TRANSITION_HOOK",
    APP_ERROR_HANDLER: 10,
    10: "APP_ERROR_HANDLER",
    APP_WARN_HANDLER: 11,
    11: "APP_WARN_HANDLER",
    FUNCTION_REF: 12,
    12: "FUNCTION_REF",
    ASYNC_COMPONENT_LOADER: 13,
    13: "ASYNC_COMPONENT_LOADER",
    SCHEDULER: 14,
    14: "SCHEDULER"
}
  , jg = {
    sp: "serverPrefetch hook",
    bc: "beforeCreate hook",
    c: "created hook",
    bm: "beforeMount hook",
    m: "mounted hook",
    bu: "beforeUpdate hook",
    u: "updated",
    bum: "beforeUnmount hook",
    um: "unmounted hook",
    a: "activated hook",
    da: "deactivated hook",
    ec: "errorCaptured hook",
    rtc: "renderTracked hook",
    rtg: "renderTriggered hook",
    0: "setup function",
    1: "render function",
    2: "watcher getter",
    3: "watcher callback",
    4: "watcher cleanup function",
    5: "native event handler",
    6: "component event handler",
    7: "vnode hook",
    8: "directive hook",
    9: "transition hook",
    10: "app errorHandler",
    11: "app warnHandler",
    12: "ref function",
    13: "async component loader",
    14: "scheduler flush. This is likely a Vue internals bug. Please open an issue at https://github.com/vuejs/core ."
};
function xr(e, t, r, u) {
    try {
        return u ? e(...u) : e()
    } catch (n) {
        Bu(n, t, r)
    }
}
function Ft(e, t, r, u) {
    if (ge(e)) {
        const n = xr(e, t, r, u);
        return n && Tc(n) && n.catch(a => {
            Bu(a, t, r)
        }
        ),
        n
    }
    if (ie(e)) {
        const n = [];
        for (let a = 0; a < e.length; a++)
            n.push(Ft(e[a], t, r, u));
        return n
    }
}
function Bu(e, t, r, u=!0) {
    const n = t ? t.vnode : null;
    if (t) {
        let a = t.parent;
        const s = t.proxy
          , i = `https://vuejs.org/error-reference/#runtime-${r}`;
        for (; a; ) {
            const o = a.ec;
            if (o) {
                for (let l = 0; l < o.length; l++)
                    if (o[l](e, s, i) === !1)
                        return
            }
            a = a.parent
        }
        const c = t.appContext.config.errorHandler;
        if (c) {
            su(),
            xr(c, null, 10, [e, s, i]),
            iu();
            return
        }
    }
    Ug(e, r, n, u)
}
function Ug(e, t, r, u=!0) {
    console.error(e)
}
let pa = !1
  , So = !1;
const lt = [];
let tr = 0;
const sn = [];
let qr = null
  , yu = 0;
const y2 = Promise.resolve();
let Mc = null;
function cr(e) {
    const t = Mc || y2;
    return e ? t.then(this ? e.bind(this) : e) : t
}
function Vg(e) {
    let t = tr + 1
      , r = lt.length;
    for (; t < r; ) {
        const u = t + r >>> 1
          , n = lt[u]
          , a = ha(n);
        a < e || a === e && n.pre ? t = u + 1 : r = u
    }
    return t
}
function ci(e) {
    (!lt.length || !lt.includes(e, pa && e.allowRecurse ? tr + 1 : tr)) && (e.id == null ? lt.push(e) : lt.splice(Vg(e.id), 0, e),
    E2())
}
function E2() {
    !pa && !So && (So = !0,
    Mc = y2.then(A2))
}
function Hg(e) {
    const t = lt.indexOf(e);
    t > tr && lt.splice(t, 1)
}
function Ss(e) {
    ie(e) ? sn.push(...e) : (!qr || !qr.includes(e, e.allowRecurse ? yu + 1 : yu)) && sn.push(e),
    E2()
}
function e0(e, t, r=pa ? tr + 1 : 0) {
    for (; r < lt.length; r++) {
        const u = lt[r];
        if (u && u.pre) {
            if (e && u.id !== e.uid)
                continue;
            lt.splice(r, 1),
            r--,
            u()
        }
    }
}
function Ls(e) {
    if (sn.length) {
        const t = [...new Set(sn)].sort( (r, u) => ha(r) - ha(u));
        if (sn.length = 0,
        qr) {
            qr.push(...t);
            return
        }
        for (qr = t,
        yu = 0; yu < qr.length; yu++) {
            const r = qr[yu];
            r.active !== !1 && r()
        }
        qr = null,
        yu = 0
    }
}
const ha = e => e.id == null ? 1 / 0 : e.id
  , Gg = (e, t) => {
    const r = ha(e) - ha(t);
    if (r === 0) {
        if (e.pre && !t.pre)
            return -1;
        if (t.pre && !e.pre)
            return 1
    }
    return r
}
;
function A2(e) {
    So = !1,
    pa = !0,
    lt.sort(Gg);
    const t = gt;
    try {
        for (tr = 0; tr < lt.length; tr++) {
            const r = lt[tr];
            r && r.active !== !1 && xr(r, null, 14)
        }
    } finally {
        tr = 0,
        lt.length = 0,
        Ls(),
        pa = !1,
        Mc = null,
        (lt.length || sn.length) && A2()
    }
}
let Gu, rs = [];
function D2(e, t) {
    var r, u;
    Gu = e,
    Gu ? (Gu.enabled = !0,
    rs.forEach( ({event: n, args: a}) => Gu.emit(n, ...a)),
    rs = []) : typeof window < "u" && window.HTMLElement && !((u = (r = window.navigator) == null ? void 0 : r.userAgent) != null && u.includes("jsdom")) ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push(a => {
        D2(a, t)
    }
    ),
    setTimeout( () => {
        Gu || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null,
        rs = [])
    }
    , 3e3)) : rs = []
}
function Wg(e, t, ...r) {
    if (e.isUnmounted)
        return;
    const u = e.vnode.props || Ne;
    let n = r;
    const a = t.startsWith("update:")
      , s = a && t.slice(7);
    if (s && s in u) {
        const l = `${s === "modelValue" ? "model" : s}Modifiers`
          , {number: f, trim: p} = u[l] || Ne;
        p && (n = r.map(h => Ue(h) ? h.trim() : h)),
        f && (n = r.map(xs))
    }
    let i, c = u[i = Zn(t)] || u[i = Zn(bt(t))];
    !c && a && (c = u[i = Zn(Lt(t))]),
    c && Ft(c, e, 6, n);
    const o = u[i + "Once"];
    if (o) {
        if (!e.emitted)
            e.emitted = {};
        else if (e.emitted[i])
            return;
        e.emitted[i] = !0,
        Ft(o, e, 6, n)
    }
}
function w2(e, t, r=!1) {
    const u = t.emitsCache
      , n = u.get(e);
    if (n !== void 0)
        return n;
    const a = e.emits;
    let s = {}
      , i = !1;
    if (!ge(e)) {
        const c = o => {
            const l = w2(o, t, !0);
            l && (i = !0,
            $e(s, l))
        }
        ;
        !r && t.mixins.length && t.mixins.forEach(c),
        e.extends && c(e.extends),
        e.mixins && e.mixins.forEach(c)
    }
    return !a && !i ? (Pe(e) && u.set(e, null),
    null) : (ie(a) ? a.forEach(c => s[c] = null) : $e(s, a),
    Pe(e) && u.set(e, s),
    s)
}
function li(e, t) {
    return !e || !La(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""),
    Te(e, t[0].toLowerCase() + t.slice(1)) || Te(e, Lt(t)) || Te(e, t))
}
let Ye = null
  , fi = null;
function ma(e) {
    const t = Ye;
    return Ye = e,
    fi = e && e.type.__scopeId || null,
    t
}
function qc(e) {
    fi = e
}
function jc() {
    fi = null
}
const zg = e => ke;
function ke(e, t=Ye, r) {
    if (!t || e._n)
        return e;
    const u = (...n) => {
        u._d && va(-1);
        const a = ma(t);
        let s;
        try {
            s = e(...n)
        } finally {
            ma(a),
            u._d && va(1)
        }
        return s
    }
    ;
    return u._n = !0,
    u._c = !0,
    u._d = !0,
    u
}
function gs(e) {
    const {type: t, vnode: r, proxy: u, withProxy: n, propsOptions: [a], slots: s, attrs: i, emit: c, render: o, renderCache: l, props: f, data: p, setupState: h, ctx: d, inheritAttrs: m} = e
      , v = ma(e);
    let w, A;
    try {
        if (r.shapeFlag & 4) {
            const b = n || u
              , y = b;
            w = Ot(o.call(y, b, l, f, h, p, d)),
            A = i
        } else {
            const b = t;
            w = Ot(b.length > 1 ? b(f, {
                attrs: i,
                slots: s,
                emit: c
            }) : b(f, null)),
            A = t.props ? i : Yg(i)
        }
    } catch (b) {
        ta.length = 0,
        Bu(b, e, 1),
        w = oe(rt)
    }
    let g = w;
    if (A && m !== !1) {
        const b = Object.keys(A)
          , {shapeFlag: y} = g;
        b.length && y & 7 && (a && b.some(Cc) && (A = Jg(A, a)),
        g = lr(g, A, !1, !0))
    }
    return r.dirs && (g = lr(g, null, !1, !0),
    g.dirs = g.dirs ? g.dirs.concat(r.dirs) : r.dirs),
    r.transition && (g.transition = r.transition),
    w = g,
    ma(v),
    w
}
function Kg(e, t=!0) {
    let r;
    for (let u = 0; u < e.length; u++) {
        const n = e[u];
        if (ru(n)) {
            if (n.type !== rt || n.children === "v-if") {
                if (r)
                    return;
                r = n
            }
        } else
            return
    }
    return r
}
const Yg = e => {
    let t;
    for (const r in e)
        (r === "class" || r === "style" || La(r)) && ((t || (t = {}))[r] = e[r]);
    return t
}
  , Jg = (e, t) => {
    const r = {};
    for (const u in e)
        (!Cc(u) || !(u.slice(9)in t)) && (r[u] = e[u]);
    return r
}
;
function Xg(e, t, r) {
    const {props: u, children: n, component: a} = e
      , {props: s, children: i, patchFlag: c} = t
      , o = a.emitsOptions;
    if (t.dirs || t.transition)
        return !0;
    if (r && c >= 0) {
        if (c & 1024)
            return !0;
        if (c & 16)
            return u ? t0(u, s, o) : !!s;
        if (c & 8) {
            const l = t.dynamicProps;
            for (let f = 0; f < l.length; f++) {
                const p = l[f];
                if (s[p] !== u[p] && !li(o, p))
                    return !0
            }
        }
    } else
        return (n || i) && (!i || !i.$stable) ? !0 : u === s ? !1 : u ? s ? t0(u, s, o) : !0 : !!s;
    return !1
}
function t0(e, t, r) {
    const u = Object.keys(t);
    if (u.length !== Object.keys(e).length)
        return !0;
    for (let n = 0; n < u.length; n++) {
        const a = u[n];
        if (t[a] !== e[a] && !li(r, a))
            return !0
    }
    return !1
}
function Uc({vnode: e, parent: t}, r) {
    for (; t; ) {
        const u = t.subTree;
        if (u.suspense && u.suspense.activeBranch === e && (u.el = e.el),
        u === e)
            (e = t.vnode).el = r,
            t = t.parent;
        else
            break
    }
}
const Vc = "components"
  , Zg = "directives";
function Qr(e, t) {
    return Hc(Vc, e, !0, t) || e
}
const C2 = Symbol.for("v-ndc");
function Ra(e) {
    return Ue(e) ? Hc(Vc, e, !1) || e : e || C2
}
function Qg(e) {
    return Hc(Zg, e)
}
function Hc(e, t, r=!0, u=!1) {
    const n = Ye || Ke;
    if (n) {
        const a = n.type;
        if (e === Vc) {
            const i = Uo(a, !1);
            if (i && (i === t || i === bt(t) || i === Na(bt(t))))
                return a
        }
        const s = r0(n[e] || a[e], t) || r0(n.appContext[e], t);
        return !s && u ? a : s
    }
}
function r0(e, t) {
    return e && (e[t] || e[bt(t)] || e[Na(bt(t))])
}
const Lo = e => e.__isSuspense;
let No = 0;
const eb = {
    name: "Suspense",
    __isSuspense: !0,
    process(e, t, r, u, n, a, s, i, c, o) {
        if (e == null)
            tb(t, r, u, n, a, s, i, c, o);
        else {
            if (a && a.deps > 0 && !e.suspense.isInFallback) {
                t.suspense = e.suspense,
                t.suspense.vnode = t,
                t.el = e.el;
                return
            }
            rb(e, t, r, u, n, s, i, c, o)
        }
    },
    hydrate: ub,
    normalize: nb
}
  , x2 = eb;
function ga(e, t) {
    const r = e.props && e.props[t];
    ge(r) && r()
}
function tb(e, t, r, u, n, a, s, i, c) {
    const {p: o, o: {createElement: l}} = c
      , f = l("div")
      , p = e.suspense = T2(e, n, u, t, f, r, a, s, i, c);
    o(null, p.pendingBranch = e.ssContent, f, null, u, p, a, s),
    p.deps > 0 ? (ga(e, "onPending"),
    ga(e, "onFallback"),
    o(null, e.ssFallback, t, r, u, null, a, s),
    on(p, e.ssFallback)) : p.resolve(!1, !0)
}
function rb(e, t, r, u, n, a, s, i, {p: c, um: o, o: {createElement: l}}) {
    const f = t.suspense = e.suspense;
    f.vnode = t,
    t.el = e.el;
    const p = t.ssContent
      , h = t.ssFallback
      , {activeBranch: d, pendingBranch: m, isInFallback: v, isHydrating: w} = f;
    if (m)
        f.pendingBranch = p,
        Ht(p, m) ? (c(m, p, f.hiddenContainer, null, n, f, a, s, i),
        f.deps <= 0 ? f.resolve() : v && (w || (c(d, h, r, u, n, null, a, s, i),
        on(f, h)))) : (f.pendingId = No++,
        w ? (f.isHydrating = !1,
        f.activeBranch = m) : o(m, n, f),
        f.deps = 0,
        f.effects.length = 0,
        f.hiddenContainer = l("div"),
        v ? (c(null, p, f.hiddenContainer, null, n, f, a, s, i),
        f.deps <= 0 ? f.resolve() : (c(d, h, r, u, n, null, a, s, i),
        on(f, h))) : d && Ht(p, d) ? (c(d, p, r, u, n, f, a, s, i),
        f.resolve(!0)) : (c(null, p, f.hiddenContainer, null, n, f, a, s, i),
        f.deps <= 0 && f.resolve()));
    else if (d && Ht(p, d))
        c(d, p, r, u, n, f, a, s, i),
        on(f, p);
    else if (ga(t, "onPending"),
    f.pendingBranch = p,
    p.shapeFlag & 512 ? f.pendingId = p.component.suspenseId : f.pendingId = No++,
    c(null, p, f.hiddenContainer, null, n, f, a, s, i),
    f.deps <= 0)
        f.resolve();
    else {
        const {timeout: A, pendingId: g} = f;
        A > 0 ? setTimeout( () => {
            f.pendingId === g && f.fallback(h)
        }
        , A) : A === 0 && f.fallback(h)
    }
}
function T2(e, t, r, u, n, a, s, i, c, o, l=!1) {
    const {p: f, m: p, um: h, n: d, o: {parentNode: m, remove: v}} = o;
    let w;
    const A = ab(e);
    A && t && t.pendingBranch && (w = t.pendingId,
    t.deps++);
    const g = e.props ? Ts(e.props.timeout) : void 0
      , b = a
      , y = {
        vnode: e,
        parent: t,
        parentComponent: r,
        namespace: s,
        container: u,
        hiddenContainer: n,
        deps: 0,
        pendingId: No++,
        timeout: typeof g == "number" ? g : -1,
        activeBranch: null,
        pendingBranch: null,
        isInFallback: !l,
        isHydrating: l,
        isUnmounted: !1,
        effects: [],
        resolve(E=!1, x=!1) {
            const {vnode: L, activeBranch: R, pendingBranch: q, pendingId: O, effects: S, parentComponent: F, container: W} = y;
            let z = !1;
            y.isHydrating ? y.isHydrating = !1 : E || (z = R && q.transition && q.transition.mode === "out-in",
            z && (R.transition.afterLeave = () => {
                O === y.pendingId && (p(q, W, a === b ? d(R) : a, 0),
                Ss(S))
            }
            ),
            R && (m(R.el) !== y.hiddenContainer && (a = d(R)),
            h(R, F, y, !0)),
            z || p(q, W, a, 0)),
            on(y, q),
            y.pendingBranch = null,
            y.isInFallback = !1;
            let K = y.parent
              , ae = !1;
            for (; K; ) {
                if (K.pendingBranch) {
                    K.effects.push(...S),
                    ae = !0;
                    break
                }
                K = K.parent
            }
            !ae && !z && Ss(S),
            y.effects = [],
            A && t && t.pendingBranch && w === t.pendingId && (t.deps--,
            t.deps === 0 && !x && t.resolve()),
            ga(L, "onResolve")
        },
        fallback(E) {
            if (!y.pendingBranch)
                return;
            const {vnode: x, activeBranch: L, parentComponent: R, container: q, namespace: O} = y;
            ga(x, "onFallback");
            const S = d(L)
              , F = () => {
                y.isInFallback && (f(null, E, q, S, R, null, O, i, c),
                on(y, E))
            }
              , W = E.transition && E.transition.mode === "out-in";
            W && (L.transition.afterLeave = F),
            y.isInFallback = !0,
            h(L, R, null, !0),
            W || F()
        },
        move(E, x, L) {
            y.activeBranch && p(y.activeBranch, E, x, L),
            y.container = E
        },
        next() {
            return y.activeBranch && d(y.activeBranch)
        },
        registerDep(E, x, L) {
            const R = !!y.pendingBranch;
            R && y.deps++;
            const q = E.vnode.el;
            E.asyncDep.catch(O => {
                Bu(O, E, 0)
            }
            ).then(O => {
                if (E.isUnmounted || y.isUnmounted || y.pendingId !== E.suspenseId)
                    return;
                E.asyncResolved = !0;
                const {vnode: S} = E;
                qo(E, O, !1),
                q && (S.el = q);
                const F = !q && E.subTree.el;
                x(E, S, m(q || E.subTree.el), q ? null : d(E.subTree), y, s, L),
                F && v(F),
                Uc(E, S.el),
                R && --y.deps === 0 && y.resolve()
            }
            )
        },
        unmount(E, x) {
            y.isUnmounted = !0,
            y.activeBranch && h(y.activeBranch, r, E, x),
            y.pendingBranch && h(y.pendingBranch, r, E, x)
        }
    };
    return y
}
function ub(e, t, r, u, n, a, s, i, c) {
    const o = t.suspense = T2(t, u, r, e.parentNode, document.createElement("div"), null, n, a, s, i, !0)
      , l = c(e, o.pendingBranch = t.ssContent, r, o, a, s);
    return o.deps === 0 && o.resolve(!1, !0),
    l
}
function nb(e) {
    const {shapeFlag: t, children: r} = e
      , u = t & 32;
    e.ssContent = u0(u ? r.default : r),
    e.ssFallback = u ? u0(r.fallback) : oe(rt)
}
function u0(e) {
    let t;
    if (ge(e)) {
        const r = Nu && e._c;
        r && (e._d = !1,
        de()),
        e = e(),
        r && (e._d = !0,
        t = At,
        ap())
    }
    return ie(e) && (e = Kg(e)),
    e = Ot(e),
    t && !e.dynamicChildren && (e.dynamicChildren = t.filter(r => r !== e)),
    e
}
function O2(e, t) {
    t && t.pendingBranch ? ie(e) ? t.effects.push(...e) : t.effects.push(e) : Ss(e)
}
function on(e, t) {
    e.activeBranch = t;
    const {vnode: r, parentComponent: u} = e;
    let n = t.el;
    for (; !n && t.component; )
        t = t.component.subTree,
        n = t.el;
    r.el = n,
    u && u.subTree === r && (u.vnode.el = n,
    Uc(u, n))
}
function ab(e) {
    const t = e.props && e.props.suspensible;
    return t != null && t !== !1
}
function di(e, t, r=Ke, u=!1) {
    if (r) {
        const n = r[e] || (r[e] = [])
          , a = t.__weh || (t.__weh = (...s) => {
            su();
            const i = Ru(r)
              , c = Ft(t, r, e, s);
            return i(),
            iu(),
            c
        }
        );
        return u ? n.unshift(a) : n.push(a),
        a
    }
}
const Sr = e => (t, r=Ke) => {
    (!ka || e === "sp") && di(e, (...u) => t(...u), r)
}
  , Gc = Sr("bm")
  , jt = Sr("m")
  , S2 = Sr("bu")
  , pi = Sr("u")
  , ou = Sr("bum")
  , ku = Sr("um")
  , Wc = Sr("sp")
  , L2 = Sr("rtg")
  , N2 = Sr("rtc");
function zc(e, t=Ke) {
    di("ec", e, t)
}
function wu(e, t) {
    if (Ye === null)
        return e;
    const r = Ia(Ye)
      , u = e.dirs || (e.dirs = []);
    for (let n = 0; n < t.length; n++) {
        let[a,s,i,c=Ne] = t[n];
        a && (ge(a) && (a = {
            mounted: a,
            updated: a
        }),
        a.deep && Wr(s),
        u.push({
            dir: a,
            instance: r,
            value: s,
            oldValue: void 0,
            arg: i,
            modifiers: c
        }))
    }
    return e
}
function er(e, t, r, u) {
    const n = e.dirs
      , a = t && t.dirs;
    for (let s = 0; s < n.length; s++) {
        const i = n[s];
        a && (i.oldValue = a[s].value);
        let c = i.dir[u];
        c && (su(),
        Ft(c, r, 8, [e.el, i, e, t]),
        iu())
    }
}
function Dr(e, t, r, u) {
    let n;
    const a = r && r[u];
    if (ie(e) || Ue(e)) {
        n = new Array(e.length);
        for (let s = 0, i = e.length; s < i; s++)
            n[s] = t(e[s], s, void 0, a && a[s])
    } else if (typeof e == "number") {
        n = new Array(e);
        for (let s = 0; s < e; s++)
            n[s] = t(s + 1, s, void 0, a && a[s])
    } else if (Pe(e))
        if (e[Symbol.iterator])
            n = Array.from(e, (s, i) => t(s, i, void 0, a && a[i]));
        else {
            const s = Object.keys(e);
            n = new Array(s.length);
            for (let i = 0, c = s.length; i < c; i++) {
                const o = s[i];
                n[i] = t(e[o], o, i, a && a[i])
            }
        }
    else
        n = [];
    return r && (r[u] = n),
    n
}
function sb(e, t) {
    for (let r = 0; r < t.length; r++) {
        const u = t[r];
        if (ie(u))
            for (let n = 0; n < u.length; n++)
                e[u[n].name] = u[n].fn;
        else
            u && (e[u.name] = u.key ? (...n) => {
                const a = u.fn(...n);
                return a && (a.key = u.key),
                a
            }
            : u.fn)
    }
    return e
}
/*! #__NO_SIDE_EFFECTS__ */
function Me(e, t) {
    return ge(e) ? ( () => $e({
        name: e.name
    }, t, {
        setup: e
    }))() : e
}
const Cu = e => !!e.type.__asyncLoader;
/*! #__NO_SIDE_EFFECTS__ */
function ib(e) {
    ge(e) && (e = {
        loader: e
    });
    const {loader: t, loadingComponent: r, errorComponent: u, delay: n=200, timeout: a, suspensible: s=!0, onError: i} = e;
    let c = null, o, l = 0;
    const f = () => (l++,
    c = null,
    p())
      , p = () => {
        let h;
        return c || (h = c = t().catch(d => {
            if (d = d instanceof Error ? d : new Error(String(d)),
            i)
                return new Promise( (m, v) => {
                    i(d, () => m(f()), () => v(d), l + 1)
                }
                );
            throw d
        }
        ).then(d => h !== c && c ? c : (d && (d.__esModule || d[Symbol.toStringTag] === "Module") && (d = d.default),
        o = d,
        d)))
    }
    ;
    return Me({
        name: "AsyncComponentWrapper",
        __asyncLoader: p,
        get __asyncResolved() {
            return o
        },
        setup() {
            const h = Ke;
            if (o)
                return () => Yi(o, h);
            const d = A => {
                c = null,
                Bu(A, h, 13, !u)
            }
            ;
            if (s && h.suspense || ka)
                return p().then(A => () => Yi(A, h)).catch(A => (d(A),
                () => u ? oe(u, {
                    error: A
                }) : null));
            const m = le(!1)
              , v = le()
              , w = le(!!n);
            return n && setTimeout( () => {
                w.value = !1
            }
            , n),
            a != null && setTimeout( () => {
                if (!m.value && !v.value) {
                    const A = new Error(`Async component timed out after ${a}ms.`);
                    d(A),
                    v.value = A
                }
            }
            , a),
            p().then( () => {
                m.value = !0,
                h.parent && Fa(h.parent.vnode) && (h.parent.effect.dirty = !0,
                ci(h.parent.update))
            }
            ).catch(A => {
                d(A),
                v.value = A
            }
            ),
            () => {
                if (m.value && o)
                    return Yi(o, h);
                if (v.value && u)
                    return oe(u, {
                        error: v.value
                    });
                if (r && !w.value)
                    return oe(r)
            }
        }
    })
}
function Yi(e, t) {
    const {ref: r, props: u, children: n, ce: a} = t.vnode
      , s = oe(e, u, n);
    return s.ref = r,
    s.ce = a,
    delete t.vnode.ce,
    s
}
function hi(e, t, r={}, u, n) {
    if (Ye.isCE || Ye.parent && Cu(Ye.parent) && Ye.parent.isCE)
        return t !== "default" && (r.name = t),
        oe("slot", r, u && u());
    let a = e[t];
    a && a._c && (a._d = !1),
    de();
    const s = a && R2(a(r))
      , i = Xe(Re, {
        key: r.key || s && s.key || `_${t}`
    }, s || (u ? u() : []), s && e._ === 1 ? 64 : -2);
    return !n && i.scopeId && (i.slotScopeIds = [i.scopeId + "-s"]),
    a && a._c && (a._d = !0),
    i
}
function R2(e) {
    return e.some(t => ru(t) ? !(t.type === rt || t.type === Re && !R2(t.children)) : !0) ? e : null
}
function ob(e, t) {
    const r = {};
    for (const u in e)
        r[t && /[A-Z]/.test(u) ? `on:${u}` : Zn(u)] = e[u];
    return r
}
const Ro = e => e ? lp(e) ? Ia(e) : Ro(e.parent) : null
  , Qn = $e(Object.create(null), {
    $: e => e,
    $el: e => e.vnode.el,
    $data: e => e.data,
    $props: e => e.props,
    $attrs: e => e.attrs,
    $slots: e => e.slots,
    $refs: e => e.refs,
    $parent: e => Ro(e.parent),
    $root: e => Ro(e.root),
    $emit: e => e.emit,
    $options: e => Kc(e),
    $forceUpdate: e => e.f || (e.f = () => {
        e.effect.dirty = !0,
        ci(e.update)
    }
    ),
    $nextTick: e => e.n || (e.n = cr.bind(e.proxy)),
    $watch: e => qb.bind(e)
})
  , Ji = (e, t) => e !== Ne && !e.__isScriptSetup && Te(e, t)
  , Po = {
    get({_: e}, t) {
        if (t === "__v_skip")
            return !0;
        const {ctx: r, setupState: u, data: n, props: a, accessCache: s, type: i, appContext: c} = e;
        let o;
        if (t[0] !== "$") {
            const h = s[t];
            if (h !== void 0)
                switch (h) {
                case 1:
                    return u[t];
                case 2:
                    return n[t];
                case 4:
                    return r[t];
                case 3:
                    return a[t]
                }
            else {
                if (Ji(u, t))
                    return s[t] = 1,
                    u[t];
                if (n !== Ne && Te(n, t))
                    return s[t] = 2,
                    n[t];
                if ((o = e.propsOptions[0]) && Te(o, t))
                    return s[t] = 3,
                    a[t];
                if (r !== Ne && Te(r, t))
                    return s[t] = 4,
                    r[t];
                Fo && (s[t] = 0)
            }
        }
        const l = Qn[t];
        let f, p;
        if (l)
            return t === "$attrs" && wt(e.attrs, "get", ""),
            l(e);
        if ((f = i.__cssModules) && (f = f[t]))
            return f;
        if (r !== Ne && Te(r, t))
            return s[t] = 4,
            r[t];
        if (p = c.config.globalProperties,
        Te(p, t))
            return p[t]
    },
    set({_: e}, t, r) {
        const {data: u, setupState: n, ctx: a} = e;
        return Ji(n, t) ? (n[t] = r,
        !0) : u !== Ne && Te(u, t) ? (u[t] = r,
        !0) : Te(e.props, t) || t[0] === "$" && t.slice(1)in e ? !1 : (a[t] = r,
        !0)
    },
    has({_: {data: e, setupState: t, accessCache: r, ctx: u, appContext: n, propsOptions: a}}, s) {
        let i;
        return !!r[s] || e !== Ne && Te(e, s) || Ji(t, s) || (i = a[0]) && Te(i, s) || Te(u, s) || Te(Qn, s) || Te(n.config.globalProperties, s)
    },
    defineProperty(e, t, r) {
        return r.get != null ? e._.accessCache[t] = 0 : Te(r, "value") && this.set(e, t, r.value, null),
        Reflect.defineProperty(e, t, r)
    }
}
  , cb = $e({}, Po, {
    get(e, t) {
        if (t !== Symbol.unscopables)
            return Po.get(e, t, e)
    },
    has(e, t) {
        return t[0] !== "_" && !Xm(t)
    }
});
function lb() {
    return null
}
function fb() {
    return null
}
function db(e) {}
function pb(e) {}
function hb() {
    return null
}
function mb() {}
function gb(e, t) {
    return null
}
function bb() {
    return P2().slots
}
function vb() {
    return P2().attrs
}
function P2() {
    const e = dt();
    return e.setupContext || (e.setupContext = pp(e))
}
function ba(e) {
    return ie(e) ? e.reduce( (t, r) => (t[r] = null,
    t), {}) : e
}
function _b(e, t) {
    const r = ba(e);
    for (const u in t) {
        if (u.startsWith("__skip"))
            continue;
        let n = r[u];
        n ? ie(n) || ge(n) ? n = r[u] = {
            type: n,
            default: t[u]
        } : n.default = t[u] : n === null && (n = r[u] = {
            default: t[u]
        }),
        n && t[`__skip_${u}`] && (n.skipFactory = !0)
    }
    return r
}
function yb(e, t) {
    return !e || !t ? e || t : ie(e) && ie(t) ? e.concat(t) : $e({}, ba(e), ba(t))
}
function Eb(e, t) {
    const r = {};
    for (const u in e)
        t.includes(u) || Object.defineProperty(r, u, {
            enumerable: !0,
            get: () => e[u]
        });
    return r
}
function Ab(e) {
    const t = dt();
    let r = e();
    return Mo(),
    Tc(r) && (r = r.catch(u => {
        throw Ru(t),
        u
    }
    )),
    [r, () => Ru(t)]
}
let Fo = !0;
function Db(e) {
    const t = Kc(e)
      , r = e.proxy
      , u = e.ctx;
    Fo = !1,
    t.beforeCreate && n0(t.beforeCreate, e, "bc");
    const {data: n, computed: a, methods: s, watch: i, provide: c, inject: o, created: l, beforeMount: f, mounted: p, beforeUpdate: h, updated: d, activated: m, deactivated: v, beforeDestroy: w, beforeUnmount: A, destroyed: g, unmounted: b, render: y, renderTracked: E, renderTriggered: x, errorCaptured: L, serverPrefetch: R, expose: q, inheritAttrs: O, components: S, directives: F, filters: W} = t;
    if (o && wb(o, u, null),
    s)
        for (const ae in s) {
            const X = s[ae];
            ge(X) && (u[ae] = X.bind(r))
        }
    if (n) {
        const ae = n.call(r, r);
        Pe(ae) && (e.data = Yt(ae))
    }
    if (Fo = !0,
    a)
        for (const ae in a) {
            const X = a[ae]
              , Q = ge(X) ? X.bind(r, r) : ge(X.get) ? X.get.bind(r, r) : gt
              , ue = !ge(X) && ge(X.set) ? X.set.bind(r) : gt
              , fe = ne({
                get: Q,
                set: ue
            });
            Object.defineProperty(u, ae, {
                enumerable: !0,
                configurable: !0,
                get: () => fe.value,
                set: be => fe.value = be
            })
        }
    if (i)
        for (const ae in i)
            F2(i[ae], u, r, ae);
    if (c) {
        const ae = ge(c) ? c.call(r) : c;
        Reflect.ownKeys(ae).forEach(X => {
            xu(X, ae[X])
        }
        )
    }
    l && n0(l, e, "c");
    function K(ae, X) {
        ie(X) ? X.forEach(Q => ae(Q.bind(r))) : X && ae(X.bind(r))
    }
    if (K(Gc, f),
    K(jt, p),
    K(S2, h),
    K(pi, d),
    K(Xc, m),
    K(Zc, v),
    K(zc, L),
    K(N2, E),
    K(L2, x),
    K(ou, A),
    K(ku, b),
    K(Wc, R),
    ie(q))
        if (q.length) {
            const ae = e.exposed || (e.exposed = {});
            q.forEach(X => {
                Object.defineProperty(ae, X, {
                    get: () => r[X],
                    set: Q => r[X] = Q
                })
            }
            )
        } else
            e.exposed || (e.exposed = {});
    y && e.render === gt && (e.render = y),
    O != null && (e.inheritAttrs = O),
    S && (e.components = S),
    F && (e.directives = F)
}
function wb(e, t, r=gt) {
    ie(e) && (e = Bo(e));
    for (const u in e) {
        const n = e[u];
        let a;
        Pe(n) ? "default"in n ? a = ze(n.from || u, n.default, !0) : a = ze(n.from || u) : a = ze(n),
        Be(a) ? Object.defineProperty(t, u, {
            enumerable: !0,
            configurable: !0,
            get: () => a.value,
            set: s => a.value = s
        }) : t[u] = a
    }
}
function n0(e, t, r) {
    Ft(ie(e) ? e.map(u => u.bind(t.proxy)) : e.bind(t.proxy), t, r)
}
function F2(e, t, r, u) {
    const n = u.includes(".") ? Q2(r, u) : () => r[u];
    if (Ue(e)) {
        const a = t[e];
        ge(a) && at(n, a)
    } else if (ge(e))
        at(n, e.bind(r));
    else if (Pe(e))
        if (ie(e))
            e.forEach(a => F2(a, t, r, u));
        else {
            const a = ge(e.handler) ? e.handler.bind(r) : t[e.handler];
            ge(a) && at(n, a, e)
        }
}
function Kc(e) {
    const t = e.type
      , {mixins: r, extends: u} = t
      , {mixins: n, optionsCache: a, config: {optionMergeStrategies: s}} = e.appContext
      , i = a.get(t);
    let c;
    return i ? c = i : !n.length && !r && !u ? c = t : (c = {},
    n.length && n.forEach(o => Ns(c, o, s, !0)),
    Ns(c, t, s)),
    Pe(t) && a.set(t, c),
    c
}
function Ns(e, t, r, u=!1) {
    const {mixins: n, extends: a} = t;
    a && Ns(e, a, r, !0),
    n && n.forEach(s => Ns(e, s, r, !0));
    for (const s in t)
        if (!(u && s === "expose")) {
            const i = Cb[s] || r && r[s];
            e[s] = i ? i(e[s], t[s]) : t[s]
        }
    return e
}
const Cb = {
    data: a0,
    props: s0,
    emits: s0,
    methods: Kn,
    computed: Kn,
    beforeCreate: pt,
    created: pt,
    beforeMount: pt,
    mounted: pt,
    beforeUpdate: pt,
    updated: pt,
    beforeDestroy: pt,
    beforeUnmount: pt,
    destroyed: pt,
    unmounted: pt,
    activated: pt,
    deactivated: pt,
    errorCaptured: pt,
    serverPrefetch: pt,
    components: Kn,
    directives: Kn,
    watch: Tb,
    provide: a0,
    inject: xb
};
function a0(e, t) {
    return t ? e ? function() {
        return $e(ge(e) ? e.call(this, this) : e, ge(t) ? t.call(this, this) : t)
    }
    : t : e
}
function xb(e, t) {
    return Kn(Bo(e), Bo(t))
}
function Bo(e) {
    if (ie(e)) {
        const t = {};
        for (let r = 0; r < e.length; r++)
            t[e[r]] = e[r];
        return t
    }
    return e
}
function pt(e, t) {
    return e ? [...new Set([].concat(e, t))] : t
}
function Kn(e, t) {
    return e ? $e(Object.create(null), e, t) : t
}
function s0(e, t) {
    return e ? ie(e) && ie(t) ? [...new Set([...e, ...t])] : $e(Object.create(null), ba(e), ba(t ?? {})) : t
}
function Tb(e, t) {
    if (!e)
        return t;
    if (!t)
        return e;
    const r = $e(Object.create(null), e);
    for (const u in t)
        r[u] = pt(e[u], t[u]);
    return r
}
function B2() {
    return {
        app: null,
        config: {
            isNativeTag: Hm,
            performance: !1,
            globalProperties: {},
            optionMergeStrategies: {},
            errorHandler: void 0,
            warnHandler: void 0,
            compilerOptions: {}
        },
        mixins: [],
        components: {},
        directives: {},
        provides: Object.create(null),
        optionsCache: new WeakMap,
        propsCache: new WeakMap,
        emitsCache: new WeakMap
    }
}
let Ob = 0;
function Sb(e, t) {
    return function(u, n=null) {
        ge(u) || (u = $e({}, u)),
        n != null && !Pe(n) && (n = null);
        const a = B2()
          , s = new WeakSet;
        let i = !1;
        const c = a.app = {
            _uid: Ob++,
            _component: u,
            _props: n,
            _container: null,
            _context: a,
            _instance: null,
            version: mp,
            get config() {
                return a.config
            },
            set config(o) {},
            use(o, ...l) {
                return s.has(o) || (o && ge(o.install) ? (s.add(o),
                o.install(c, ...l)) : ge(o) && (s.add(o),
                o(c, ...l))),
                c
            },
            mixin(o) {
                return a.mixins.includes(o) || a.mixins.push(o),
                c
            },
            component(o, l) {
                return l ? (a.components[o] = l,
                c) : a.components[o]
            },
            directive(o, l) {
                return l ? (a.directives[o] = l,
                c) : a.directives[o]
            },
            mount(o, l, f) {
                if (!i) {
                    const p = oe(u, n);
                    return p.appContext = a,
                    f === !0 ? f = "svg" : f === !1 && (f = void 0),
                    l && t ? t(p, o) : e(p, o, f),
                    i = !0,
                    c._container = o,
                    o.__vue_app__ = c,
                    Ia(p.component)
                }
            },
            unmount() {
                i && (e(null, c._container),
                delete c._container.__vue_app__)
            },
            provide(o, l) {
                return a.provides[o] = l,
                c
            },
            runWithContext(o) {
                const l = cn;
                cn = c;
                try {
                    return o()
                } finally {
                    cn = l
                }
            }
        };
        return c
    }
}
let cn = null;
function xu(e, t) {
    if (Ke) {
        let r = Ke.provides;
        const u = Ke.parent && Ke.parent.provides;
        u === r && (r = Ke.provides = Object.create(u)),
        r[e] = t
    }
}
function ze(e, t, r=!1) {
    const u = Ke || Ye;
    if (u || cn) {
        const n = u ? u.parent == null ? u.vnode.appContext && u.vnode.appContext.provides : u.parent.provides : cn._context.provides;
        if (n && e in n)
            return n[e];
        if (arguments.length > 1)
            return r && ge(t) ? t.call(u && u.proxy) : t
    }
}
function Lb() {
    return !!(Ke || Ye || cn)
}
const k2 = {}
  , I2 = () => Object.create(k2)
  , $2 = e => Object.getPrototypeOf(e) === k2;
function Nb(e, t, r, u=!1) {
    const n = {}
      , a = I2();
    e.propsDefaults = Object.create(null),
    M2(e, t, n, a);
    for (const s in e.propsOptions[0])
        s in n || (n[s] = void 0);
    r ? e.props = u ? n : Fc(n) : e.type.props ? e.props = n : e.props = a,
    e.attrs = a
}
function Rb(e, t, r, u) {
    const {props: n, attrs: a, vnode: {patchFlag: s}} = e
      , i = De(n)
      , [c] = e.propsOptions;
    let o = !1;
    if ((u || s > 0) && !(s & 16)) {
        if (s & 8) {
            const l = e.vnode.dynamicProps;
            for (let f = 0; f < l.length; f++) {
                let p = l[f];
                if (li(e.emitsOptions, p))
                    continue;
                const h = t[p];
                if (c)
                    if (Te(a, p))
                        h !== a[p] && (a[p] = h,
                        o = !0);
                    else {
                        const d = bt(p);
                        n[d] = ko(c, i, d, h, e, !1)
                    }
                else
                    h !== a[p] && (a[p] = h,
                    o = !0)
            }
        }
    } else {
        M2(e, t, n, a) && (o = !0);
        let l;
        for (const f in i)
            (!t || !Te(t, f) && ((l = Lt(f)) === f || !Te(t, l))) && (c ? r && (r[f] !== void 0 || r[l] !== void 0) && (n[f] = ko(c, i, f, void 0, e, !0)) : delete n[f]);
        if (a !== i)
            for (const f in a)
                (!t || !Te(t, f)) && (delete a[f],
                o = !0)
    }
    o && Cr(e.attrs, "set", "")
}
function M2(e, t, r, u) {
    const [n,a] = e.propsOptions;
    let s = !1, i;
    if (t)
        for (let c in t) {
            if (un(c))
                continue;
            const o = t[c];
            let l;
            n && Te(n, l = bt(c)) ? !a || !a.includes(l) ? r[l] = o : (i || (i = {}))[l] = o : li(e.emitsOptions, c) || (!(c in u) || o !== u[c]) && (u[c] = o,
            s = !0)
        }
    if (a) {
        const c = De(r)
          , o = i || Ne;
        for (let l = 0; l < a.length; l++) {
            const f = a[l];
            r[f] = ko(n, c, f, o[f], e, !Te(o, f))
        }
    }
    return s
}
function ko(e, t, r, u, n, a) {
    const s = e[r];
    if (s != null) {
        const i = Te(s, "default");
        if (i && u === void 0) {
            const c = s.default;
            if (s.type !== Function && !s.skipFactory && ge(c)) {
                const {propsDefaults: o} = n;
                if (r in o)
                    u = o[r];
                else {
                    const l = Ru(n);
                    u = o[r] = c.call(null, t),
                    l()
                }
            } else
                u = c
        }
        s[0] && (a && !i ? u = !1 : s[1] && (u === "" || u === Lt(r)) && (u = !0))
    }
    return u
}
function q2(e, t, r=!1) {
    const u = t.propsCache
      , n = u.get(e);
    if (n)
        return n;
    const a = e.props
      , s = {}
      , i = [];
    let c = !1;
    if (!ge(e)) {
        const l = f => {
            c = !0;
            const [p,h] = q2(f, t, !0);
            $e(s, p),
            h && i.push(...h)
        }
        ;
        !r && t.mixins.length && t.mixins.forEach(l),
        e.extends && l(e.extends),
        e.mixins && e.mixins.forEach(l)
    }
    if (!a && !c)
        return Pe(e) && u.set(e, tn),
        tn;
    if (ie(a))
        for (let l = 0; l < a.length; l++) {
            const f = bt(a[l]);
            i0(f) && (s[f] = Ne)
        }
    else if (a)
        for (const l in a) {
            const f = bt(l);
            if (i0(f)) {
                const p = a[l]
                  , h = s[f] = ie(p) || ge(p) ? {
                    type: p
                } : $e({}, p);
                if (h) {
                    const d = l0(Boolean, h.type)
                      , m = l0(String, h.type);
                    h[0] = d > -1,
                    h[1] = m < 0 || d < m,
                    (d > -1 || Te(h, "default")) && i.push(f)
                }
            }
        }
    const o = [s, i];
    return Pe(e) && u.set(e, o),
    o
}
function i0(e) {
    return e[0] !== "$" && !un(e)
}
function o0(e) {
    return e === null ? "null" : typeof e == "function" ? e.name || "" : typeof e == "object" && e.constructor && e.constructor.name || ""
}
function c0(e, t) {
    return o0(e) === o0(t)
}
function l0(e, t) {
    return ie(t) ? t.findIndex(r => c0(r, e)) : ge(t) && c0(t, e) ? 0 : -1
}
const j2 = e => e[0] === "_" || e === "$stable"
  , Yc = e => ie(e) ? e.map(Ot) : [Ot(e)]
  , Pb = (e, t, r) => {
    if (t._n)
        return t;
    const u = ke( (...n) => Yc(t(...n)), r);
    return u._c = !1,
    u
}
  , U2 = (e, t, r) => {
    const u = e._ctx;
    for (const n in e) {
        if (j2(n))
            continue;
        const a = e[n];
        if (ge(a))
            t[n] = Pb(n, a, u);
        else if (a != null) {
            const s = Yc(a);
            t[n] = () => s
        }
    }
}
  , V2 = (e, t) => {
    const r = Yc(t);
    e.slots.default = () => r
}
  , Fb = (e, t) => {
    const r = e.slots = I2();
    if (e.vnode.shapeFlag & 32) {
        const u = t._;
        u ? ($e(r, t),
        Kd(r, "_", u, !0)) : U2(t, r)
    } else
        t && V2(e, t)
}
  , Bb = (e, t, r) => {
    const {vnode: u, slots: n} = e;
    let a = !0
      , s = Ne;
    if (u.shapeFlag & 32) {
        const i = t._;
        i ? r && i === 1 ? a = !1 : ($e(n, t),
        !r && i === 1 && delete n._) : (a = !t.$stable,
        U2(t, n)),
        s = t
    } else
        t && (V2(e, t),
        s = {
            default: 1
        });
    if (a)
        for (const i in n)
            !j2(i) && s[i] == null && delete n[i]
}
;
function Rs(e, t, r, u, n=!1) {
    if (ie(e)) {
        e.forEach( (p, h) => Rs(p, t && (ie(t) ? t[h] : t), r, u, n));
        return
    }
    if (Cu(u) && !n)
        return;
    const a = u.shapeFlag & 4 ? Ia(u.component) : u.el
      , s = n ? null : a
      , {i, r: c} = e
      , o = t && t.r
      , l = i.refs === Ne ? i.refs = {} : i.refs
      , f = i.setupState;
    if (o != null && o !== c && (Ue(o) ? (l[o] = null,
    Te(f, o) && (f[o] = null)) : Be(o) && (o.value = null)),
    ge(c))
        xr(c, i, 12, [s, l]);
    else {
        const p = Ue(c)
          , h = Be(c);
        if (p || h) {
            const d = () => {
                if (e.f) {
                    const m = p ? Te(f, c) ? f[c] : l[c] : c.value;
                    n ? ie(m) && xc(m, a) : ie(m) ? m.includes(a) || m.push(a) : p ? (l[c] = [a],
                    Te(f, c) && (f[c] = l[c])) : (c.value = [a],
                    e.k && (l[e.k] = c.value))
                } else
                    p ? (l[c] = s,
                    Te(f, c) && (f[c] = s)) : h && (c.value = s,
                    e.k && (l[e.k] = s))
            }
            ;
            s ? (d.id = -1,
            et(d, r)) : d()
        }
    }
}
let f0 = !1;
const Uu = () => {
    f0 || (console.error("Hydration completed but contains mismatches."),
    f0 = !0)
}
  , kb = e => e.namespaceURI.includes("svg") && e.tagName !== "foreignObject"
  , Ib = e => e.namespaceURI.includes("MathML")
  , us = e => {
    if (kb(e))
        return "svg";
    if (Ib(e))
        return "mathml"
}
  , ns = e => e.nodeType === 8;
function $b(e) {
    const {mt: t, p: r, o: {patchProp: u, createText: n, nextSibling: a, parentNode: s, remove: i, insert: c, createComment: o}} = e
      , l = (g, b) => {
        if (!b.hasChildNodes()) {
            r(null, g, b),
            Ls(),
            b._vnode = g;
            return
        }
        f(b.firstChild, g, null, null, null),
        Ls(),
        b._vnode = g
    }
      , f = (g, b, y, E, x, L=!1) => {
        L = L || !!b.dynamicChildren;
        const R = ns(g) && g.data === "["
          , q = () => m(g, b, y, E, x, R)
          , {type: O, ref: S, shapeFlag: F, patchFlag: W} = b;
        let z = g.nodeType;
        b.el = g,
        W === -2 && (L = !1,
        b.dynamicChildren = null);
        let K = null;
        switch (O) {
        case tu:
            z !== 3 ? b.children === "" ? (c(b.el = n(""), s(g), g),
            K = g) : K = q() : (g.data !== b.children && (Uu(),
            g.data = b.children),
            K = a(g));
            break;
        case rt:
            A(g) ? (K = a(g),
            w(b.el = g.content.firstChild, g, y)) : z !== 8 || R ? K = q() : K = a(g);
            break;
        case Tu:
            if (R && (g = a(g),
            z = g.nodeType),
            z === 1 || z === 3) {
                K = g;
                const ae = !b.children.length;
                for (let X = 0; X < b.staticCount; X++)
                    ae && (b.children += K.nodeType === 1 ? K.outerHTML : K.data),
                    X === b.staticCount - 1 && (b.anchor = K),
                    K = a(K);
                return R ? a(K) : K
            } else
                q();
            break;
        case Re:
            R ? K = d(g, b, y, E, x, L) : K = q();
            break;
        default:
            if (F & 1)
                (z !== 1 || b.type.toLowerCase() !== g.tagName.toLowerCase()) && !A(g) ? K = q() : K = p(g, b, y, E, x, L);
            else if (F & 6) {
                b.slotScopeIds = x;
                const ae = s(g);
                if (R ? K = v(g) : ns(g) && g.data === "teleport start" ? K = v(g, g.data, "teleport end") : K = a(g),
                t(b, ae, null, y, E, us(ae), L),
                Cu(b)) {
                    let X;
                    R ? (X = oe(Re),
                    X.anchor = K ? K.previousSibling : ae.lastChild) : X = g.nodeType === 3 ? ut("") : oe("div"),
                    X.el = g,
                    b.component.subTree = X
                }
            } else
                F & 64 ? z !== 8 ? K = q() : K = b.type.hydrate(g, b, y, E, x, L, e, h) : F & 128 && (K = b.type.hydrate(g, b, y, E, us(s(g)), x, L, e, f))
        }
        return S != null && Rs(S, null, E, b),
        K
    }
      , p = (g, b, y, E, x, L) => {
        L = L || !!b.dynamicChildren;
        const {type: R, props: q, patchFlag: O, shapeFlag: S, dirs: F, transition: W} = b
          , z = R === "input" || R === "option";
        if (z || O !== -1) {
            F && er(b, null, y, "created");
            let K = !1;
            if (A(g)) {
                K = z2(E, W) && y && y.vnode.props && y.vnode.props.appear;
                const X = g.content.firstChild;
                K && W.beforeEnter(X),
                w(X, g, y),
                b.el = g = X
            }
            if (S & 16 && !(q && (q.innerHTML || q.textContent))) {
                let X = h(g.firstChild, b, g, y, E, x, L);
                for (; X; ) {
                    Uu();
                    const Q = X;
                    X = X.nextSibling,
                    i(Q)
                }
            } else
                S & 8 && g.textContent !== b.children && (Uu(),
                g.textContent = b.children);
            if (q)
                if (z || !L || O & 48)
                    for (const X in q)
                        (z && (X.endsWith("value") || X === "indeterminate") || La(X) && !un(X) || X[0] === ".") && u(g, X, null, q[X], void 0, void 0, y);
                else
                    q.onClick && u(g, "onClick", null, q.onClick, void 0, void 0, y);
            let ae;
            (ae = q && q.onVnodeBeforeMount) && _t(ae, y, b),
            F && er(b, null, y, "beforeMount"),
            ((ae = q && q.onVnodeMounted) || F || K) && O2( () => {
                ae && _t(ae, y, b),
                K && W.enter(g),
                F && er(b, null, y, "mounted")
            }
            , E)
        }
        return g.nextSibling
    }
      , h = (g, b, y, E, x, L, R) => {
        R = R || !!b.dynamicChildren;
        const q = b.children
          , O = q.length;
        for (let S = 0; S < O; S++) {
            const F = R ? q[S] : q[S] = Ot(q[S]);
            g ? g = f(g, F, E, x, L, R) : F.type === tu && !F.children ? c(F.el = n(""), y) : (Uu(),
            r(null, F, y, null, E, x, us(y), L))
        }
        return g
    }
      , d = (g, b, y, E, x, L) => {
        const {slotScopeIds: R} = b;
        R && (x = x ? x.concat(R) : R);
        const q = s(g)
          , O = h(a(g), b, q, y, E, x, L);
        return O && ns(O) && O.data === "]" ? a(b.anchor = O) : (Uu(),
        c(b.anchor = o("]"), q, O),
        O)
    }
      , m = (g, b, y, E, x, L) => {
        if (Uu(),
        b.el = null,
        L) {
            const O = v(g);
            for (; ; ) {
                const S = a(g);
                if (S && S !== O)
                    i(S);
                else
                    break
            }
        }
        const R = a(g)
          , q = s(g);
        return i(g),
        r(null, b, q, R, y, E, us(q), x),
        R
    }
      , v = (g, b="[", y="]") => {
        let E = 0;
        for (; g; )
            if (g = a(g),
            g && ns(g) && (g.data === b && E++,
            g.data === y)) {
                if (E === 0)
                    return a(g);
                E--
            }
        return g
    }
      , w = (g, b, y) => {
        const E = b.parentNode;
        E && E.replaceChild(g, b);
        let x = y;
        for (; x; )
            x.vnode.el === b && (x.vnode.el = x.subTree.el = g),
            x = x.parent
    }
      , A = g => g.nodeType === 1 && g.tagName.toLowerCase() === "template";
    return [l, f]
}
const et = O2;
function H2(e) {
    return W2(e)
}
function G2(e) {
    return W2(e, $b)
}
function W2(e, t) {
    const r = Yd();
    r.__VUE__ = !0;
    const {insert: u, remove: n, patchProp: a, createElement: s, createText: i, createComment: c, setText: o, setElementText: l, parentNode: f, nextSibling: p, setScopeId: h=gt, insertStaticContent: d} = e
      , m = (C, T, B, V=null, j=null, J=null, ee=void 0, _=null, D=!!T.dynamicChildren) => {
        if (C === T)
            return;
        C && !Ht(C, T) && (V = $(C),
        be(C, j, J, !0),
        C = null),
        T.patchFlag === -2 && (D = !1,
        T.dynamicChildren = null);
        const {type: N, ref: U, shapeFlag: te} = T;
        switch (N) {
        case tu:
            v(C, T, B, V);
            break;
        case rt:
            w(C, T, B, V);
            break;
        case Tu:
            C == null && A(T, B, V, ee);
            break;
        case Re:
            S(C, T, B, V, j, J, ee, _, D);
            break;
        default:
            te & 1 ? y(C, T, B, V, j, J, ee, _, D) : te & 6 ? F(C, T, B, V, j, J, ee, _, D) : (te & 64 || te & 128) && N.process(C, T, B, V, j, J, ee, _, D, se)
        }
        U != null && j && Rs(U, C && C.ref, J, T || C, !T)
    }
      , v = (C, T, B, V) => {
        if (C == null)
            u(T.el = i(T.children), B, V);
        else {
            const j = T.el = C.el;
            T.children !== C.children && o(j, T.children)
        }
    }
      , w = (C, T, B, V) => {
        C == null ? u(T.el = c(T.children || ""), B, V) : T.el = C.el
    }
      , A = (C, T, B, V) => {
        [C.el,C.anchor] = d(C.children, T, B, V, C.el, C.anchor)
    }
      , g = ({el: C, anchor: T}, B, V) => {
        let j;
        for (; C && C !== T; )
            j = p(C),
            u(C, B, V),
            C = j;
        u(T, B, V)
    }
      , b = ({el: C, anchor: T}) => {
        let B;
        for (; C && C !== T; )
            B = p(C),
            n(C),
            C = B;
        n(T)
    }
      , y = (C, T, B, V, j, J, ee, _, D) => {
        T.type === "svg" ? ee = "svg" : T.type === "math" && (ee = "mathml"),
        C == null ? E(T, B, V, j, J, ee, _, D) : R(C, T, j, J, ee, _, D)
    }
      , E = (C, T, B, V, j, J, ee, _) => {
        let D, N;
        const {props: U, shapeFlag: te, transition: G, dirs: P} = C;
        if (D = C.el = s(C.type, J, U && U.is, U),
        te & 8 ? l(D, C.children) : te & 16 && L(C.children, D, null, V, j, Xi(C, J), ee, _),
        P && er(C, null, V, "created"),
        x(D, C, C.scopeId, ee, V),
        U) {
            for (const pe in U)
                pe !== "value" && !un(pe) && a(D, pe, null, U[pe], J, C.children, V, j, _e);
            "value"in U && a(D, "value", null, U.value, J),
            (N = U.onVnodeBeforeMount) && _t(N, V, C)
        }
        P && er(C, null, V, "beforeMount");
        const M = z2(j, G);
        M && G.beforeEnter(D),
        u(D, T, B),
        ((N = U && U.onVnodeMounted) || M || P) && et( () => {
            N && _t(N, V, C),
            M && G.enter(D),
            P && er(C, null, V, "mounted")
        }
        , j)
    }
      , x = (C, T, B, V, j) => {
        if (B && h(C, B),
        V)
            for (let J = 0; J < V.length; J++)
                h(C, V[J]);
        if (j) {
            let J = j.subTree;
            if (T === J) {
                const ee = j.vnode;
                x(C, ee, ee.scopeId, ee.slotScopeIds, j.parent)
            }
        }
    }
      , L = (C, T, B, V, j, J, ee, _, D=0) => {
        for (let N = D; N < C.length; N++) {
            const U = C[N] = _ ? Ur(C[N]) : Ot(C[N]);
            m(null, U, T, B, V, j, J, ee, _)
        }
    }
      , R = (C, T, B, V, j, J, ee) => {
        const _ = T.el = C.el;
        let {patchFlag: D, dynamicChildren: N, dirs: U} = T;
        D |= C.patchFlag & 16;
        const te = C.props || Ne
          , G = T.props || Ne;
        let P;
        if (B && mu(B, !1),
        (P = G.onVnodeBeforeUpdate) && _t(P, B, T, C),
        U && er(T, C, B, "beforeUpdate"),
        B && mu(B, !0),
        N ? q(C.dynamicChildren, N, _, B, V, Xi(T, j), J) : ee || X(C, T, _, null, B, V, Xi(T, j), J, !1),
        D > 0) {
            if (D & 16)
                O(_, T, te, G, B, V, j);
            else if (D & 2 && te.class !== G.class && a(_, "class", null, G.class, j),
            D & 4 && a(_, "style", te.style, G.style, j),
            D & 8) {
                const M = T.dynamicProps;
                for (let pe = 0; pe < M.length; pe++) {
                    const he = M[pe]
                      , Fe = te[he]
                      , ot = G[he];
                    (ot !== Fe || he === "value") && a(_, he, Fe, ot, j, C.children, B, V, _e)
                }
            }
            D & 1 && C.children !== T.children && l(_, T.children)
        } else
            !ee && N == null && O(_, T, te, G, B, V, j);
        ((P = G.onVnodeUpdated) || U) && et( () => {
            P && _t(P, B, T, C),
            U && er(T, C, B, "updated")
        }
        , V)
    }
      , q = (C, T, B, V, j, J, ee) => {
        for (let _ = 0; _ < T.length; _++) {
            const D = C[_]
              , N = T[_]
              , U = D.el && (D.type === Re || !Ht(D, N) || D.shapeFlag & 70) ? f(D.el) : B;
            m(D, N, U, null, V, j, J, ee, !0)
        }
    }
      , O = (C, T, B, V, j, J, ee) => {
        if (B !== V) {
            if (B !== Ne)
                for (const _ in B)
                    !un(_) && !(_ in V) && a(C, _, B[_], null, ee, T.children, j, J, _e);
            for (const _ in V) {
                if (un(_))
                    continue;
                const D = V[_]
                  , N = B[_];
                D !== N && _ !== "value" && a(C, _, N, D, ee, T.children, j, J, _e)
            }
            "value"in V && a(C, "value", B.value, V.value, ee)
        }
    }
      , S = (C, T, B, V, j, J, ee, _, D) => {
        const N = T.el = C ? C.el : i("")
          , U = T.anchor = C ? C.anchor : i("");
        let {patchFlag: te, dynamicChildren: G, slotScopeIds: P} = T;
        P && (_ = _ ? _.concat(P) : P),
        C == null ? (u(N, B, V),
        u(U, B, V),
        L(T.children || [], B, U, j, J, ee, _, D)) : te > 0 && te & 64 && G && C.dynamicChildren ? (q(C.dynamicChildren, G, B, j, J, ee, _),
        (T.key != null || j && T === j.subTree) && Jc(C, T, !0)) : X(C, T, B, U, j, J, ee, _, D)
    }
      , F = (C, T, B, V, j, J, ee, _, D) => {
        T.slotScopeIds = _,
        C == null ? T.shapeFlag & 512 ? j.ctx.activate(T, B, V, ee, D) : W(T, B, V, j, J, ee, D) : z(C, T, D)
    }
      , W = (C, T, B, V, j, J, ee) => {
        const _ = C.component = cp(C, V, j);
        if (Fa(C) && (_.ctx.renderer = se),
        fp(_),
        _.asyncDep) {
            if (j && j.registerDep(_, K, ee),
            !C.el) {
                const D = _.subTree = oe(rt);
                w(null, D, T, B)
            }
        } else
            K(_, C, T, B, j, J, ee)
    }
      , z = (C, T, B) => {
        const V = T.component = C.component;
        if (Xg(C, T, B))
            if (V.asyncDep && !V.asyncResolved) {
                ae(V, T, B);
                return
            } else
                V.next = T,
                Hg(V.update),
                V.effect.dirty = !0,
                V.update();
        else
            T.el = C.el,
            V.vnode = T
    }
      , K = (C, T, B, V, j, J, ee) => {
        const _ = () => {
            if (C.isMounted) {
                let {next: U, bu: te, u: G, parent: P, vnode: M} = C;
                {
                    const Ct = K2(C);
                    if (Ct) {
                        U && (U.el = M.el,
                        ae(C, U, ee)),
                        Ct.asyncDep.then( () => {
                            C.isUnmounted || _()
                        }
                        );
                        return
                    }
                }
                let pe = U, he;
                mu(C, !1),
                U ? (U.el = M.el,
                ae(C, U, ee)) : U = M,
                te && nn(te),
                (he = U.props && U.props.onVnodeBeforeUpdate) && _t(he, P, U, M),
                mu(C, !0);
                const Fe = gs(C)
                  , ot = C.subTree;
                C.subTree = Fe,
                m(ot, Fe, f(ot.el), $(ot), C, j, J),
                U.el = Fe.el,
                pe === null && Uc(C, Fe.el),
                G && et(G, j),
                (he = U.props && U.props.onVnodeUpdated) && et( () => _t(he, P, U, M), j)
            } else {
                let U;
                const {el: te, props: G} = T
                  , {bm: P, m: M, parent: pe} = C
                  , he = Cu(T);
                if (mu(C, !1),
                P && nn(P),
                !he && (U = G && G.onVnodeBeforeMount) && _t(U, pe, T),
                mu(C, !0),
                te && xe) {
                    const Fe = () => {
                        C.subTree = gs(C),
                        xe(te, C.subTree, C, j, null)
                    }
                    ;
                    he ? T.type.__asyncLoader().then( () => !C.isUnmounted && Fe()) : Fe()
                } else {
                    const Fe = C.subTree = gs(C);
                    m(null, Fe, B, V, C, j, J),
                    T.el = Fe.el
                }
                if (M && et(M, j),
                !he && (U = G && G.onVnodeMounted)) {
                    const Fe = T;
                    et( () => _t(U, pe, Fe), j)
                }
                (T.shapeFlag & 256 || pe && Cu(pe.vnode) && pe.vnode.shapeFlag & 256) && C.a && et(C.a, j),
                C.isMounted = !0,
                T = B = V = null
            }
        }
          , D = C.effect = new dn(_,gt, () => ci(N),C.scope)
          , N = C.update = () => {
            D.dirty && D.run()
        }
        ;
        N.id = C.uid,
        mu(C, !0),
        N()
    }
      , ae = (C, T, B) => {
        T.component = C;
        const V = C.vnode.props;
        C.vnode = T,
        C.next = null,
        Rb(C, T.props, V, B),
        Bb(C, T.children, B),
        su(),
        e0(C),
        iu()
    }
      , X = (C, T, B, V, j, J, ee, _, D=!1) => {
        const N = C && C.children
          , U = C ? C.shapeFlag : 0
          , te = T.children
          , {patchFlag: G, shapeFlag: P} = T;
        if (G > 0) {
            if (G & 128) {
                ue(N, te, B, V, j, J, ee, _, D);
                return
            } else if (G & 256) {
                Q(N, te, B, V, j, J, ee, _, D);
                return
            }
        }
        P & 8 ? (U & 16 && _e(N, j, J),
        te !== N && l(B, te)) : U & 16 ? P & 16 ? ue(N, te, B, V, j, J, ee, _, D) : _e(N, j, J, !0) : (U & 8 && l(B, ""),
        P & 16 && L(te, B, V, j, J, ee, _, D))
    }
      , Q = (C, T, B, V, j, J, ee, _, D) => {
        C = C || tn,
        T = T || tn;
        const N = C.length
          , U = T.length
          , te = Math.min(N, U);
        let G;
        for (G = 0; G < te; G++) {
            const P = T[G] = D ? Ur(T[G]) : Ot(T[G]);
            m(C[G], P, B, null, j, J, ee, _, D)
        }
        N > U ? _e(C, j, J, !0, !1, te) : L(T, B, V, j, J, ee, _, D, te)
    }
      , ue = (C, T, B, V, j, J, ee, _, D) => {
        let N = 0;
        const U = T.length;
        let te = C.length - 1
          , G = U - 1;
        for (; N <= te && N <= G; ) {
            const P = C[N]
              , M = T[N] = D ? Ur(T[N]) : Ot(T[N]);
            if (Ht(P, M))
                m(P, M, B, null, j, J, ee, _, D);
            else
                break;
            N++
        }
        for (; N <= te && N <= G; ) {
            const P = C[te]
              , M = T[G] = D ? Ur(T[G]) : Ot(T[G]);
            if (Ht(P, M))
                m(P, M, B, null, j, J, ee, _, D);
            else
                break;
            te--,
            G--
        }
        if (N > te) {
            if (N <= G) {
                const P = G + 1
                  , M = P < U ? T[P].el : V;
                for (; N <= G; )
                    m(null, T[N] = D ? Ur(T[N]) : Ot(T[N]), B, M, j, J, ee, _, D),
                    N++
            }
        } else if (N > G)
            for (; N <= te; )
                be(C[N], j, J, !0),
                N++;
        else {
            const P = N
              , M = N
              , pe = new Map;
            for (N = M; N <= G; N++) {
                const xt = T[N] = D ? Ur(T[N]) : Ot(T[N]);
                xt.key != null && pe.set(xt.key, N)
            }
            let he, Fe = 0;
            const ot = G - M + 1;
            let Ct = !1
              , Ja = 0;
            const ju = new Array(ot);
            for (N = 0; N < ot; N++)
                ju[N] = 0;
            for (N = P; N <= te; N++) {
                const xt = C[N];
                if (Fe >= ot) {
                    be(xt, j, J, !0);
                    continue
                }
                let Jt;
                if (xt.key != null)
                    Jt = pe.get(xt.key);
                else
                    for (he = M; he <= G; he++)
                        if (ju[he - M] === 0 && Ht(xt, T[he])) {
                            Jt = he;
                            break
                        }
                Jt === void 0 ? be(xt, j, J, !0) : (ju[Jt - M] = N + 1,
                Jt >= Ja ? Ja = Jt : Ct = !0,
                m(xt, T[Jt], B, null, j, J, ee, _, D),
                Fe++)
            }
            const Vl = Ct ? Mb(ju) : tn;
            for (he = Vl.length - 1,
            N = ot - 1; N >= 0; N--) {
                const xt = M + N
                  , Jt = T[xt]
                  , Hl = xt + 1 < U ? T[xt + 1].el : V;
                ju[N] === 0 ? m(null, Jt, B, Hl, j, J, ee, _, D) : Ct && (he < 0 || N !== Vl[he] ? fe(Jt, B, Hl, 2) : he--)
            }
        }
    }
      , fe = (C, T, B, V, j=null) => {
        const {el: J, type: ee, transition: _, children: D, shapeFlag: N} = C;
        if (N & 6) {
            fe(C.component.subTree, T, B, V);
            return
        }
        if (N & 128) {
            C.suspense.move(T, B, V);
            return
        }
        if (N & 64) {
            ee.move(C, T, B, se);
            return
        }
        if (ee === Re) {
            u(J, T, B);
            for (let te = 0; te < D.length; te++)
                fe(D[te], T, B, V);
            u(C.anchor, T, B);
            return
        }
        if (ee === Tu) {
            g(C, T, B);
            return
        }
        if (V !== 2 && N & 1 && _)
            if (V === 0)
                _.beforeEnter(J),
                u(J, T, B),
                et( () => _.enter(J), j);
            else {
                const {leave: te, delayLeave: G, afterLeave: P} = _
                  , M = () => u(J, T, B)
                  , pe = () => {
                    te(J, () => {
                        M(),
                        P && P()
                    }
                    )
                }
                ;
                G ? G(J, M, pe) : pe()
            }
        else
            u(J, T, B)
    }
      , be = (C, T, B, V=!1, j=!1) => {
        const {type: J, props: ee, ref: _, children: D, dynamicChildren: N, shapeFlag: U, patchFlag: te, dirs: G, memoIndex: P} = C;
        if (te === -2 && (j = !1),
        _ != null && Rs(_, null, B, C, !0),
        P != null && (T.renderCache[P] = void 0),
        U & 256) {
            T.ctx.deactivate(C);
            return
        }
        const M = U & 1 && G
          , pe = !Cu(C);
        let he;
        if (pe && (he = ee && ee.onVnodeBeforeUnmount) && _t(he, T, C),
        U & 6)
            it(C.component, B, V);
        else {
            if (U & 128) {
                C.suspense.unmount(B, V);
                return
            }
            M && er(C, null, T, "beforeUnmount"),
            U & 64 ? C.type.remove(C, T, B, se, V) : N && (J !== Re || te > 0 && te & 64) ? _e(N, T, B, !1, !0) : (J === Re && te & 384 || !j && U & 16) && _e(D, T, B),
            V && Ve(C)
        }
        (pe && (he = ee && ee.onVnodeUnmounted) || M) && et( () => {
            he && _t(he, T, C),
            M && er(C, null, T, "unmounted")
        }
        , B)
    }
      , Ve = C => {
        const {type: T, el: B, anchor: V, transition: j} = C;
        if (T === Re) {
            He(B, V);
            return
        }
        if (T === Tu) {
            b(C);
            return
        }
        const J = () => {
            n(B),
            j && !j.persisted && j.afterLeave && j.afterLeave()
        }
        ;
        if (C.shapeFlag & 1 && j && !j.persisted) {
            const {leave: ee, delayLeave: _} = j
              , D = () => ee(B, J);
            _ ? _(C.el, J, D) : D()
        } else
            J()
    }
      , He = (C, T) => {
        let B;
        for (; C !== T; )
            B = p(C),
            n(C),
            C = B;
        n(T)
    }
      , it = (C, T, B) => {
        const {bum: V, scope: j, update: J, subTree: ee, um: _, m: D, a: N} = C;
        Ps(D),
        Ps(N),
        V && nn(V),
        j.stop(),
        J && (J.active = !1,
        be(ee, C, T, B)),
        _ && et(_, T),
        et( () => {
            C.isUnmounted = !0
        }
        , T),
        T && T.pendingBranch && !T.isUnmounted && C.asyncDep && !C.asyncResolved && C.suspenseId === T.pendingId && (T.deps--,
        T.deps === 0 && T.resolve())
    }
      , _e = (C, T, B, V=!1, j=!1, J=0) => {
        for (let ee = J; ee < C.length; ee++)
            be(C[ee], T, B, V, j)
    }
      , $ = C => C.shapeFlag & 6 ? $(C.component.subTree) : C.shapeFlag & 128 ? C.suspense.next() : p(C.anchor || C.el);
    let re = !1;
    const Z = (C, T, B) => {
        C == null ? T._vnode && be(T._vnode, null, null, !0) : m(T._vnode || null, C, T, null, null, null, B),
        re || (re = !0,
        e0(),
        Ls(),
        re = !1),
        T._vnode = C
    }
      , se = {
        p: m,
        um: be,
        m: fe,
        r: Ve,
        mt: W,
        mc: L,
        pc: X,
        pbc: q,
        n: $,
        o: e
    };
    let ye, xe;
    return t && ([ye,xe] = t(se)),
    {
        render: Z,
        hydrate: ye,
        createApp: Sb(Z, ye)
    }
}
function Xi({type: e, props: t}, r) {
    return r === "svg" && e === "foreignObject" || r === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : r
}
function mu({effect: e, update: t}, r) {
    e.allowRecurse = t.allowRecurse = r
}
function z2(e, t) {
    return (!e || e && !e.pendingBranch) && t && !t.persisted
}
function Jc(e, t, r=!1) {
    const u = e.children
      , n = t.children;
    if (ie(u) && ie(n))
        for (let a = 0; a < u.length; a++) {
            const s = u[a];
            let i = n[a];
            i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = n[a] = Ur(n[a]),
            i.el = s.el),
            !r && i.patchFlag !== -2 && Jc(s, i)),
            i.type === tu && (i.el = s.el)
        }
}
function Mb(e) {
    const t = e.slice()
      , r = [0];
    let u, n, a, s, i;
    const c = e.length;
    for (u = 0; u < c; u++) {
        const o = e[u];
        if (o !== 0) {
            if (n = r[r.length - 1],
            e[n] < o) {
                t[u] = n,
                r.push(u);
                continue
            }
            for (a = 0,
            s = r.length - 1; a < s; )
                i = a + s >> 1,
                e[r[i]] < o ? a = i + 1 : s = i;
            o < e[r[a]] && (a > 0 && (t[u] = r[a - 1]),
            r[a] = u)
        }
    }
    for (a = r.length,
    s = r[a - 1]; a-- > 0; )
        r[a] = s,
        s = t[s];
    return r
}
function K2(e) {
    const t = e.subTree.component;
    if (t)
        return t.asyncDep && !t.asyncResolved ? t : K2(t)
}
function Ps(e) {
    if (e)
        for (let t = 0; t < e.length; t++)
            e[t].active = !1
}
const Y2 = Symbol.for("v-scx")
  , J2 = () => ze(Y2);
function mi(e, t) {
    return Pa(e, null, t)
}
function X2(e, t) {
    return Pa(e, null, {
        flush: "post"
    })
}
function Z2(e, t) {
    return Pa(e, null, {
        flush: "sync"
    })
}
const as = {};
function at(e, t, r) {
    return Pa(e, t, r)
}
function Pa(e, t, {immediate: r, deep: u, flush: n, once: a, onTrack: s, onTrigger: i}=Ne) {
    if (t && a) {
        const E = t;
        t = (...x) => {
            E(...x),
            y()
        }
    }
    const c = Ke
      , o = E => u === !0 ? E : Wr(E, u === !1 ? 1 : void 0);
    let l, f = !1, p = !1;
    if (Be(e) ? (l = () => e.value,
    f = fa(e)) : nr(e) ? (l = () => o(e),
    f = !0) : ie(e) ? (p = !0,
    f = e.some(E => nr(E) || fa(E)),
    l = () => e.map(E => {
        if (Be(E))
            return E.value;
        if (nr(E))
            return o(E);
        if (ge(E))
            return xr(E, c, 2)
    }
    )) : ge(e) ? t ? l = () => xr(e, c, 2) : l = () => (h && h(),
    Ft(e, c, 3, [d])) : l = gt,
    t && u) {
        const E = l;
        l = () => Wr(E())
    }
    let h, d = E => {
        h = g.onStop = () => {
            xr(E, c, 4),
            h = g.onStop = void 0
        }
    }
    , m;
    if (ka)
        if (d = gt,
        t ? r && Ft(t, c, 3, [l(), p ? [] : void 0, d]) : l(),
        n === "sync") {
            const E = J2();
            m = E.__watcherHandles || (E.__watcherHandles = [])
        } else
            return gt;
    let v = p ? new Array(e.length).fill(as) : as;
    const w = () => {
        if (!(!g.active || !g.dirty))
            if (t) {
                const E = g.run();
                (u || f || (p ? E.some( (x, L) => Wt(x, v[L])) : Wt(E, v))) && (h && h(),
                Ft(t, c, 3, [E, v === as ? void 0 : p && v[0] === as ? [] : v, d]),
                v = E)
            } else
                g.run()
    }
    ;
    w.allowRecurse = !!t;
    let A;
    n === "sync" ? A = w : n === "post" ? A = () => et(w, c && c.suspense) : (w.pre = !0,
    c && (w.id = c.uid),
    A = () => ci(w));
    const g = new dn(l,gt,A)
      , b = Lc()
      , y = () => {
        g.stop(),
        b && xc(b.effects, g)
    }
    ;
    return t ? r ? w() : v = g.run() : n === "post" ? et(g.run.bind(g), c && c.suspense) : g.run(),
    m && m.push(y),
    y
}
function qb(e, t, r) {
    const u = this.proxy
      , n = Ue(e) ? e.includes(".") ? Q2(u, e) : () => u[e] : e.bind(u, u);
    let a;
    ge(t) ? a = t : (a = t.handler,
    r = t);
    const s = Ru(this)
      , i = Pa(n, a.bind(u), r);
    return s(),
    i
}
function Q2(e, t) {
    const r = t.split(".");
    return () => {
        let u = e;
        for (let n = 0; n < r.length && u; n++)
            u = u[r[n]];
        return u
    }
}
function Wr(e, t=1 / 0, r) {
    if (t <= 0 || !Pe(e) || e.__v_skip || (r = r || new Set,
    r.has(e)))
        return e;
    if (r.add(e),
    t--,
    Be(e))
        Wr(e.value, t, r);
    else if (ie(e))
        for (let u = 0; u < e.length; u++)
            Wr(e[u], t, r);
    else if (Fu(e) || rn(e))
        e.forEach(u => {
            Wr(u, t, r)
        }
        );
    else if (zd(e)) {
        for (const u in e)
            Wr(e[u], t, r);
        for (const u of Object.getOwnPropertySymbols(e))
            Object.prototype.propertyIsEnumerable.call(e, u) && Wr(e[u], t, r)
    }
    return e
}
const Fa = e => e.type.__isKeepAlive
  , jb = {
    name: "KeepAlive",
    __isKeepAlive: !0,
    props: {
        include: [String, RegExp, Array],
        exclude: [String, RegExp, Array],
        max: [String, Number]
    },
    setup(e, {slots: t}) {
        const r = dt()
          , u = r.ctx;
        if (!u.renderer)
            return () => {
                const A = t.default && t.default();
                return A && A.length === 1 ? A[0] : A
            }
            ;
        const n = new Map
          , a = new Set;
        let s = null;
        const i = r.suspense
          , {renderer: {p: c, m: o, um: l, o: {createElement: f}}} = u
          , p = f("div");
        u.activate = (A, g, b, y, E) => {
            const x = A.component;
            o(A, g, b, 0, i),
            c(x.vnode, A, g, b, x, i, y, A.slotScopeIds, E),
            et( () => {
                x.isDeactivated = !1,
                x.a && nn(x.a);
                const L = A.props && A.props.onVnodeMounted;
                L && _t(L, x.parent, A)
            }
            , i)
        }
        ,
        u.deactivate = A => {
            const g = A.component;
            Ps(g.m),
            Ps(g.a),
            o(A, p, null, 1, i),
            et( () => {
                g.da && nn(g.da);
                const b = A.props && A.props.onVnodeUnmounted;
                b && _t(b, g.parent, A),
                g.isDeactivated = !0
            }
            , i)
        }
        ;
        function h(A) {
            Zi(A),
            l(A, r, i, !0)
        }
        function d(A) {
            n.forEach( (g, b) => {
                const y = Uo(g.type);
                y && (!A || !A(y)) && m(b)
            }
            )
        }
        function m(A) {
            const g = n.get(A);
            !s || !Ht(g, s) ? h(g) : s && Zi(s),
            n.delete(A),
            a.delete(A)
        }
        at( () => [e.include, e.exclude], ([A,g]) => {
            A && d(b => Yn(A, b)),
            g && d(b => !Yn(g, b))
        }
        , {
            flush: "post",
            deep: !0
        });
        let v = null;
        const w = () => {
            v != null && (Lo(r.subTree.type) ? et( () => {
                n.set(v, ss(r.subTree))
            }
            , r.subTree.suspense) : n.set(v, ss(r.subTree)))
        }
        ;
        return jt(w),
        pi(w),
        ou( () => {
            n.forEach(A => {
                const {subTree: g, suspense: b} = r
                  , y = ss(g);
                if (A.type === y.type && A.key === y.key) {
                    Zi(y);
                    const E = y.component.da;
                    E && et(E, b);
                    return
                }
                h(A)
            }
            )
        }
        ),
        () => {
            if (v = null,
            !t.default)
                return null;
            const A = t.default()
              , g = A[0];
            if (A.length > 1)
                return s = null,
                A;
            if (!ru(g) || !(g.shapeFlag & 4) && !(g.shapeFlag & 128))
                return s = null,
                g;
            let b = ss(g);
            const y = b.type
              , E = Uo(Cu(b) ? b.type.__asyncResolved || {} : y)
              , {include: x, exclude: L, max: R} = e;
            if (x && (!E || !Yn(x, E)) || L && E && Yn(L, E))
                return s = b,
                g;
            const q = b.key == null ? y : b.key
              , O = n.get(q);
            return b.el && (b = lr(b),
            g.shapeFlag & 128 && (g.ssContent = b)),
            v = q,
            O ? (b.el = O.el,
            b.component = O.component,
            b.transition && eu(b, b.transition),
            b.shapeFlag |= 512,
            a.delete(q),
            a.add(q)) : (a.add(q),
            R && a.size > parseInt(R, 10) && m(a.values().next().value)),
            b.shapeFlag |= 256,
            s = b,
            Lo(g.type) ? g : b
        }
    }
}
  , Ub = jb;
function Yn(e, t) {
    return ie(e) ? e.some(r => Yn(r, t)) : Ue(e) ? e.split(",").includes(t) : Wm(e) ? e.test(t) : !1
}
function Xc(e, t) {
    ep(e, "a", t)
}
function Zc(e, t) {
    ep(e, "da", t)
}
function ep(e, t, r=Ke) {
    const u = e.__wdc || (e.__wdc = () => {
        let n = r;
        for (; n; ) {
            if (n.isDeactivated)
                return;
            n = n.parent
        }
        return e()
    }
    );
    if (di(t, u, r),
    r) {
        let n = r.parent;
        for (; n && n.parent; )
            Fa(n.parent.vnode) && Vb(u, t, r, n),
            n = n.parent
    }
}
function Vb(e, t, r, u) {
    const n = di(t, e, u, !0);
    ku( () => {
        xc(u[t], n)
    }
    , r)
}
function Zi(e) {
    e.shapeFlag &= -257,
    e.shapeFlag &= -513
}
function ss(e) {
    return e.shapeFlag & 128 ? e.ssContent : e
}
const jr = Symbol("_leaveCb")
  , is = Symbol("_enterCb");
function Qc() {
    const e = {
        isMounted: !1,
        isLeaving: !1,
        isUnmounting: !1,
        leavingVNodes: new Map
    };
    return jt( () => {
        e.isMounted = !0
    }
    ),
    ou( () => {
        e.isUnmounting = !0
    }
    ),
    e
}
const kt = [Function, Array]
  , el = {
    mode: String,
    appear: Boolean,
    persisted: Boolean,
    onBeforeEnter: kt,
    onEnter: kt,
    onAfterEnter: kt,
    onEnterCancelled: kt,
    onBeforeLeave: kt,
    onLeave: kt,
    onAfterLeave: kt,
    onLeaveCancelled: kt,
    onBeforeAppear: kt,
    onAppear: kt,
    onAfterAppear: kt,
    onAppearCancelled: kt
}
  , tp = e => {
    const t = e.subTree;
    return t.component ? tp(t.component) : t
}
  , Hb = {
    name: "BaseTransition",
    props: el,
    setup(e, {slots: t}) {
        const r = dt()
          , u = Qc();
        return () => {
            const n = t.default && gi(t.default(), !0);
            if (!n || !n.length)
                return;
            let a = n[0];
            if (n.length > 1) {
                for (const p of n)
                    if (p.type !== rt) {
                        a = p;
                        break
                    }
            }
            const s = De(e)
              , {mode: i} = s;
            if (u.isLeaving)
                return Qi(a);
            const c = d0(a);
            if (!c)
                return Qi(a);
            let o = hn(c, s, u, r, p => o = p);
            eu(c, o);
            const l = r.subTree
              , f = l && d0(l);
            if (f && f.type !== rt && !Ht(c, f) && tp(r).type !== rt) {
                const p = hn(f, s, u, r);
                if (eu(f, p),
                i === "out-in" && c.type !== rt)
                    return u.isLeaving = !0,
                    p.afterLeave = () => {
                        u.isLeaving = !1,
                        r.update.active !== !1 && (r.effect.dirty = !0,
                        r.update())
                    }
                    ,
                    Qi(a);
                i === "in-out" && c.type !== rt && (p.delayLeave = (h, d, m) => {
                    const v = up(u, f);
                    v[String(f.key)] = f,
                    h[jr] = () => {
                        d(),
                        h[jr] = void 0,
                        delete o.delayedLeave
                    }
                    ,
                    o.delayedLeave = m
                }
                )
            }
            return a
        }
    }
}
  , rp = Hb;
function up(e, t) {
    const {leavingVNodes: r} = e;
    let u = r.get(t.type);
    return u || (u = Object.create(null),
    r.set(t.type, u)),
    u
}
function hn(e, t, r, u, n) {
    const {appear: a, mode: s, persisted: i=!1, onBeforeEnter: c, onEnter: o, onAfterEnter: l, onEnterCancelled: f, onBeforeLeave: p, onLeave: h, onAfterLeave: d, onLeaveCancelled: m, onBeforeAppear: v, onAppear: w, onAfterAppear: A, onAppearCancelled: g} = t
      , b = String(e.key)
      , y = up(r, e)
      , E = (R, q) => {
        R && Ft(R, u, 9, q)
    }
      , x = (R, q) => {
        const O = q[1];
        E(R, q),
        ie(R) ? R.every(S => S.length <= 1) && O() : R.length <= 1 && O()
    }
      , L = {
        mode: s,
        persisted: i,
        beforeEnter(R) {
            let q = c;
            if (!r.isMounted)
                if (a)
                    q = v || c;
                else
                    return;
            R[jr] && R[jr](!0);
            const O = y[b];
            O && Ht(e, O) && O.el[jr] && O.el[jr](),
            E(q, [R])
        },
        enter(R) {
            let q = o
              , O = l
              , S = f;
            if (!r.isMounted)
                if (a)
                    q = w || o,
                    O = A || l,
                    S = g || f;
                else
                    return;
            let F = !1;
            const W = R[is] = z => {
                F || (F = !0,
                z ? E(S, [R]) : E(O, [R]),
                L.delayedLeave && L.delayedLeave(),
                R[is] = void 0)
            }
            ;
            q ? x(q, [R, W]) : W()
        },
        leave(R, q) {
            const O = String(e.key);
            if (R[is] && R[is](!0),
            r.isUnmounting)
                return q();
            E(p, [R]);
            let S = !1;
            const F = R[jr] = W => {
                S || (S = !0,
                q(),
                W ? E(m, [R]) : E(d, [R]),
                R[jr] = void 0,
                y[O] === e && delete y[O])
            }
            ;
            y[O] = e,
            h ? x(h, [R, F]) : F()
        },
        clone(R) {
            const q = hn(R, t, r, u, n);
            return n && n(q),
            q
        }
    };
    return L
}
function Qi(e) {
    if (Fa(e))
        return e = lr(e),
        e.children = null,
        e
}
function d0(e) {
    if (!Fa(e))
        return e;
    const {shapeFlag: t, children: r} = e;
    if (r) {
        if (t & 16)
            return r[0];
        if (t & 32 && ge(r.default))
            return r.default()
    }
}
function eu(e, t) {
    e.shapeFlag & 6 && e.component ? eu(e.component.subTree, t) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent),
    e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t
}
function gi(e, t=!1, r) {
    let u = []
      , n = 0;
    for (let a = 0; a < e.length; a++) {
        let s = e[a];
        const i = r == null ? s.key : String(r) + String(s.key != null ? s.key : a);
        s.type === Re ? (s.patchFlag & 128 && n++,
        u = u.concat(gi(s.children, t, i))) : (t || s.type !== rt) && u.push(i != null ? lr(s, {
            key: i
        }) : s)
    }
    if (n > 1)
        for (let a = 0; a < u.length; a++)
            u[a].patchFlag = -2;
    return u
}
const Gb = e => e.__isTeleport
  , ea = e => e && (e.disabled || e.disabled === "")
  , p0 = e => typeof SVGElement < "u" && e instanceof SVGElement
  , h0 = e => typeof MathMLElement == "function" && e instanceof MathMLElement
  , Io = (e, t) => {
    const r = e && e.to;
    return Ue(r) ? t ? t(r) : null : r
}
  , Wb = {
    name: "Teleport",
    __isTeleport: !0,
    process(e, t, r, u, n, a, s, i, c, o) {
        const {mc: l, pc: f, pbc: p, o: {insert: h, querySelector: d, createText: m, createComment: v}} = o
          , w = ea(t.props);
        let {shapeFlag: A, children: g, dynamicChildren: b} = t;
        if (e == null) {
            const y = t.el = m("")
              , E = t.anchor = m("");
            h(y, r, u),
            h(E, r, u);
            const x = t.target = Io(t.props, d)
              , L = t.targetAnchor = m("");
            x && (h(L, x),
            s === "svg" || p0(x) ? s = "svg" : (s === "mathml" || h0(x)) && (s = "mathml"));
            const R = (q, O) => {
                A & 16 && l(g, q, O, n, a, s, i, c)
            }
            ;
            w ? R(r, E) : x && R(x, L)
        } else {
            t.el = e.el;
            const y = t.anchor = e.anchor
              , E = t.target = e.target
              , x = t.targetAnchor = e.targetAnchor
              , L = ea(e.props)
              , R = L ? r : E
              , q = L ? y : x;
            if (s === "svg" || p0(E) ? s = "svg" : (s === "mathml" || h0(E)) && (s = "mathml"),
            b ? (p(e.dynamicChildren, b, R, n, a, s, i),
            Jc(e, t, !0)) : c || f(e, t, R, q, n, a, s, i, !1),
            w)
                L ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : os(t, r, y, o, 1);
            else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
                const O = t.target = Io(t.props, d);
                O && os(t, O, null, o, 0)
            } else
                L && os(t, E, x, o, 1)
        }
        np(t)
    },
    remove(e, t, r, {um: u, o: {remove: n}}, a) {
        const {shapeFlag: s, children: i, anchor: c, targetAnchor: o, target: l, props: f} = e;
        if (l && n(o),
        a && n(c),
        s & 16) {
            const p = a || !ea(f);
            for (let h = 0; h < i.length; h++) {
                const d = i[h];
                u(d, t, r, p, !!d.dynamicChildren)
            }
        }
    },
    move: os,
    hydrate: zb
};
function os(e, t, r, {o: {insert: u}, m: n}, a=2) {
    a === 0 && u(e.targetAnchor, t, r);
    const {el: s, anchor: i, shapeFlag: c, children: o, props: l} = e
      , f = a === 2;
    if (f && u(s, t, r),
    (!f || ea(l)) && c & 16)
        for (let p = 0; p < o.length; p++)
            n(o[p], t, r, 2);
    f && u(i, t, r)
}
function zb(e, t, r, u, n, a, {o: {nextSibling: s, parentNode: i, querySelector: c}}, o) {
    const l = t.target = Io(t.props, c);
    if (l) {
        const f = l._lpa || l.firstChild;
        if (t.shapeFlag & 16)
            if (ea(t.props))
                t.anchor = o(s(e), t, i(e), r, u, n, a),
                t.targetAnchor = f;
            else {
                t.anchor = s(e);
                let p = f;
                for (; p; )
                    if (p = s(p),
                    p && p.nodeType === 8 && p.data === "teleport anchor") {
                        t.targetAnchor = p,
                        l._lpa = t.targetAnchor && s(t.targetAnchor);
                        break
                    }
                o(f, t, l, r, u, n, a)
            }
        np(t)
    }
    return t.anchor && s(t.anchor)
}
const tl = Wb;
function np(e) {
    const t = e.ctx;
    if (t && t.ut) {
        let r = e.children[0].el;
        for (; r && r !== e.targetAnchor; )
            r.nodeType === 1 && r.setAttribute("data-v-owner", t.uid),
            r = r.nextSibling;
        t.ut()
    }
}
const Re = Symbol.for("v-fgt")
  , tu = Symbol.for("v-txt")
  , rt = Symbol.for("v-cmt")
  , Tu = Symbol.for("v-stc")
  , ta = [];
let At = null;
function de(e=!1) {
    ta.push(At = e ? null : [])
}
function ap() {
    ta.pop(),
    At = ta[ta.length - 1] || null
}
let Nu = 1;
function va(e) {
    Nu += e
}
function sp(e) {
    return e.dynamicChildren = Nu > 0 ? At || tn : null,
    ap(),
    Nu > 0 && At && At.push(e),
    e
}
function Ae(e, t, r, u, n, a) {
    return sp(k(e, t, r, u, n, a, !0))
}
function Xe(e, t, r, u, n) {
    return sp(oe(e, t, r, u, n, !0))
}
function ru(e) {
    return e ? e.__v_isVNode === !0 : !1
}
function Ht(e, t) {
    return e.type === t.type && e.key === t.key
}
function Kb(e) {}
const ip = ({key: e}) => e ?? null
  , bs = ({ref: e, ref_key: t, ref_for: r}) => (typeof e == "number" && (e = "" + e),
e != null ? Ue(e) || Be(e) || ge(e) ? {
    i: Ye,
    r: e,
    k: t,
    f: !!r
} : e : null);
function k(e, t=null, r=null, u=0, n=null, a=e === Re ? 0 : 1, s=!1, i=!1) {
    const c = {
        __v_isVNode: !0,
        __v_skip: !0,
        type: e,
        props: t,
        key: t && ip(t),
        ref: t && bs(t),
        scopeId: fi,
        slotScopeIds: null,
        children: r,
        component: null,
        suspense: null,
        ssContent: null,
        ssFallback: null,
        dirs: null,
        transition: null,
        el: null,
        anchor: null,
        target: null,
        targetAnchor: null,
        staticCount: 0,
        shapeFlag: a,
        patchFlag: u,
        dynamicProps: n,
        dynamicChildren: null,
        appContext: null,
        ctx: Ye
    };
    return i ? (rl(c, r),
    a & 128 && e.normalize(c)) : r && (c.shapeFlag |= Ue(r) ? 8 : 16),
    Nu > 0 && !s && At && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && At.push(c),
    c
}
const oe = Yb;
function Yb(e, t=null, r=null, u=0, n=null, a=!1) {
    if ((!e || e === C2) && (e = rt),
    ru(e)) {
        const i = lr(e, t, !0);
        return r && rl(i, r),
        Nu > 0 && !a && At && (i.shapeFlag & 6 ? At[At.indexOf(e)] = i : At.push(i)),
        i.patchFlag = -2,
        i
    }
    if (u3(e) && (e = e.__vccOpts),
    t) {
        t = op(t);
        let {class: i, style: c} = t;
        i && !Ue(i) && (t.class = We(i)),
        Pe(c) && (Bc(c) && !ie(c) && (c = $e({}, c)),
        t.style = or(c))
    }
    const s = Ue(e) ? 1 : Lo(e) ? 128 : Gb(e) ? 64 : Pe(e) ? 4 : ge(e) ? 2 : 0;
    return k(e, t, r, u, n, s, a, !0)
}
function op(e) {
    return e ? Bc(e) || $2(e) ? $e({}, e) : e : null
}
function lr(e, t, r=!1, u=!1) {
    const {props: n, ref: a, patchFlag: s, children: i, transition: c} = e
      , o = t ? Ba(n || {}, t) : n
      , l = {
        __v_isVNode: !0,
        __v_skip: !0,
        type: e.type,
        props: o,
        key: o && ip(o),
        ref: t && t.ref ? r && a ? ie(a) ? a.concat(bs(t)) : [a, bs(t)] : bs(t) : a,
        scopeId: e.scopeId,
        slotScopeIds: e.slotScopeIds,
        children: i,
        target: e.target,
        targetAnchor: e.targetAnchor,
        staticCount: e.staticCount,
        shapeFlag: e.shapeFlag,
        patchFlag: t && e.type !== Re ? s === -1 ? 16 : s | 16 : s,
        dynamicProps: e.dynamicProps,
        dynamicChildren: e.dynamicChildren,
        appContext: e.appContext,
        dirs: e.dirs,
        transition: c,
        component: e.component,
        suspense: e.suspense,
        ssContent: e.ssContent && lr(e.ssContent),
        ssFallback: e.ssFallback && lr(e.ssFallback),
        el: e.el,
        anchor: e.anchor,
        ctx: e.ctx,
        ce: e.ce
    };
    return c && u && eu(l, c.clone(l)),
    l
}
function ut(e=" ", t=0) {
    return oe(tu, null, e, t)
}
function Jb(e, t) {
    const r = oe(Tu, null, e);
    return r.staticCount = t,
    r
}
function Nt(e="", t=!1) {
    return t ? (de(),
    Xe(rt, null, e)) : oe(rt, null, e)
}
function Ot(e) {
    return e == null || typeof e == "boolean" ? oe(rt) : ie(e) ? oe(Re, null, e.slice()) : typeof e == "object" ? Ur(e) : oe(tu, null, String(e))
}
function Ur(e) {
    return e.el === null && e.patchFlag !== -1 || e.memo ? e : lr(e)
}
function rl(e, t) {
    let r = 0;
    const {shapeFlag: u} = e;
    if (t == null)
        t = null;
    else if (ie(t))
        r = 16;
    else if (typeof t == "object")
        if (u & 65) {
            const n = t.default;
            n && (n._c && (n._d = !1),
            rl(e, n()),
            n._c && (n._d = !0));
            return
        } else {
            r = 32;
            const n = t._;
            !n && !$2(t) ? t._ctx = Ye : n === 3 && Ye && (Ye.slots._ === 1 ? t._ = 1 : (t._ = 2,
            e.patchFlag |= 1024))
        }
    else
        ge(t) ? (t = {
            default: t,
            _ctx: Ye
        },
        r = 32) : (t = String(t),
        u & 64 ? (r = 16,
        t = [ut(t)]) : r = 8);
    e.children = t,
    e.shapeFlag |= r
}
function Ba(...e) {
    const t = {};
    for (let r = 0; r < e.length; r++) {
        const u = e[r];
        for (const n in u)
            if (n === "class")
                t.class !== u.class && (t.class = We([t.class, u.class]));
            else if (n === "style")
                t.style = or([t.style, u.style]);
            else if (La(n)) {
                const a = t[n]
                  , s = u[n];
                s && a !== s && !(ie(a) && a.includes(s)) && (t[n] = a ? [].concat(a, s) : s)
            } else
                n !== "" && (t[n] = u[n])
    }
    return t
}
function _t(e, t, r, u=null) {
    Ft(e, t, 7, [r, u])
}
const Xb = B2();
let Zb = 0;
function cp(e, t, r) {
    const u = e.type
      , n = (t ? t.appContext : e.appContext) || Xb
      , a = {
        uid: Zb++,
        vnode: e,
        type: u,
        parent: t,
        appContext: n,
        root: null,
        next: null,
        subTree: null,
        effect: null,
        update: null,
        scope: new Sc(!0),
        render: null,
        proxy: null,
        exposed: null,
        exposeProxy: null,
        withProxy: null,
        provides: t ? t.provides : Object.create(n.provides),
        accessCache: null,
        renderCache: [],
        components: null,
        directives: null,
        propsOptions: q2(u, n),
        emitsOptions: w2(u, n),
        emit: null,
        emitted: null,
        propsDefaults: Ne,
        inheritAttrs: u.inheritAttrs,
        ctx: Ne,
        data: Ne,
        props: Ne,
        attrs: Ne,
        slots: Ne,
        refs: Ne,
        setupState: Ne,
        setupContext: null,
        attrsProxy: null,
        slotsProxy: null,
        suspense: r,
        suspenseId: r ? r.pendingId : 0,
        asyncDep: null,
        asyncResolved: !1,
        isMounted: !1,
        isUnmounted: !1,
        isDeactivated: !1,
        bc: null,
        c: null,
        bm: null,
        m: null,
        bu: null,
        u: null,
        um: null,
        bum: null,
        da: null,
        a: null,
        rtg: null,
        rtc: null,
        ec: null,
        sp: null
    };
    return a.ctx = {
        _: a
    },
    a.root = t ? t.root : a,
    a.emit = Wg.bind(null, a),
    e.ce && e.ce(a),
    a
}
let Ke = null;
const dt = () => Ke || Ye;
let Fs, $o;
{
    const e = Yd()
      , t = (r, u) => {
        let n;
        return (n = e[r]) || (n = e[r] = []),
        n.push(u),
        a => {
            n.length > 1 ? n.forEach(s => s(a)) : n[0](a)
        }
    }
    ;
    Fs = t("__VUE_INSTANCE_SETTERS__", r => Ke = r),
    $o = t("__VUE_SSR_SETTERS__", r => ka = r)
}
const Ru = e => {
    const t = Ke;
    return Fs(e),
    e.scope.on(),
    () => {
        e.scope.off(),
        Fs(t)
    }
}
  , Mo = () => {
    Ke && Ke.scope.off(),
    Fs(null)
}
;
function lp(e) {
    return e.vnode.shapeFlag & 4
}
let ka = !1;
function fp(e, t=!1) {
    t && $o(t);
    const {props: r, children: u} = e.vnode
      , n = lp(e);
    Nb(e, r, n, t),
    Fb(e, u);
    const a = n ? Qb(e, t) : void 0;
    return t && $o(!1),
    a
}
function Qb(e, t) {
    const r = e.type;
    e.accessCache = Object.create(null),
    e.proxy = new Proxy(e.ctx,Po);
    const {setup: u} = r;
    if (u) {
        const n = e.setupContext = u.length > 1 ? pp(e) : null
          , a = Ru(e);
        su();
        const s = xr(u, e, 0, [e.props, n]);
        if (iu(),
        a(),
        Tc(s)) {
            if (s.then(Mo, Mo),
            t)
                return s.then(i => {
                    qo(e, i, t)
                }
                ).catch(i => {
                    Bu(i, e, 0)
                }
                );
            e.asyncDep = s
        } else
            qo(e, s, t)
    } else
        dp(e, t)
}
function qo(e, t, r) {
    ge(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Pe(t) && (e.setupState = $c(t)),
    dp(e, r)
}
let Bs, jo;
function e3(e) {
    Bs = e,
    jo = t => {
        t.render._rc && (t.withProxy = new Proxy(t.ctx,cb))
    }
}
const t3 = () => !Bs;
function dp(e, t, r) {
    const u = e.type;
    if (!e.render) {
        if (!t && Bs && !u.render) {
            const n = u.template || Kc(e).template;
            if (n) {
                const {isCustomElement: a, compilerOptions: s} = e.appContext.config
                  , {delimiters: i, compilerOptions: c} = u
                  , o = $e($e({
                    isCustomElement: a,
                    delimiters: i
                }, s), c);
                u.render = Bs(n, o)
            }
        }
        e.render = u.render || gt,
        jo && jo(e)
    }
    {
        const n = Ru(e);
        su();
        try {
            Db(e)
        } finally {
            iu(),
            n()
        }
    }
}
const r3 = {
    get(e, t) {
        return wt(e, "get", ""),
        e[t]
    }
};
function pp(e) {
    const t = r => {
        e.exposed = r || {}
    }
    ;
    return {
        attrs: new Proxy(e.attrs,r3),
        slots: e.slots,
        emit: e.emit,
        expose: t
    }
}
function Ia(e) {
    return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy($c(pn(e.exposed)),{
        get(t, r) {
            if (r in t)
                return t[r];
            if (r in Qn)
                return Qn[r](e)
        },
        has(t, r) {
            return r in t || r in Qn
        }
    })) : e.proxy
}
function Uo(e, t=!0) {
    return ge(e) ? e.displayName || e.name : e.name || t && e.__name
}
function u3(e) {
    return ge(e) && "__vccOpts"in e
}
const ne = (e, t) => Sg(e, t, ka);
function n3(e, t, r=Ne) {
    const u = dt()
      , n = bt(t)
      , a = Lt(t)
      , s = g2( (c, o) => {
        let l;
        return Z2( () => {
            const f = e[t];
            Wt(l, f) && (l = f,
            o())
        }
        ),
        {
            get() {
                return c(),
                r.get ? r.get(l) : l
            },
            set(f) {
                const p = u.vnode.props;
                !(p && (t in p || n in p || a in p) && (`onUpdate:${t}`in p || `onUpdate:${n}`in p || `onUpdate:${a}`in p)) && Wt(f, l) && (l = f,
                o()),
                u.emit(`update:${t}`, r.set ? r.set(f) : f)
            }
        }
    }
    )
      , i = t === "modelValue" ? "modelModifiers" : `${t}Modifiers`;
    return s[Symbol.iterator] = () => {
        let c = 0;
        return {
            next() {
                return c < 2 ? {
                    value: c++ ? e[i] || {} : s,
                    done: !1
                } : {
                    done: !0
                }
            }
        }
    }
    ,
    s
}
function Ln(e, t, r) {
    const u = arguments.length;
    return u === 2 ? Pe(t) && !ie(t) ? ru(t) ? oe(e, null, [t]) : oe(e, t) : oe(e, null, t) : (u > 3 ? r = Array.prototype.slice.call(arguments, 2) : u === 3 && ru(r) && (r = [r]),
    oe(e, t, r))
}
function a3() {}
function s3(e, t, r, u) {
    const n = r[u];
    if (n && hp(n, e))
        return n;
    const a = t();
    return a.memo = e.slice(),
    a.memoIndex = u,
    r[u] = a
}
function hp(e, t) {
    const r = e.memo;
    if (r.length != t.length)
        return !1;
    for (let u = 0; u < r.length; u++)
        if (Wt(r[u], t[u]))
            return !1;
    return Nu > 0 && At && At.push(e),
    !0
}
const mp = "3.4.31"
  , i3 = gt
  , o3 = jg
  , c3 = Gu
  , l3 = D2
  , f3 = {
    createComponentInstance: cp,
    setupComponent: fp,
    renderComponentRoot: gs,
    setCurrentRenderingInstance: ma,
    isVNode: ru,
    normalizeVNode: Ot,
    getComponentPublicInstance: Ia
}
  , d3 = f3
  , p3 = null
  , h3 = null
  , m3 = null;
/**
* @vue/runtime-dom v3.4.31
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const g3 = "http://www.w3.org/2000/svg"
  , b3 = "http://www.w3.org/1998/Math/MathML"
  , _r = typeof document < "u" ? document : null
  , m0 = _r && _r.createElement("template")
  , v3 = {
    insert: (e, t, r) => {
        t.insertBefore(e, r || null)
    }
    ,
    remove: e => {
        const t = e.parentNode;
        t && t.removeChild(e)
    }
    ,
    createElement: (e, t, r, u) => {
        const n = t === "svg" ? _r.createElementNS(g3, e) : t === "mathml" ? _r.createElementNS(b3, e) : r ? _r.createElement(e, {
            is: r
        }) : _r.createElement(e);
        return e === "select" && u && u.multiple != null && n.setAttribute("multiple", u.multiple),
        n
    }
    ,
    createText: e => _r.createTextNode(e),
    createComment: e => _r.createComment(e),
    setText: (e, t) => {
        e.nodeValue = t
    }
    ,
    setElementText: (e, t) => {
        e.textContent = t
    }
    ,
    parentNode: e => e.parentNode,
    nextSibling: e => e.nextSibling,
    querySelector: e => _r.querySelector(e),
    setScopeId(e, t) {
        e.setAttribute(t, "")
    },
    insertStaticContent(e, t, r, u, n, a) {
        const s = r ? r.previousSibling : t.lastChild;
        if (n && (n === a || n.nextSibling))
            for (; t.insertBefore(n.cloneNode(!0), r),
            !(n === a || !(n = n.nextSibling)); )
                ;
        else {
            m0.innerHTML = u === "svg" ? `<svg>${e}</svg>` : u === "mathml" ? `<math>${e}</math>` : e;
            const i = m0.content;
            if (u === "svg" || u === "mathml") {
                const c = i.firstChild;
                for (; c.firstChild; )
                    i.appendChild(c.firstChild);
                i.removeChild(c)
            }
            t.insertBefore(i, r)
        }
        return [s ? s.nextSibling : t.firstChild, r ? r.previousSibling : t.lastChild]
    }
}
  , Fr = "transition"
  , $n = "animation"
  , mn = Symbol("_vtc")
  , Nn = (e, {slots: t}) => Ln(rp, bp(e), t);
Nn.displayName = "Transition";
const gp = {
    name: String,
    type: String,
    css: {
        type: Boolean,
        default: !0
    },
    duration: [String, Number, Object],
    enterFromClass: String,
    enterActiveClass: String,
    enterToClass: String,
    appearFromClass: String,
    appearActiveClass: String,
    appearToClass: String,
    leaveFromClass: String,
    leaveActiveClass: String,
    leaveToClass: String
}
  , _3 = Nn.props = $e({}, el, gp)
  , gu = (e, t=[]) => {
    ie(e) ? e.forEach(r => r(...t)) : e && e(...t)
}
  , g0 = e => e ? ie(e) ? e.some(t => t.length > 1) : e.length > 1 : !1;
function bp(e) {
    const t = {};
    for (const S in e)
        S in gp || (t[S] = e[S]);
    if (e.css === !1)
        return t;
    const {name: r="v", type: u, duration: n, enterFromClass: a=`${r}-enter-from`, enterActiveClass: s=`${r}-enter-active`, enterToClass: i=`${r}-enter-to`, appearFromClass: c=a, appearActiveClass: o=s, appearToClass: l=i, leaveFromClass: f=`${r}-leave-from`, leaveActiveClass: p=`${r}-leave-active`, leaveToClass: h=`${r}-leave-to`} = e
      , d = y3(n)
      , m = d && d[0]
      , v = d && d[1]
      , {onBeforeEnter: w, onEnter: A, onEnterCancelled: g, onLeave: b, onLeaveCancelled: y, onBeforeAppear: E=w, onAppear: x=A, onAppearCancelled: L=g} = t
      , R = (S, F, W) => {
        Mr(S, F ? l : i),
        Mr(S, F ? o : s),
        W && W()
    }
      , q = (S, F) => {
        S._isLeaving = !1,
        Mr(S, f),
        Mr(S, h),
        Mr(S, p),
        F && F()
    }
      , O = S => (F, W) => {
        const z = S ? x : A
          , K = () => R(F, S, W);
        gu(z, [F, K]),
        b0( () => {
            Mr(F, S ? c : a),
            vr(F, S ? l : i),
            g0(z) || v0(F, u, m, K)
        }
        )
    }
    ;
    return $e(t, {
        onBeforeEnter(S) {
            gu(w, [S]),
            vr(S, a),
            vr(S, s)
        },
        onBeforeAppear(S) {
            gu(E, [S]),
            vr(S, c),
            vr(S, o)
        },
        onEnter: O(!1),
        onAppear: O(!0),
        onLeave(S, F) {
            S._isLeaving = !0;
            const W = () => q(S, F);
            vr(S, f),
            vr(S, p),
            _p(),
            b0( () => {
                S._isLeaving && (Mr(S, f),
                vr(S, h),
                g0(b) || v0(S, u, v, W))
            }
            ),
            gu(b, [S, W])
        },
        onEnterCancelled(S) {
            R(S, !1),
            gu(g, [S])
        },
        onAppearCancelled(S) {
            R(S, !0),
            gu(L, [S])
        },
        onLeaveCancelled(S) {
            q(S),
            gu(y, [S])
        }
    })
}
function y3(e) {
    if (e == null)
        return null;
    if (Pe(e))
        return [eo(e.enter), eo(e.leave)];
    {
        const t = eo(e);
        return [t, t]
    }
}
function eo(e) {
    return Ts(e)
}
function vr(e, t) {
    t.split(/\s+/).forEach(r => r && e.classList.add(r)),
    (e[mn] || (e[mn] = new Set)).add(t)
}
function Mr(e, t) {
    t.split(/\s+/).forEach(u => u && e.classList.remove(u));
    const r = e[mn];
    r && (r.delete(t),
    r.size || (e[mn] = void 0))
}
function b0(e) {
    requestAnimationFrame( () => {
        requestAnimationFrame(e)
    }
    )
}
let E3 = 0;
function v0(e, t, r, u) {
    const n = e._endId = ++E3
      , a = () => {
        n === e._endId && u()
    }
    ;
    if (r)
        return setTimeout(a, r);
    const {type: s, timeout: i, propCount: c} = vp(e, t);
    if (!s)
        return u();
    const o = s + "end";
    let l = 0;
    const f = () => {
        e.removeEventListener(o, p),
        a()
    }
      , p = h => {
        h.target === e && ++l >= c && f()
    }
    ;
    setTimeout( () => {
        l < c && f()
    }
    , i + 1),
    e.addEventListener(o, p)
}
function vp(e, t) {
    const r = window.getComputedStyle(e)
      , u = d => (r[d] || "").split(", ")
      , n = u(`${Fr}Delay`)
      , a = u(`${Fr}Duration`)
      , s = _0(n, a)
      , i = u(`${$n}Delay`)
      , c = u(`${$n}Duration`)
      , o = _0(i, c);
    let l = null
      , f = 0
      , p = 0;
    t === Fr ? s > 0 && (l = Fr,
    f = s,
    p = a.length) : t === $n ? o > 0 && (l = $n,
    f = o,
    p = c.length) : (f = Math.max(s, o),
    l = f > 0 ? s > o ? Fr : $n : null,
    p = l ? l === Fr ? a.length : c.length : 0);
    const h = l === Fr && /\b(transform|all)(,|$)/.test(u(`${Fr}Property`).toString());
    return {
        type: l,
        timeout: f,
        propCount: p,
        hasTransform: h
    }
}
function _0(e, t) {
    for (; e.length < t.length; )
        e = e.concat(e);
    return Math.max(...t.map( (r, u) => y0(r) + y0(e[u])))
}
function y0(e) {
    return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3
}
function _p() {
    return document.body.offsetHeight
}
function A3(e, t, r) {
    const u = e[mn];
    u && (t = (t ? [t, ...u] : [...u]).join(" ")),
    t == null ? e.removeAttribute("class") : r ? e.setAttribute("class", t) : e.className = t
}
const ks = Symbol("_vod")
  , yp = Symbol("_vsh")
  , Ep = {
    beforeMount(e, {value: t}, {transition: r}) {
        e[ks] = e.style.display === "none" ? "" : e.style.display,
        r && t ? r.beforeEnter(e) : Mn(e, t)
    },
    mounted(e, {value: t}, {transition: r}) {
        r && t && r.enter(e)
    },
    updated(e, {value: t, oldValue: r}, {transition: u}) {
        !t != !r && (u ? t ? (u.beforeEnter(e),
        Mn(e, !0),
        u.enter(e)) : u.leave(e, () => {
            Mn(e, !1)
        }
        ) : Mn(e, t))
    },
    beforeUnmount(e, {value: t}) {
        Mn(e, t)
    }
};
function Mn(e, t) {
    e.style.display = t ? e[ks] : "none",
    e[yp] = !t
}
function D3() {
    Ep.getSSRProps = ({value: e}) => {
        if (!e)
            return {
                style: {
                    display: "none"
                }
            }
    }
}
const Ap = Symbol("");
function w3(e) {
    const t = dt();
    if (!t)
        return;
    const r = t.ut = (n=e(t.proxy)) => {
        Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach(a => Ho(a, n))
    }
      , u = () => {
        const n = e(t.proxy);
        Vo(t.subTree, n),
        r(n)
    }
    ;
    jt( () => {
        X2(u);
        const n = new MutationObserver(u);
        n.observe(t.subTree.el.parentNode, {
            childList: !0
        }),
        ku( () => n.disconnect())
    }
    )
}
function Vo(e, t) {
    if (e.shapeFlag & 128) {
        const r = e.suspense;
        e = r.activeBranch,
        r.pendingBranch && !r.isHydrating && r.effects.push( () => {
            Vo(r.activeBranch, t)
        }
        )
    }
    for (; e.component; )
        e = e.component.subTree;
    if (e.shapeFlag & 1 && e.el)
        Ho(e.el, t);
    else if (e.type === Re)
        e.children.forEach(r => Vo(r, t));
    else if (e.type === Tu) {
        let {el: r, anchor: u} = e;
        for (; r && (Ho(r, t),
        r !== u); )
            r = r.nextSibling
    }
}
function Ho(e, t) {
    if (e.nodeType === 1) {
        const r = e.style;
        let u = "";
        for (const n in t)
            r.setProperty(`--${n}`, t[n]),
            u += `--${n}: ${t[n]};`;
        r[Ap] = u
    }
}
const C3 = /(^|;)\s*display\s*:/;
function x3(e, t, r) {
    const u = e.style
      , n = Ue(r);
    let a = !1;
    if (r && !n) {
        if (t)
            if (Ue(t))
                for (const s of t.split(";")) {
                    const i = s.slice(0, s.indexOf(":")).trim();
                    r[i] == null && vs(u, i, "")
                }
            else
                for (const s in t)
                    r[s] == null && vs(u, s, "");
        for (const s in r)
            s === "display" && (a = !0),
            vs(u, s, r[s])
    } else if (n) {
        if (t !== r) {
            const s = u[Ap];
            s && (r += ";" + s),
            u.cssText = r,
            a = C3.test(r)
        }
    } else
        t && e.removeAttribute("style");
    ks in e && (e[ks] = a ? u.display : "",
    e[yp] && (u.display = "none"))
}
const E0 = /\s*!important$/;
function vs(e, t, r) {
    if (ie(r))
        r.forEach(u => vs(e, t, u));
    else if (r == null && (r = ""),
    t.startsWith("--"))
        e.setProperty(t, r);
    else {
        const u = T3(e, t);
        E0.test(r) ? e.setProperty(Lt(u), r.replace(E0, ""), "important") : e[u] = r
    }
}
const A0 = ["Webkit", "Moz", "ms"]
  , to = {};
function T3(e, t) {
    const r = to[t];
    if (r)
        return r;
    let u = bt(t);
    if (u !== "filter" && u in e)
        return to[t] = u;
    u = Na(u);
    for (let n = 0; n < A0.length; n++) {
        const a = A0[n] + u;
        if (a in e)
            return to[t] = a
    }
    return t
}
const D0 = "http://www.w3.org/1999/xlink";
function w0(e, t, r, u, n, a=ng(t)) {
    u && t.startsWith("xlink:") ? r == null ? e.removeAttributeNS(D0, t.slice(6, t.length)) : e.setAttributeNS(D0, t, r) : r == null || a && !Jd(r) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : ir(r) ? String(r) : r)
}
function O3(e, t, r, u, n, a, s) {
    if (t === "innerHTML" || t === "textContent") {
        u && s(u, n, a),
        e[t] = r ?? "";
        return
    }
    const i = e.tagName;
    if (t === "value" && i !== "PROGRESS" && !i.includes("-")) {
        const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value
          , l = r == null ? "" : String(r);
        (o !== l || !("_value"in e)) && (e.value = l),
        r == null && e.removeAttribute(t),
        e._value = r;
        return
    }
    let c = !1;
    if (r === "" || r == null) {
        const o = typeof e[t];
        o === "boolean" ? r = Jd(r) : r == null && o === "string" ? (r = "",
        c = !0) : o === "number" && (r = 0,
        c = !0)
    }
    try {
        e[t] = r
    } catch {}
    c && e.removeAttribute(t)
}
function Ar(e, t, r, u) {
    e.addEventListener(t, r, u)
}
function S3(e, t, r, u) {
    e.removeEventListener(t, r, u)
}
const C0 = Symbol("_vei");
function L3(e, t, r, u, n=null) {
    const a = e[C0] || (e[C0] = {})
      , s = a[t];
    if (u && s)
        s.value = u;
    else {
        const [i,c] = N3(t);
        if (u) {
            const o = a[t] = F3(u, n);
            Ar(e, i, o, c)
        } else
            s && (S3(e, i, s, c),
            a[t] = void 0)
    }
}
const x0 = /(?:Once|Passive|Capture)$/;
function N3(e) {
    let t;
    if (x0.test(e)) {
        t = {};
        let u;
        for (; u = e.match(x0); )
            e = e.slice(0, e.length - u[0].length),
            t[u[0].toLowerCase()] = !0
    }
    return [e[2] === ":" ? e.slice(3) : Lt(e.slice(2)), t]
}
let ro = 0;
const R3 = Promise.resolve()
  , P3 = () => ro || (R3.then( () => ro = 0),
ro = Date.now());
function F3(e, t) {
    const r = u => {
        if (!u._vts)
            u._vts = Date.now();
        else if (u._vts <= r.attached)
            return;
        Ft(B3(u, r.value), t, 5, [u])
    }
    ;
    return r.value = e,
    r.attached = P3(),
    r
}
function B3(e, t) {
    if (ie(t)) {
        const r = e.stopImmediatePropagation;
        return e.stopImmediatePropagation = () => {
            r.call(e),
            e._stopped = !0
        }
        ,
        t.map(u => n => !n._stopped && u && u(n))
    } else
        return t
}
const T0 = e => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123
  , k3 = (e, t, r, u, n, a, s, i, c) => {
    const o = n === "svg";
    t === "class" ? A3(e, u, o) : t === "style" ? x3(e, r, u) : La(t) ? Cc(t) || L3(e, t, r, u, s) : (t[0] === "." ? (t = t.slice(1),
    !0) : t[0] === "^" ? (t = t.slice(1),
    !1) : I3(e, t, u, o)) ? (O3(e, t, u, a, s, i, c),
    !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && w0(e, t, u, o, s, t !== "value")) : (t === "true-value" ? e._trueValue = u : t === "false-value" && (e._falseValue = u),
    w0(e, t, u, o))
}
;
function I3(e, t, r, u) {
    if (u)
        return !!(t === "innerHTML" || t === "textContent" || t in e && T0(t) && ge(r));
    if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
        return !1;
    if (t === "width" || t === "height") {
        const n = e.tagName;
        if (n === "IMG" || n === "VIDEO" || n === "CANVAS" || n === "SOURCE")
            return !1
    }
    return T0(t) && Ue(r) ? !1 : t in e
}
/*! #__NO_SIDE_EFFECTS__ */
function Dp(e, t, r) {
    const u = Me(e, t);
    class n extends bi {
        constructor(s) {
            super(u, s, r)
        }
    }
    return n.def = u,
    n
}
/*! #__NO_SIDE_EFFECTS__ */
const $3 = (e, t) => Dp(e, t, Fp)
  , M3 = typeof HTMLElement < "u" ? HTMLElement : class {
}
;
class bi extends M3 {
    constructor(t, r={}, u) {
        super(),
        this._def = t,
        this._props = r,
        this._instance = null,
        this._connected = !1,
        this._resolved = !1,
        this._numberProps = null,
        this._ob = null,
        this.shadowRoot && u ? u(this._createVNode(), this.shadowRoot) : (this.attachShadow({
            mode: "open"
        }),
        this._def.__asyncLoader || this._resolveProps(this._def))
    }
    connectedCallback() {
        this._connected = !0,
        this._instance || (this._resolved ? this._update() : this._resolveDef())
    }
    disconnectedCallback() {
        this._connected = !1,
        cr( () => {
            this._connected || (this._ob && (this._ob.disconnect(),
            this._ob = null),
            Go(null, this.shadowRoot),
            this._instance = null)
        }
        )
    }
    _resolveDef() {
        this._resolved = !0;
        for (let u = 0; u < this.attributes.length; u++)
            this._setAttr(this.attributes[u].name);
        this._ob = new MutationObserver(u => {
            for (const n of u)
                this._setAttr(n.attributeName)
        }
        ),
        this._ob.observe(this, {
            attributes: !0
        });
        const t = (u, n=!1) => {
            const {props: a, styles: s} = u;
            let i;
            if (a && !ie(a))
                for (const c in a) {
                    const o = a[c];
                    (o === Number || o && o.type === Number) && (c in this._props && (this._props[c] = Ts(this._props[c])),
                    (i || (i = Object.create(null)))[bt(c)] = !0)
                }
            this._numberProps = i,
            n && this._resolveProps(u),
            this._applyStyles(s),
            this._update()
        }
          , r = this._def.__asyncLoader;
        r ? r().then(u => t(u, !0)) : t(this._def)
    }
    _resolveProps(t) {
        const {props: r} = t
          , u = ie(r) ? r : Object.keys(r || {});
        for (const n of Object.keys(this))
            n[0] !== "_" && u.includes(n) && this._setProp(n, this[n], !0, !1);
        for (const n of u.map(bt))
            Object.defineProperty(this, n, {
                get() {
                    return this._getProp(n)
                },
                set(a) {
                    this._setProp(n, a)
                }
            })
    }
    _setAttr(t) {
        let r = this.hasAttribute(t) ? this.getAttribute(t) : void 0;
        const u = bt(t);
        this._numberProps && this._numberProps[u] && (r = Ts(r)),
        this._setProp(u, r, !1)
    }
    _getProp(t) {
        return this._props[t]
    }
    _setProp(t, r, u=!0, n=!0) {
        r !== this._props[t] && (this._props[t] = r,
        n && this._instance && this._update(),
        u && (r === !0 ? this.setAttribute(Lt(t), "") : typeof r == "string" || typeof r == "number" ? this.setAttribute(Lt(t), r + "") : r || this.removeAttribute(Lt(t))))
    }
    _update() {
        Go(this._createVNode(), this.shadowRoot)
    }
    _createVNode() {
        const t = oe(this._def, $e({}, this._props));
        return this._instance || (t.ce = r => {
            this._instance = r,
            r.isCE = !0;
            const u = (a, s) => {
                this.dispatchEvent(new CustomEvent(a,{
                    detail: s
                }))
            }
            ;
            r.emit = (a, ...s) => {
                u(a, s),
                Lt(a) !== a && u(Lt(a), s)
            }
            ;
            let n = this;
            for (; n = n && (n.parentNode || n.host); )
                if (n instanceof bi) {
                    r.parent = n._instance,
                    r.provides = n._instance.provides;
                    break
                }
        }
        ),
        t
    }
    _applyStyles(t) {
        t && t.forEach(r => {
            const u = document.createElement("style");
            u.textContent = r,
            this.shadowRoot.appendChild(u)
        }
        )
    }
}
function q3(e="$style") {
    {
        const t = dt();
        if (!t)
            return Ne;
        const r = t.type.__cssModules;
        if (!r)
            return Ne;
        const u = r[e];
        return u || Ne
    }
}
const wp = new WeakMap
  , Cp = new WeakMap
  , Is = Symbol("_moveCb")
  , O0 = Symbol("_enterCb")
  , xp = {
    name: "TransitionGroup",
    props: $e({}, _3, {
        tag: String,
        moveClass: String
    }),
    setup(e, {slots: t}) {
        const r = dt()
          , u = Qc();
        let n, a;
        return pi( () => {
            if (!n.length)
                return;
            const s = e.moveClass || `${e.name || "v"}-move`;
            if (!W3(n[0].el, r.vnode.el, s))
                return;
            n.forEach(V3),
            n.forEach(H3);
            const i = n.filter(G3);
            _p(),
            i.forEach(c => {
                const o = c.el
                  , l = o.style;
                vr(o, s),
                l.transform = l.webkitTransform = l.transitionDuration = "";
                const f = o[Is] = p => {
                    p && p.target !== o || (!p || /transform$/.test(p.propertyName)) && (o.removeEventListener("transitionend", f),
                    o[Is] = null,
                    Mr(o, s))
                }
                ;
                o.addEventListener("transitionend", f)
            }
            )
        }
        ),
        () => {
            const s = De(e)
              , i = bp(s);
            let c = s.tag || Re;
            if (n = [],
            a)
                for (let o = 0; o < a.length; o++) {
                    const l = a[o];
                    l.el && l.el instanceof Element && (n.push(l),
                    eu(l, hn(l, i, u, r)),
                    wp.set(l, l.el.getBoundingClientRect()))
                }
            a = t.default ? gi(t.default()) : [];
            for (let o = 0; o < a.length; o++) {
                const l = a[o];
                l.key != null && eu(l, hn(l, i, u, r))
            }
            return oe(c, null, a)
        }
    }
}
  , j3 = e => delete e.mode;
xp.props;
const U3 = xp;
function V3(e) {
    const t = e.el;
    t[Is] && t[Is](),
    t[O0] && t[O0]()
}
function H3(e) {
    Cp.set(e, e.el.getBoundingClientRect())
}
function G3(e) {
    const t = wp.get(e)
      , r = Cp.get(e)
      , u = t.left - r.left
      , n = t.top - r.top;
    if (u || n) {
        const a = e.el.style;
        return a.transform = a.webkitTransform = `translate(${u}px,${n}px)`,
        a.transitionDuration = "0s",
        e
    }
}
function W3(e, t, r) {
    const u = e.cloneNode()
      , n = e[mn];
    n && n.forEach(i => {
        i.split(/\s+/).forEach(c => c && u.classList.remove(c))
    }
    ),
    r.split(/\s+/).forEach(i => i && u.classList.add(i)),
    u.style.display = "none";
    const a = t.nodeType === 1 ? t : t.parentNode;
    a.appendChild(u);
    const {hasTransform: s} = vp(u);
    return a.removeChild(u),
    s
}
const uu = e => {
    const t = e.props["onUpdate:modelValue"] || !1;
    return ie(t) ? r => nn(t, r) : t
}
;
function z3(e) {
    e.target.composing = !0
}
function S0(e) {
    const t = e.target;
    t.composing && (t.composing = !1,
    t.dispatchEvent(new Event("input")))
}
const Mt = Symbol("_assign")
  , ar = {
    created(e, {modifiers: {lazy: t, trim: r, number: u}}, n) {
        e[Mt] = uu(n);
        const a = u || n.props && n.props.type === "number";
        Ar(e, t ? "change" : "input", s => {
            if (s.target.composing)
                return;
            let i = e.value;
            r && (i = i.trim()),
            a && (i = xs(i)),
            e[Mt](i)
        }
        ),
        r && Ar(e, "change", () => {
            e.value = e.value.trim()
        }
        ),
        t || (Ar(e, "compositionstart", z3),
        Ar(e, "compositionend", S0),
        Ar(e, "change", S0))
    },
    mounted(e, {value: t}) {
        e.value = t ?? ""
    },
    beforeUpdate(e, {value: t, oldValue: r, modifiers: {lazy: u, trim: n, number: a}}, s) {
        if (e[Mt] = uu(s),
        e.composing)
            return;
        const i = (a || e.type === "number") && !/^0\d/.test(e.value) ? xs(e.value) : e.value
          , c = t ?? "";
        i !== c && (document.activeElement === e && e.type !== "range" && (u && t === r || n && e.value.trim() === c) || (e.value = c))
    }
}
  , ul = {
    deep: !0,
    created(e, t, r) {
        e[Mt] = uu(r),
        Ar(e, "change", () => {
            const u = e._modelValue
              , n = gn(e)
              , a = e.checked
              , s = e[Mt];
            if (ie(u)) {
                const i = ri(u, n)
                  , c = i !== -1;
                if (a && !c)
                    s(u.concat(n));
                else if (!a && c) {
                    const o = [...u];
                    o.splice(i, 1),
                    s(o)
                }
            } else if (Fu(u)) {
                const i = new Set(u);
                a ? i.add(n) : i.delete(n),
                s(i)
            } else
                s(Op(e, a))
        }
        )
    },
    mounted: L0,
    beforeUpdate(e, t, r) {
        e[Mt] = uu(r),
        L0(e, t, r)
    }
};
function L0(e, {value: t, oldValue: r}, u) {
    e._modelValue = t,
    ie(t) ? e.checked = ri(t, u.props.value) > -1 : Fu(t) ? e.checked = t.has(u.props.value) : t !== r && (e.checked = Zr(t, Op(e, !0)))
}
const nl = {
    created(e, {value: t}, r) {
        e.checked = Zr(t, r.props.value),
        e[Mt] = uu(r),
        Ar(e, "change", () => {
            e[Mt](gn(e))
        }
        )
    },
    beforeUpdate(e, {value: t, oldValue: r}, u) {
        e[Mt] = uu(u),
        t !== r && (e.checked = Zr(t, u.props.value))
    }
}
  , Tp = {
    deep: !0,
    created(e, {value: t, modifiers: {number: r}}, u) {
        const n = Fu(t);
        Ar(e, "change", () => {
            const a = Array.prototype.filter.call(e.options, s => s.selected).map(s => r ? xs(gn(s)) : gn(s));
            e[Mt](e.multiple ? n ? new Set(a) : a : a[0]),
            e._assigning = !0,
            cr( () => {
                e._assigning = !1
            }
            )
        }
        ),
        e[Mt] = uu(u)
    },
    mounted(e, {value: t, modifiers: {number: r}}) {
        N0(e, t)
    },
    beforeUpdate(e, t, r) {
        e[Mt] = uu(r)
    },
    updated(e, {value: t, modifiers: {number: r}}) {
        e._assigning || N0(e, t)
    }
};
function N0(e, t, r) {
    const u = e.multiple
      , n = ie(t);
    if (!(u && !n && !Fu(t))) {
        for (let a = 0, s = e.options.length; a < s; a++) {
            const i = e.options[a]
              , c = gn(i);
            if (u)
                if (n) {
                    const o = typeof c;
                    o === "string" || o === "number" ? i.selected = t.some(l => String(l) === String(c)) : i.selected = ri(t, c) > -1
                } else
                    i.selected = t.has(c);
            else if (Zr(gn(i), t)) {
                e.selectedIndex !== a && (e.selectedIndex = a);
                return
            }
        }
        !u && e.selectedIndex !== -1 && (e.selectedIndex = -1)
    }
}
function gn(e) {
    return "_value"in e ? e._value : e.value
}
function Op(e, t) {
    const r = t ? "_trueValue" : "_falseValue";
    return r in e ? e[r] : t
}
const Sp = {
    created(e, t, r) {
        cs(e, t, r, null, "created")
    },
    mounted(e, t, r) {
        cs(e, t, r, null, "mounted")
    },
    beforeUpdate(e, t, r, u) {
        cs(e, t, r, u, "beforeUpdate")
    },
    updated(e, t, r, u) {
        cs(e, t, r, u, "updated")
    }
};
function Lp(e, t) {
    switch (e) {
    case "SELECT":
        return Tp;
    case "TEXTAREA":
        return ar;
    default:
        switch (t) {
        case "checkbox":
            return ul;
        case "radio":
            return nl;
        default:
            return ar
        }
    }
}
function cs(e, t, r, u, n) {
    const s = Lp(e.tagName, r.props && r.props.type)[n];
    s && s(e, t, r, u)
}
function K3() {
    ar.getSSRProps = ({value: e}) => ({
        value: e
    }),
    nl.getSSRProps = ({value: e}, t) => {
        if (t.props && Zr(t.props.value, e))
            return {
                checked: !0
            }
    }
    ,
    ul.getSSRProps = ({value: e}, t) => {
        if (ie(e)) {
            if (t.props && ri(e, t.props.value) > -1)
                return {
                    checked: !0
                }
        } else if (Fu(e)) {
            if (t.props && e.has(t.props.value))
                return {
                    checked: !0
                }
        } else if (e)
            return {
                checked: !0
            }
    }
    ,
    Sp.getSSRProps = (e, t) => {
        if (typeof t.type != "string")
            return;
        const r = Lp(t.type.toUpperCase(), t.props && t.props.type);
        if (r.getSSRProps)
            return r.getSSRProps(e, t)
    }
}
const Y3 = ["ctrl", "shift", "alt", "meta"]
  , J3 = {
    stop: e => e.stopPropagation(),
    prevent: e => e.preventDefault(),
    self: e => e.target !== e.currentTarget,
    ctrl: e => !e.ctrlKey,
    shift: e => !e.shiftKey,
    alt: e => !e.altKey,
    meta: e => !e.metaKey,
    left: e => "button"in e && e.button !== 0,
    middle: e => "button"in e && e.button !== 1,
    right: e => "button"in e && e.button !== 2,
    exact: (e, t) => Y3.some(r => e[`${r}Key`] && !t.includes(r))
}
  , vi = (e, t) => {
    const r = e._withMods || (e._withMods = {})
      , u = t.join(".");
    return r[u] || (r[u] = (n, ...a) => {
        for (let s = 0; s < t.length; s++) {
            const i = J3[t[s]];
            if (i && i(n, t))
                return
        }
        return e(n, ...a)
    }
    )
}
  , X3 = {
    esc: "escape",
    space: " ",
    up: "arrow-up",
    left: "arrow-left",
    right: "arrow-right",
    down: "arrow-down",
    delete: "backspace"
}
  , Z3 = (e, t) => {
    const r = e._withKeys || (e._withKeys = {})
      , u = t.join(".");
    return r[u] || (r[u] = n => {
        if (!("key"in n))
            return;
        const a = Lt(n.key);
        if (t.some(s => s === a || X3[s] === a))
            return e(n)
    }
    )
}
  , Np = $e({
    patchProp: k3
}, v3);
let ra, R0 = !1;
function Rp() {
    return ra || (ra = H2(Np))
}
function Pp() {
    return ra = R0 ? ra : G2(Np),
    R0 = !0,
    ra
}
const Go = (...e) => {
    Rp().render(...e)
}
  , Fp = (...e) => {
    Pp().hydrate(...e)
}
  , Q3 = (...e) => {
    const t = Rp().createApp(...e)
      , {mount: r} = t;
    return t.mount = u => {
        const n = Ip(u);
        if (!n)
            return;
        const a = t._component;
        !ge(a) && !a.render && !a.template && (a.template = n.innerHTML),
        n.innerHTML = "";
        const s = r(n, !1, kp(n));
        return n instanceof Element && (n.removeAttribute("v-cloak"),
        n.setAttribute("data-v-app", "")),
        s
    }
    ,
    t
}
  , Bp = (...e) => {
    const t = Pp().createApp(...e)
      , {mount: r} = t;
    return t.mount = u => {
        const n = Ip(u);
        if (n)
            return r(n, !0, kp(n))
    }
    ,
    t
}
;
function kp(e) {
    if (e instanceof SVGElement)
        return "svg";
    if (typeof MathMLElement == "function" && e instanceof MathMLElement)
        return "mathml"
}
function Ip(e) {
    return Ue(e) ? document.querySelector(e) : e
}
let P0 = !1;
const ev = () => {
    P0 || (P0 = !0,
    K3(),
    D3())
}
;
/**
* vue v3.4.31
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const tv = () => {}
  , rv = Object.freeze(Object.defineProperty({
    __proto__: null,
    BaseTransition: rp,
    BaseTransitionPropsValidators: el,
    Comment: rt,
    DeprecationTypes: m3,
    EffectScope: Sc,
    ErrorCodes: qg,
    ErrorTypeStrings: o3,
    Fragment: Re,
    KeepAlive: Ub,
    ReactiveEffect: dn,
    Static: Tu,
    Suspense: x2,
    Teleport: tl,
    Text: tu,
    TrackOpTypes: Ig,
    Transition: Nn,
    TransitionGroup: U3,
    TriggerOpTypes: $g,
    VueElement: bi,
    assertNumber: Mg,
    callWithAsyncErrorHandling: Ft,
    callWithErrorHandling: xr,
    camelize: bt,
    capitalize: Na,
    cloneVNode: lr,
    compatUtils: h3,
    compile: tv,
    computed: ne,
    createApp: Q3,
    createBlock: Xe,
    createCommentVNode: Nt,
    createElementBlock: Ae,
    createElementVNode: k,
    createHydrationRenderer: G2,
    createPropsRestProxy: Eb,
    createRenderer: H2,
    createSSRApp: Bp,
    createSlots: sb,
    createStaticVNode: Jb,
    createTextVNode: ut,
    createVNode: oe,
    customRef: g2,
    defineAsyncComponent: ib,
    defineComponent: Me,
    defineCustomElement: Dp,
    defineEmits: fb,
    defineExpose: db,
    defineModel: mb,
    defineOptions: pb,
    defineProps: lb,
    defineSSRCustomElement: $3,
    defineSlots: hb,
    devtools: c3,
    effect: ig,
    effectScope: ui,
    getCurrentInstance: dt,
    getCurrentScope: Lc,
    getTransitionRawChildren: gi,
    guardReactiveProps: op,
    h: Ln,
    handleError: Bu,
    hasInjectionContext: Lb,
    hydrate: Fp,
    initCustomFormatter: a3,
    initDirectivesForSSR: ev,
    inject: ze,
    isMemoSame: hp,
    isProxy: Bc,
    isReactive: nr,
    isReadonly: Lu,
    isRef: Be,
    isRuntimeOnly: t3,
    isShallow: fa,
    isVNode: ru,
    markRaw: pn,
    mergeDefaults: _b,
    mergeModels: yb,
    mergeProps: Ba,
    nextTick: cr,
    normalizeClass: We,
    normalizeProps: rg,
    normalizeStyle: or,
    onActivated: Xc,
    onBeforeMount: Gc,
    onBeforeUnmount: ou,
    onBeforeUpdate: S2,
    onDeactivated: Zc,
    onErrorCaptured: zc,
    onMounted: jt,
    onRenderTracked: N2,
    onRenderTriggered: L2,
    onScopeDispose: e2,
    onServerPrefetch: Wc,
    onUnmounted: ku,
    onUpdated: pi,
    openBlock: de,
    popScopeId: jc,
    provide: xu,
    proxyRefs: $c,
    pushScopeId: qc,
    queuePostFlushCb: Ss,
    reactive: Yt,
    readonly: si,
    ref: le,
    registerRuntimeCompiler: e3,
    render: Go,
    renderList: Dr,
    renderSlot: hi,
    resolveComponent: Qr,
    resolveDirective: Qg,
    resolveDynamicComponent: Ra,
    resolveFilter: p3,
    resolveTransitionHooks: hn,
    setBlockTracking: va,
    setDevtoolsHook: l3,
    setTransitionHooks: eu,
    shallowReactive: Fc,
    shallowReadonly: Og,
    shallowRef: oi,
    ssrContextKey: Y2,
    ssrUtils: d3,
    stop: og,
    toDisplayString: ve,
    toHandlerKey: Zn,
    toHandlers: ob,
    toRaw: De,
    toRef: v2,
    toRefs: b2,
    toValue: Rg,
    transformVNodeArgs: Kb,
    triggerRef: Ng,
    unref: I,
    useAttrs: vb,
    useCssModule: q3,
    useCssVars: w3,
    useModel: n3,
    useSSRContext: J2,
    useSlots: bb,
    useTransitionState: Qc,
    vModelCheckbox: ul,
    vModelDynamic: Sp,
    vModelRadio: nl,
    vModelSelect: Tp,
    vModelText: ar,
    vShow: Ep,
    version: mp,
    warn: i3,
    watch: at,
    watchEffect: mi,
    watchPostEffect: X2,
    watchSyncEffect: Z2,
    withAsyncContext: Ab,
    withCtx: ke,
    withDefaults: gb,
    withDirectives: wu,
    withKeys: Z3,
    withMemo: s3,
    withModifiers: vi,
    withScopeId: zg
}, Symbol.toStringTag, {
    value: "Module"
}));
var Qt = (e => (e.LOADING = "loading",
e.LOADED = "loaded",
e.ERROR = "error",
e))(Qt || {});
const uv = typeof window < "u" && window !== null
  , nv = ov()
  , av = Object.prototype.propertyIsEnumerable
  , F0 = Object.getOwnPropertySymbols;
function ua(e) {
    return typeof e == "function" || toString.call(e) === "[object Object]"
}
function sv(e) {
    return typeof e == "object" ? e === null : typeof e != "function"
}
function iv(e) {
    return e !== "__proto__" && e !== "constructor" && e !== "prototype"
}
function ov() {
    return uv && "IntersectionObserver"in window && "IntersectionObserverEntry"in window && "intersectionRatio"in window.IntersectionObserverEntry.prototype ? ("isIntersecting"in window.IntersectionObserverEntry.prototype || Object.defineProperty(window.IntersectionObserverEntry.prototype, "isIntersecting", {
        get() {
            return this.intersectionRatio > 0
        }
    }),
    !0) : !1
}
function cv(e, ...t) {
    if (!ua(e))
        throw new TypeError("expected the first argument to be an object");
    if (t.length === 0 || typeof Symbol != "function" || typeof F0 != "function")
        return e;
    for (const r of t) {
        const u = F0(r);
        for (const n of u)
            av.call(r, n) && (e[n] = r[n])
    }
    return e
}
function $p(e, ...t) {
    let r = 0;
    for (sv(e) && (e = t[r++]),
    e || (e = {}); r < t.length; r++)
        if (ua(t[r])) {
            for (const u of Object.keys(t[r]))
                iv(u) && (ua(e[u]) && ua(t[r][u]) ? $p(e[u], t[r][u]) : e[u] = t[r][u]);
            cv(e, t[r])
        }
    return e
}
const B0 = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
  , lv = ""
  , fv = {
    rootMargin: "0px",
    threshold: 0
}
  , Vu = "data-lazy-timeout-id";
class dv {
    constructor(t) {
        this.options = {
            loading: B0,
            error: lv,
            observerOptions: fv,
            log: !0,
            lifecycle: {},
            logLevel: "error"
        },
        this._images = new WeakMap,
        this.config(t)
    }
    config(t={}) {
        $p(this.options, t)
    }
    mount(t, r) {
        if (!t)
            return;
        const {src: u, loading: n, error: a, lifecycle: s, delay: i} = this._valueFormatter(typeof r == "string" ? r : r.value);
        this._lifecycle(Qt.LOADING, s, t),
        t.setAttribute("src", n || B0),
        nv || (this.loadImages(t, u, a, s),
        this._log( () => {
            this._logger("Not support IntersectionObserver!")
        }
        )),
        this._initIntersectionObserver(t, u, a, s, i)
    }
    update(t, r) {
        var i;
        if (!t)
            return;
        (i = this._realObserver(t)) == null || i.unobserve(t);
        const {src: u, error: n, lifecycle: a, delay: s} = this._valueFormatter(typeof r == "string" ? r : r.value);
        this._initIntersectionObserver(t, u, n, a, s)
    }
    unmount(t) {
        var r;
        t && ((r = this._realObserver(t)) == null || r.unobserve(t),
        this._images.delete(t))
    }
    loadImages(t, r, u, n) {
        this._setImageSrc(t, r, u, n)
    }
    _setImageSrc(t, r, u, n) {
        t.tagName.toLowerCase() === "img" ? (r && t.getAttribute("src") !== r && t.setAttribute("src", r),
        this._listenImageStatus(t, () => {
            this._lifecycle(Qt.LOADED, n, t)
        }
        , () => {
            var a;
            t.onload = null,
            this._lifecycle(Qt.ERROR, n, t),
            (a = this._realObserver(t)) == null || a.disconnect(),
            u && t.getAttribute("src") !== u && t.setAttribute("src", u),
            this._log( () => {
                this._logger(`Image failed to load!And failed src was: ${r} `)
            }
            )
        }
        )) : t.style.backgroundImage = `url('${r}')`
    }
    _initIntersectionObserver(t, r, u, n, a) {
        var i;
        const s = this.options.observerOptions;
        this._images.set(t, new IntersectionObserver(c => {
            Array.prototype.forEach.call(c, o => {
                a && a > 0 ? this._delayedIntersectionCallback(t, o, a, r, u, n) : this._intersectionCallback(t, o, r, u, n)
            }
            )
        }
        ,s)),
        (i = this._realObserver(t)) == null || i.observe(t)
    }
    _intersectionCallback(t, r, u, n, a) {
        var s;
        r.isIntersecting && ((s = this._realObserver(t)) == null || s.unobserve(r.target),
        this._setImageSrc(t, u, n, a))
    }
    _delayedIntersectionCallback(t, r, u, n, a, s) {
        if (r.isIntersecting) {
            if (r.target.hasAttribute(Vu))
                return;
            const i = setTimeout( () => {
                this._intersectionCallback(t, r, n, a, s),
                r.target.removeAttribute(Vu)
            }
            , u);
            r.target.setAttribute(Vu, String(i))
        } else
            r.target.hasAttribute(Vu) && (clearTimeout(Number(r.target.getAttribute(Vu))),
            r.target.removeAttribute(Vu))
    }
    _listenImageStatus(t, r, u) {
        t.onload = r,
        t.onerror = u
    }
    _valueFormatter(t) {
        let r = t
          , u = this.options.loading
          , n = this.options.error
          , a = this.options.lifecycle
          , s = this.options.delay;
        return ua(t) && (r = t.src,
        u = t.loading || this.options.loading,
        n = t.error || this.options.error,
        a = t.lifecycle || this.options.lifecycle,
        s = t.delay || this.options.delay),
        {
            src: r,
            loading: u,
            error: n,
            lifecycle: a,
            delay: s
        }
    }
    _log(t) {
        this.options.log && t()
    }
    _lifecycle(t, r, u) {
        switch (t) {
        case Qt.LOADING:
            u == null || u.setAttribute("lazy", Qt.LOADING),
            r != null && r.loading && r.loading(u);
            break;
        case Qt.LOADED:
            u == null || u.setAttribute("lazy", Qt.LOADED),
            r != null && r.loaded && r.loaded(u);
            break;
        case Qt.ERROR:
            u == null || u.setAttribute("lazy", Qt.ERROR),
            r != null && r.error && r.error(u);
            break
        }
    }
    _realObserver(t) {
        return this._images.get(t)
    }
    _logger(t, ...r) {
        let u = console.error;
        switch (this.options.logLevel) {
        case "error":
            u = console.error;
            break;
        case "warn":
            u = console.warn;
            break;
        case "info":
            u = console.info;
            break;
        case "debug":
            u = console.debug;
            break
        }
        u(t, r)
    }
}
const pv = {
    install(e, t) {
        const r = new dv(t);
        e.config.globalProperties.$Lazyload = r,
        e.provide("Lazyload", r),
        e.directive("lazy", {
            mounted: r.mount.bind(r),
            updated: r.update.bind(r),
            unmounted: r.unmount.bind(r)
        })
    }
};
function Mp(e, t) {
    return function() {
        return e.apply(t, arguments)
    }
}
const {toString: qp} = Object.prototype
  , {getPrototypeOf: al} = Object
  , sl = (e => t => {
    const r = qp.call(t);
    return e[r] || (e[r] = r.slice(8, -1).toLowerCase())
}
)(Object.create(null))
  , Lr = e => (e = e.toLowerCase(),
t => sl(t) === e)
  , _i = e => t => typeof t === e
  , {isArray: Rn} = Array
  , _a = _i("undefined");
function hv(e) {
    return e !== null && !_a(e) && e.constructor !== null && !_a(e.constructor) && nu(e.constructor.isBuffer) && e.constructor.isBuffer(e)
}
const jp = Lr("ArrayBuffer");
function mv(e) {
    let t;
    return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && jp(e.buffer),
    t
}
const gv = _i("string")
  , nu = _i("function")
  , Up = _i("number")
  , il = e => e !== null && typeof e == "object"
  , bv = e => e === !0 || e === !1
  , _s = e => {
    if (sl(e) !== "object")
        return !1;
    const t = al(e);
    return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e)
}
  , vv = Lr("Date")
  , _v = Lr("File")
  , yv = Lr("Blob")
  , Ev = Lr("FileList")
  , Av = e => il(e) && nu(e.pipe)
  , Dv = e => {
    const t = "[object FormData]";
    return e && (typeof FormData == "function" && e instanceof FormData || qp.call(e) === t || nu(e.toString) && e.toString() === t)
}
  , wv = Lr("URLSearchParams")
  , Cv = e => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function $a(e, t, {allOwnKeys: r=!1}={}) {
    if (e === null || typeof e > "u")
        return;
    let u, n;
    if (typeof e != "object" && (e = [e]),
    Rn(e))
        for (u = 0,
        n = e.length; u < n; u++)
            t.call(null, e[u], u, e);
    else {
        const a = r ? Object.getOwnPropertyNames(e) : Object.keys(e)
          , s = a.length;
        let i;
        for (u = 0; u < s; u++)
            i = a[u],
            t.call(null, e[i], i, e)
    }
}
function Vp(e, t) {
    t = t.toLowerCase();
    const r = Object.keys(e);
    let u = r.length, n;
    for (; u-- > 0; )
        if (n = r[u],
        t === n.toLowerCase())
            return n;
    return null
}
const Hp = ( () => typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global)()
  , Gp = e => !_a(e) && e !== Hp;
function Wo() {
    const {caseless: e} = Gp(this) && this || {}
      , t = {}
      , r = (u, n) => {
        const a = e && Vp(t, n) || n;
        _s(t[a]) && _s(u) ? t[a] = Wo(t[a], u) : _s(u) ? t[a] = Wo({}, u) : Rn(u) ? t[a] = u.slice() : t[a] = u
    }
    ;
    for (let u = 0, n = arguments.length; u < n; u++)
        arguments[u] && $a(arguments[u], r);
    return t
}
const xv = (e, t, r, {allOwnKeys: u}={}) => ($a(t, (n, a) => {
    r && nu(n) ? e[a] = Mp(n, r) : e[a] = n
}
, {
    allOwnKeys: u
}),
e)
  , Tv = e => (e.charCodeAt(0) === 65279 && (e = e.slice(1)),
e)
  , Ov = (e, t, r, u) => {
    e.prototype = Object.create(t.prototype, u),
    e.prototype.constructor = e,
    Object.defineProperty(e, "super", {
        value: t.prototype
    }),
    r && Object.assign(e.prototype, r)
}
  , Sv = (e, t, r, u) => {
    let n, a, s;
    const i = {};
    if (t = t || {},
    e == null)
        return t;
    do {
        for (n = Object.getOwnPropertyNames(e),
        a = n.length; a-- > 0; )
            s = n[a],
            (!u || u(s, e, t)) && !i[s] && (t[s] = e[s],
            i[s] = !0);
        e = r !== !1 && al(e)
    } while (e && (!r || r(e, t)) && e !== Object.prototype);
    return t
}
  , Lv = (e, t, r) => {
    e = String(e),
    (r === void 0 || r > e.length) && (r = e.length),
    r -= t.length;
    const u = e.indexOf(t, r);
    return u !== -1 && u === r
}
  , Nv = e => {
    if (!e)
        return null;
    if (Rn(e))
        return e;
    let t = e.length;
    if (!Up(t))
        return null;
    const r = new Array(t);
    for (; t-- > 0; )
        r[t] = e[t];
    return r
}
  , Rv = (e => t => e && t instanceof e)(typeof Uint8Array < "u" && al(Uint8Array))
  , Pv = (e, t) => {
    const u = (e && e[Symbol.iterator]).call(e);
    let n;
    for (; (n = u.next()) && !n.done; ) {
        const a = n.value;
        t.call(e, a[0], a[1])
    }
}
  , Fv = (e, t) => {
    let r;
    const u = [];
    for (; (r = e.exec(t)) !== null; )
        u.push(r);
    return u
}
  , Bv = Lr("HTMLFormElement")
  , kv = e => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(r, u, n) {
    return u.toUpperCase() + n
})
  , k0 = ( ({hasOwnProperty: e}) => (t, r) => e.call(t, r))(Object.prototype)
  , Iv = Lr("RegExp")
  , Wp = (e, t) => {
    const r = Object.getOwnPropertyDescriptors(e)
      , u = {};
    $a(r, (n, a) => {
        t(n, a, e) !== !1 && (u[a] = n)
    }
    ),
    Object.defineProperties(e, u)
}
  , $v = e => {
    Wp(e, (t, r) => {
        if (nu(e) && ["arguments", "caller", "callee"].indexOf(r) !== -1)
            return !1;
        const u = e[r];
        if (nu(u)) {
            if (t.enumerable = !1,
            "writable"in t) {
                t.writable = !1;
                return
            }
            t.set || (t.set = () => {
                throw Error("Can not rewrite read-only method '" + r + "'")
            }
            )
        }
    }
    )
}
  , Mv = (e, t) => {
    const r = {}
      , u = n => {
        n.forEach(a => {
            r[a] = !0
        }
        )
    }
    ;
    return Rn(e) ? u(e) : u(String(e).split(t)),
    r
}
  , qv = () => {}
  , jv = (e, t) => (e = +e,
Number.isFinite(e) ? e : t)
  , uo = "abcdefghijklmnopqrstuvwxyz"
  , I0 = "0123456789"
  , zp = {
    DIGIT: I0,
    ALPHA: uo,
    ALPHA_DIGIT: uo + uo.toUpperCase() + I0
}
  , Uv = (e=16, t=zp.ALPHA_DIGIT) => {
    let r = "";
    const {length: u} = t;
    for (; e--; )
        r += t[Math.random() * u | 0];
    return r
}
;
function Vv(e) {
    return !!(e && nu(e.append) && e[Symbol.toStringTag] === "FormData" && e[Symbol.iterator])
}
const Hv = e => {
    const t = new Array(10)
      , r = (u, n) => {
        if (il(u)) {
            if (t.indexOf(u) >= 0)
                return;
            if (!("toJSON"in u)) {
                t[n] = u;
                const a = Rn(u) ? [] : {};
                return $a(u, (s, i) => {
                    const c = r(s, n + 1);
                    !_a(c) && (a[i] = c)
                }
                ),
                t[n] = void 0,
                a
            }
        }
        return u
    }
    ;
    return r(e, 0)
}
  , H = {
    isArray: Rn,
    isArrayBuffer: jp,
    isBuffer: hv,
    isFormData: Dv,
    isArrayBufferView: mv,
    isString: gv,
    isNumber: Up,
    isBoolean: bv,
    isObject: il,
    isPlainObject: _s,
    isUndefined: _a,
    isDate: vv,
    isFile: _v,
    isBlob: yv,
    isRegExp: Iv,
    isFunction: nu,
    isStream: Av,
    isURLSearchParams: wv,
    isTypedArray: Rv,
    isFileList: Ev,
    forEach: $a,
    merge: Wo,
    extend: xv,
    trim: Cv,
    stripBOM: Tv,
    inherits: Ov,
    toFlatObject: Sv,
    kindOf: sl,
    kindOfTest: Lr,
    endsWith: Lv,
    toArray: Nv,
    forEachEntry: Pv,
    matchAll: Fv,
    isHTMLForm: Bv,
    hasOwnProperty: k0,
    hasOwnProp: k0,
    reduceDescriptors: Wp,
    freezeMethods: $v,
    toObjectSet: Mv,
    toCamelCase: kv,
    noop: qv,
    toFiniteNumber: jv,
    findKey: Vp,
    global: Hp,
    isContextDefined: Gp,
    ALPHABET: zp,
    generateString: Uv,
    isSpecCompliantForm: Vv,
    toJSONObject: Hv
};
function Oe(e, t, r, u, n) {
    Error.call(this),
    Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack,
    this.message = e,
    this.name = "AxiosError",
    t && (this.code = t),
    r && (this.config = r),
    u && (this.request = u),
    n && (this.response = n)
}
H.inherits(Oe, Error, {
    toJSON: function() {
        return {
            message: this.message,
            name: this.name,
            description: this.description,
            number: this.number,
            fileName: this.fileName,
            lineNumber: this.lineNumber,
            columnNumber: this.columnNumber,
            stack: this.stack,
            config: H.toJSONObject(this.config),
            code: this.code,
            status: this.response && this.response.status ? this.response.status : null
        }
    }
});
const Kp = Oe.prototype
  , Yp = {};
["ERR_BAD_OPTION_VALUE", "ERR_BAD_OPTION", "ECONNABORTED", "ETIMEDOUT", "ERR_NETWORK", "ERR_FR_TOO_MANY_REDIRECTS", "ERR_DEPRECATED", "ERR_BAD_RESPONSE", "ERR_BAD_REQUEST", "ERR_CANCELED", "ERR_NOT_SUPPORT", "ERR_INVALID_URL"].forEach(e => {
    Yp[e] = {
        value: e
    }
}
);
Object.defineProperties(Oe, Yp);
Object.defineProperty(Kp, "isAxiosError", {
    value: !0
});
Oe.from = (e, t, r, u, n, a) => {
    const s = Object.create(Kp);
    return H.toFlatObject(e, s, function(c) {
        return c !== Error.prototype
    }, i => i !== "isAxiosError"),
    Oe.call(s, e.message, t, r, u, n),
    s.cause = e,
    s.name = e.name,
    a && Object.assign(s, a),
    s
}
;
const Gv = null;
function zo(e) {
    return H.isPlainObject(e) || H.isArray(e)
}
function Jp(e) {
    return H.endsWith(e, "[]") ? e.slice(0, -2) : e
}
function $0(e, t, r) {
    return e ? e.concat(t).map(function(n, a) {
        return n = Jp(n),
        !r && a ? "[" + n + "]" : n
    }).join(r ? "." : "") : t
}
function Wv(e) {
    return H.isArray(e) && !e.some(zo)
}
const zv = H.toFlatObject(H, {}, null, function(t) {
    return /^is[A-Z]/.test(t)
});
function yi(e, t, r) {
    if (!H.isObject(e))
        throw new TypeError("target must be an object");
    t = t || new FormData,
    r = H.toFlatObject(r, {
        metaTokens: !0,
        dots: !1,
        indexes: !1
    }, !1, function(m, v) {
        return !H.isUndefined(v[m])
    });
    const u = r.metaTokens
      , n = r.visitor || l
      , a = r.dots
      , s = r.indexes
      , c = (r.Blob || typeof Blob < "u" && Blob) && H.isSpecCompliantForm(t);
    if (!H.isFunction(n))
        throw new TypeError("visitor must be a function");
    function o(d) {
        if (d === null)
            return "";
        if (H.isDate(d))
            return d.toISOString();
        if (!c && H.isBlob(d))
            throw new Oe("Blob is not supported. Use a Buffer instead.");
        return H.isArrayBuffer(d) || H.isTypedArray(d) ? c && typeof Blob == "function" ? new Blob([d]) : Buffer.from(d) : d
    }
    function l(d, m, v) {
        let w = d;
        if (d && !v && typeof d == "object") {
            if (H.endsWith(m, "{}"))
                m = u ? m : m.slice(0, -2),
                d = JSON.stringify(d);
            else if (H.isArray(d) && Wv(d) || (H.isFileList(d) || H.endsWith(m, "[]")) && (w = H.toArray(d)))
                return m = Jp(m),
                w.forEach(function(g, b) {
                    !(H.isUndefined(g) || g === null) && t.append(s === !0 ? $0([m], b, a) : s === null ? m : m + "[]", o(g))
                }),
                !1
        }
        return zo(d) ? !0 : (t.append($0(v, m, a), o(d)),
        !1)
    }
    const f = []
      , p = Object.assign(zv, {
        defaultVisitor: l,
        convertValue: o,
        isVisitable: zo
    });
    function h(d, m) {
        if (!H.isUndefined(d)) {
            if (f.indexOf(d) !== -1)
                throw Error("Circular reference detected in " + m.join("."));
            f.push(d),
            H.forEach(d, function(w, A) {
                (!(H.isUndefined(w) || w === null) && n.call(t, w, H.isString(A) ? A.trim() : A, m, p)) === !0 && h(w, m ? m.concat(A) : [A])
            }),
            f.pop()
        }
    }
    if (!H.isObject(e))
        throw new TypeError("data must be an object");
    return h(e),
    t
}
function M0(e) {
    const t = {
        "!": "%21",
        "'": "%27",
        "(": "%28",
        ")": "%29",
        "~": "%7E",
        "%20": "+",
        "%00": "\0"
    };
    return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g, function(u) {
        return t[u]
    })
}
function ol(e, t) {
    this._pairs = [],
    e && yi(e, this, t)
}
const Xp = ol.prototype;
Xp.append = function(t, r) {
    this._pairs.push([t, r])
}
;
Xp.toString = function(t) {
    const r = t ? function(u) {
        return t.call(this, u, M0)
    }
    : M0;
    return this._pairs.map(function(n) {
        return r(n[0]) + "=" + r(n[1])
    }, "").join("&")
}
;
function Kv(e) {
    return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]")
}
function Zp(e, t, r) {
    if (!t)
        return e;
    const u = r && r.encode || Kv
      , n = r && r.serialize;
    let a;
    if (n ? a = n(t, r) : a = H.isURLSearchParams(t) ? t.toString() : new ol(t,r).toString(u),
    a) {
        const s = e.indexOf("#");
        s !== -1 && (e = e.slice(0, s)),
        e += (e.indexOf("?") === -1 ? "?" : "&") + a
    }
    return e
}
class Yv {
    constructor() {
        this.handlers = []
    }
    use(t, r, u) {
        return this.handlers.push({
            fulfilled: t,
            rejected: r,
            synchronous: u ? u.synchronous : !1,
            runWhen: u ? u.runWhen : null
        }),
        this.handlers.length - 1
    }
    eject(t) {
        this.handlers[t] && (this.handlers[t] = null)
    }
    clear() {
        this.handlers && (this.handlers = [])
    }
    forEach(t) {
        H.forEach(this.handlers, function(u) {
            u !== null && t(u)
        })
    }
}
const q0 = Yv
  , Qp = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1
}
  , Jv = typeof URLSearchParams < "u" ? URLSearchParams : ol
  , Xv = typeof FormData < "u" ? FormData : null
  , Zv = typeof Blob < "u" ? Blob : null
  , Qv = ( () => {
    let e;
    return typeof navigator < "u" && ((e = navigator.product) === "ReactNative" || e === "NativeScript" || e === "NS") ? !1 : typeof window < "u" && typeof document < "u"
}
)()
  , e_ = ( () => typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope && typeof self.importScripts == "function")()
  , rr = {
    isBrowser: !0,
    classes: {
        URLSearchParams: Jv,
        FormData: Xv,
        Blob: Zv
    },
    isStandardBrowserEnv: Qv,
    isStandardBrowserWebWorkerEnv: e_,
    protocols: ["http", "https", "file", "blob", "url", "data"]
};
function t_(e, t) {
    return yi(e, new rr.classes.URLSearchParams, Object.assign({
        visitor: function(r, u, n, a) {
            return rr.isNode && H.isBuffer(r) ? (this.append(u, r.toString("base64")),
            !1) : a.defaultVisitor.apply(this, arguments)
        }
    }, t))
}
function r_(e) {
    return H.matchAll(/\w+|\[(\w*)]/g, e).map(t => t[0] === "[]" ? "" : t[1] || t[0])
}
function u_(e) {
    const t = {}
      , r = Object.keys(e);
    let u;
    const n = r.length;
    let a;
    for (u = 0; u < n; u++)
        a = r[u],
        t[a] = e[a];
    return t
}
function e1(e) {
    function t(r, u, n, a) {
        let s = r[a++];
        const i = Number.isFinite(+s)
          , c = a >= r.length;
        return s = !s && H.isArray(n) ? n.length : s,
        c ? (H.hasOwnProp(n, s) ? n[s] = [n[s], u] : n[s] = u,
        !i) : ((!n[s] || !H.isObject(n[s])) && (n[s] = []),
        t(r, u, n[s], a) && H.isArray(n[s]) && (n[s] = u_(n[s])),
        !i)
    }
    if (H.isFormData(e) && H.isFunction(e.entries)) {
        const r = {};
        return H.forEachEntry(e, (u, n) => {
            t(r_(u), n, r, 0)
        }
        ),
        r
    }
    return null
}
const n_ = {
    "Content-Type": void 0
};
function a_(e, t, r) {
    if (H.isString(e))
        try {
            return (t || JSON.parse)(e),
            H.trim(e)
        } catch (u) {
            if (u.name !== "SyntaxError")
                throw u
        }
    return (r || JSON.stringify)(e)
}
const Ei = {
    transitional: Qp,
    adapter: ["xhr", "http"],
    transformRequest: [function(t, r) {
        const u = r.getContentType() || ""
          , n = u.indexOf("application/json") > -1
          , a = H.isObject(t);
        if (a && H.isHTMLForm(t) && (t = new FormData(t)),
        H.isFormData(t))
            return n && n ? JSON.stringify(e1(t)) : t;
        if (H.isArrayBuffer(t) || H.isBuffer(t) || H.isStream(t) || H.isFile(t) || H.isBlob(t))
            return t;
        if (H.isArrayBufferView(t))
            return t.buffer;
        if (H.isURLSearchParams(t))
            return r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1),
            t.toString();
        let i;
        if (a) {
            if (u.indexOf("application/x-www-form-urlencoded") > -1)
                return t_(t, this.formSerializer).toString();
            if ((i = H.isFileList(t)) || u.indexOf("multipart/form-data") > -1) {
                const c = this.env && this.env.FormData;
                return yi(i ? {
                    "files[]": t
                } : t, c && new c, this.formSerializer)
            }
        }
        return a || n ? (r.setContentType("application/json", !1),
        a_(t)) : t
    }
    ],
    transformResponse: [function(t) {
        const r = this.transitional || Ei.transitional
          , u = r && r.forcedJSONParsing
          , n = this.responseType === "json";
        if (t && H.isString(t) && (u && !this.responseType || n)) {
            const s = !(r && r.silentJSONParsing) && n;
            try {
                return JSON.parse(t)
            } catch (i) {
                if (s)
                    throw i.name === "SyntaxError" ? Oe.from(i, Oe.ERR_BAD_RESPONSE, this, null, this.response) : i
            }
        }
        return t
    }
    ],
    timeout: 0,
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN",
    maxContentLength: -1,
    maxBodyLength: -1,
    env: {
        FormData: rr.classes.FormData,
        Blob: rr.classes.Blob
    },
    validateStatus: function(t) {
        return t >= 200 && t < 300
    },
    headers: {
        common: {
            Accept: "application/json, text/plain, */*"
        }
    }
};
H.forEach(["delete", "get", "head"], function(t) {
    Ei.headers[t] = {}
});
H.forEach(["post", "put", "patch"], function(t) {
    Ei.headers[t] = H.merge(n_)
});
const cl = Ei
  , s_ = H.toObjectSet(["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"])
  , i_ = e => {
    const t = {};
    let r, u, n;
    return e && e.split(`
`).forEach(function(s) {
        n = s.indexOf(":"),
        r = s.substring(0, n).trim().toLowerCase(),
        u = s.substring(n + 1).trim(),
        !(!r || t[r] && s_[r]) && (r === "set-cookie" ? t[r] ? t[r].push(u) : t[r] = [u] : t[r] = t[r] ? t[r] + ", " + u : u)
    }),
    t
}
  , j0 = Symbol("internals");
function qn(e) {
    return e && String(e).trim().toLowerCase()
}
function ys(e) {
    return e === !1 || e == null ? e : H.isArray(e) ? e.map(ys) : String(e)
}
function o_(e) {
    const t = Object.create(null)
      , r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
    let u;
    for (; u = r.exec(e); )
        t[u[1]] = u[2];
    return t
}
const c_ = e => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function no(e, t, r, u, n) {
    if (H.isFunction(u))
        return u.call(this, t, r);
    if (n && (t = r),
    !!H.isString(t)) {
        if (H.isString(u))
            return t.indexOf(u) !== -1;
        if (H.isRegExp(u))
            return u.test(t)
    }
}
function l_(e) {
    return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, r, u) => r.toUpperCase() + u)
}
function f_(e, t) {
    const r = H.toCamelCase(" " + t);
    ["get", "set", "has"].forEach(u => {
        Object.defineProperty(e, u + r, {
            value: function(n, a, s) {
                return this[u].call(this, t, n, a, s)
            },
            configurable: !0
        })
    }
    )
}
class Ai {
    constructor(t) {
        t && this.set(t)
    }
    set(t, r, u) {
        const n = this;
        function a(i, c, o) {
            const l = qn(c);
            if (!l)
                throw new Error("header name must be a non-empty string");
            const f = H.findKey(n, l);
            (!f || n[f] === void 0 || o === !0 || o === void 0 && n[f] !== !1) && (n[f || c] = ys(i))
        }
        const s = (i, c) => H.forEach(i, (o, l) => a(o, l, c));
        return H.isPlainObject(t) || t instanceof this.constructor ? s(t, r) : H.isString(t) && (t = t.trim()) && !c_(t) ? s(i_(t), r) : t != null && a(r, t, u),
        this
    }
    get(t, r) {
        if (t = qn(t),
        t) {
            const u = H.findKey(this, t);
            if (u) {
                const n = this[u];
                if (!r)
                    return n;
                if (r === !0)
                    return o_(n);
                if (H.isFunction(r))
                    return r.call(this, n, u);
                if (H.isRegExp(r))
                    return r.exec(n);
                throw new TypeError("parser must be boolean|regexp|function")
            }
        }
    }
    has(t, r) {
        if (t = qn(t),
        t) {
            const u = H.findKey(this, t);
            return !!(u && this[u] !== void 0 && (!r || no(this, this[u], u, r)))
        }
        return !1
    }
    delete(t, r) {
        const u = this;
        let n = !1;
        function a(s) {
            if (s = qn(s),
            s) {
                const i = H.findKey(u, s);
                i && (!r || no(u, u[i], i, r)) && (delete u[i],
                n = !0)
            }
        }
        return H.isArray(t) ? t.forEach(a) : a(t),
        n
    }
    clear(t) {
        const r = Object.keys(this);
        let u = r.length
          , n = !1;
        for (; u--; ) {
            const a = r[u];
            (!t || no(this, this[a], a, t, !0)) && (delete this[a],
            n = !0)
        }
        return n
    }
    normalize(t) {
        const r = this
          , u = {};
        return H.forEach(this, (n, a) => {
            const s = H.findKey(u, a);
            if (s) {
                r[s] = ys(n),
                delete r[a];
                return
            }
            const i = t ? l_(a) : String(a).trim();
            i !== a && delete r[a],
            r[i] = ys(n),
            u[i] = !0
        }
        ),
        this
    }
    concat(...t) {
        return this.constructor.concat(this, ...t)
    }
    toJSON(t) {
        const r = Object.create(null);
        return H.forEach(this, (u, n) => {
            u != null && u !== !1 && (r[n] = t && H.isArray(u) ? u.join(", ") : u)
        }
        ),
        r
    }
    [Symbol.iterator]() {
        return Object.entries(this.toJSON())[Symbol.iterator]()
    }
    toString() {
        return Object.entries(this.toJSON()).map( ([t,r]) => t + ": " + r).join(`
`)
    }
    get[Symbol.toStringTag]() {
        return "AxiosHeaders"
    }
    static from(t) {
        return t instanceof this ? t : new this(t)
    }
    static concat(t, ...r) {
        const u = new this(t);
        return r.forEach(n => u.set(n)),
        u
    }
    static accessor(t) {
        const u = (this[j0] = this[j0] = {
            accessors: {}
        }).accessors
          , n = this.prototype;
        function a(s) {
            const i = qn(s);
            u[i] || (f_(n, s),
            u[i] = !0)
        }
        return H.isArray(t) ? t.forEach(a) : a(t),
        this
    }
}
Ai.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
H.freezeMethods(Ai.prototype);
H.freezeMethods(Ai);
const Tr = Ai;
function ao(e, t) {
    const r = this || cl
      , u = t || r
      , n = Tr.from(u.headers);
    let a = u.data;
    return H.forEach(e, function(i) {
        a = i.call(r, a, n.normalize(), t ? t.status : void 0)
    }),
    n.normalize(),
    a
}
function t1(e) {
    return !!(e && e.__CANCEL__)
}
function Ma(e, t, r) {
    Oe.call(this, e ?? "canceled", Oe.ERR_CANCELED, t, r),
    this.name = "CanceledError"
}
H.inherits(Ma, Oe, {
    __CANCEL__: !0
});
function d_(e, t, r) {
    const u = r.config.validateStatus;
    !r.status || !u || u(r.status) ? e(r) : t(new Oe("Request failed with status code " + r.status,[Oe.ERR_BAD_REQUEST, Oe.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4],r.config,r.request,r))
}
const p_ = rr.isStandardBrowserEnv ? function() {
    return {
        write: function(r, u, n, a, s, i) {
            const c = [];
            c.push(r + "=" + encodeURIComponent(u)),
            H.isNumber(n) && c.push("expires=" + new Date(n).toGMTString()),
            H.isString(a) && c.push("path=" + a),
            H.isString(s) && c.push("domain=" + s),
            i === !0 && c.push("secure"),
            document.cookie = c.join("; ")
        },
        read: function(r) {
            const u = document.cookie.match(new RegExp("(^|;\\s*)(" + r + ")=([^;]*)"));
            return u ? decodeURIComponent(u[3]) : null
        },
        remove: function(r) {
            this.write(r, "", Date.now() - 864e5)
        }
    }
}() : function() {
    return {
        write: function() {},
        read: function() {
            return null
        },
        remove: function() {}
    }
}();
function h_(e) {
    return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)
}
function m_(e, t) {
    return t ? e.replace(/\/+$/, "") + "/" + t.replace(/^\/+/, "") : e
}
function r1(e, t) {
    return e && !h_(t) ? m_(e, t) : t
}
const g_ = rr.isStandardBrowserEnv ? function() {
    const t = /(msie|trident)/i.test(navigator.userAgent)
      , r = document.createElement("a");
    let u;
    function n(a) {
        let s = a;
        return t && (r.setAttribute("href", s),
        s = r.href),
        r.setAttribute("href", s),
        {
            href: r.href,
            protocol: r.protocol ? r.protocol.replace(/:$/, "") : "",
            host: r.host,
            search: r.search ? r.search.replace(/^\?/, "") : "",
            hash: r.hash ? r.hash.replace(/^#/, "") : "",
            hostname: r.hostname,
            port: r.port,
            pathname: r.pathname.charAt(0) === "/" ? r.pathname : "/" + r.pathname
        }
    }
    return u = n(window.location.href),
    function(s) {
        const i = H.isString(s) ? n(s) : s;
        return i.protocol === u.protocol && i.host === u.host
    }
}() : function() {
    return function() {
        return !0
    }
}();
function b_(e) {
    const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
    return t && t[1] || ""
}
function v_(e, t) {
    e = e || 10;
    const r = new Array(e)
      , u = new Array(e);
    let n = 0, a = 0, s;
    return t = t !== void 0 ? t : 1e3,
    function(c) {
        const o = Date.now()
          , l = u[a];
        s || (s = o),
        r[n] = c,
        u[n] = o;
        let f = a
          , p = 0;
        for (; f !== n; )
            p += r[f++],
            f = f % e;
        if (n = (n + 1) % e,
        n === a && (a = (a + 1) % e),
        o - s < t)
            return;
        const h = l && o - l;
        return h ? Math.round(p * 1e3 / h) : void 0
    }
}
function U0(e, t) {
    let r = 0;
    const u = v_(50, 250);
    return n => {
        const a = n.loaded
          , s = n.lengthComputable ? n.total : void 0
          , i = a - r
          , c = u(i)
          , o = a <= s;
        r = a;
        const l = {
            loaded: a,
            total: s,
            progress: s ? a / s : void 0,
            bytes: i,
            rate: c || void 0,
            estimated: c && s && o ? (s - a) / c : void 0,
            event: n
        };
        l[t ? "download" : "upload"] = !0,
        e(l)
    }
}
const __ = typeof XMLHttpRequest < "u"
  , y_ = __ && function(e) {
    return new Promise(function(r, u) {
        let n = e.data;
        const a = Tr.from(e.headers).normalize()
          , s = e.responseType;
        let i;
        function c() {
            e.cancelToken && e.cancelToken.unsubscribe(i),
            e.signal && e.signal.removeEventListener("abort", i)
        }
        H.isFormData(n) && (rr.isStandardBrowserEnv || rr.isStandardBrowserWebWorkerEnv) && a.setContentType(!1);
        let o = new XMLHttpRequest;
        if (e.auth) {
            const h = e.auth.username || ""
              , d = e.auth.password ? unescape(encodeURIComponent(e.auth.password)) : "";
            a.set("Authorization", "Basic " + btoa(h + ":" + d))
        }
        const l = r1(e.baseURL, e.url);
        o.open(e.method.toUpperCase(), Zp(l, e.params, e.paramsSerializer), !0),
        o.timeout = e.timeout;
        function f() {
            if (!o)
                return;
            const h = Tr.from("getAllResponseHeaders"in o && o.getAllResponseHeaders())
              , m = {
                data: !s || s === "text" || s === "json" ? o.responseText : o.response,
                status: o.status,
                statusText: o.statusText,
                headers: h,
                config: e,
                request: o
            };
            d_(function(w) {
                r(w),
                c()
            }, function(w) {
                u(w),
                c()
            }, m),
            o = null
        }
        if ("onloadend"in o ? o.onloadend = f : o.onreadystatechange = function() {
            !o || o.readyState !== 4 || o.status === 0 && !(o.responseURL && o.responseURL.indexOf("file:") === 0) || setTimeout(f)
        }
        ,
        o.onabort = function() {
            o && (u(new Oe("Request aborted",Oe.ECONNABORTED,e,o)),
            o = null)
        }
        ,
        o.onerror = function() {
            u(new Oe("Network Error",Oe.ERR_NETWORK,e,o)),
            o = null
        }
        ,
        o.ontimeout = function() {
            let d = e.timeout ? "timeout of " + e.timeout + "ms exceeded" : "timeout exceeded";
            const m = e.transitional || Qp;
            e.timeoutErrorMessage && (d = e.timeoutErrorMessage),
            u(new Oe(d,m.clarifyTimeoutError ? Oe.ETIMEDOUT : Oe.ECONNABORTED,e,o)),
            o = null
        }
        ,
        rr.isStandardBrowserEnv) {
            const h = (e.withCredentials || g_(l)) && e.xsrfCookieName && p_.read(e.xsrfCookieName);
            h && a.set(e.xsrfHeaderName, h)
        }
        n === void 0 && a.setContentType(null),
        "setRequestHeader"in o && H.forEach(a.toJSON(), function(d, m) {
            o.setRequestHeader(m, d)
        }),
        H.isUndefined(e.withCredentials) || (o.withCredentials = !!e.withCredentials),
        s && s !== "json" && (o.responseType = e.responseType),
        typeof e.onDownloadProgress == "function" && o.addEventListener("progress", U0(e.onDownloadProgress, !0)),
        typeof e.onUploadProgress == "function" && o.upload && o.upload.addEventListener("progress", U0(e.onUploadProgress)),
        (e.cancelToken || e.signal) && (i = h => {
            o && (u(!h || h.type ? new Ma(null,e,o) : h),
            o.abort(),
            o = null)
        }
        ,
        e.cancelToken && e.cancelToken.subscribe(i),
        e.signal && (e.signal.aborted ? i() : e.signal.addEventListener("abort", i)));
        const p = b_(l);
        if (p && rr.protocols.indexOf(p) === -1) {
            u(new Oe("Unsupported protocol " + p + ":",Oe.ERR_BAD_REQUEST,e));
            return
        }
        o.send(n || null)
    }
    )
}
  , Es = {
    http: Gv,
    xhr: y_
};
H.forEach(Es, (e, t) => {
    if (e) {
        try {
            Object.defineProperty(e, "name", {
                value: t
            })
        } catch {}
        Object.defineProperty(e, "adapterName", {
            value: t
        })
    }
}
);
const E_ = {
    getAdapter: e => {
        e = H.isArray(e) ? e : [e];
        const {length: t} = e;
        let r, u;
        for (let n = 0; n < t && (r = e[n],
        !(u = H.isString(r) ? Es[r.toLowerCase()] : r)); n++)
            ;
        if (!u)
            throw u === !1 ? new Oe(`Adapter ${r} is not supported by the environment`,"ERR_NOT_SUPPORT") : new Error(H.hasOwnProp(Es, r) ? `Adapter '${r}' is not available in the build` : `Unknown adapter '${r}'`);
        if (!H.isFunction(u))
            throw new TypeError("adapter is not a function");
        return u
    }
    ,
    adapters: Es
};
function so(e) {
    if (e.cancelToken && e.cancelToken.throwIfRequested(),
    e.signal && e.signal.aborted)
        throw new Ma(null,e)
}
function V0(e) {
    return so(e),
    e.headers = Tr.from(e.headers),
    e.data = ao.call(e, e.transformRequest),
    ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1),
    E_.getAdapter(e.adapter || cl.adapter)(e).then(function(u) {
        return so(e),
        u.data = ao.call(e, e.transformResponse, u),
        u.headers = Tr.from(u.headers),
        u
    }, function(u) {
        return t1(u) || (so(e),
        u && u.response && (u.response.data = ao.call(e, e.transformResponse, u.response),
        u.response.headers = Tr.from(u.response.headers))),
        Promise.reject(u)
    })
}
const H0 = e => e instanceof Tr ? e.toJSON() : e;
function bn(e, t) {
    t = t || {};
    const r = {};
    function u(o, l, f) {
        return H.isPlainObject(o) && H.isPlainObject(l) ? H.merge.call({
            caseless: f
        }, o, l) : H.isPlainObject(l) ? H.merge({}, l) : H.isArray(l) ? l.slice() : l
    }
    function n(o, l, f) {
        if (H.isUndefined(l)) {
            if (!H.isUndefined(o))
                return u(void 0, o, f)
        } else
            return u(o, l, f)
    }
    function a(o, l) {
        if (!H.isUndefined(l))
            return u(void 0, l)
    }
    function s(o, l) {
        if (H.isUndefined(l)) {
            if (!H.isUndefined(o))
                return u(void 0, o)
        } else
            return u(void 0, l)
    }
    function i(o, l, f) {
        if (f in t)
            return u(o, l);
        if (f in e)
            return u(void 0, o)
    }
    const c = {
        url: a,
        method: a,
        data: a,
        baseURL: s,
        transformRequest: s,
        transformResponse: s,
        paramsSerializer: s,
        timeout: s,
        timeoutMessage: s,
        withCredentials: s,
        adapter: s,
        responseType: s,
        xsrfCookieName: s,
        xsrfHeaderName: s,
        onUploadProgress: s,
        onDownloadProgress: s,
        decompress: s,
        maxContentLength: s,
        maxBodyLength: s,
        beforeRedirect: s,
        transport: s,
        httpAgent: s,
        httpsAgent: s,
        cancelToken: s,
        socketPath: s,
        responseEncoding: s,
        validateStatus: i,
        headers: (o, l) => n(H0(o), H0(l), !0)
    };
    return H.forEach(Object.keys(e).concat(Object.keys(t)), function(l) {
        const f = c[l] || n
          , p = f(e[l], t[l], l);
        H.isUndefined(p) && f !== i || (r[l] = p)
    }),
    r
}
const u1 = "1.3.5"
  , ll = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach( (e, t) => {
    ll[e] = function(u) {
        return typeof u === e || "a" + (t < 1 ? "n " : " ") + e
    }
}
);
const G0 = {};
ll.transitional = function(t, r, u) {
    function n(a, s) {
        return "[Axios v" + u1 + "] Transitional option '" + a + "'" + s + (u ? ". " + u : "")
    }
    return (a, s, i) => {
        if (t === !1)
            throw new Oe(n(s, " has been removed" + (r ? " in " + r : "")),Oe.ERR_DEPRECATED);
        return r && !G0[s] && (G0[s] = !0,
        console.warn(n(s, " has been deprecated since v" + r + " and will be removed in the near future"))),
        t ? t(a, s, i) : !0
    }
}
;
function A_(e, t, r) {
    if (typeof e != "object")
        throw new Oe("options must be an object",Oe.ERR_BAD_OPTION_VALUE);
    const u = Object.keys(e);
    let n = u.length;
    for (; n-- > 0; ) {
        const a = u[n]
          , s = t[a];
        if (s) {
            const i = e[a]
              , c = i === void 0 || s(i, a, e);
            if (c !== !0)
                throw new Oe("option " + a + " must be " + c,Oe.ERR_BAD_OPTION_VALUE);
            continue
        }
        if (r !== !0)
            throw new Oe("Unknown option " + a,Oe.ERR_BAD_OPTION)
    }
}
const Ko = {
    assertOptions: A_,
    validators: ll
}
  , Br = Ko.validators;
class $s {
    constructor(t) {
        this.defaults = t,
        this.interceptors = {
            request: new q0,
            response: new q0
        }
    }
    request(t, r) {
        typeof t == "string" ? (r = r || {},
        r.url = t) : r = t || {},
        r = bn(this.defaults, r);
        const {transitional: u, paramsSerializer: n, headers: a} = r;
        u !== void 0 && Ko.assertOptions(u, {
            silentJSONParsing: Br.transitional(Br.boolean),
            forcedJSONParsing: Br.transitional(Br.boolean),
            clarifyTimeoutError: Br.transitional(Br.boolean)
        }, !1),
        n != null && (H.isFunction(n) ? r.paramsSerializer = {
            serialize: n
        } : Ko.assertOptions(n, {
            encode: Br.function,
            serialize: Br.function
        }, !0)),
        r.method = (r.method || this.defaults.method || "get").toLowerCase();
        let s;
        s = a && H.merge(a.common, a[r.method]),
        s && H.forEach(["delete", "get", "head", "post", "put", "patch", "common"], d => {
            delete a[d]
        }
        ),
        r.headers = Tr.concat(s, a);
        const i = [];
        let c = !0;
        this.interceptors.request.forEach(function(m) {
            typeof m.runWhen == "function" && m.runWhen(r) === !1 || (c = c && m.synchronous,
            i.unshift(m.fulfilled, m.rejected))
        });
        const o = [];
        this.interceptors.response.forEach(function(m) {
            o.push(m.fulfilled, m.rejected)
        });
        let l, f = 0, p;
        if (!c) {
            const d = [V0.bind(this), void 0];
            for (d.unshift.apply(d, i),
            d.push.apply(d, o),
            p = d.length,
            l = Promise.resolve(r); f < p; )
                l = l.then(d[f++], d[f++]);
            return l
        }
        p = i.length;
        let h = r;
        for (f = 0; f < p; ) {
            const d = i[f++]
              , m = i[f++];
            try {
                h = d(h)
            } catch (v) {
                m.call(this, v);
                break
            }
        }
        try {
            l = V0.call(this, h)
        } catch (d) {
            return Promise.reject(d)
        }
        for (f = 0,
        p = o.length; f < p; )
            l = l.then(o[f++], o[f++]);
        return l
    }
    getUri(t) {
        t = bn(this.defaults, t);
        const r = r1(t.baseURL, t.url);
        return Zp(r, t.params, t.paramsSerializer)
    }
}
H.forEach(["delete", "get", "head", "options"], function(t) {
    $s.prototype[t] = function(r, u) {
        return this.request(bn(u || {}, {
            method: t,
            url: r,
            data: (u || {}).data
        }))
    }
});
H.forEach(["post", "put", "patch"], function(t) {
    function r(u) {
        return function(a, s, i) {
            return this.request(bn(i || {}, {
                method: t,
                headers: u ? {
                    "Content-Type": "multipart/form-data"
                } : {},
                url: a,
                data: s
            }))
        }
    }
    $s.prototype[t] = r(),
    $s.prototype[t + "Form"] = r(!0)
});
const As = $s;
class fl {
    constructor(t) {
        if (typeof t != "function")
            throw new TypeError("executor must be a function.");
        let r;
        this.promise = new Promise(function(a) {
            r = a
        }
        );
        const u = this;
        this.promise.then(n => {
            if (!u._listeners)
                return;
            let a = u._listeners.length;
            for (; a-- > 0; )
                u._listeners[a](n);
            u._listeners = null
        }
        ),
        this.promise.then = n => {
            let a;
            const s = new Promise(i => {
                u.subscribe(i),
                a = i
            }
            ).then(n);
            return s.cancel = function() {
                u.unsubscribe(a)
            }
            ,
            s
        }
        ,
        t(function(a, s, i) {
            u.reason || (u.reason = new Ma(a,s,i),
            r(u.reason))
        })
    }
    throwIfRequested() {
        if (this.reason)
            throw this.reason
    }
    subscribe(t) {
        if (this.reason) {
            t(this.reason);
            return
        }
        this._listeners ? this._listeners.push(t) : this._listeners = [t]
    }
    unsubscribe(t) {
        if (!this._listeners)
            return;
        const r = this._listeners.indexOf(t);
        r !== -1 && this._listeners.splice(r, 1)
    }
    static source() {
        let t;
        return {
            token: new fl(function(n) {
                t = n
            }
            ),
            cancel: t
        }
    }
}
const D_ = fl;
function w_(e) {
    return function(r) {
        return e.apply(null, r)
    }
}
function C_(e) {
    return H.isObject(e) && e.isAxiosError === !0
}
const Yo = {
    Continue: 100,
    SwitchingProtocols: 101,
    Processing: 102,
    EarlyHints: 103,
    Ok: 200,
    Created: 201,
    Accepted: 202,
    NonAuthoritativeInformation: 203,
    NoContent: 204,
    ResetContent: 205,
    PartialContent: 206,
    MultiStatus: 207,
    AlreadyReported: 208,
    ImUsed: 226,
    MultipleChoices: 300,
    MovedPermanently: 301,
    Found: 302,
    SeeOther: 303,
    NotModified: 304,
    UseProxy: 305,
    Unused: 306,
    TemporaryRedirect: 307,
    PermanentRedirect: 308,
    BadRequest: 400,
    Unauthorized: 401,
    PaymentRequired: 402,
    Forbidden: 403,
    NotFound: 404,
    MethodNotAllowed: 405,
    NotAcceptable: 406,
    ProxyAuthenticationRequired: 407,
    RequestTimeout: 408,
    Conflict: 409,
    Gone: 410,
    LengthRequired: 411,
    PreconditionFailed: 412,
    PayloadTooLarge: 413,
    UriTooLong: 414,
    UnsupportedMediaType: 415,
    RangeNotSatisfiable: 416,
    ExpectationFailed: 417,
    ImATeapot: 418,
    MisdirectedRequest: 421,
    UnprocessableEntity: 422,
    Locked: 423,
    FailedDependency: 424,
    TooEarly: 425,
    UpgradeRequired: 426,
    PreconditionRequired: 428,
    TooManyRequests: 429,
    RequestHeaderFieldsTooLarge: 431,
    UnavailableForLegalReasons: 451,
    InternalServerError: 500,
    NotImplemented: 501,
    BadGateway: 502,
    ServiceUnavailable: 503,
    GatewayTimeout: 504,
    HttpVersionNotSupported: 505,
    VariantAlsoNegotiates: 506,
    InsufficientStorage: 507,
    LoopDetected: 508,
    NotExtended: 510,
    NetworkAuthenticationRequired: 511
};
Object.entries(Yo).forEach( ([e,t]) => {
    Yo[t] = e
}
);
const x_ = Yo;
function n1(e) {
    const t = new As(e)
      , r = Mp(As.prototype.request, t);
    return H.extend(r, As.prototype, t, {
        allOwnKeys: !0
    }),
    H.extend(r, t, null, {
        allOwnKeys: !0
    }),
    r.create = function(n) {
        return n1(bn(e, n))
    }
    ,
    r
}
const Ze = n1(cl);
Ze.Axios = As;
Ze.CanceledError = Ma;
Ze.CancelToken = D_;
Ze.isCancel = t1;
Ze.VERSION = u1;
Ze.toFormData = yi;
Ze.AxiosError = Oe;
Ze.Cancel = Ze.CanceledError;
Ze.all = function(t) {
    return Promise.all(t)
}
;
Ze.spread = w_;
Ze.isAxiosError = C_;
Ze.mergeConfig = bn;
Ze.AxiosHeaders = Tr;
Ze.formToJSON = e => e1(H.isHTMLForm(e) ? new FormData(e) : e);
Ze.HttpStatusCode = x_;
Ze.default = Ze;
const Jo = Ze
  , T_ = "modulepreload"
  , O_ = function(e) {
    return "/" + e
}
  , W0 = {}
  , Ie = function(t, r, u) {
    if (!r || r.length === 0)
        return t();
    const n = document.getElementsByTagName("link");
    return Promise.all(r.map(a => {
        if (a = O_(a),
        a in W0)
            return;
        W0[a] = !0;
        const s = a.endsWith(".css")
          , i = s ? '[rel="stylesheet"]' : "";
        if (!!u)
            for (let l = n.length - 1; l >= 0; l--) {
                const f = n[l];
                if (f.href === a && (!s || f.rel === "stylesheet"))
                    return
            }
        else if (document.querySelector(`link[href="${a}"]${i}`))
            return;
        const o = document.createElement("link");
        if (o.rel = s ? "stylesheet" : T_,
        s || (o.as = "script",
        o.crossOrigin = ""),
        o.href = a,
        document.head.appendChild(o),
        s)
            return new Promise( (l, f) => {
                o.addEventListener("load", l),
                o.addEventListener("error", () => f(new Error(`Unable to preload CSS for ${a}`)))
            }
            )
    }
    )).then( () => t()).catch(a => {
        const s = new Event("vite:preloadError",{
            cancelable: !0
        });
        if (s.payload = a,
        window.dispatchEvent(s),
        !s.defaultPrevented)
            throw a
    }
    )
};
/*!
  * shared v9.13.1
  * (c) 2024 kazuya kawaguchi
  * Released under the MIT License.
  */
const Ms = typeof window < "u"
  , cu = (e, t=!1) => t ? Symbol.for(e) : Symbol(e)
  , S_ = (e, t, r) => L_({
    l: e,
    k: t,
    s: r
})
  , L_ = e => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027")
  , nt = e => typeof e == "number" && isFinite(e)
  , N_ = e => s1(e) === "[object Date]"
  , qs = e => s1(e) === "[object RegExp]"
  , Di = e => Ce(e) && Object.keys(e).length === 0
  , ft = Object.assign;
let z0;
const Ou = () => z0 || (z0 = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function K0(e) {
    return e.replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;")
}
const R_ = Object.prototype.hasOwnProperty;
function js(e, t) {
    return R_.call(e, t)
}
const Je = Array.isArray
  , Ge = e => typeof e == "function"
  , ce = e => typeof e == "string"
  , je = e => typeof e == "boolean"
  , Se = e => e !== null && typeof e == "object"
  , P_ = e => Se(e) && Ge(e.then) && Ge(e.catch)
  , a1 = Object.prototype.toString
  , s1 = e => a1.call(e)
  , Ce = e => {
    if (!Se(e))
        return !1;
    const t = Object.getPrototypeOf(e);
    return t === null || t.constructor === Object
}
  , F_ = e => e == null ? "" : Je(e) || Ce(e) && e.toString === a1 ? JSON.stringify(e, null, 2) : String(e);
function B_(e, t="") {
    return e.reduce( (r, u, n) => n === 0 ? r + u : r + t + u, "")
}
function wi(e) {
    let t = e;
    return () => ++t
}
function k_(e, t) {
    typeof console < "u" && (console.warn("[intlify] " + e),
    t && console.warn(t.stack))
}
const ls = e => !Se(e) || Je(e);
function Ds(e, t) {
    if (ls(e) || ls(t))
        throw new Error("Invalid value");
    const r = [{
        src: e,
        des: t
    }];
    for (; r.length; ) {
        const {src: u, des: n} = r.pop();
        Object.keys(u).forEach(a => {
            ls(u[a]) || ls(n[a]) ? n[a] = u[a] : r.push({
                src: u[a],
                des: n[a]
            })
        }
        )
    }
}
/*!
  * message-compiler v9.13.1
  * (c) 2024 kazuya kawaguchi
  * Released under the MIT License.
  */
function I_(e, t, r) {
    return {
        line: e,
        column: t,
        offset: r
    }
}
function Us(e, t, r) {
    const u = {
        start: e,
        end: t
    };
    return r != null && (u.source = r),
    u
}
const $_ = /\{([0-9a-zA-Z]+)\}/g;
function i1(e, ...t) {
    return t.length === 1 && M_(t[0]) && (t = t[0]),
    (!t || !t.hasOwnProperty) && (t = {}),
    e.replace($_, (r, u) => t.hasOwnProperty(u) ? t[u] : "")
}
const o1 = Object.assign
  , Y0 = e => typeof e == "string"
  , M_ = e => e !== null && typeof e == "object";
function c1(e, t="") {
    return e.reduce( (r, u, n) => n === 0 ? r + u : r + t + u, "")
}
const dl = {
    USE_MODULO_SYNTAX: 1,
    __EXTEND_POINT__: 2
}
  , q_ = {
    [dl.USE_MODULO_SYNTAX]: "Use modulo before '{{0}}'."
};
function j_(e, t, ...r) {
    const u = i1(q_[e] || "", ...r || [])
      , n = {
        message: String(u),
        code: e
    };
    return t && (n.location = t),
    n
}
const me = {
    EXPECTED_TOKEN: 1,
    INVALID_TOKEN_IN_PLACEHOLDER: 2,
    UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER: 3,
    UNKNOWN_ESCAPE_SEQUENCE: 4,
    INVALID_UNICODE_ESCAPE_SEQUENCE: 5,
    UNBALANCED_CLOSING_BRACE: 6,
    UNTERMINATED_CLOSING_BRACE: 7,
    EMPTY_PLACEHOLDER: 8,
    NOT_ALLOW_NEST_PLACEHOLDER: 9,
    INVALID_LINKED_FORMAT: 10,
    MUST_HAVE_MESSAGES_IN_PLURAL: 11,
    UNEXPECTED_EMPTY_LINKED_MODIFIER: 12,
    UNEXPECTED_EMPTY_LINKED_KEY: 13,
    UNEXPECTED_LEXICAL_ANALYSIS: 14,
    UNHANDLED_CODEGEN_NODE_TYPE: 15,
    UNHANDLED_MINIFIER_NODE_TYPE: 16,
    __EXTEND_POINT__: 17
}
  , U_ = {
    [me.EXPECTED_TOKEN]: "Expected token: '{0}'",
    [me.INVALID_TOKEN_IN_PLACEHOLDER]: "Invalid token in placeholder: '{0}'",
    [me.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER]: "Unterminated single quote in placeholder",
    [me.UNKNOWN_ESCAPE_SEQUENCE]: "Unknown escape sequence: \\{0}",
    [me.INVALID_UNICODE_ESCAPE_SEQUENCE]: "Invalid unicode escape sequence: {0}",
    [me.UNBALANCED_CLOSING_BRACE]: "Unbalanced closing brace",
    [me.UNTERMINATED_CLOSING_BRACE]: "Unterminated closing brace",
    [me.EMPTY_PLACEHOLDER]: "Empty placeholder",
    [me.NOT_ALLOW_NEST_PLACEHOLDER]: "Not allowed nest placeholder",
    [me.INVALID_LINKED_FORMAT]: "Invalid linked format",
    [me.MUST_HAVE_MESSAGES_IN_PLURAL]: "Plural must have messages",
    [me.UNEXPECTED_EMPTY_LINKED_MODIFIER]: "Unexpected empty linked modifier",
    [me.UNEXPECTED_EMPTY_LINKED_KEY]: "Unexpected empty linked key",
    [me.UNEXPECTED_LEXICAL_ANALYSIS]: "Unexpected lexical analysis in token: '{0}'",
    [me.UNHANDLED_CODEGEN_NODE_TYPE]: "unhandled codegen node type: '{0}'",
    [me.UNHANDLED_MINIFIER_NODE_TYPE]: "unhandled mimifier node type: '{0}'"
};
function Pn(e, t, r={}) {
    const {domain: u, messages: n, args: a} = r
      , s = i1((n || U_)[e] || "", ...a || [])
      , i = new SyntaxError(String(s));
    return i.code = e,
    t && (i.location = t),
    i.domain = u,
    i
}
function V_(e) {
    throw e
}
const dr = " "
  , H_ = "\r"
  , ht = `
`
  , G_ = String.fromCharCode(8232)
  , W_ = String.fromCharCode(8233);
function z_(e) {
    const t = e;
    let r = 0
      , u = 1
      , n = 1
      , a = 0;
    const s = x => t[x] === H_ && t[x + 1] === ht
      , i = x => t[x] === ht
      , c = x => t[x] === W_
      , o = x => t[x] === G_
      , l = x => s(x) || i(x) || c(x) || o(x)
      , f = () => r
      , p = () => u
      , h = () => n
      , d = () => a
      , m = x => s(x) || c(x) || o(x) ? ht : t[x]
      , v = () => m(r)
      , w = () => m(r + a);
    function A() {
        return a = 0,
        l(r) && (u++,
        n = 0),
        s(r) && r++,
        r++,
        n++,
        t[r]
    }
    function g() {
        return s(r + a) && a++,
        a++,
        t[r + a]
    }
    function b() {
        r = 0,
        u = 1,
        n = 1,
        a = 0
    }
    function y(x=0) {
        a = x
    }
    function E() {
        const x = r + a;
        for (; x !== r; )
            A();
        a = 0
    }
    return {
        index: f,
        line: p,
        column: h,
        peekOffset: d,
        charAt: m,
        currentChar: v,
        currentPeek: w,
        next: A,
        peek: g,
        reset: b,
        resetPeek: y,
        skipToPeek: E
    }
}
const kr = void 0
  , K_ = "."
  , J0 = "'"
  , Y_ = "tokenizer";
function J_(e, t={}) {
    const r = t.location !== !1
      , u = z_(e)
      , n = () => u.index()
      , a = () => I_(u.line(), u.column(), u.index())
      , s = a()
      , i = n()
      , c = {
        currentType: 14,
        offset: i,
        startLoc: s,
        endLoc: s,
        lastType: 14,
        lastOffset: i,
        lastStartLoc: s,
        lastEndLoc: s,
        braceNest: 0,
        inLinked: !1,
        text: ""
    }
      , o = () => c
      , {onError: l} = t;
    function f(_, D, N, ...U) {
        const te = o();
        if (D.column += N,
        D.offset += N,
        l) {
            const G = r ? Us(te.startLoc, D) : null
              , P = Pn(_, G, {
                domain: Y_,
                args: U
            });
            l(P)
        }
    }
    function p(_, D, N) {
        _.endLoc = a(),
        _.currentType = D;
        const U = {
            type: D
        };
        return r && (U.loc = Us(_.startLoc, _.endLoc)),
        N != null && (U.value = N),
        U
    }
    const h = _ => p(_, 14);
    function d(_, D) {
        return _.currentChar() === D ? (_.next(),
        D) : (f(me.EXPECTED_TOKEN, a(), 0, D),
        "")
    }
    function m(_) {
        let D = "";
        for (; _.currentPeek() === dr || _.currentPeek() === ht; )
            D += _.currentPeek(),
            _.peek();
        return D
    }
    function v(_) {
        const D = m(_);
        return _.skipToPeek(),
        D
    }
    function w(_) {
        if (_ === kr)
            return !1;
        const D = _.charCodeAt(0);
        return D >= 97 && D <= 122 || D >= 65 && D <= 90 || D === 95
    }
    function A(_) {
        if (_ === kr)
            return !1;
        const D = _.charCodeAt(0);
        return D >= 48 && D <= 57
    }
    function g(_, D) {
        const {currentType: N} = D;
        if (N !== 2)
            return !1;
        m(_);
        const U = w(_.currentPeek());
        return _.resetPeek(),
        U
    }
    function b(_, D) {
        const {currentType: N} = D;
        if (N !== 2)
            return !1;
        m(_);
        const U = _.currentPeek() === "-" ? _.peek() : _.currentPeek()
          , te = A(U);
        return _.resetPeek(),
        te
    }
    function y(_, D) {
        const {currentType: N} = D;
        if (N !== 2)
            return !1;
        m(_);
        const U = _.currentPeek() === J0;
        return _.resetPeek(),
        U
    }
    function E(_, D) {
        const {currentType: N} = D;
        if (N !== 8)
            return !1;
        m(_);
        const U = _.currentPeek() === ".";
        return _.resetPeek(),
        U
    }
    function x(_, D) {
        const {currentType: N} = D;
        if (N !== 9)
            return !1;
        m(_);
        const U = w(_.currentPeek());
        return _.resetPeek(),
        U
    }
    function L(_, D) {
        const {currentType: N} = D;
        if (!(N === 8 || N === 12))
            return !1;
        m(_);
        const U = _.currentPeek() === ":";
        return _.resetPeek(),
        U
    }
    function R(_, D) {
        const {currentType: N} = D;
        if (N !== 10)
            return !1;
        const U = () => {
            const G = _.currentPeek();
            return G === "{" ? w(_.peek()) : G === "@" || G === "%" || G === "|" || G === ":" || G === "." || G === dr || !G ? !1 : G === ht ? (_.peek(),
            U()) : S(_, !1)
        }
          , te = U();
        return _.resetPeek(),
        te
    }
    function q(_) {
        m(_);
        const D = _.currentPeek() === "|";
        return _.resetPeek(),
        D
    }
    function O(_) {
        const D = m(_)
          , N = _.currentPeek() === "%" && _.peek() === "{";
        return _.resetPeek(),
        {
            isModulo: N,
            hasSpace: D.length > 0
        }
    }
    function S(_, D=!0) {
        const N = (te=!1, G="", P=!1) => {
            const M = _.currentPeek();
            return M === "{" ? G === "%" ? !1 : te : M === "@" || !M ? G === "%" ? !0 : te : M === "%" ? (_.peek(),
            N(te, "%", !0)) : M === "|" ? G === "%" || P ? !0 : !(G === dr || G === ht) : M === dr ? (_.peek(),
            N(!0, dr, P)) : M === ht ? (_.peek(),
            N(!0, ht, P)) : !0
        }
          , U = N();
        return D && _.resetPeek(),
        U
    }
    function F(_, D) {
        const N = _.currentChar();
        return N === kr ? kr : D(N) ? (_.next(),
        N) : null
    }
    function W(_) {
        const D = _.charCodeAt(0);
        return D >= 97 && D <= 122 || D >= 65 && D <= 90 || D >= 48 && D <= 57 || D === 95 || D === 36
    }
    function z(_) {
        return F(_, W)
    }
    function K(_) {
        const D = _.charCodeAt(0);
        return D >= 97 && D <= 122 || D >= 65 && D <= 90 || D >= 48 && D <= 57 || D === 95 || D === 36 || D === 45
    }
    function ae(_) {
        return F(_, K)
    }
    function X(_) {
        const D = _.charCodeAt(0);
        return D >= 48 && D <= 57
    }
    function Q(_) {
        return F(_, X)
    }
    function ue(_) {
        const D = _.charCodeAt(0);
        return D >= 48 && D <= 57 || D >= 65 && D <= 70 || D >= 97 && D <= 102
    }
    function fe(_) {
        return F(_, ue)
    }
    function be(_) {
        let D = ""
          , N = "";
        for (; D = Q(_); )
            N += D;
        return N
    }
    function Ve(_) {
        v(_);
        const D = _.currentChar();
        return D !== "%" && f(me.EXPECTED_TOKEN, a(), 0, D),
        _.next(),
        "%"
    }
    function He(_) {
        let D = "";
        for (; ; ) {
            const N = _.currentChar();
            if (N === "{" || N === "}" || N === "@" || N === "|" || !N)
                break;
            if (N === "%")
                if (S(_))
                    D += N,
                    _.next();
                else
                    break;
            else if (N === dr || N === ht)
                if (S(_))
                    D += N,
                    _.next();
                else {
                    if (q(_))
                        break;
                    D += N,
                    _.next()
                }
            else
                D += N,
                _.next()
        }
        return D
    }
    function it(_) {
        v(_);
        let D = ""
          , N = "";
        for (; D = ae(_); )
            N += D;
        return _.currentChar() === kr && f(me.UNTERMINATED_CLOSING_BRACE, a(), 0),
        N
    }
    function _e(_) {
        v(_);
        let D = "";
        return _.currentChar() === "-" ? (_.next(),
        D += `-${be(_)}`) : D += be(_),
        _.currentChar() === kr && f(me.UNTERMINATED_CLOSING_BRACE, a(), 0),
        D
    }
    function $(_) {
        return _ !== J0 && _ !== ht
    }
    function re(_) {
        v(_),
        d(_, "'");
        let D = ""
          , N = "";
        for (; D = F(_, $); )
            D === "\\" ? N += Z(_) : N += D;
        const U = _.currentChar();
        return U === ht || U === kr ? (f(me.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, a(), 0),
        U === ht && (_.next(),
        d(_, "'")),
        N) : (d(_, "'"),
        N)
    }
    function Z(_) {
        const D = _.currentChar();
        switch (D) {
        case "\\":
        case "'":
            return _.next(),
            `\\${D}`;
        case "u":
            return se(_, D, 4);
        case "U":
            return se(_, D, 6);
        default:
            return f(me.UNKNOWN_ESCAPE_SEQUENCE, a(), 0, D),
            ""
        }
    }
    function se(_, D, N) {
        d(_, D);
        let U = "";
        for (let te = 0; te < N; te++) {
            const G = fe(_);
            if (!G) {
                f(me.INVALID_UNICODE_ESCAPE_SEQUENCE, a(), 0, `\\${D}${U}${_.currentChar()}`);
                break
            }
            U += G
        }
        return `\\${D}${U}`
    }
    function ye(_) {
        return _ !== "{" && _ !== "}" && _ !== dr && _ !== ht
    }
    function xe(_) {
        v(_);
        let D = ""
          , N = "";
        for (; D = F(_, ye); )
            N += D;
        return N
    }
    function C(_) {
        let D = ""
          , N = "";
        for (; D = z(_); )
            N += D;
        return N
    }
    function T(_) {
        const D = N => {
            const U = _.currentChar();
            return U === "{" || U === "%" || U === "@" || U === "|" || U === "(" || U === ")" || !U || U === dr ? N : (N += U,
            _.next(),
            D(N))
        }
        ;
        return D("")
    }
    function B(_) {
        v(_);
        const D = d(_, "|");
        return v(_),
        D
    }
    function V(_, D) {
        let N = null;
        switch (_.currentChar()) {
        case "{":
            return D.braceNest >= 1 && f(me.NOT_ALLOW_NEST_PLACEHOLDER, a(), 0),
            _.next(),
            N = p(D, 2, "{"),
            v(_),
            D.braceNest++,
            N;
        case "}":
            return D.braceNest > 0 && D.currentType === 2 && f(me.EMPTY_PLACEHOLDER, a(), 0),
            _.next(),
            N = p(D, 3, "}"),
            D.braceNest--,
            D.braceNest > 0 && v(_),
            D.inLinked && D.braceNest === 0 && (D.inLinked = !1),
            N;
        case "@":
            return D.braceNest > 0 && f(me.UNTERMINATED_CLOSING_BRACE, a(), 0),
            N = j(_, D) || h(D),
            D.braceNest = 0,
            N;
        default:
            {
                let te = !0
                  , G = !0
                  , P = !0;
                if (q(_))
                    return D.braceNest > 0 && f(me.UNTERMINATED_CLOSING_BRACE, a(), 0),
                    N = p(D, 1, B(_)),
                    D.braceNest = 0,
                    D.inLinked = !1,
                    N;
                if (D.braceNest > 0 && (D.currentType === 5 || D.currentType === 6 || D.currentType === 7))
                    return f(me.UNTERMINATED_CLOSING_BRACE, a(), 0),
                    D.braceNest = 0,
                    J(_, D);
                if (te = g(_, D))
                    return N = p(D, 5, it(_)),
                    v(_),
                    N;
                if (G = b(_, D))
                    return N = p(D, 6, _e(_)),
                    v(_),
                    N;
                if (P = y(_, D))
                    return N = p(D, 7, re(_)),
                    v(_),
                    N;
                if (!te && !G && !P)
                    return N = p(D, 13, xe(_)),
                    f(me.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, N.value),
                    v(_),
                    N;
                break
            }
        }
        return N
    }
    function j(_, D) {
        const {currentType: N} = D;
        let U = null;
        const te = _.currentChar();
        switch ((N === 8 || N === 9 || N === 12 || N === 10) && (te === ht || te === dr) && f(me.INVALID_LINKED_FORMAT, a(), 0),
        te) {
        case "@":
            return _.next(),
            U = p(D, 8, "@"),
            D.inLinked = !0,
            U;
        case ".":
            return v(_),
            _.next(),
            p(D, 9, ".");
        case ":":
            return v(_),
            _.next(),
            p(D, 10, ":");
        default:
            return q(_) ? (U = p(D, 1, B(_)),
            D.braceNest = 0,
            D.inLinked = !1,
            U) : E(_, D) || L(_, D) ? (v(_),
            j(_, D)) : x(_, D) ? (v(_),
            p(D, 12, C(_))) : R(_, D) ? (v(_),
            te === "{" ? V(_, D) || U : p(D, 11, T(_))) : (N === 8 && f(me.INVALID_LINKED_FORMAT, a(), 0),
            D.braceNest = 0,
            D.inLinked = !1,
            J(_, D))
        }
    }
    function J(_, D) {
        let N = {
            type: 14
        };
        if (D.braceNest > 0)
            return V(_, D) || h(D);
        if (D.inLinked)
            return j(_, D) || h(D);
        switch (_.currentChar()) {
        case "{":
            return V(_, D) || h(D);
        case "}":
            return f(me.UNBALANCED_CLOSING_BRACE, a(), 0),
            _.next(),
            p(D, 3, "}");
        case "@":
            return j(_, D) || h(D);
        default:
            {
                if (q(_))
                    return N = p(D, 1, B(_)),
                    D.braceNest = 0,
                    D.inLinked = !1,
                    N;
                const {isModulo: te, hasSpace: G} = O(_);
                if (te)
                    return G ? p(D, 0, He(_)) : p(D, 4, Ve(_));
                if (S(_))
                    return p(D, 0, He(_));
                break
            }
        }
        return N
    }
    function ee() {
        const {currentType: _, offset: D, startLoc: N, endLoc: U} = c;
        return c.lastType = _,
        c.lastOffset = D,
        c.lastStartLoc = N,
        c.lastEndLoc = U,
        c.offset = n(),
        c.startLoc = a(),
        u.currentChar() === kr ? p(c, 14) : J(u, c)
    }
    return {
        nextToken: ee,
        currentOffset: n,
        currentPosition: a,
        context: o
    }
}
const X_ = "parser"
  , Z_ = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g;
function Q_(e, t, r) {
    switch (e) {
    case "\\\\":
        return "\\";
    case "\\'":
        return "'";
    default:
        {
            const u = parseInt(t || r, 16);
            return u <= 55295 || u >= 57344 ? String.fromCodePoint(u) : "�"
        }
    }
}
function ey(e={}) {
    const t = e.location !== !1
      , {onError: r, onWarn: u} = e;
    function n(g, b, y, E, ...x) {
        const L = g.currentPosition();
        if (L.offset += E,
        L.column += E,
        r) {
            const R = t ? Us(y, L) : null
              , q = Pn(b, R, {
                domain: X_,
                args: x
            });
            r(q)
        }
    }
    function a(g, b, y, E, ...x) {
        const L = g.currentPosition();
        if (L.offset += E,
        L.column += E,
        u) {
            const R = t ? Us(y, L) : null;
            u(j_(b, R, x))
        }
    }
    function s(g, b, y) {
        const E = {
            type: g
        };
        return t && (E.start = b,
        E.end = b,
        E.loc = {
            start: y,
            end: y
        }),
        E
    }
    function i(g, b, y, E) {
        E && (g.type = E),
        t && (g.end = b,
        g.loc && (g.loc.end = y))
    }
    function c(g, b) {
        const y = g.context()
          , E = s(3, y.offset, y.startLoc);
        return E.value = b,
        i(E, g.currentOffset(), g.currentPosition()),
        E
    }
    function o(g, b) {
        const y = g.context()
          , {lastOffset: E, lastStartLoc: x} = y
          , L = s(5, E, x);
        return L.index = parseInt(b, 10),
        g.nextToken(),
        i(L, g.currentOffset(), g.currentPosition()),
        L
    }
    function l(g, b, y) {
        const E = g.context()
          , {lastOffset: x, lastStartLoc: L} = E
          , R = s(4, x, L);
        return R.key = b,
        y === !0 && (R.modulo = !0),
        g.nextToken(),
        i(R, g.currentOffset(), g.currentPosition()),
        R
    }
    function f(g, b) {
        const y = g.context()
          , {lastOffset: E, lastStartLoc: x} = y
          , L = s(9, E, x);
        return L.value = b.replace(Z_, Q_),
        g.nextToken(),
        i(L, g.currentOffset(), g.currentPosition()),
        L
    }
    function p(g) {
        const b = g.nextToken()
          , y = g.context()
          , {lastOffset: E, lastStartLoc: x} = y
          , L = s(8, E, x);
        return b.type !== 12 ? (n(g, me.UNEXPECTED_EMPTY_LINKED_MODIFIER, y.lastStartLoc, 0),
        L.value = "",
        i(L, E, x),
        {
            nextConsumeToken: b,
            node: L
        }) : (b.value == null && n(g, me.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, Ut(b)),
        L.value = b.value || "",
        i(L, g.currentOffset(), g.currentPosition()),
        {
            node: L
        })
    }
    function h(g, b) {
        const y = g.context()
          , E = s(7, y.offset, y.startLoc);
        return E.value = b,
        i(E, g.currentOffset(), g.currentPosition()),
        E
    }
    function d(g) {
        const b = g.context()
          , y = s(6, b.offset, b.startLoc);
        let E = g.nextToken();
        if (E.type === 9) {
            const x = p(g);
            y.modifier = x.node,
            E = x.nextConsumeToken || g.nextToken()
        }
        switch (E.type !== 10 && n(g, me.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Ut(E)),
        E = g.nextToken(),
        E.type === 2 && (E = g.nextToken()),
        E.type) {
        case 11:
            E.value == null && n(g, me.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Ut(E)),
            y.key = h(g, E.value || "");
            break;
        case 5:
            E.value == null && n(g, me.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Ut(E)),
            y.key = l(g, E.value || "");
            break;
        case 6:
            E.value == null && n(g, me.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Ut(E)),
            y.key = o(g, E.value || "");
            break;
        case 7:
            E.value == null && n(g, me.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Ut(E)),
            y.key = f(g, E.value || "");
            break;
        default:
            {
                n(g, me.UNEXPECTED_EMPTY_LINKED_KEY, b.lastStartLoc, 0);
                const x = g.context()
                  , L = s(7, x.offset, x.startLoc);
                return L.value = "",
                i(L, x.offset, x.startLoc),
                y.key = L,
                i(y, x.offset, x.startLoc),
                {
                    nextConsumeToken: E,
                    node: y
                }
            }
        }
        return i(y, g.currentOffset(), g.currentPosition()),
        {
            node: y
        }
    }
    function m(g) {
        const b = g.context()
          , y = b.currentType === 1 ? g.currentOffset() : b.offset
          , E = b.currentType === 1 ? b.endLoc : b.startLoc
          , x = s(2, y, E);
        x.items = [];
        let L = null
          , R = null;
        do {
            const S = L || g.nextToken();
            switch (L = null,
            S.type) {
            case 0:
                S.value == null && n(g, me.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Ut(S)),
                x.items.push(c(g, S.value || ""));
                break;
            case 6:
                S.value == null && n(g, me.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Ut(S)),
                x.items.push(o(g, S.value || ""));
                break;
            case 4:
                R = !0;
                break;
            case 5:
                S.value == null && n(g, me.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Ut(S)),
                x.items.push(l(g, S.value || "", !!R)),
                R && (a(g, dl.USE_MODULO_SYNTAX, b.lastStartLoc, 0, Ut(S)),
                R = null);
                break;
            case 7:
                S.value == null && n(g, me.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Ut(S)),
                x.items.push(f(g, S.value || ""));
                break;
            case 8:
                {
                    const F = d(g);
                    x.items.push(F.node),
                    L = F.nextConsumeToken || null;
                    break
                }
            }
        } while (b.currentType !== 14 && b.currentType !== 1);
        const q = b.currentType === 1 ? b.lastOffset : g.currentOffset()
          , O = b.currentType === 1 ? b.lastEndLoc : g.currentPosition();
        return i(x, q, O),
        x
    }
    function v(g, b, y, E) {
        const x = g.context();
        let L = E.items.length === 0;
        const R = s(1, b, y);
        R.cases = [],
        R.cases.push(E);
        do {
            const q = m(g);
            L || (L = q.items.length === 0),
            R.cases.push(q)
        } while (x.currentType !== 14);
        return L && n(g, me.MUST_HAVE_MESSAGES_IN_PLURAL, y, 0),
        i(R, g.currentOffset(), g.currentPosition()),
        R
    }
    function w(g) {
        const b = g.context()
          , {offset: y, startLoc: E} = b
          , x = m(g);
        return b.currentType === 14 ? x : v(g, y, E, x)
    }
    function A(g) {
        const b = J_(g, o1({}, e))
          , y = b.context()
          , E = s(0, y.offset, y.startLoc);
        return t && E.loc && (E.loc.source = g),
        E.body = w(b),
        e.onCacheKey && (E.cacheKey = e.onCacheKey(g)),
        y.currentType !== 14 && n(b, me.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, g[y.offset] || ""),
        i(E, b.currentOffset(), b.currentPosition()),
        E
    }
    return {
        parse: A
    }
}
function Ut(e) {
    if (e.type === 14)
        return "EOF";
    const t = (e.value || "").replace(/\r?\n/gu, "\\n");
    return t.length > 10 ? t.slice(0, 9) + "…" : t
}
function ty(e, t={}) {
    const r = {
        ast: e,
        helpers: new Set
    };
    return {
        context: () => r,
        helper: a => (r.helpers.add(a),
        a)
    }
}
function X0(e, t) {
    for (let r = 0; r < e.length; r++)
        pl(e[r], t)
}
function pl(e, t) {
    switch (e.type) {
    case 1:
        X0(e.cases, t),
        t.helper("plural");
        break;
    case 2:
        X0(e.items, t);
        break;
    case 6:
        {
            pl(e.key, t),
            t.helper("linked"),
            t.helper("type");
            break
        }
    case 5:
        t.helper("interpolate"),
        t.helper("list");
        break;
    case 4:
        t.helper("interpolate"),
        t.helper("named");
        break
    }
}
function ry(e, t={}) {
    const r = ty(e);
    r.helper("normalize"),
    e.body && pl(e.body, r);
    const u = r.context();
    e.helpers = Array.from(u.helpers)
}
function uy(e) {
    const t = e.body;
    return t.type === 2 ? Z0(t) : t.cases.forEach(r => Z0(r)),
    e
}
function Z0(e) {
    if (e.items.length === 1) {
        const t = e.items[0];
        (t.type === 3 || t.type === 9) && (e.static = t.value,
        delete t.value)
    } else {
        const t = [];
        for (let r = 0; r < e.items.length; r++) {
            const u = e.items[r];
            if (!(u.type === 3 || u.type === 9) || u.value == null)
                break;
            t.push(u.value)
        }
        if (t.length === e.items.length) {
            e.static = c1(t);
            for (let r = 0; r < e.items.length; r++) {
                const u = e.items[r];
                (u.type === 3 || u.type === 9) && delete u.value
            }
        }
    }
}
const ny = "minifier";
function Wu(e) {
    switch (e.t = e.type,
    e.type) {
    case 0:
        {
            const t = e;
            Wu(t.body),
            t.b = t.body,
            delete t.body;
            break
        }
    case 1:
        {
            const t = e
              , r = t.cases;
            for (let u = 0; u < r.length; u++)
                Wu(r[u]);
            t.c = r,
            delete t.cases;
            break
        }
    case 2:
        {
            const t = e
              , r = t.items;
            for (let u = 0; u < r.length; u++)
                Wu(r[u]);
            t.i = r,
            delete t.items,
            t.static && (t.s = t.static,
            delete t.static);
            break
        }
    case 3:
    case 9:
    case 8:
    case 7:
        {
            const t = e;
            t.value && (t.v = t.value,
            delete t.value);
            break
        }
    case 6:
        {
            const t = e;
            Wu(t.key),
            t.k = t.key,
            delete t.key,
            t.modifier && (Wu(t.modifier),
            t.m = t.modifier,
            delete t.modifier);
            break
        }
    case 5:
        {
            const t = e;
            t.i = t.index,
            delete t.index;
            break
        }
    case 4:
        {
            const t = e;
            t.k = t.key,
            delete t.key;
            break
        }
    default:
        throw Pn(me.UNHANDLED_MINIFIER_NODE_TYPE, null, {
            domain: ny,
            args: [e.type]
        })
    }
    delete e.type
}
const ay = "parser";
function sy(e, t) {
    const {sourceMap: r, filename: u, breakLineCode: n, needIndent: a} = t
      , s = t.location !== !1
      , i = {
        filename: u,
        code: "",
        column: 1,
        line: 1,
        offset: 0,
        map: void 0,
        breakLineCode: n,
        needIndent: a,
        indentLevel: 0
    };
    s && e.loc && (i.source = e.loc.source);
    const c = () => i;
    function o(v, w) {
        i.code += v
    }
    function l(v, w=!0) {
        const A = w ? n : "";
        o(a ? A + "  ".repeat(v) : A)
    }
    function f(v=!0) {
        const w = ++i.indentLevel;
        v && l(w)
    }
    function p(v=!0) {
        const w = --i.indentLevel;
        v && l(w)
    }
    function h() {
        l(i.indentLevel)
    }
    return {
        context: c,
        push: o,
        indent: f,
        deindent: p,
        newline: h,
        helper: v => `_${v}`,
        needIndent: () => i.needIndent
    }
}
function iy(e, t) {
    const {helper: r} = e;
    e.push(`${r("linked")}(`),
    vn(e, t.key),
    t.modifier ? (e.push(", "),
    vn(e, t.modifier),
    e.push(", _type")) : e.push(", undefined, _type"),
    e.push(")")
}
function oy(e, t) {
    const {helper: r, needIndent: u} = e;
    e.push(`${r("normalize")}([`),
    e.indent(u());
    const n = t.items.length;
    for (let a = 0; a < n && (vn(e, t.items[a]),
    a !== n - 1); a++)
        e.push(", ");
    e.deindent(u()),
    e.push("])")
}
function cy(e, t) {
    const {helper: r, needIndent: u} = e;
    if (t.cases.length > 1) {
        e.push(`${r("plural")}([`),
        e.indent(u());
        const n = t.cases.length;
        for (let a = 0; a < n && (vn(e, t.cases[a]),
        a !== n - 1); a++)
            e.push(", ");
        e.deindent(u()),
        e.push("])")
    }
}
function ly(e, t) {
    t.body ? vn(e, t.body) : e.push("null")
}
function vn(e, t) {
    const {helper: r} = e;
    switch (t.type) {
    case 0:
        ly(e, t);
        break;
    case 1:
        cy(e, t);
        break;
    case 2:
        oy(e, t);
        break;
    case 6:
        iy(e, t);
        break;
    case 8:
        e.push(JSON.stringify(t.value), t);
        break;
    case 7:
        e.push(JSON.stringify(t.value), t);
        break;
    case 5:
        e.push(`${r("interpolate")}(${r("list")}(${t.index}))`, t);
        break;
    case 4:
        e.push(`${r("interpolate")}(${r("named")}(${JSON.stringify(t.key)}))`, t);
        break;
    case 9:
        e.push(JSON.stringify(t.value), t);
        break;
    case 3:
        e.push(JSON.stringify(t.value), t);
        break;
    default:
        throw Pn(me.UNHANDLED_CODEGEN_NODE_TYPE, null, {
            domain: ay,
            args: [t.type]
        })
    }
}
const fy = (e, t={}) => {
    const r = Y0(t.mode) ? t.mode : "normal"
      , u = Y0(t.filename) ? t.filename : "message.intl"
      , n = !!t.sourceMap
      , a = t.breakLineCode != null ? t.breakLineCode : r === "arrow" ? ";" : `
`
      , s = t.needIndent ? t.needIndent : r !== "arrow"
      , i = e.helpers || []
      , c = sy(e, {
        mode: r,
        filename: u,
        sourceMap: n,
        breakLineCode: a,
        needIndent: s
    });
    c.push(r === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"),
    c.indent(s),
    i.length > 0 && (c.push(`const { ${c1(i.map(f => `${f}: _${f}`), ", ")} } = ctx`),
    c.newline()),
    c.push("return "),
    vn(c, e),
    c.deindent(s),
    c.push("}"),
    delete e.helpers;
    const {code: o, map: l} = c.context();
    return {
        ast: e,
        code: o,
        map: l ? l.toJSON() : void 0
    }
}
;
function dy(e, t={}) {
    const r = o1({}, t)
      , u = !!r.jit
      , n = !!r.minify
      , a = r.optimize == null ? !0 : r.optimize
      , i = ey(r).parse(e);
    return u ? (a && uy(i),
    n && Wu(i),
    {
        ast: i,
        code: ""
    }) : (ry(i, r),
    fy(i, r))
}
/*!
  * core-base v9.13.1
  * (c) 2024 kazuya kawaguchi
  * Released under the MIT License.
  */
function py() {
    typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Ou().__INTLIFY_PROD_DEVTOOLS__ = !1),
    typeof __INTLIFY_JIT_COMPILATION__ != "boolean" && (Ou().__INTLIFY_JIT_COMPILATION__ = !1),
    typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (Ou().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1)
}
const lu = [];
lu[0] = {
    w: [0],
    i: [3, 0],
    "[": [4],
    o: [7]
};
lu[1] = {
    w: [1],
    ".": [2],
    "[": [4],
    o: [7]
};
lu[2] = {
    w: [2],
    i: [3, 0],
    0: [3, 0]
};
lu[3] = {
    i: [3, 0],
    0: [3, 0],
    w: [1, 1],
    ".": [2, 1],
    "[": [4, 1],
    o: [7, 1]
};
lu[4] = {
    "'": [5, 0],
    '"': [6, 0],
    "[": [4, 2],
    "]": [1, 3],
    o: 8,
    l: [4, 0]
};
lu[5] = {
    "'": [4, 0],
    o: 8,
    l: [5, 0]
};
lu[6] = {
    '"': [4, 0],
    o: 8,
    l: [6, 0]
};
const hy = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function my(e) {
    return hy.test(e)
}
function gy(e) {
    const t = e.charCodeAt(0)
      , r = e.charCodeAt(e.length - 1);
    return t === r && (t === 34 || t === 39) ? e.slice(1, -1) : e
}
function by(e) {
    if (e == null)
        return "o";
    switch (e.charCodeAt(0)) {
    case 91:
    case 93:
    case 46:
    case 34:
    case 39:
        return e;
    case 95:
    case 36:
    case 45:
        return "i";
    case 9:
    case 10:
    case 13:
    case 160:
    case 65279:
    case 8232:
    case 8233:
        return "w"
    }
    return "i"
}
function vy(e) {
    const t = e.trim();
    return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : my(t) ? gy(t) : "*" + t
}
function _y(e) {
    const t = [];
    let r = -1, u = 0, n = 0, a, s, i, c, o, l, f;
    const p = [];
    p[0] = () => {
        s === void 0 ? s = i : s += i
    }
    ,
    p[1] = () => {
        s !== void 0 && (t.push(s),
        s = void 0)
    }
    ,
    p[2] = () => {
        p[0](),
        n++
    }
    ,
    p[3] = () => {
        if (n > 0)
            n--,
            u = 4,
            p[0]();
        else {
            if (n = 0,
            s === void 0 || (s = vy(s),
            s === !1))
                return !1;
            p[1]()
        }
    }
    ;
    function h() {
        const d = e[r + 1];
        if (u === 5 && d === "'" || u === 6 && d === '"')
            return r++,
            i = "\\" + d,
            p[0](),
            !0
    }
    for (; u !== null; )
        if (r++,
        a = e[r],
        !(a === "\\" && h())) {
            if (c = by(a),
            f = lu[u],
            o = f[c] || f.l || 8,
            o === 8 || (u = o[0],
            o[1] !== void 0 && (l = p[o[1]],
            l && (i = a,
            l() === !1))))
                return;
            if (u === 7)
                return t
        }
}
const Q0 = new Map;
function yy(e, t) {
    return Se(e) ? e[t] : null
}
function Ey(e, t) {
    if (!Se(e))
        return null;
    let r = Q0.get(t);
    if (r || (r = _y(t),
    r && Q0.set(t, r)),
    !r)
        return null;
    const u = r.length;
    let n = e
      , a = 0;
    for (; a < u; ) {
        const s = n[r[a]];
        if (s === void 0 || Ge(n))
            return null;
        n = s,
        a++
    }
    return n
}
const Ay = e => e
  , Dy = e => ""
  , wy = "text"
  , Cy = e => e.length === 0 ? "" : B_(e)
  , xy = F_;
function ef(e, t) {
    return e = Math.abs(e),
    t === 2 ? e ? e > 1 ? 1 : 0 : 1 : e ? Math.min(e, 2) : 0
}
function Ty(e) {
    const t = nt(e.pluralIndex) ? e.pluralIndex : -1;
    return e.named && (nt(e.named.count) || nt(e.named.n)) ? nt(e.named.count) ? e.named.count : nt(e.named.n) ? e.named.n : t : t
}
function Oy(e, t) {
    t.count || (t.count = e),
    t.n || (t.n = e)
}
function Sy(e={}) {
    const t = e.locale
      , r = Ty(e)
      , u = Se(e.pluralRules) && ce(t) && Ge(e.pluralRules[t]) ? e.pluralRules[t] : ef
      , n = Se(e.pluralRules) && ce(t) && Ge(e.pluralRules[t]) ? ef : void 0
      , a = w => w[u(r, w.length, n)]
      , s = e.list || []
      , i = w => s[w]
      , c = e.named || {};
    nt(e.pluralIndex) && Oy(r, c);
    const o = w => c[w];
    function l(w) {
        const A = Ge(e.messages) ? e.messages(w) : Se(e.messages) ? e.messages[w] : !1;
        return A || (e.parent ? e.parent.message(w) : Dy)
    }
    const f = w => e.modifiers ? e.modifiers[w] : Ay
      , p = Ce(e.processor) && Ge(e.processor.normalize) ? e.processor.normalize : Cy
      , h = Ce(e.processor) && Ge(e.processor.interpolate) ? e.processor.interpolate : xy
      , d = Ce(e.processor) && ce(e.processor.type) ? e.processor.type : wy
      , v = {
        list: i,
        named: o,
        plural: a,
        linked: (w, ...A) => {
            const [g,b] = A;
            let y = "text"
              , E = "";
            A.length === 1 ? Se(g) ? (E = g.modifier || E,
            y = g.type || y) : ce(g) && (E = g || E) : A.length === 2 && (ce(g) && (E = g || E),
            ce(b) && (y = b || y));
            const x = l(w)(v)
              , L = y === "vnode" && Je(x) && E ? x[0] : x;
            return E ? f(E)(L, y) : L
        }
        ,
        message: l,
        type: d,
        interpolate: h,
        normalize: p,
        values: ft({}, s, c)
    };
    return v
}
let ya = null;
function Ly(e) {
    ya = e
}
function Ny(e, t, r) {
    ya && ya.emit("i18n:init", {
        timestamp: Date.now(),
        i18n: e,
        version: t,
        meta: r
    })
}
const Ry = Py("function:translate");
function Py(e) {
    return t => ya && ya.emit(e, t)
}
const l1 = dl.__EXTEND_POINT__
  , bu = wi(l1)
  , Fy = {
    NOT_FOUND_KEY: l1,
    FALLBACK_TO_TRANSLATE: bu(),
    CANNOT_FORMAT_NUMBER: bu(),
    FALLBACK_TO_NUMBER_FORMAT: bu(),
    CANNOT_FORMAT_DATE: bu(),
    FALLBACK_TO_DATE_FORMAT: bu(),
    EXPERIMENTAL_CUSTOM_MESSAGE_COMPILER: bu(),
    __EXTEND_POINT__: bu()
}
  , f1 = me.__EXTEND_POINT__
  , vu = wi(f1)
  , Gt = {
    INVALID_ARGUMENT: f1,
    INVALID_DATE_ARGUMENT: vu(),
    INVALID_ISO_DATE_ARGUMENT: vu(),
    NOT_SUPPORT_NON_STRING_MESSAGE: vu(),
    NOT_SUPPORT_LOCALE_PROMISE_VALUE: vu(),
    NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: vu(),
    NOT_SUPPORT_LOCALE_TYPE: vu(),
    __EXTEND_POINT__: vu()
};
function ur(e) {
    return Pn(e, null, void 0)
}
function hl(e, t) {
    return t.locale != null ? tf(t.locale) : tf(e.locale)
}
let io;
function tf(e) {
    if (ce(e))
        return e;
    if (Ge(e)) {
        if (e.resolvedOnce && io != null)
            return io;
        if (e.constructor.name === "Function") {
            const t = e();
            if (P_(t))
                throw ur(Gt.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
            return io = t
        } else
            throw ur(Gt.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION)
    } else
        throw ur(Gt.NOT_SUPPORT_LOCALE_TYPE)
}
function By(e, t, r) {
    return [...new Set([r, ...Je(t) ? t : Se(t) ? Object.keys(t) : ce(t) ? [t] : [r]])]
}
function d1(e, t, r) {
    const u = ce(r) ? r : Vs
      , n = e;
    n.__localeChainCache || (n.__localeChainCache = new Map);
    let a = n.__localeChainCache.get(u);
    if (!a) {
        a = [];
        let s = [r];
        for (; Je(s); )
            s = rf(a, s, t);
        const i = Je(t) || !Ce(t) ? t : t.default ? t.default : null;
        s = ce(i) ? [i] : i,
        Je(s) && rf(a, s, !1),
        n.__localeChainCache.set(u, a)
    }
    return a
}
function rf(e, t, r) {
    let u = !0;
    for (let n = 0; n < t.length && je(u); n++) {
        const a = t[n];
        ce(a) && (u = ky(e, t[n], r))
    }
    return u
}
function ky(e, t, r) {
    let u;
    const n = t.split("-");
    do {
        const a = n.join("-");
        u = Iy(e, a, r),
        n.splice(-1, 1)
    } while (n.length && u === !0);
    return u
}
function Iy(e, t, r) {
    let u = !1;
    if (!e.includes(t) && (u = !0,
    t)) {
        u = t[t.length - 1] !== "!";
        const n = t.replace(/!/g, "");
        e.push(n),
        (Je(r) || Ce(r)) && r[n] && (u = r[n])
    }
    return u
}
const $y = "9.13.1"
  , Ci = -1
  , Vs = "en-US"
  , uf = ""
  , nf = e => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function My() {
    return {
        upper: (e, t) => t === "text" && ce(e) ? e.toUpperCase() : t === "vnode" && Se(e) && "__v_isVNode"in e ? e.children.toUpperCase() : e,
        lower: (e, t) => t === "text" && ce(e) ? e.toLowerCase() : t === "vnode" && Se(e) && "__v_isVNode"in e ? e.children.toLowerCase() : e,
        capitalize: (e, t) => t === "text" && ce(e) ? nf(e) : t === "vnode" && Se(e) && "__v_isVNode"in e ? nf(e.children) : e
    }
}
let p1;
function af(e) {
    p1 = e
}
let h1;
function qy(e) {
    h1 = e
}
let m1;
function jy(e) {
    m1 = e
}
let g1 = null;
const Uy = e => {
    g1 = e
}
  , Vy = () => g1;
let b1 = null;
const sf = e => {
    b1 = e
}
  , Hy = () => b1;
let of = 0;
function Gy(e={}) {
    const t = Ge(e.onWarn) ? e.onWarn : k_
      , r = ce(e.version) ? e.version : $y
      , u = ce(e.locale) || Ge(e.locale) ? e.locale : Vs
      , n = Ge(u) ? Vs : u
      , a = Je(e.fallbackLocale) || Ce(e.fallbackLocale) || ce(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : n
      , s = Ce(e.messages) ? e.messages : {
        [n]: {}
    }
      , i = Ce(e.datetimeFormats) ? e.datetimeFormats : {
        [n]: {}
    }
      , c = Ce(e.numberFormats) ? e.numberFormats : {
        [n]: {}
    }
      , o = ft({}, e.modifiers || {}, My())
      , l = e.pluralRules || {}
      , f = Ge(e.missing) ? e.missing : null
      , p = je(e.missingWarn) || qs(e.missingWarn) ? e.missingWarn : !0
      , h = je(e.fallbackWarn) || qs(e.fallbackWarn) ? e.fallbackWarn : !0
      , d = !!e.fallbackFormat
      , m = !!e.unresolving
      , v = Ge(e.postTranslation) ? e.postTranslation : null
      , w = Ce(e.processor) ? e.processor : null
      , A = je(e.warnHtmlMessage) ? e.warnHtmlMessage : !0
      , g = !!e.escapeParameter
      , b = Ge(e.messageCompiler) ? e.messageCompiler : p1
      , y = Ge(e.messageResolver) ? e.messageResolver : h1 || yy
      , E = Ge(e.localeFallbacker) ? e.localeFallbacker : m1 || By
      , x = Se(e.fallbackContext) ? e.fallbackContext : void 0
      , L = e
      , R = Se(L.__datetimeFormatters) ? L.__datetimeFormatters : new Map
      , q = Se(L.__numberFormatters) ? L.__numberFormatters : new Map
      , O = Se(L.__meta) ? L.__meta : {};
    of++;
    const S = {
        version: r,
        cid: of,
        locale: u,
        fallbackLocale: a,
        messages: s,
        modifiers: o,
        pluralRules: l,
        missing: f,
        missingWarn: p,
        fallbackWarn: h,
        fallbackFormat: d,
        unresolving: m,
        postTranslation: v,
        processor: w,
        warnHtmlMessage: A,
        escapeParameter: g,
        messageCompiler: b,
        messageResolver: y,
        localeFallbacker: E,
        fallbackContext: x,
        onWarn: t,
        __meta: O
    };
    return S.datetimeFormats = i,
    S.numberFormats = c,
    S.__datetimeFormatters = R,
    S.__numberFormatters = q,
    __INTLIFY_PROD_DEVTOOLS__ && Ny(S, r, O),
    S
}
function ml(e, t, r, u, n) {
    const {missing: a, onWarn: s} = e;
    if (a !== null) {
        const i = a(e, r, t, n);
        return ce(i) ? i : t
    } else
        return t
}
function jn(e, t, r) {
    const u = e;
    u.__localeChainCache = new Map,
    e.localeFallbacker(e, r, t)
}
function Wy(e, t) {
    return e === t ? !1 : e.split("-")[0] === t.split("-")[0]
}
function zy(e, t) {
    const r = t.indexOf(e);
    if (r === -1)
        return !1;
    for (let u = r + 1; u < t.length; u++)
        if (Wy(e, t[u]))
            return !0;
    return !1
}
function oo(e) {
    return r => Ky(r, e)
}
function Ky(e, t) {
    const r = t.b || t.body;
    if ((r.t || r.type) === 1) {
        const u = r
          , n = u.c || u.cases;
        return e.plural(n.reduce( (a, s) => [...a, cf(e, s)], []))
    } else
        return cf(e, r)
}
function cf(e, t) {
    const r = t.s || t.static;
    if (r)
        return e.type === "text" ? r : e.normalize([r]);
    {
        const u = (t.i || t.items).reduce( (n, a) => [...n, Xo(e, a)], []);
        return e.normalize(u)
    }
}
function Xo(e, t) {
    const r = t.t || t.type;
    switch (r) {
    case 3:
        {
            const u = t;
            return u.v || u.value
        }
    case 9:
        {
            const u = t;
            return u.v || u.value
        }
    case 4:
        {
            const u = t;
            return e.interpolate(e.named(u.k || u.key))
        }
    case 5:
        {
            const u = t;
            return e.interpolate(e.list(u.i != null ? u.i : u.index))
        }
    case 6:
        {
            const u = t
              , n = u.m || u.modifier;
            return e.linked(Xo(e, u.k || u.key), n ? Xo(e, n) : void 0, e.type)
        }
    case 7:
        {
            const u = t;
            return u.v || u.value
        }
    case 8:
        {
            const u = t;
            return u.v || u.value
        }
    default:
        throw new Error(`unhandled node type on format message part: ${r}`)
    }
}
const v1 = e => e;
let Yu = Object.create(null);
const _n = e => Se(e) && (e.t === 0 || e.type === 0) && ("b"in e || "body"in e);
function _1(e, t={}) {
    let r = !1;
    const u = t.onError || V_;
    return t.onError = n => {
        r = !0,
        u(n)
    }
    ,
    {
        ...dy(e, t),
        detectError: r
    }
}
const Yy = (e, t) => {
    if (!ce(e))
        throw ur(Gt.NOT_SUPPORT_NON_STRING_MESSAGE);
    {
        je(t.warnHtmlMessage) && t.warnHtmlMessage;
        const u = (t.onCacheKey || v1)(e)
          , n = Yu[u];
        if (n)
            return n;
        const {code: a, detectError: s} = _1(e, t)
          , i = new Function(`return ${a}`)();
        return s ? i : Yu[u] = i
    }
}
;
function Jy(e, t) {
    if (__INTLIFY_JIT_COMPILATION__ && !__INTLIFY_DROP_MESSAGE_COMPILER__ && ce(e)) {
        je(t.warnHtmlMessage) && t.warnHtmlMessage;
        const u = (t.onCacheKey || v1)(e)
          , n = Yu[u];
        if (n)
            return n;
        const {ast: a, detectError: s} = _1(e, {
            ...t,
            location: !1,
            jit: !0
        })
          , i = oo(a);
        return s ? i : Yu[u] = i
    } else {
        const r = e.cacheKey;
        if (r) {
            const u = Yu[r];
            return u || (Yu[r] = oo(e))
        } else
            return oo(e)
    }
}
const lf = () => ""
  , $t = e => Ge(e);
function ff(e, ...t) {
    const {fallbackFormat: r, postTranslation: u, unresolving: n, messageCompiler: a, fallbackLocale: s, messages: i} = e
      , [c,o] = Zo(...t)
      , l = je(o.missingWarn) ? o.missingWarn : e.missingWarn
      , f = je(o.fallbackWarn) ? o.fallbackWarn : e.fallbackWarn
      , p = je(o.escapeParameter) ? o.escapeParameter : e.escapeParameter
      , h = !!o.resolvedMessage
      , d = ce(o.default) || je(o.default) ? je(o.default) ? a ? c : () => c : o.default : r ? a ? c : () => c : ""
      , m = r || d !== ""
      , v = hl(e, o);
    p && Xy(o);
    let[w,A,g] = h ? [c, v, i[v] || {}] : y1(e, c, v, s, f, l)
      , b = w
      , y = c;
    if (!h && !(ce(b) || _n(b) || $t(b)) && m && (b = d,
    y = b),
    !h && (!(ce(b) || _n(b) || $t(b)) || !ce(A)))
        return n ? Ci : c;
    let E = !1;
    const x = () => {
        E = !0
    }
      , L = $t(b) ? b : E1(e, c, A, b, y, x);
    if (E)
        return b;
    const R = e6(e, A, g, o)
      , q = Sy(R)
      , O = Zy(e, L, q)
      , S = u ? u(O, c) : O;
    if (__INTLIFY_PROD_DEVTOOLS__) {
        const F = {
            timestamp: Date.now(),
            key: ce(c) ? c : $t(b) ? b.key : "",
            locale: A || ($t(b) ? b.locale : ""),
            format: ce(b) ? b : $t(b) ? b.source : "",
            message: S
        };
        F.meta = ft({}, e.__meta, Vy() || {}),
        Ry(F)
    }
    return S
}
function Xy(e) {
    Je(e.list) ? e.list = e.list.map(t => ce(t) ? K0(t) : t) : Se(e.named) && Object.keys(e.named).forEach(t => {
        ce(e.named[t]) && (e.named[t] = K0(e.named[t]))
    }
    )
}
function y1(e, t, r, u, n, a) {
    const {messages: s, onWarn: i, messageResolver: c, localeFallbacker: o} = e
      , l = o(e, u, r);
    let f = {}, p, h = null;
    const d = "translate";
    for (let m = 0; m < l.length && (p = l[m],
    f = s[p] || {},
    (h = c(f, t)) === null && (h = f[t]),
    !(ce(h) || _n(h) || $t(h))); m++)
        if (!zy(p, l)) {
            const v = ml(e, t, p, a, d);
            v !== t && (h = v)
        }
    return [h, p, f]
}
function E1(e, t, r, u, n, a) {
    const {messageCompiler: s, warnHtmlMessage: i} = e;
    if ($t(u)) {
        const o = u;
        return o.locale = o.locale || r,
        o.key = o.key || t,
        o
    }
    if (s == null) {
        const o = () => u;
        return o.locale = r,
        o.key = t,
        o
    }
    const c = s(u, Qy(e, r, n, u, i, a));
    return c.locale = r,
    c.key = t,
    c.source = u,
    c
}
function Zy(e, t, r) {
    return t(r)
}
function Zo(...e) {
    const [t,r,u] = e
      , n = {};
    if (!ce(t) && !nt(t) && !$t(t) && !_n(t))
        throw ur(Gt.INVALID_ARGUMENT);
    const a = nt(t) ? String(t) : ($t(t),
    t);
    return nt(r) ? n.plural = r : ce(r) ? n.default = r : Ce(r) && !Di(r) ? n.named = r : Je(r) && (n.list = r),
    nt(u) ? n.plural = u : ce(u) ? n.default = u : Ce(u) && ft(n, u),
    [a, n]
}
function Qy(e, t, r, u, n, a) {
    return {
        locale: t,
        key: r,
        warnHtmlMessage: n,
        onError: s => {
            throw a && a(s),
            s
        }
        ,
        onCacheKey: s => S_(t, r, s)
    }
}
function e6(e, t, r, u) {
    const {modifiers: n, pluralRules: a, messageResolver: s, fallbackLocale: i, fallbackWarn: c, missingWarn: o, fallbackContext: l} = e
      , p = {
        locale: t,
        modifiers: n,
        pluralRules: a,
        messages: h => {
            let d = s(r, h);
            if (d == null && l) {
                const [,,m] = y1(l, h, t, i, c, o);
                d = s(m, h)
            }
            if (ce(d) || _n(d)) {
                let m = !1;
                const w = E1(e, h, t, d, h, () => {
                    m = !0
                }
                );
                return m ? lf : w
            } else
                return $t(d) ? d : lf
        }
    };
    return e.processor && (p.processor = e.processor),
    u.list && (p.list = u.list),
    u.named && (p.named = u.named),
    nt(u.plural) && (p.pluralIndex = u.plural),
    p
}
function df(e, ...t) {
    const {datetimeFormats: r, unresolving: u, fallbackLocale: n, onWarn: a, localeFallbacker: s} = e
      , {__datetimeFormatters: i} = e
      , [c,o,l,f] = Qo(...t)
      , p = je(l.missingWarn) ? l.missingWarn : e.missingWarn;
    je(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn;
    const h = !!l.part
      , d = hl(e, l)
      , m = s(e, n, d);
    if (!ce(c) || c === "")
        return new Intl.DateTimeFormat(d,f).format(o);
    let v = {}, w, A = null;
    const g = "datetime format";
    for (let E = 0; E < m.length && (w = m[E],
    v = r[w] || {},
    A = v[c],
    !Ce(A)); E++)
        ml(e, c, w, p, g);
    if (!Ce(A) || !ce(w))
        return u ? Ci : c;
    let b = `${w}__${c}`;
    Di(f) || (b = `${b}__${JSON.stringify(f)}`);
    let y = i.get(b);
    return y || (y = new Intl.DateTimeFormat(w,ft({}, A, f)),
    i.set(b, y)),
    h ? y.formatToParts(o) : y.format(o)
}
const A1 = ["localeMatcher", "weekday", "era", "year", "month", "day", "hour", "minute", "second", "timeZoneName", "formatMatcher", "hour12", "timeZone", "dateStyle", "timeStyle", "calendar", "dayPeriod", "numberingSystem", "hourCycle", "fractionalSecondDigits"];
function Qo(...e) {
    const [t,r,u,n] = e
      , a = {};
    let s = {}, i;
    if (ce(t)) {
        const c = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
        if (!c)
            throw ur(Gt.INVALID_ISO_DATE_ARGUMENT);
        const o = c[3] ? c[3].trim().startsWith("T") ? `${c[1].trim()}${c[3].trim()}` : `${c[1].trim()}T${c[3].trim()}` : c[1].trim();
        i = new Date(o);
        try {
            i.toISOString()
        } catch {
            throw ur(Gt.INVALID_ISO_DATE_ARGUMENT)
        }
    } else if (N_(t)) {
        if (isNaN(t.getTime()))
            throw ur(Gt.INVALID_DATE_ARGUMENT);
        i = t
    } else if (nt(t))
        i = t;
    else
        throw ur(Gt.INVALID_ARGUMENT);
    return ce(r) ? a.key = r : Ce(r) && Object.keys(r).forEach(c => {
        A1.includes(c) ? s[c] = r[c] : a[c] = r[c]
    }
    ),
    ce(u) ? a.locale = u : Ce(u) && (s = u),
    Ce(n) && (s = n),
    [a.key || "", i, a, s]
}
function pf(e, t, r) {
    const u = e;
    for (const n in r) {
        const a = `${t}__${n}`;
        u.__datetimeFormatters.has(a) && u.__datetimeFormatters.delete(a)
    }
}
function hf(e, ...t) {
    const {numberFormats: r, unresolving: u, fallbackLocale: n, onWarn: a, localeFallbacker: s} = e
      , {__numberFormatters: i} = e
      , [c,o,l,f] = ec(...t)
      , p = je(l.missingWarn) ? l.missingWarn : e.missingWarn;
    je(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn;
    const h = !!l.part
      , d = hl(e, l)
      , m = s(e, n, d);
    if (!ce(c) || c === "")
        return new Intl.NumberFormat(d,f).format(o);
    let v = {}, w, A = null;
    const g = "number format";
    for (let E = 0; E < m.length && (w = m[E],
    v = r[w] || {},
    A = v[c],
    !Ce(A)); E++)
        ml(e, c, w, p, g);
    if (!Ce(A) || !ce(w))
        return u ? Ci : c;
    let b = `${w}__${c}`;
    Di(f) || (b = `${b}__${JSON.stringify(f)}`);
    let y = i.get(b);
    return y || (y = new Intl.NumberFormat(w,ft({}, A, f)),
    i.set(b, y)),
    h ? y.formatToParts(o) : y.format(o)
}
const D1 = ["localeMatcher", "style", "currency", "currencyDisplay", "currencySign", "useGrouping", "minimumIntegerDigits", "minimumFractionDigits", "maximumFractionDigits", "minimumSignificantDigits", "maximumSignificantDigits", "compactDisplay", "notation", "signDisplay", "unit", "unitDisplay", "roundingMode", "roundingPriority", "roundingIncrement", "trailingZeroDisplay"];
function ec(...e) {
    const [t,r,u,n] = e
      , a = {};
    let s = {};
    if (!nt(t))
        throw ur(Gt.INVALID_ARGUMENT);
    const i = t;
    return ce(r) ? a.key = r : Ce(r) && Object.keys(r).forEach(c => {
        D1.includes(c) ? s[c] = r[c] : a[c] = r[c]
    }
    ),
    ce(u) ? a.locale = u : Ce(u) && (s = u),
    Ce(n) && (s = n),
    [a.key || "", i, a, s]
}
function mf(e, t, r) {
    const u = e;
    for (const n in r) {
        const a = `${t}__${n}`;
        u.__numberFormatters.has(a) && u.__numberFormatters.delete(a)
    }
}
py();
/*!
  * vue-i18n v9.13.1
  * (c) 2024 kazuya kawaguchi
  * Released under the MIT License.
  */
const t6 = "9.13.1";
function r6() {
    typeof __INTLIFY_JIT_COMPILATION__ != "boolean" && (Ou().__INTLIFY_JIT_COMPILATION__ = !1),
    typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (Ou().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1),
    typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Ou().__INTLIFY_PROD_DEVTOOLS__ = !1)
}
const w1 = Fy.__EXTEND_POINT__
  , pr = wi(w1);
pr(),
pr(),
pr(),
pr(),
pr(),
pr(),
pr(),
pr(),
pr();
const C1 = Gt.__EXTEND_POINT__
  , vt = wi(C1)
  , qt = {
    UNEXPECTED_RETURN_TYPE: C1,
    INVALID_ARGUMENT: vt(),
    MUST_BE_CALL_SETUP_TOP: vt(),
    NOT_INSTALLED: vt(),
    NOT_AVAILABLE_IN_LEGACY_MODE: vt(),
    REQUIRED_VALUE: vt(),
    INVALID_VALUE: vt(),
    CANNOT_SETUP_VUE_DEVTOOLS_PLUGIN: vt(),
    NOT_INSTALLED_WITH_PROVIDE: vt(),
    UNEXPECTED_ERROR: vt(),
    NOT_COMPATIBLE_LEGACY_VUE_I18N: vt(),
    BRIDGE_SUPPORT_VUE_2_ONLY: vt(),
    MUST_DEFINE_I18N_OPTION_IN_ALLOW_COMPOSITION: vt(),
    NOT_AVAILABLE_COMPOSITION_IN_LEGACY: vt(),
    __EXTEND_POINT__: vt()
};
function zt(e, ...t) {
    return Pn(e, null, void 0)
}
const tc = cu("__translateVNode")
  , rc = cu("__datetimeParts")
  , uc = cu("__numberParts")
  , u6 = cu("__setPluralRules")
  , n6 = cu("__injectWithOption")
  , nc = cu("__dispose");
function Ea(e) {
    if (!Se(e))
        return e;
    for (const t in e)
        if (js(e, t))
            if (!t.includes("."))
                Se(e[t]) && Ea(e[t]);
            else {
                const r = t.split(".")
                  , u = r.length - 1;
                let n = e
                  , a = !1;
                for (let s = 0; s < u; s++) {
                    if (r[s]in n || (n[r[s]] = {}),
                    !Se(n[r[s]])) {
                        a = !0;
                        break
                    }
                    n = n[r[s]]
                }
                a || (n[r[u]] = e[t],
                delete e[t]),
                Se(n[r[u]]) && Ea(n[r[u]])
            }
    return e
}
function x1(e, t) {
    const {messages: r, __i18n: u, messageResolver: n, flatJson: a} = t
      , s = Ce(r) ? r : Je(u) ? {} : {
        [e]: {}
    };
    if (Je(u) && u.forEach(i => {
        if ("locale"in i && "resource"in i) {
            const {locale: c, resource: o} = i;
            c ? (s[c] = s[c] || {},
            Ds(o, s[c])) : Ds(o, s)
        } else
            ce(i) && Ds(JSON.parse(i), s)
    }
    ),
    n == null && a)
        for (const i in s)
            js(s, i) && Ea(s[i]);
    return s
}
function T1(e) {
    return e.type
}
function a6(e, t, r) {
    let u = Se(t.messages) ? t.messages : {};
    "__i18nGlobal"in r && (u = x1(e.locale.value, {
        messages: u,
        __i18n: r.__i18nGlobal
    }));
    const n = Object.keys(u);
    n.length && n.forEach(a => {
        e.mergeLocaleMessage(a, u[a])
    }
    );
    {
        if (Se(t.datetimeFormats)) {
            const a = Object.keys(t.datetimeFormats);
            a.length && a.forEach(s => {
                e.mergeDateTimeFormat(s, t.datetimeFormats[s])
            }
            )
        }
        if (Se(t.numberFormats)) {
            const a = Object.keys(t.numberFormats);
            a.length && a.forEach(s => {
                e.mergeNumberFormat(s, t.numberFormats[s])
            }
            )
        }
    }
}
function gf(e) {
    return oe(tu, null, e, 0)
}
const bf = "__INTLIFY_META__"
  , vf = () => []
  , s6 = () => !1;
let _f = 0;
function yf(e) {
    return (t, r, u, n) => e(r, u, dt() || void 0, n)
}
const i6 = () => {
    const e = dt();
    let t = null;
    return e && (t = T1(e)[bf]) ? {
        [bf]: t
    } : null
}
;
function O1(e={}, t) {
    const {__root: r, __injectWithOption: u} = e
      , n = r === void 0
      , a = e.flatJson
      , s = Ms ? le : oi
      , i = !!e.translateExistCompatible;
    let c = je(e.inheritLocale) ? e.inheritLocale : !0;
    const o = s(r && c ? r.locale.value : ce(e.locale) ? e.locale : Vs)
      , l = s(r && c ? r.fallbackLocale.value : ce(e.fallbackLocale) || Je(e.fallbackLocale) || Ce(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : o.value)
      , f = s(x1(o.value, e))
      , p = s(Ce(e.datetimeFormats) ? e.datetimeFormats : {
        [o.value]: {}
    })
      , h = s(Ce(e.numberFormats) ? e.numberFormats : {
        [o.value]: {}
    });
    let d = r ? r.missingWarn : je(e.missingWarn) || qs(e.missingWarn) ? e.missingWarn : !0
      , m = r ? r.fallbackWarn : je(e.fallbackWarn) || qs(e.fallbackWarn) ? e.fallbackWarn : !0
      , v = r ? r.fallbackRoot : je(e.fallbackRoot) ? e.fallbackRoot : !0
      , w = !!e.fallbackFormat
      , A = Ge(e.missing) ? e.missing : null
      , g = Ge(e.missing) ? yf(e.missing) : null
      , b = Ge(e.postTranslation) ? e.postTranslation : null
      , y = r ? r.warnHtmlMessage : je(e.warnHtmlMessage) ? e.warnHtmlMessage : !0
      , E = !!e.escapeParameter;
    const x = r ? r.modifiers : Ce(e.modifiers) ? e.modifiers : {};
    let L = e.pluralRules || r && r.pluralRules, R;
    R = ( () => {
        n && sf(null);
        const P = {
            version: t6,
            locale: o.value,
            fallbackLocale: l.value,
            messages: f.value,
            modifiers: x,
            pluralRules: L,
            missing: g === null ? void 0 : g,
            missingWarn: d,
            fallbackWarn: m,
            fallbackFormat: w,
            unresolving: !0,
            postTranslation: b === null ? void 0 : b,
            warnHtmlMessage: y,
            escapeParameter: E,
            messageResolver: e.messageResolver,
            messageCompiler: e.messageCompiler,
            __meta: {
                framework: "vue"
            }
        };
        P.datetimeFormats = p.value,
        P.numberFormats = h.value,
        P.__datetimeFormatters = Ce(R) ? R.__datetimeFormatters : void 0,
        P.__numberFormatters = Ce(R) ? R.__numberFormatters : void 0;
        const M = Gy(P);
        return n && sf(M),
        M
    }
    )(),
    jn(R, o.value, l.value);
    function O() {
        return [o.value, l.value, f.value, p.value, h.value]
    }
    const S = ne({
        get: () => o.value,
        set: P => {
            o.value = P,
            R.locale = o.value
        }
    })
      , F = ne({
        get: () => l.value,
        set: P => {
            l.value = P,
            R.fallbackLocale = l.value,
            jn(R, o.value, P)
        }
    })
      , W = ne( () => f.value)
      , z = ne( () => p.value)
      , K = ne( () => h.value);
    function ae() {
        return Ge(b) ? b : null
    }
    function X(P) {
        b = P,
        R.postTranslation = P
    }
    function Q() {
        return A
    }
    function ue(P) {
        P !== null && (g = yf(P)),
        A = P,
        R.missing = g
    }
    const fe = (P, M, pe, he, Fe, ot) => {
        O();
        let Ct;
        try {
            __INTLIFY_PROD_DEVTOOLS__,
            n || (R.fallbackContext = r ? Hy() : void 0),
            Ct = P(R)
        } finally {
            __INTLIFY_PROD_DEVTOOLS__,
            n || (R.fallbackContext = void 0)
        }
        if (pe !== "translate exists" && nt(Ct) && Ct === Ci || pe === "translate exists" && !Ct) {
            const [Ja,ju] = M();
            return r && v ? he(r) : Fe(Ja)
        } else {
            if (ot(Ct))
                return Ct;
            throw zt(qt.UNEXPECTED_RETURN_TYPE)
        }
    }
    ;
    function be(...P) {
        return fe(M => Reflect.apply(ff, null, [M, ...P]), () => Zo(...P), "translate", M => Reflect.apply(M.t, M, [...P]), M => M, M => ce(M))
    }
    function Ve(...P) {
        const [M,pe,he] = P;
        if (he && !Se(he))
            throw zt(qt.INVALID_ARGUMENT);
        return be(M, pe, ft({
            resolvedMessage: !0
        }, he || {}))
    }
    function He(...P) {
        return fe(M => Reflect.apply(df, null, [M, ...P]), () => Qo(...P), "datetime format", M => Reflect.apply(M.d, M, [...P]), () => uf, M => ce(M))
    }
    function it(...P) {
        return fe(M => Reflect.apply(hf, null, [M, ...P]), () => ec(...P), "number format", M => Reflect.apply(M.n, M, [...P]), () => uf, M => ce(M))
    }
    function _e(P) {
        return P.map(M => ce(M) || nt(M) || je(M) ? gf(String(M)) : M)
    }
    const re = {
        normalize: _e,
        interpolate: P => P,
        type: "vnode"
    };
    function Z(...P) {
        return fe(M => {
            let pe;
            const he = M;
            try {
                he.processor = re,
                pe = Reflect.apply(ff, null, [he, ...P])
            } finally {
                he.processor = null
            }
            return pe
        }
        , () => Zo(...P), "translate", M => M[tc](...P), M => [gf(M)], M => Je(M))
    }
    function se(...P) {
        return fe(M => Reflect.apply(hf, null, [M, ...P]), () => ec(...P), "number format", M => M[uc](...P), vf, M => ce(M) || Je(M))
    }
    function ye(...P) {
        return fe(M => Reflect.apply(df, null, [M, ...P]), () => Qo(...P), "datetime format", M => M[rc](...P), vf, M => ce(M) || Je(M))
    }
    function xe(P) {
        L = P,
        R.pluralRules = L
    }
    function C(P, M) {
        return fe( () => {
            if (!P)
                return !1;
            const pe = ce(M) ? M : o.value
              , he = V(pe)
              , Fe = R.messageResolver(he, P);
            return i ? Fe != null : _n(Fe) || $t(Fe) || ce(Fe)
        }
        , () => [P], "translate exists", pe => Reflect.apply(pe.te, pe, [P, M]), s6, pe => je(pe))
    }
    function T(P) {
        let M = null;
        const pe = d1(R, l.value, o.value);
        for (let he = 0; he < pe.length; he++) {
            const Fe = f.value[pe[he]] || {}
              , ot = R.messageResolver(Fe, P);
            if (ot != null) {
                M = ot;
                break
            }
        }
        return M
    }
    function B(P) {
        const M = T(P);
        return M ?? (r ? r.tm(P) || {} : {})
    }
    function V(P) {
        return f.value[P] || {}
    }
    function j(P, M) {
        if (a) {
            const pe = {
                [P]: M
            };
            for (const he in pe)
                js(pe, he) && Ea(pe[he]);
            M = pe[P]
        }
        f.value[P] = M,
        R.messages = f.value
    }
    function J(P, M) {
        f.value[P] = f.value[P] || {};
        const pe = {
            [P]: M
        };
        if (a)
            for (const he in pe)
                js(pe, he) && Ea(pe[he]);
        M = pe[P],
        Ds(M, f.value[P]),
        R.messages = f.value
    }
    function ee(P) {
        return p.value[P] || {}
    }
    function _(P, M) {
        p.value[P] = M,
        R.datetimeFormats = p.value,
        pf(R, P, M)
    }
    function D(P, M) {
        p.value[P] = ft(p.value[P] || {}, M),
        R.datetimeFormats = p.value,
        pf(R, P, M)
    }
    function N(P) {
        return h.value[P] || {}
    }
    function U(P, M) {
        h.value[P] = M,
        R.numberFormats = h.value,
        mf(R, P, M)
    }
    function te(P, M) {
        h.value[P] = ft(h.value[P] || {}, M),
        R.numberFormats = h.value,
        mf(R, P, M)
    }
    _f++,
    r && Ms && (at(r.locale, P => {
        c && (o.value = P,
        R.locale = P,
        jn(R, o.value, l.value))
    }
    ),
    at(r.fallbackLocale, P => {
        c && (l.value = P,
        R.fallbackLocale = P,
        jn(R, o.value, l.value))
    }
    ));
    const G = {
        id: _f,
        locale: S,
        fallbackLocale: F,
        get inheritLocale() {
            return c
        },
        set inheritLocale(P) {
            c = P,
            P && r && (o.value = r.locale.value,
            l.value = r.fallbackLocale.value,
            jn(R, o.value, l.value))
        },
        get availableLocales() {
            return Object.keys(f.value).sort()
        },
        messages: W,
        get modifiers() {
            return x
        },
        get pluralRules() {
            return L || {}
        },
        get isGlobal() {
            return n
        },
        get missingWarn() {
            return d
        },
        set missingWarn(P) {
            d = P,
            R.missingWarn = d
        },
        get fallbackWarn() {
            return m
        },
        set fallbackWarn(P) {
            m = P,
            R.fallbackWarn = m
        },
        get fallbackRoot() {
            return v
        },
        set fallbackRoot(P) {
            v = P
        },
        get fallbackFormat() {
            return w
        },
        set fallbackFormat(P) {
            w = P,
            R.fallbackFormat = w
        },
        get warnHtmlMessage() {
            return y
        },
        set warnHtmlMessage(P) {
            y = P,
            R.warnHtmlMessage = P
        },
        get escapeParameter() {
            return E
        },
        set escapeParameter(P) {
            E = P,
            R.escapeParameter = P
        },
        t: be,
        getLocaleMessage: V,
        setLocaleMessage: j,
        mergeLocaleMessage: J,
        getPostTranslationHandler: ae,
        setPostTranslationHandler: X,
        getMissingHandler: Q,
        setMissingHandler: ue,
        [u6]: xe
    };
    return G.datetimeFormats = z,
    G.numberFormats = K,
    G.rt = Ve,
    G.te = C,
    G.tm = B,
    G.d = He,
    G.n = it,
    G.getDateTimeFormat = ee,
    G.setDateTimeFormat = _,
    G.mergeDateTimeFormat = D,
    G.getNumberFormat = N,
    G.setNumberFormat = U,
    G.mergeNumberFormat = te,
    G[n6] = u,
    G[tc] = Z,
    G[rc] = ye,
    G[uc] = se,
    G
}
const gl = {
    tag: {
        type: [String, Object]
    },
    locale: {
        type: String
    },
    scope: {
        type: String,
        validator: e => e === "parent" || e === "global",
        default: "parent"
    },
    i18n: {
        type: Object
    }
};
function o6({slots: e}, t) {
    return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce( (u, n) => [...u, ...n.type === Re ? n.children : [n]], []) : t.reduce( (r, u) => {
        const n = e[u];
        return n && (r[u] = n()),
        r
    }
    , {})
}
function S1(e) {
    return Re
}
const c6 = Me({
    name: "i18n-t",
    props: ft({
        keypath: {
            type: String,
            required: !0
        },
        plural: {
            type: [Number, String],
            validator: e => nt(e) || !isNaN(e)
        }
    }, gl),
    setup(e, t) {
        const {slots: r, attrs: u} = t
          , n = e.i18n || Nr({
            useScope: e.scope,
            __useComponent: !0
        });
        return () => {
            const a = Object.keys(r).filter(f => f !== "_")
              , s = {};
            e.locale && (s.locale = e.locale),
            e.plural !== void 0 && (s.plural = ce(e.plural) ? +e.plural : e.plural);
            const i = o6(t, a)
              , c = n[tc](e.keypath, i, s)
              , o = ft({}, u)
              , l = ce(e.tag) || Se(e.tag) ? e.tag : S1();
            return Ln(l, o, c)
        }
    }
})
  , Ef = c6;
function l6(e) {
    return Je(e) && !ce(e[0])
}
function L1(e, t, r, u) {
    const {slots: n, attrs: a} = t;
    return () => {
        const s = {
            part: !0
        };
        let i = {};
        e.locale && (s.locale = e.locale),
        ce(e.format) ? s.key = e.format : Se(e.format) && (ce(e.format.key) && (s.key = e.format.key),
        i = Object.keys(e.format).reduce( (p, h) => r.includes(h) ? ft({}, p, {
            [h]: e.format[h]
        }) : p, {}));
        const c = u(e.value, s, i);
        let o = [s.key];
        Je(c) ? o = c.map( (p, h) => {
            const d = n[p.type]
              , m = d ? d({
                [p.type]: p.value,
                index: h,
                parts: c
            }) : [p.value];
            return l6(m) && (m[0].key = `${p.type}-${h}`),
            m
        }
        ) : ce(c) && (o = [c]);
        const l = ft({}, a)
          , f = ce(e.tag) || Se(e.tag) ? e.tag : S1();
        return Ln(f, l, o)
    }
}
const f6 = Me({
    name: "i18n-n",
    props: ft({
        value: {
            type: Number,
            required: !0
        },
        format: {
            type: [String, Object]
        }
    }, gl),
    setup(e, t) {
        const r = e.i18n || Nr({
            useScope: e.scope,
            __useComponent: !0
        });
        return L1(e, t, D1, (...u) => r[uc](...u))
    }
})
  , Af = f6
  , d6 = Me({
    name: "i18n-d",
    props: ft({
        value: {
            type: [Number, Date],
            required: !0
        },
        format: {
            type: [String, Object]
        }
    }, gl),
    setup(e, t) {
        const r = e.i18n || Nr({
            useScope: e.scope,
            __useComponent: !0
        });
        return L1(e, t, A1, (...u) => r[rc](...u))
    }
})
  , Df = d6;
function p6(e, t) {
    const r = e;
    if (e.mode === "composition")
        return r.__getInstance(t) || e.global;
    {
        const u = r.__getInstance(t);
        return u != null ? u.__composer : e.global.__composer
    }
}
function h6(e) {
    const t = s => {
        const {instance: i, modifiers: c, value: o} = s;
        if (!i || !i.$)
            throw zt(qt.UNEXPECTED_ERROR);
        const l = p6(e, i.$)
          , f = wf(o);
        return [Reflect.apply(l.t, l, [...Cf(f)]), l]
    }
    ;
    return {
        created: (s, i) => {
            const [c,o] = t(i);
            Ms && e.global === o && (s.__i18nWatcher = at(o.locale, () => {
                i.instance && i.instance.$forceUpdate()
            }
            )),
            s.__composer = o,
            s.textContent = c
        }
        ,
        unmounted: s => {
            Ms && s.__i18nWatcher && (s.__i18nWatcher(),
            s.__i18nWatcher = void 0,
            delete s.__i18nWatcher),
            s.__composer && (s.__composer = void 0,
            delete s.__composer)
        }
        ,
        beforeUpdate: (s, {value: i}) => {
            if (s.__composer) {
                const c = s.__composer
                  , o = wf(i);
                s.textContent = Reflect.apply(c.t, c, [...Cf(o)])
            }
        }
        ,
        getSSRProps: s => {
            const [i] = t(s);
            return {
                textContent: i
            }
        }
    }
}
function wf(e) {
    if (ce(e))
        return {
            path: e
        };
    if (Ce(e)) {
        if (!("path"in e))
            throw zt(qt.REQUIRED_VALUE, "path");
        return e
    } else
        throw zt(qt.INVALID_VALUE)
}
function Cf(e) {
    const {path: t, locale: r, args: u, choice: n, plural: a} = e
      , s = {}
      , i = u || {};
    return ce(r) && (s.locale = r),
    nt(n) && (s.plural = n),
    nt(a) && (s.plural = a),
    [t, i, s]
}
function m6(e, t, ...r) {
    const u = Ce(r[0]) ? r[0] : {}
      , n = !!u.useI18nComponentName;
    (je(u.globalInstall) ? u.globalInstall : !0) && ([n ? "i18n" : Ef.name, "I18nT"].forEach(s => e.component(s, Ef)),
    [Af.name, "I18nN"].forEach(s => e.component(s, Af)),
    [Df.name, "I18nD"].forEach(s => e.component(s, Df))),
    e.directive("t", h6(t))
}
const g6 = cu("global-vue-i18n");
function b6(e={}, t) {
    const r = je(e.globalInjection) ? e.globalInjection : !0
      , u = !0
      , n = new Map
      , [a,s] = v6(e)
      , i = cu("");
    function c(f) {
        return n.get(f) || null
    }
    function o(f, p) {
        n.set(f, p)
    }
    function l(f) {
        n.delete(f)
    }
    {
        const f = {
            get mode() {
                return "composition"
            },
            get allowComposition() {
                return u
            },
            async install(p, ...h) {
                if (p.__VUE_I18N_SYMBOL__ = i,
                p.provide(p.__VUE_I18N_SYMBOL__, f),
                Ce(h[0])) {
                    const v = h[0];
                    f.__composerExtend = v.__composerExtend,
                    f.__vueI18nExtend = v.__vueI18nExtend
                }
                let d = null;
                r && (d = x6(p, f.global)),
                m6(p, f, ...h);
                const m = p.unmount;
                p.unmount = () => {
                    d && d(),
                    f.dispose(),
                    m()
                }
            },
            get global() {
                return s
            },
            dispose() {
                a.stop()
            },
            __instances: n,
            __getInstance: c,
            __setInstance: o,
            __deleteInstance: l
        };
        return f
    }
}
function Nr(e={}) {
    const t = dt();
    if (t == null)
        throw zt(qt.MUST_BE_CALL_SETUP_TOP);
    if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__)
        throw zt(qt.NOT_INSTALLED);
    const r = _6(t)
      , u = E6(r)
      , n = T1(t)
      , a = y6(e, n);
    if (a === "global")
        return a6(u, e, n),
        u;
    if (a === "parent") {
        let c = A6(r, t, e.__useComponent);
        return c == null && (c = u),
        c
    }
    const s = r;
    let i = s.__getInstance(t);
    if (i == null) {
        const c = ft({}, e);
        "__i18n"in n && (c.__i18n = n.__i18n),
        u && (c.__root = u),
        i = O1(c),
        s.__composerExtend && (i[nc] = s.__composerExtend(i)),
        w6(s, t, i),
        s.__setInstance(t, i)
    }
    return i
}
function v6(e, t, r) {
    const u = ui();
    {
        const n = u.run( () => O1(e));
        if (n == null)
            throw zt(qt.UNEXPECTED_ERROR);
        return [u, n]
    }
}
function _6(e) {
    {
        const t = ze(e.isCE ? g6 : e.appContext.app.__VUE_I18N_SYMBOL__);
        if (!t)
            throw zt(e.isCE ? qt.NOT_INSTALLED_WITH_PROVIDE : qt.UNEXPECTED_ERROR);
        return t
    }
}
function y6(e, t) {
    return Di(e) ? "__i18n"in t ? "local" : "global" : e.useScope ? e.useScope : "local"
}
function E6(e) {
    return e.mode === "composition" ? e.global : e.global.__composer
}
function A6(e, t, r=!1) {
    let u = null;
    const n = t.root;
    let a = D6(t, r);
    for (; a != null; ) {
        const s = e;
        if (e.mode === "composition" && (u = s.__getInstance(a)),
        u != null || n === a)
            break;
        a = a.parent
    }
    return u
}
function D6(e, t=!1) {
    return e == null ? null : t && e.vnode.ctx || e.parent
}
function w6(e, t, r) {
    jt( () => {}
    , t),
    ku( () => {
        const u = r;
        e.__deleteInstance(t);
        const n = u[nc];
        n && (n(),
        delete u[nc])
    }
    , t)
}
const C6 = ["locale", "fallbackLocale", "availableLocales"]
  , xf = ["t", "rt", "d", "n", "tm", "te"];
function x6(e, t) {
    const r = Object.create(null);
    return C6.forEach(n => {
        const a = Object.getOwnPropertyDescriptor(t, n);
        if (!a)
            throw zt(qt.UNEXPECTED_ERROR);
        const s = Be(a.value) ? {
            get() {
                return a.value.value
            },
            set(i) {
                a.value.value = i
            }
        } : {
            get() {
                return a.get && a.get()
            }
        };
        Object.defineProperty(r, n, s)
    }
    ),
    e.config.globalProperties.$i18n = r,
    xf.forEach(n => {
        const a = Object.getOwnPropertyDescriptor(t, n);
        if (!a || !a.value)
            throw zt(qt.UNEXPECTED_ERROR);
        Object.defineProperty(e.config.globalProperties, `$${n}`, a)
    }
    ),
    () => {
        delete e.config.globalProperties.$i18n,
        xf.forEach(n => {
            delete e.config.globalProperties[`$${n}`]
        }
        )
    }
}
r6();
__INTLIFY_JIT_COMPILATION__ ? af(Jy) : af(Yy);
qy(Ey);
jy(d1);
if (__INTLIFY_PROD_DEVTOOLS__) {
    const e = Ou();
    e.__INTLIFY__ = !0,
    Ly(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__)
}
const Fn = [{
    locale: "en",
    name: "English",
    default: !0,
    lcid: "en_US",
    code: "en"
}, {
    locale: "ar",
    name: "Arabic",
    lcid: "ar_SA",
    code: "ar"
}, {
    locale: "bn",
    name: "Bengali",
    lcid: "bn_BN",
    code: "bn"
}, {
    locale: "de",
    name: "German",
    lcid: "de_DE",
    code: "de"
}, {
    locale: "es",
    name: "Spanish",
    lcid: "es_ES",
    code: "es"
}, {
    locale: "fa",
    name: "Farsi",
    lcid: "fa_FA",
    code: "fa"
}, {
    locale: "fr",
    name: "French",
    lcid: "fr_FR",
    code: "fr"
}, {
    locale: "hi",
    name: "Hindi",
    lcid: "hi_HI",
    code: "hi"
}, {
    locale: "it",
    name: "Italian",
    lcid: "it_IT",
    code: "it"
}, {
    locale: "ja",
    name: "Japanese",
    lcid: "ja_JA",
    code: "ja"
}, {
    locale: "ko",
    name: "Korean",
    lcid: "ko_KO",
    code: "ko"
}, {
    locale: "ms",
    name: "Malay",
    lcid: "ms_MY",
    code: "ms"
}, {
    locale: "pt",
    name: "Portuguese",
    lcid: "pt_PT",
    code: "pt"
}, {
    locale: "ru",
    name: "Russian",
    lcid: "ru_RU",
    code: "ru"
}, {
    locale: "tr",
    name: "Turkish",
    lcid: "tr_TR",
    code: "tr"
}, {
    locale: "ur",
    name: "Urdu",
    lcid: "ur_UR",
    code: "ur"
}, {
    locale: "vi",
    name: "Vietnamese",
    lcid: "vi_VI",
    code: "vi"
}, {
    locale: "zh_hans",
    name: "Chinese",
    lcid: "zh_HANS",
    code: "zh-hans"
}]
  , Su = Fn.map(e => e.locale)
  , co = Fn.find(e => e.default)
  , Hs = co == null ? void 0 : co.locale;
function Tf(e="", t) {
    const [r,u] = e.split("/");
    if (Su.includes(u))
        return u;
    if (t) {
        if (t.headers["accept-language"] !== "*") {
            let n = t.headers["accept-language"];
            if (!n)
                return Hs;
            if (n = n.split("-")[0],
            Su.includes(n))
                return n
        }
    } else if (typeof navigator < "u") {
        let n = navigator == null ? void 0 : navigator.language.slice(0, 2);
        if (Su.includes(n))
            return n
    }
    return Hs
}
const T6 = {
    short: {
        year: "numeric",
        month: "short",
        day: "numeric"
    },
    medium: {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric"
    },
    long: {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "long",
        hour: "numeric",
        minute: "numeric"
    },
    month: {
        month: "long"
    }
}
  , O6 = Object.freeze({
    ...Su.reduce( (e, t) => ({
        ...e,
        [t]: T6
    }), {})
})
  , S6 = {
    USD: {
        style: "currency",
        currency: "USD"
    },
    EUR: {
        style: "currency",
        currency: "EUR"
    },
    JPY: {
        style: "currency",
        currency: "JPY"
    },
    CAD: {
        style: "currency",
        currency: "CAD"
    },
    AUD: {
        style: "currency",
        currency: "AUD"
    },
    SGD: {
        style: "currency",
        currency: "SGD"
    },
    GBP: {
        style: "currency",
        currency: "GBP"
    },
    decimal: {
        style: "decimal"
    }
}
  , L6 = Object.freeze({
    ...Su.reduce( (e, t) => ({
        ...e,
        [t]: S6
    }), {})
})
  , N6 = Object.assign({
    "./translations/ar.json": () => Ie( () => import("./ar-f075d087.js"), []),
    "./translations/bn.json": () => Ie( () => import("./bn-bbfc3426.js"), []),
    "./translations/de.json": () => Ie( () => import("./de-6a2864df.js"), []),
    "./translations/en.json": () => Ie( () => import("./en-b22c1556.js"), []),
    "./translations/es.json": () => Ie( () => import("./es-bb67cc02.js"), []),
    "./translations/fa.json": () => Ie( () => import("./fa-287f9bdb.js"), []),
    "./translations/fr.json": () => Ie( () => import("./fr-bcb5ca10.js"), []),
    "./translations/hi.json": () => Ie( () => import("./hi-0e96dda1.js"), []),
    "./translations/it.json": () => Ie( () => import("./it-a12271ca.js"), []),
    "./translations/ja.json": () => Ie( () => import("./ja-7b629665.js"), []),
    "./translations/ko.json": () => Ie( () => import("./ko-41d67504.js"), []),
    "./translations/ms.json": () => Ie( () => import("./ms-44b47d4c.js"), []),
    "./translations/pt.json": () => Ie( () => import("./pt-cd06a108.js"), []),
    "./translations/ru.json": () => Ie( () => import("./ru-0d9e0d0b.js"), []),
    "./translations/tr.json": () => Ie( () => import("./tr-99684ed3.js"), []),
    "./translations/ur.json": () => Ie( () => import("./ur-1f4a945d.js"), []),
    "./translations/vi.json": () => Ie( () => import("./vi-9fcd1046.js"), []),
    "./translations/zh_hans.json": () => Ie( () => import("./zh_hans-1d804cf5.js"), [])
});
function R6(e) {
    const [,t] = Object.entries(N6).find( ([r]) => r.includes(`/${e}.`)) || [];
    return t && t()
}
async function P6(e, t="") {
    t = Su.includes(t) ? t : Hs;
    const r = await R6(t)
      , u = b6({
        legacy: !1,
        locale: t,
        fallbackLocale: Hs,
        messages: {
            [t]: (r == null ? void 0 : r.default) || r
        },
        datetimeFormats: O6,
        numberFormats: L6
    });
    return e.use(u),
    u
}
const N1 = Symbol()
  , qa = "https://api.veriftools.com"
  , Of = `${qa}/api/frontend/`
  , F6 = e => {
    var t;
    return (t = Fn.find(r => r.locale === e.value)) == null ? void 0 : t.code
}
;
function B6(e, t, r) {
    const u = Jo.create({
        baseURL: Of
    });
    async function n() {
        try {
            const i = await (r == null ? void 0 : r("refresh_token"))
              , {data: c} = await Jo.post(`${Of}token/refresh/`, {
                g_recaptcha_response: i,
                refresh: e.refresh_token
            });
            e.access_token = c.access
        } catch (i) {
            throw i
        }
    }
    async function a() {
        try {
            return r ? await r("refresh_token") : void 0
        } catch (i) {
            throw console.error("Failed to refresh reCAPTCHA token:", i),
            i
        }
    }
    async function s(i) {
        try {
            return await n(),
            await u.request(i.config)
        } catch {
            throw e.access_token = "",
            e.refresh_token = "",
            e.user = void 0,
            i
        }
    }
    return u.interceptors.request.use(async i => {
        e.isLoggedIn && (i.headers.Authorization = `Bearer ${e.access_token}`),
        i.method === "get" && (i.params = {
            ...i.params || {},
            t: new Date().getTime()
        });
        const c = F6(t);
        return i.headers["Accept-Language"] = c,
        i
    }
    ),
    u.interceptors.response.use(i => {
        var c;
        return ((c = i.data) == null ? void 0 : c.success) === !1 ? Promise.reject(i.data.error) : Promise.resolve(i)
    }
    , async i => {
        var c, o, l;
        if (i.request && i.request.status === 500)
            return console.error("Server error", i),
            Promise.reject(i);
        if (i.request && i.request.status === 401 && ((c = i.response.data) == null ? void 0 : c.code) === "token_not_valid")
            return await s(i);
        if (i.request && ((l = (o = i.response) == null ? void 0 : o.data) == null ? void 0 : l.code) === "recaptcha_expired")
            try {
                const f = await a();
                if (f) {
                    const p = i.config;
                    if (p.data) {
                        const h = JSON.parse(p.data);
                        h.g_recaptcha_response = f,
                        p.data = JSON.stringify(h)
                    }
                    return await u.request(p)
                }
            } catch (f) {
                console.error("Failed to refresh reCAPTCHA token:", f)
            }
        return Promise.reject(i)
    }
    ),
    u
}
function R1() {
    const e = ze(N1);
    if (!e)
        throw new Error("Api not properly injected in app");
    return e
}
const k6 = ({app: e, isClient: t}) => {
    t ? e.use(pv, {
        loading: "/gif/loader.gif"
    }) : e.directive("lazy", (r, u) => {}
    ),
    e.directive("img", (r, u) => {
        if (u.value) {
            if (typeof u.value == "string" && u.value.startsWith("data:"))
                r.setAttribute("src", u.value);
            else if (r.tagName === "IMG" || r.tagName === "IFRAME") {
                const n = u.value.startsWith("http") ? u.value : `${qa}/media/${u.value}`;
                r.setAttribute("src", n)
            }
        }
    }
    )
}
  , I6 = Object.freeze(Object.defineProperty({
    __proto__: null,
    install: k6
}, Symbol.toStringTag, {
    value: "Module"
}));
/*! maska v2.1.11 | (c) Alexander Shabunevich | Released under the MIT license */
var $6 = Object.defineProperty
  , M6 = (e, t, r) => t in e ? $6(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: r
}) : e[t] = r
  , na = (e, t, r) => (M6(e, typeof t != "symbol" ? t + "" : t, r),
r);
const Sf = {
    "#": {
        pattern: /[0-9]/
    },
    "@": {
        pattern: /[a-zA-Z]/
    },
    "*": {
        pattern: /[a-zA-Z0-9]/
    }
};
class Lf {
    constructor(t={}) {
        na(this, "opts", {}),
        na(this, "memo", new Map);
        const r = {
            ...t
        };
        if (r.tokens != null) {
            r.tokens = r.tokensReplace ? {
                ...r.tokens
            } : {
                ...Sf,
                ...r.tokens
            };
            for (const u of Object.values(r.tokens))
                typeof u.pattern == "string" && (u.pattern = new RegExp(u.pattern))
        } else
            r.tokens = Sf;
        Array.isArray(r.mask) && (r.mask.length > 1 ? r.mask = [...r.mask].sort( (u, n) => u.length - n.length) : r.mask = r.mask[0] ?? ""),
        r.mask === "" && (r.mask = null),
        this.opts = r
    }
    masked(t) {
        return this.process(t, this.findMask(t))
    }
    unmasked(t) {
        return this.process(t, this.findMask(t), !1)
    }
    isEager() {
        return this.opts.eager === !0
    }
    isReversed() {
        return this.opts.reversed === !0
    }
    completed(t) {
        const r = this.findMask(t);
        if (this.opts.mask == null || r == null)
            return !1;
        const u = this.process(t, r).length;
        return typeof this.opts.mask == "string" ? u >= this.opts.mask.length : typeof this.opts.mask == "function" ? u >= r.length : this.opts.mask.filter(n => u >= n.length).length === this.opts.mask.length
    }
    findMask(t) {
        const r = this.opts.mask;
        if (r == null)
            return null;
        if (typeof r == "string")
            return r;
        if (typeof r == "function")
            return r(t);
        const u = this.process(t, r.slice(-1).pop() ?? "", !1);
        return r.find(n => this.process(t, n, !1).length >= u.length) ?? ""
    }
    escapeMask(t) {
        const r = []
          , u = [];
        return t.split("").forEach( (n, a) => {
            n === "!" && t[a - 1] !== "!" ? u.push(a - u.length) : r.push(n)
        }
        ),
        {
            mask: r.join(""),
            escaped: u
        }
    }
    process(t, r, u=!0) {
        if (r == null)
            return t;
        const n = `value=${t},mask=${r},masked=${u ? 1 : 0}`;
        if (this.memo.has(n))
            return this.memo.get(n);
        const {mask: a, escaped: s} = this.escapeMask(r)
          , i = []
          , c = this.opts.tokens != null ? this.opts.tokens : {}
          , o = this.isReversed() ? -1 : 1
          , l = this.isReversed() ? "unshift" : "push"
          , f = this.isReversed() ? 0 : a.length - 1
          , p = this.isReversed() ? () => v > -1 && w > -1 : () => v < a.length && w < t.length
          , h = g => !this.isReversed() && g <= f || this.isReversed() && g >= f;
        let d, m = -1, v = this.isReversed() ? a.length - 1 : 0, w = this.isReversed() ? t.length - 1 : 0, A = !1;
        for (; p(); ) {
            const g = a.charAt(v)
              , b = c[g]
              , y = (b == null ? void 0 : b.transform) != null ? b.transform(t.charAt(w)) : t.charAt(w);
            if (!s.includes(v) && b != null ? (y.match(b.pattern) != null ? (i[l](y),
            b.repeated ? (m === -1 ? m = v : v === f && v !== m && (v = m - o),
            f === m && (v -= o)) : b.multiple && (A = !0,
            v -= o),
            v += o) : b.multiple ? A && (v += o,
            w -= o,
            A = !1) : y === d ? d = void 0 : b.optional && (v += o,
            w -= o),
            w += o) : (u && !this.isEager() && i[l](g),
            y === g && !this.isEager() ? w += o : d = g,
            this.isEager() || (v += o)),
            this.isEager())
                for (; h(v) && (c[a.charAt(v)] == null || s.includes(v)); )
                    u ? i[l](a.charAt(v)) : a.charAt(v) === t.charAt(w) && (w += o),
                    v += o
        }
        return this.memo.set(n, i.join("")),
        this.memo.get(n)
    }
}
const P1 = e => JSON.parse(e.replaceAll("'", '"'))
  , Nf = (e, t={}) => {
    const r = {
        ...t
    };
    return e.dataset.maska != null && e.dataset.maska !== "" && (r.mask = q6(e.dataset.maska)),
    e.dataset.maskaEager != null && (r.eager = lo(e.dataset.maskaEager)),
    e.dataset.maskaReversed != null && (r.reversed = lo(e.dataset.maskaReversed)),
    e.dataset.maskaTokensReplace != null && (r.tokensReplace = lo(e.dataset.maskaTokensReplace)),
    e.dataset.maskaTokens != null && (r.tokens = j6(e.dataset.maskaTokens)),
    r
}
  , lo = e => e !== "" ? !!JSON.parse(e) : !0
  , q6 = e => e.startsWith("[") && e.endsWith("]") ? P1(e) : e
  , j6 = e => {
    if (e.startsWith("{") && e.endsWith("}"))
        return P1(e);
    const t = {};
    return e.split("|").forEach(r => {
        const u = r.split(":");
        t[u[0]] = {
            pattern: new RegExp(u[1]),
            optional: u[2] === "optional",
            multiple: u[2] === "multiple",
            repeated: u[2] === "repeated"
        }
    }
    ),
    t
}
;
class U6 {
    constructor(t, r={}) {
        na(this, "items", new Map),
        na(this, "beforeinputEvent", u => {
            const n = u.target
              , a = this.items.get(n);
            a.isEager() && "inputType"in u && u.inputType.startsWith("delete") && a.unmasked(n.value).length <= 1 && this.setMaskedValue(n, "")
        }
        ),
        na(this, "inputEvent", u => {
            if (u instanceof CustomEvent && u.type === "input" && u.detail != null && typeof u.detail == "object" && "masked"in u.detail)
                return;
            const n = u.target
              , a = this.items.get(n)
              , s = n.value
              , i = n.selectionStart
              , c = n.selectionEnd;
            let o = s;
            if (a.isEager()) {
                const l = a.masked(s)
                  , f = a.unmasked(s);
                f === "" && "data"in u && u.data != null ? o = u.data : f !== a.unmasked(l) && (o = f)
            }
            if (this.setMaskedValue(n, o),
            "inputType"in u && (u.inputType.startsWith("delete") || i != null && i < s.length))
                try {
                    n.setSelectionRange(i, c)
                } catch {}
        }
        ),
        this.options = r,
        typeof t == "string" ? this.init(Array.from(document.querySelectorAll(t)), this.getMaskOpts(r)) : this.init("length"in t ? Array.from(t) : [t], this.getMaskOpts(r))
    }
    destroy() {
        for (const t of this.items.keys())
            t.removeEventListener("input", this.inputEvent),
            t.removeEventListener("beforeinput", this.beforeinputEvent);
        this.items.clear()
    }
    needUpdateOptions(t, r) {
        const u = this.items.get(t)
          , n = new Lf(Nf(t, this.getMaskOpts(r)));
        return JSON.stringify(u.opts) !== JSON.stringify(n.opts)
    }
    needUpdateValue(t) {
        const r = t.dataset.maskaValue;
        return r == null && t.value !== "" || r != null && r !== t.value
    }
    getMaskOpts(t) {
        const {onMaska: r, preProcess: u, postProcess: n, ...a} = t;
        return a
    }
    init(t, r) {
        for (const u of t) {
            const n = new Lf(Nf(u, r));
            this.items.set(u, n),
            u.value !== "" && this.setMaskedValue(u, u.value),
            u.addEventListener("input", this.inputEvent),
            u.addEventListener("beforeinput", this.beforeinputEvent)
        }
    }
    setMaskedValue(t, r) {
        const u = this.items.get(t);
        this.options.preProcess != null && (r = this.options.preProcess(r));
        const n = u.masked(r)
          , a = u.unmasked(u.isEager() ? n : r)
          , s = u.completed(r)
          , i = {
            masked: n,
            unmasked: a,
            completed: s
        };
        r = n,
        this.options.postProcess != null && (r = this.options.postProcess(r)),
        t.value = r,
        t.dataset.maskaValue = r,
        this.options.onMaska != null && (Array.isArray(this.options.onMaska) ? this.options.onMaska.forEach(c => c(i)) : this.options.onMaska(i)),
        t.dispatchEvent(new CustomEvent("maska",{
            detail: i
        })),
        t.dispatchEvent(new CustomEvent("input",{
            detail: i
        }))
    }
}
const ac = new WeakMap
  , V6 = e => {
    setTimeout( () => {
        var t;
        ((t = ac.get(e)) == null ? void 0 : t.needUpdateValue(e)) === !0 && e.dispatchEvent(new CustomEvent("input"))
    }
    )
}
  , H6 = (e, t) => {
    const r = e instanceof HTMLInputElement ? e : e.querySelector("input")
      , u = {
        ...t.arg
    };
    if (r == null || (r == null ? void 0 : r.type) === "file")
        return;
    V6(r);
    const n = ac.get(r);
    if (n != null) {
        if (!n.needUpdateOptions(r, u))
            return;
        n.destroy()
    }
    if (t.value != null) {
        const a = t.value
          , s = i => {
            a.masked = i.masked,
            a.unmasked = i.unmasked,
            a.completed = i.completed
        }
        ;
        u.onMaska = u.onMaska == null ? s : Array.isArray(u.onMaska) ? [...u.onMaska, s] : [u.onMaska, s]
    }
    ac.set(r, new U6(r,u))
}
  , G6 = ({app: e, isClient: t}) => {
    t && e.directive("maska", H6)
}
  , W6 = Object.freeze(Object.defineProperty({
    __proto__: null,
    install: G6
}, Symbol.toStringTag, {
    value: "Module"
}));
var Y = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function z6(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
function F1(e) {
    if (e.__esModule)
        return e;
    var t = e.default;
    if (typeof t == "function") {
        var r = function u() {
            return this instanceof u ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments)
        };
        r.prototype = t.prototype
    } else
        r = {};
    return Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.keys(e).forEach(function(u) {
        var n = Object.getOwnPropertyDescriptor(e, u);
        Object.defineProperty(r, u, n.get ? n : {
            enumerable: !0,
            get: function() {
                return e[u]
            }
        })
    }),
    r
}
var B1 = {
    exports: {}
};
/* NProgress, (c) 2013, 2014 Rico Sta. Cruz - http://ricostacruz.com/nprogress
 * @license MIT */
(function(e, t) {
    (function(r, u) {
        e.exports = u()
    }
    )(Y, function() {
        var r = {};
        r.version = "0.2.0";
        var u = r.settings = {
            minimum: .08,
            easing: "ease",
            positionUsing: "",
            speed: 200,
            trickle: !0,
            trickleRate: .02,
            trickleSpeed: 800,
            showSpinner: !0,
            barSelector: '[role="bar"]',
            spinnerSelector: '[role="spinner"]',
            parent: "body",
            template: '<div class="bar" role="bar"><div class="peg"></div></div><div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'
        };
        r.configure = function(d) {
            var m, v;
            for (m in d)
                v = d[m],
                v !== void 0 && d.hasOwnProperty(m) && (u[m] = v);
            return this
        }
        ,
        r.status = null,
        r.set = function(d) {
            var m = r.isStarted();
            d = n(d, u.minimum, 1),
            r.status = d === 1 ? null : d;
            var v = r.render(!m)
              , w = v.querySelector(u.barSelector)
              , A = u.speed
              , g = u.easing;
            return v.offsetWidth,
            i(function(b) {
                u.positionUsing === "" && (u.positionUsing = r.getPositioningCSS()),
                c(w, s(d, A, g)),
                d === 1 ? (c(v, {
                    transition: "none",
                    opacity: 1
                }),
                v.offsetWidth,
                setTimeout(function() {
                    c(v, {
                        transition: "all " + A + "ms linear",
                        opacity: 0
                    }),
                    setTimeout(function() {
                        r.remove(),
                        b()
                    }, A)
                }, A)) : setTimeout(b, A)
            }),
            this
        }
        ,
        r.isStarted = function() {
            return typeof r.status == "number"
        }
        ,
        r.start = function() {
            r.status || r.set(0);
            var d = function() {
                setTimeout(function() {
                    r.status && (r.trickle(),
                    d())
                }, u.trickleSpeed)
            };
            return u.trickle && d(),
            this
        }
        ,
        r.done = function(d) {
            return !d && !r.status ? this : r.inc(.3 + .5 * Math.random()).set(1)
        }
        ,
        r.inc = function(d) {
            var m = r.status;
            return m ? (typeof d != "number" && (d = (1 - m) * n(Math.random() * m, .1, .95)),
            m = n(m + d, 0, .994),
            r.set(m)) : r.start()
        }
        ,
        r.trickle = function() {
            return r.inc(Math.random() * u.trickleRate)
        }
        ,
        function() {
            var d = 0
              , m = 0;
            r.promise = function(v) {
                return !v || v.state() === "resolved" ? this : (m === 0 && r.start(),
                d++,
                m++,
                v.always(function() {
                    m--,
                    m === 0 ? (d = 0,
                    r.done()) : r.set((d - m) / d)
                }),
                this)
            }
        }(),
        r.render = function(d) {
            if (r.isRendered())
                return document.getElementById("nprogress");
            l(document.documentElement, "nprogress-busy");
            var m = document.createElement("div");
            m.id = "nprogress",
            m.innerHTML = u.template;
            var v = m.querySelector(u.barSelector), w = d ? "-100" : a(r.status || 0), A = document.querySelector(u.parent), g;
            return c(v, {
                transition: "all 0 linear",
                transform: "translate3d(" + w + "%,0,0)"
            }),
            u.showSpinner || (g = m.querySelector(u.spinnerSelector),
            g && h(g)),
            A != document.body && l(A, "nprogress-custom-parent"),
            A.appendChild(m),
            m
        }
        ,
        r.remove = function() {
            f(document.documentElement, "nprogress-busy"),
            f(document.querySelector(u.parent), "nprogress-custom-parent");
            var d = document.getElementById("nprogress");
            d && h(d)
        }
        ,
        r.isRendered = function() {
            return !!document.getElementById("nprogress")
        }
        ,
        r.getPositioningCSS = function() {
            var d = document.body.style
              , m = "WebkitTransform"in d ? "Webkit" : "MozTransform"in d ? "Moz" : "msTransform"in d ? "ms" : "OTransform"in d ? "O" : "";
            return m + "Perspective"in d ? "translate3d" : m + "Transform"in d ? "translate" : "margin"
        }
        ;
        function n(d, m, v) {
            return d < m ? m : d > v ? v : d
        }
        function a(d) {
            return (-1 + d) * 100
        }
        function s(d, m, v) {
            var w;
            return u.positionUsing === "translate3d" ? w = {
                transform: "translate3d(" + a(d) + "%,0,0)"
            } : u.positionUsing === "translate" ? w = {
                transform: "translate(" + a(d) + "%,0)"
            } : w = {
                "margin-left": a(d) + "%"
            },
            w.transition = "all " + m + "ms " + v,
            w
        }
        var i = function() {
            var d = [];
            function m() {
                var v = d.shift();
                v && v(m)
            }
            return function(v) {
                d.push(v),
                d.length == 1 && m()
            }
        }()
          , c = function() {
            var d = ["Webkit", "O", "Moz", "ms"]
              , m = {};
            function v(b) {
                return b.replace(/^-ms-/, "ms-").replace(/-([\da-z])/gi, function(y, E) {
                    return E.toUpperCase()
                })
            }
            function w(b) {
                var y = document.body.style;
                if (b in y)
                    return b;
                for (var E = d.length, x = b.charAt(0).toUpperCase() + b.slice(1), L; E--; )
                    if (L = d[E] + x,
                    L in y)
                        return L;
                return b
            }
            function A(b) {
                return b = v(b),
                m[b] || (m[b] = w(b))
            }
            function g(b, y, E) {
                y = A(y),
                b.style[y] = E
            }
            return function(b, y) {
                var E = arguments, x, L;
                if (E.length == 2)
                    for (x in y)
                        L = y[x],
                        L !== void 0 && y.hasOwnProperty(x) && g(b, x, L);
                else
                    g(b, E[1], E[2])
            }
        }();
        function o(d, m) {
            var v = typeof d == "string" ? d : p(d);
            return v.indexOf(" " + m + " ") >= 0
        }
        function l(d, m) {
            var v = p(d)
              , w = v + m;
            o(v, m) || (d.className = w.substring(1))
        }
        function f(d, m) {
            var v = p(d), w;
            o(d, m) && (w = v.replace(" " + m + " ", " "),
            d.className = w.substring(1, w.length - 1))
        }
        function p(d) {
            return (" " + (d.className || "") + " ").replace(/\s+/gi, " ")
        }
        function h(d) {
            d && d.parentNode && d.parentNode.removeChild(d)
        }
        return r
    })
}
)(B1);
var K6 = B1.exports;
const Rf = z6(K6)
  , Y6 = ({isClient: e, router: t}) => {
    e && (t.beforeEach( () => {
        Rf.start()
    }
    ),
    t.afterEach( () => {
        Rf.done()
    }
    ))
}
  , J6 = Object.freeze(Object.defineProperty({
    __proto__: null,
    install: Y6
}, Symbol.toStringTag, {
    value: "Module"
}));
var Aa = {}
  , k1 = {}
  , yn = {}
  , ja = {}
  , X6 = Y && Y.__awaiter || function(e, t, r, u) {
    function n(a) {
        return a instanceof r ? a : new r(function(s) {
            s(a)
        }
        )
    }
    return new (r || (r = Promise))(function(a, s) {
        function i(l) {
            try {
                o(u.next(l))
            } catch (f) {
                s(f)
            }
        }
        function c(l) {
            try {
                o(u.throw(l))
            } catch (f) {
                s(f)
            }
        }
        function o(l) {
            l.done ? a(l.value) : n(l.value).then(i, c)
        }
        o((u = u.apply(e, t || [])).next())
    }
    )
}
  , Z6 = Y && Y.__generator || function(e, t) {
    var r = {
        label: 0,
        sent: function() {
            if (a[0] & 1)
                throw a[1];
            return a[1]
        },
        trys: [],
        ops: []
    }, u, n, a, s;
    return s = {
        next: i(0),
        throw: i(1),
        return: i(2)
    },
    typeof Symbol == "function" && (s[Symbol.iterator] = function() {
        return this
    }
    ),
    s;
    function i(o) {
        return function(l) {
            return c([o, l])
        }
    }
    function c(o) {
        if (u)
            throw new TypeError("Generator is already executing.");
        for (; r; )
            try {
                if (u = 1,
                n && (a = o[0] & 2 ? n.return : o[0] ? n.throw || ((a = n.return) && a.call(n),
                0) : n.next) && !(a = a.call(n, o[1])).done)
                    return a;
                switch (n = 0,
                a && (o = [o[0] & 2, a.value]),
                o[0]) {
                case 0:
                case 1:
                    a = o;
                    break;
                case 4:
                    return r.label++,
                    {
                        value: o[1],
                        done: !1
                    };
                case 5:
                    r.label++,
                    n = o[1],
                    o = [0];
                    continue;
                case 7:
                    o = r.ops.pop(),
                    r.trys.pop();
                    continue;
                default:
                    if (a = r.trys,
                    !(a = a.length > 0 && a[a.length - 1]) && (o[0] === 6 || o[0] === 2)) {
                        r = 0;
                        continue
                    }
                    if (o[0] === 3 && (!a || o[1] > a[0] && o[1] < a[3])) {
                        r.label = o[1];
                        break
                    }
                    if (o[0] === 6 && r.label < a[1]) {
                        r.label = a[1],
                        a = o;
                        break
                    }
                    if (a && r.label < a[2]) {
                        r.label = a[2],
                        r.ops.push(o);
                        break
                    }
                    a[2] && r.ops.pop(),
                    r.trys.pop();
                    continue
                }
                o = t.call(e, r)
            } catch (l) {
                o = [6, l],
                n = 0
            } finally {
                u = a = 0
            }
        if (o[0] & 5)
            throw o[1];
        return {
            value: o[0] ? o[1] : void 0,
            done: !0
        }
    }
}
;
Object.defineProperty(ja, "__esModule", {
    value: !0
});
ja.ReCaptchaInstance = void 0;
var Q6 = function() {
    function e(t, r, u) {
        this.siteKey = t,
        this.recaptchaID = r,
        this.recaptcha = u,
        this.styleContainer = null
    }
    return e.prototype.execute = function(t) {
        return X6(this, void 0, void 0, function() {
            return Z6(this, function(r) {
                return [2, this.recaptcha.enterprise ? this.recaptcha.enterprise.execute(this.recaptchaID, {
                    action: t
                }) : this.recaptcha.execute(this.recaptchaID, {
                    action: t
                })]
            })
        })
    }
    ,
    e.prototype.getSiteKey = function() {
        return this.siteKey
    }
    ,
    e.prototype.hideBadge = function() {
        this.styleContainer === null && (this.styleContainer = document.createElement("style"),
        this.styleContainer.innerHTML = ".grecaptcha-badge{visibility:hidden !important;}",
        document.head.appendChild(this.styleContainer))
    }
    ,
    e.prototype.showBadge = function() {
        this.styleContainer !== null && (document.head.removeChild(this.styleContainer),
        this.styleContainer = null)
    }
    ,
    e
}();
ja.ReCaptchaInstance = Q6;
Object.defineProperty(yn, "__esModule", {
    value: !0
});
yn.getInstance = yn.load = void 0;
var e4 = ja, Vr;
(function(e) {
    e[e.NOT_LOADED = 0] = "NOT_LOADED",
    e[e.LOADING = 1] = "LOADING",
    e[e.LOADED = 2] = "LOADED"
}
)(Vr || (Vr = {}));
var I1 = function() {
    function e() {}
    return e.load = function(t, r) {
        if (r === void 0 && (r = {}),
        typeof document > "u")
            return Promise.reject(new Error("This is a library for the browser!"));
        if (e.getLoadingState() === Vr.LOADED)
            return e.instance.getSiteKey() === t ? Promise.resolve(e.instance) : Promise.reject(new Error("reCAPTCHA already loaded with different site key!"));
        if (e.getLoadingState() === Vr.LOADING)
            return t !== e.instanceSiteKey ? Promise.reject(new Error("reCAPTCHA already loaded with different site key!")) : new Promise(function(n, a) {
                e.successfulLoadingConsumers.push(function(s) {
                    return n(s)
                }),
                e.errorLoadingRunnable.push(function(s) {
                    return a(s)
                })
            }
            );
        e.instanceSiteKey = t,
        e.setLoadingState(Vr.LOADING);
        var u = new e;
        return new Promise(function(n, a) {
            u.loadScript(t, r.useRecaptchaNet || !1, r.useEnterprise || !1, r.renderParameters ? r.renderParameters : {}, r.customUrl).then(function() {
                e.setLoadingState(Vr.LOADED);
                var s = u.doExplicitRender(grecaptcha, t, r.explicitRenderParameters ? r.explicitRenderParameters : {}, r.useEnterprise || !1)
                  , i = new e4.ReCaptchaInstance(t,s,grecaptcha);
                e.successfulLoadingConsumers.forEach(function(c) {
                    return c(i)
                }),
                e.successfulLoadingConsumers = [],
                r.autoHideBadge && i.hideBadge(),
                e.instance = i,
                n(i)
            }).catch(function(s) {
                e.errorLoadingRunnable.forEach(function(i) {
                    return i(s)
                }),
                e.errorLoadingRunnable = [],
                a(s)
            })
        }
        )
    }
    ,
    e.getInstance = function() {
        return e.instance
    }
    ,
    e.setLoadingState = function(t) {
        e.loadingState = t
    }
    ,
    e.getLoadingState = function() {
        return e.loadingState === null ? Vr.NOT_LOADED : e.loadingState
    }
    ,
    e.prototype.loadScript = function(t, r, u, n, a) {
        var s = this;
        r === void 0 && (r = !1),
        u === void 0 && (u = !1),
        n === void 0 && (n = {}),
        a === void 0 && (a = "");
        var i = document.createElement("script");
        i.setAttribute("recaptcha-v3-script", "");
        var c = "https://www.google.com/recaptcha/api.js";
        r && (u ? c = "https://recaptcha.net/recaptcha/enterprise.js" : c = "https://recaptcha.net/recaptcha/api.js"),
        u && (c = "https://www.google.com/recaptcha/enterprise.js"),
        a && (c = a),
        n.render && (n.render = void 0);
        var o = this.buildQueryString(n);
        return i.src = c + "?render=explicit" + o,
        new Promise(function(l, f) {
            i.addEventListener("load", s.waitForScriptToLoad(function() {
                l(i)
            }, u), !1),
            i.onerror = function(p) {
                e.setLoadingState(Vr.NOT_LOADED),
                f(p)
            }
            ,
            document.head.appendChild(i)
        }
        )
    }
    ,
    e.prototype.buildQueryString = function(t) {
        var r = Object.keys(t);
        return r.length < 1 ? "" : "&" + Object.keys(t).filter(function(u) {
            return !!t[u]
        }).map(function(u) {
            return u + "=" + t[u]
        }).join("&")
    }
    ,
    e.prototype.waitForScriptToLoad = function(t, r) {
        var u = this;
        return function() {
            window.grecaptcha === void 0 ? setTimeout(function() {
                u.waitForScriptToLoad(t, r)
            }, e.SCRIPT_LOAD_DELAY) : r ? window.grecaptcha.enterprise.ready(function() {
                t()
            }) : window.grecaptcha.ready(function() {
                t()
            })
        }
    }
    ,
    e.prototype.doExplicitRender = function(t, r, u, n) {
        var a = {
            sitekey: r,
            badge: u.badge,
            size: u.size,
            tabindex: u.tabindex
        };
        return u.container ? n ? t.enterprise.render(u.container, a) : t.render(u.container, a) : n ? t.enterprise.render(a) : t.render(a)
    }
    ,
    e.loadingState = null,
    e.instance = null,
    e.instanceSiteKey = null,
    e.successfulLoadingConsumers = [],
    e.errorLoadingRunnable = [],
    e.SCRIPT_LOAD_DELAY = 25,
    e
}();
yn.load = I1.load;
yn.getInstance = I1.getInstance;
(function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.ReCaptchaInstance = e.getInstance = e.load = void 0;
    var t = yn;
    Object.defineProperty(e, "load", {
        enumerable: !0,
        get: function() {
            return t.load
        }
    }),
    Object.defineProperty(e, "getInstance", {
        enumerable: !0,
        get: function() {
            return t.getInstance
        }
    });
    var r = ja;
    Object.defineProperty(e, "ReCaptchaInstance", {
        enumerable: !0,
        get: function() {
            return r.ReCaptchaInstance
        }
    })
}
)(k1);
const t4 = F1(rv);
var $1 = Y && Y.__awaiter || function(e, t, r, u) {
    function n(a) {
        return a instanceof r ? a : new r(function(s) {
            s(a)
        }
        )
    }
    return new (r || (r = Promise))(function(a, s) {
        function i(l) {
            try {
                o(u.next(l))
            } catch (f) {
                s(f)
            }
        }
        function c(l) {
            try {
                o(u.throw(l))
            } catch (f) {
                s(f)
            }
        }
        function o(l) {
            l.done ? a(l.value) : n(l.value).then(i, c)
        }
        o((u = u.apply(e, t || [])).next())
    }
    )
}
  , M1 = Y && Y.__generator || function(e, t) {
    var r = {
        label: 0,
        sent: function() {
            if (a[0] & 1)
                throw a[1];
            return a[1]
        },
        trys: [],
        ops: []
    }, u, n, a, s;
    return s = {
        next: i(0),
        throw: i(1),
        return: i(2)
    },
    typeof Symbol == "function" && (s[Symbol.iterator] = function() {
        return this
    }
    ),
    s;
    function i(o) {
        return function(l) {
            return c([o, l])
        }
    }
    function c(o) {
        if (u)
            throw new TypeError("Generator is already executing.");
        for (; r; )
            try {
                if (u = 1,
                n && (a = o[0] & 2 ? n.return : o[0] ? n.throw || ((a = n.return) && a.call(n),
                0) : n.next) && !(a = a.call(n, o[1])).done)
                    return a;
                switch (n = 0,
                a && (o = [o[0] & 2, a.value]),
                o[0]) {
                case 0:
                case 1:
                    a = o;
                    break;
                case 4:
                    return r.label++,
                    {
                        value: o[1],
                        done: !1
                    };
                case 5:
                    r.label++,
                    n = o[1],
                    o = [0];
                    continue;
                case 7:
                    o = r.ops.pop(),
                    r.trys.pop();
                    continue;
                default:
                    if (a = r.trys,
                    !(a = a.length > 0 && a[a.length - 1]) && (o[0] === 6 || o[0] === 2)) {
                        r = 0;
                        continue
                    }
                    if (o[0] === 3 && (!a || o[1] > a[0] && o[1] < a[3])) {
                        r.label = o[1];
                        break
                    }
                    if (o[0] === 6 && r.label < a[1]) {
                        r.label = a[1],
                        a = o;
                        break
                    }
                    if (a && r.label < a[2]) {
                        r.label = a[2],
                        r.ops.push(o);
                        break
                    }
                    a[2] && r.ops.pop(),
                    r.trys.pop();
                    continue
                }
                o = t.call(e, r)
            } catch (l) {
                o = [6, l],
                n = 0
            } finally {
                u = a = 0
            }
        if (o[0] & 5)
            throw o[1];
        return {
            value: o[0] ? o[1] : void 0,
            done: !0
        }
    }
}
;
Object.defineProperty(Aa, "__esModule", {
    value: !0
});
var bl = Aa.useReCaptcha = j1 = Aa.VueReCaptcha = void 0
  , r4 = k1
  , sc = t4
  , q1 = Symbol("VueReCaptchaInjectKey")
  , ln = {
    loadedWaiters: [],
    error: null
}
  , j1 = Aa.VueReCaptcha = {
    install: function(e, t) {
        var r = sc.ref(!1)
          , u = sc.ref(void 0);
        e.config.globalProperties.$recaptchaLoaded = Pf(r),
        n4(t).then(function(n) {
            r.value = !0,
            u.value = n,
            e.config.globalProperties.$recaptcha = Ff(u),
            e.config.globalProperties.$recaptchaInstance = u,
            ln.loadedWaiters.forEach(function(a) {
                return a.resolve(!0)
            })
        }).catch(function(n) {
            ln.error = n,
            ln.loadedWaiters.forEach(function(a) {
                return a.reject(n)
            })
        }),
        e.provide(q1, {
            instance: u,
            isLoaded: r,
            executeRecaptcha: Ff(u),
            recaptchaLoaded: Pf(r)
        })
    }
};
function u4() {
    return sc.inject(q1)
}
bl = Aa.useReCaptcha = u4;
function n4(e) {
    return $1(this, void 0, void 0, function() {
        return M1(this, function(t) {
            switch (t.label) {
            case 0:
                return [4, r4.load(e.siteKey, e.loaderOptions)];
            case 1:
                return [2, t.sent()]
            }
        })
    })
}
function Pf(e) {
    return function() {
        return new Promise(function(t, r) {
            if (ln.error !== null)
                return r(ln.error);
            if (e.value)
                return t(!0);
            ln.loadedWaiters.push({
                resolve: t,
                reject: r
            })
        }
        )
    }
}
function Ff(e) {
    var t = this;
    return function(r) {
        return $1(t, void 0, void 0, function() {
            var u;
            return M1(this, function(n) {
                switch (n.label) {
                case 0:
                    return [4, (u = e.value) === null || u === void 0 ? void 0 : u.execute(r)];
                case 1:
                    return [2, n.sent()]
                }
            })
        })
    }
}
const a4 = ({app: e, isClient: t}) => {
    t && e.use(j1, {
        loaderOptions: {},
        siteKey: "6LeDzvEkAAAAAGcFPhT2AviJn-9REcZjebyN8GQh"
    })
}
  , s4 = Object.freeze(Object.defineProperty({
    __proto__: null,
    install: a4
}, Symbol.toStringTag, {
    value: "Module"
}));
function Bf(e) {
    e && clearTimeout(e),
    e = setTimeout( () => {
        if (!window)
            return;
        const t = window.scrollY
          , r = window.scrollX;
        if (!document.documentElement)
            throw new Error("Document object is not defined");
        document.documentElement.style.setProperty("--scroll-y", `${t}px`),
        document.documentElement.style.setProperty("--scroll-x", `${r}px`)
    }
    , 100)
}
var i4 = Object.defineProperty
  , kf = Object.getOwnPropertySymbols
  , o4 = Object.prototype.hasOwnProperty
  , c4 = Object.prototype.propertyIsEnumerable
  , If = (e, t, r) => t in e ? i4(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: r
}) : e[t] = r
  , l4 = (e, t) => {
    for (var r in t || (t = {}))
        o4.call(t, r) && If(e, r, t[r]);
    if (kf)
        for (var r of kf(t))
            c4.call(t, r) && If(e, r, t[r]);
    return e
}
  , U1 = "usehead"
  , $f = "head:count"
  , fo = "data-head-attrs"
  , f4 = (e, t, r) => {
    const u = r.createElement(e);
    for (const n of Object.keys(t)) {
        let a = t[n];
        n === "key" || a === !1 || (n === "children" ? u.textContent = a : u.setAttribute(n, a))
    }
    return u
}
  , V1 = e => {
    if (e.key !== void 0)
        return {
            name: "key",
            value: e.key
        };
    if (e.name !== void 0)
        return {
            name: "name",
            value: e.name
        };
    if (e.property !== void 0)
        return {
            name: "property",
            value: e.property
        }
}
  , d4 = () => {
    const e = ze(U1);
    if (!e)
        throw new Error("You may forget to apply app.use(head)");
    return e
}
  , p4 = ["title", "meta", "link", "base", "style", "script", "htmlAttrs", "bodyAttrs"]
  , h4 = e => {
    const t = [];
    for (const r of Object.keys(e))
        if (e[r] != null) {
            if (r === "title")
                t.push({
                    tag: r,
                    props: {
                        children: e[r]
                    }
                });
            else if (r === "base")
                t.push({
                    tag: r,
                    props: l4({
                        key: "default"
                    }, e[r])
                });
            else if (p4.includes(r)) {
                const u = e[r];
                Array.isArray(u) ? u.forEach(n => {
                    t.push({
                        tag: r,
                        props: n
                    })
                }
                ) : u && t.push({
                    tag: r,
                    props: u
                })
            }
        }
    return t
}
  , Mf = (e, t) => {
    const r = e.getAttribute(fo);
    if (r)
        for (const n of r.split(","))
            e.removeAttribute(n);
    const u = [];
    for (const n in t) {
        const a = t[n];
        a != null && (a === !1 ? e.removeAttribute(n) : e.setAttribute(n, a),
        u.push(n))
    }
    u.length ? e.setAttribute(fo, u.join(",")) : e.removeAttribute(fo)
}
  , m4 = (e, t=window.document) => {
    const r = t.head;
    let u = r.querySelector(`meta[name="${$f}"]`);
    const n = u ? Number(u.getAttribute("content")) : 0
      , a = [];
    if (u)
        for (let l = 0, f = u.previousElementSibling; l < n; l++,
        f = f.previousElementSibling)
            f && a.push(f);
    else
        u = t.createElement("meta"),
        u.setAttribute("name", $f),
        u.setAttribute("content", "0"),
        r.append(u);
    const s = [];
    let i, c = {}, o = {};
    for (const l of e) {
        if (l.tag === "title") {
            i = l.props.children;
            continue
        }
        if (l.tag === "htmlAttrs") {
            Object.assign(c, l.props);
            continue
        }
        if (l.tag === "bodyAttrs") {
            Object.assign(o, l.props);
            continue
        }
        if (l.tag === "meta") {
            const f = V1(l.props);
            if (f) {
                const p = [...r.querySelectorAll(`meta[${f.name}="${f.value}"]`)];
                for (const h of p)
                    a.includes(h) || a.push(h)
            }
        }
        s.push(f4(l.tag, l.props, t))
    }
    a.forEach(l => {
        l.nextSibling && l.nextSibling.nodeType === Node.TEXT_NODE && l.nextSibling.remove(),
        l.remove()
    }
    ),
    i !== void 0 && (t.title = i),
    Mf(t.documentElement, c),
    Mf(t.body, o),
    s.forEach(l => {
        r.insertBefore(l, u)
    }
    ),
    u.setAttribute("content", "" + s.length)
}
  , g4 = () => {
    let e = [];
    const t = {
        install(r) {
            r.config.globalProperties.$head = t,
            r.provide(U1, t)
        },
        get headTags() {
            const r = [];
            return e.forEach(u => {
                h4(u.value).forEach(a => {
                    if (a.tag === "meta" || a.tag === "base") {
                        const s = V1(a.props);
                        if (s) {
                            let i = -1;
                            for (let c = 0; c < r.length; c++) {
                                const o = r[c]
                                  , l = o.props[s.name]
                                  , f = a.props[s.name];
                                if (o.tag === a.tag && l === f) {
                                    i = c;
                                    break
                                }
                            }
                            i !== -1 && r.splice(i, 1)
                        }
                    }
                    r.push(a)
                }
                )
            }
            ),
            r
        },
        addHeadObjs(r) {
            e.push(r)
        },
        removeHeadObjs(r) {
            e = e.filter(u => u !== r)
        },
        updateDOM(r) {
            m4(t.headTags, r)
        }
    };
    return t
}
  , b4 = typeof window < "u"
  , H1 = e => {
    const t = le(e)
      , r = d4();
    r.addHeadObjs(t),
    b4 && (mi( () => {
        r.updateDOM()
    }
    ),
    ou( () => {
        r.removeHeadObjs(t),
        r.updateDOM()
    }
    ))
}
;
const qf = "Verif Tools"
  , jf = "Verif Tools"
  , v4 = Me({
    __name: "App",
    setup(e) {
        let t = null;
        const r = u => typeof u == "string" && u.includes("Hydration") ? (console.warn("Hydration mismatch:", u),
        !1) : !0;
        return jt( () => {
            window.addEventListener("scroll", () => Bf(t))
        }
        ),
        zc(r),
        ou( () => {
            window.removeEventListener("scroll", () => Bf(t))
        }
        ),
        H1({
            title: ne( () => qf),
            meta: [{
                name: "description",
                content: ne( () => jf)
            }, {
                property: "og:description",
                content: ne( () => jf)
            }, {
                property: "og:title",
                content: ne( () => qf)
            }, {
                property: "og:type",
                content: "website"
            }]
        }),
        (u, n) => {
            const a = Qr("RouterView");
            return de(),
            Xe(a)
        }
    }
});
/*!
  * vue-router v4.4.0
  * (c) 2024 Eduardo San Martin Morote
  * @license MIT
  */
const zu = typeof document < "u";
function _4(e) {
    return e.__esModule || e[Symbol.toStringTag] === "Module"
}
const Le = Object.assign;
function po(e, t) {
    const r = {};
    for (const u in t) {
        const n = t[u];
        r[u] = Kt(n) ? n.map(e) : e(n)
    }
    return r
}
const aa = () => {}
  , Kt = Array.isArray
  , G1 = /#/g
  , y4 = /&/g
  , E4 = /\//g
  , A4 = /=/g
  , D4 = /\?/g
  , W1 = /\+/g
  , w4 = /%5B/g
  , C4 = /%5D/g
  , z1 = /%5E/g
  , x4 = /%60/g
  , K1 = /%7B/g
  , T4 = /%7C/g
  , Y1 = /%7D/g
  , O4 = /%20/g;
function vl(e) {
    return encodeURI("" + e).replace(T4, "|").replace(w4, "[").replace(C4, "]")
}
function S4(e) {
    return vl(e).replace(K1, "{").replace(Y1, "}").replace(z1, "^")
}
function ic(e) {
    return vl(e).replace(W1, "%2B").replace(O4, "+").replace(G1, "%23").replace(y4, "%26").replace(x4, "`").replace(K1, "{").replace(Y1, "}").replace(z1, "^")
}
function L4(e) {
    return ic(e).replace(A4, "%3D")
}
function N4(e) {
    return vl(e).replace(G1, "%23").replace(D4, "%3F")
}
function R4(e) {
    return e == null ? "" : N4(e).replace(E4, "%2F")
}
function Da(e) {
    try {
        return decodeURIComponent("" + e)
    } catch {}
    return "" + e
}
const P4 = /\/$/
  , F4 = e => e.replace(P4, "");
function ho(e, t, r="/") {
    let u, n = {}, a = "", s = "";
    const i = t.indexOf("#");
    let c = t.indexOf("?");
    return i < c && i >= 0 && (c = -1),
    c > -1 && (u = t.slice(0, c),
    a = t.slice(c + 1, i > -1 ? i : t.length),
    n = e(a)),
    i > -1 && (u = u || t.slice(0, i),
    s = t.slice(i, t.length)),
    u = $4(u ?? t, r),
    {
        fullPath: u + (a && "?") + a + s,
        path: u,
        query: n,
        hash: Da(s)
    }
}
function B4(e, t) {
    const r = t.query ? e(t.query) : "";
    return t.path + (r && "?") + r + (t.hash || "")
}
function Uf(e, t) {
    return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/"
}
function k4(e, t, r) {
    const u = t.matched.length - 1
      , n = r.matched.length - 1;
    return u > -1 && u === n && En(t.matched[u], r.matched[n]) && J1(t.params, r.params) && e(t.query) === e(r.query) && t.hash === r.hash
}
function En(e, t) {
    return (e.aliasOf || e) === (t.aliasOf || t)
}
function J1(e, t) {
    if (Object.keys(e).length !== Object.keys(t).length)
        return !1;
    for (const r in e)
        if (!I4(e[r], t[r]))
            return !1;
    return !0
}
function I4(e, t) {
    return Kt(e) ? Vf(e, t) : Kt(t) ? Vf(t, e) : e === t
}
function Vf(e, t) {
    return Kt(t) ? e.length === t.length && e.every( (r, u) => r === t[u]) : e.length === 1 && e[0] === t
}
function $4(e, t) {
    if (e.startsWith("/"))
        return e;
    if (!e)
        return t;
    const r = t.split("/")
      , u = e.split("/")
      , n = u[u.length - 1];
    (n === ".." || n === ".") && u.push("");
    let a = r.length - 1, s, i;
    for (s = 0; s < u.length; s++)
        if (i = u[s],
        i !== ".")
            if (i === "..")
                a > 1 && a--;
            else
                break;
    return r.slice(0, a).join("/") + "/" + u.slice(s).join("/")
}
const Ir = {
    path: "/",
    name: void 0,
    params: {},
    query: {},
    hash: "",
    fullPath: "/",
    matched: [],
    meta: {},
    redirectedFrom: void 0
};
var wa;
(function(e) {
    e.pop = "pop",
    e.push = "push"
}
)(wa || (wa = {}));
var sa;
(function(e) {
    e.back = "back",
    e.forward = "forward",
    e.unknown = ""
}
)(sa || (sa = {}));
function M4(e) {
    if (!e)
        if (zu) {
            const t = document.querySelector("base");
            e = t && t.getAttribute("href") || "/",
            e = e.replace(/^\w+:\/\/[^\/]+/, "")
        } else
            e = "/";
    return e[0] !== "/" && e[0] !== "#" && (e = "/" + e),
    F4(e)
}
const q4 = /^[^#]+#/;
function j4(e, t) {
    return e.replace(q4, "#") + t
}
function U4(e, t) {
    const r = document.documentElement.getBoundingClientRect()
      , u = e.getBoundingClientRect();
    return {
        behavior: t.behavior,
        left: u.left - r.left - (t.left || 0),
        top: u.top - r.top - (t.top || 0)
    }
}
const xi = () => ({
    left: window.scrollX,
    top: window.scrollY
});
function V4(e) {
    let t;
    if ("el"in e) {
        const r = e.el
          , u = typeof r == "string" && r.startsWith("#")
          , n = typeof r == "string" ? u ? document.getElementById(r.slice(1)) : document.querySelector(r) : r;
        if (!n)
            return;
        t = U4(n, e)
    } else
        t = e;
    "scrollBehavior"in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left != null ? t.left : window.scrollX, t.top != null ? t.top : window.scrollY)
}
function Hf(e, t) {
    return (history.state ? history.state.position - t : -1) + e
}
const oc = new Map;
function H4(e, t) {
    oc.set(e, t)
}
function G4(e) {
    const t = oc.get(e);
    return oc.delete(e),
    t
}
let W4 = () => location.protocol + "//" + location.host;
function X1(e, t) {
    const {pathname: r, search: u, hash: n} = t
      , a = e.indexOf("#");
    if (a > -1) {
        let i = n.includes(e.slice(a)) ? e.slice(a).length : 1
          , c = n.slice(i);
        return c[0] !== "/" && (c = "/" + c),
        Uf(c, "")
    }
    return Uf(r, e) + u + n
}
function z4(e, t, r, u) {
    let n = []
      , a = []
      , s = null;
    const i = ({state: p}) => {
        const h = X1(e, location)
          , d = r.value
          , m = t.value;
        let v = 0;
        if (p) {
            if (r.value = h,
            t.value = p,
            s && s === d) {
                s = null;
                return
            }
            v = m ? p.position - m.position : 0
        } else
            u(h);
        n.forEach(w => {
            w(r.value, d, {
                delta: v,
                type: wa.pop,
                direction: v ? v > 0 ? sa.forward : sa.back : sa.unknown
            })
        }
        )
    }
    ;
    function c() {
        s = r.value
    }
    function o(p) {
        n.push(p);
        const h = () => {
            const d = n.indexOf(p);
            d > -1 && n.splice(d, 1)
        }
        ;
        return a.push(h),
        h
    }
    function l() {
        const {history: p} = window;
        p.state && p.replaceState(Le({}, p.state, {
            scroll: xi()
        }), "")
    }
    function f() {
        for (const p of a)
            p();
        a = [],
        window.removeEventListener("popstate", i),
        window.removeEventListener("beforeunload", l)
    }
    return window.addEventListener("popstate", i),
    window.addEventListener("beforeunload", l, {
        passive: !0
    }),
    {
        pauseListeners: c,
        listen: o,
        destroy: f
    }
}
function Gf(e, t, r, u=!1, n=!1) {
    return {
        back: e,
        current: t,
        forward: r,
        replaced: u,
        position: window.history.length,
        scroll: n ? xi() : null
    }
}
function K4(e) {
    const {history: t, location: r} = window
      , u = {
        value: X1(e, r)
    }
      , n = {
        value: t.state
    };
    n.value || a(u.value, {
        back: null,
        current: u.value,
        forward: null,
        position: t.length - 1,
        replaced: !0,
        scroll: null
    }, !0);
    function a(c, o, l) {
        const f = e.indexOf("#")
          , p = f > -1 ? (r.host && document.querySelector("base") ? e : e.slice(f)) + c : W4() + e + c;
        try {
            t[l ? "replaceState" : "pushState"](o, "", p),
            n.value = o
        } catch (h) {
            console.error(h),
            r[l ? "replace" : "assign"](p)
        }
    }
    function s(c, o) {
        const l = Le({}, t.state, Gf(n.value.back, c, n.value.forward, !0), o, {
            position: n.value.position
        });
        a(c, l, !0),
        u.value = c
    }
    function i(c, o) {
        const l = Le({}, n.value, t.state, {
            forward: c,
            scroll: xi()
        });
        a(l.current, l, !0);
        const f = Le({}, Gf(u.value, c, null), {
            position: l.position + 1
        }, o);
        a(c, f, !1),
        u.value = c
    }
    return {
        location: u,
        state: n,
        push: i,
        replace: s
    }
}
function Y4(e) {
    e = M4(e);
    const t = K4(e)
      , r = z4(e, t.state, t.location, t.replace);
    function u(a, s=!0) {
        s || r.pauseListeners(),
        history.go(a)
    }
    const n = Le({
        location: "",
        base: e,
        go: u,
        createHref: j4.bind(null, e)
    }, t, r);
    return Object.defineProperty(n, "location", {
        enumerable: !0,
        get: () => t.location.value
    }),
    Object.defineProperty(n, "state", {
        enumerable: !0,
        get: () => t.state.value
    }),
    n
}
function J4(e) {
    return typeof e == "string" || e && typeof e == "object"
}
function Z1(e) {
    return typeof e == "string" || typeof e == "symbol"
}
const Q1 = Symbol("");
var Wf;
(function(e) {
    e[e.aborted = 4] = "aborted",
    e[e.cancelled = 8] = "cancelled",
    e[e.duplicated = 16] = "duplicated"
}
)(Wf || (Wf = {}));
function An(e, t) {
    return Le(new Error, {
        type: e,
        [Q1]: !0
    }, t)
}
function hr(e, t) {
    return e instanceof Error && Q1 in e && (t == null || !!(e.type & t))
}
const zf = "[^/]+?"
  , X4 = {
    sensitive: !1,
    strict: !1,
    start: !0,
    end: !0
}
  , Z4 = /[.+*?^${}()[\]/\\]/g;
function Q4(e, t) {
    const r = Le({}, X4, t)
      , u = [];
    let n = r.start ? "^" : "";
    const a = [];
    for (const o of e) {
        const l = o.length ? [] : [90];
        r.strict && !o.length && (n += "/");
        for (let f = 0; f < o.length; f++) {
            const p = o[f];
            let h = 40 + (r.sensitive ? .25 : 0);
            if (p.type === 0)
                f || (n += "/"),
                n += p.value.replace(Z4, "\\$&"),
                h += 40;
            else if (p.type === 1) {
                const {value: d, repeatable: m, optional: v, regexp: w} = p;
                a.push({
                    name: d,
                    repeatable: m,
                    optional: v
                });
                const A = w || zf;
                if (A !== zf) {
                    h += 10;
                    try {
                        new RegExp(`(${A})`)
                    } catch (b) {
                        throw new Error(`Invalid custom RegExp for param "${d}" (${A}): ` + b.message)
                    }
                }
                let g = m ? `((?:${A})(?:/(?:${A}))*)` : `(${A})`;
                f || (g = v && o.length < 2 ? `(?:/${g})` : "/" + g),
                v && (g += "?"),
                n += g,
                h += 20,
                v && (h += -8),
                m && (h += -20),
                A === ".*" && (h += -50)
            }
            l.push(h)
        }
        u.push(l)
    }
    if (r.strict && r.end) {
        const o = u.length - 1;
        u[o][u[o].length - 1] += .7000000000000001
    }
    r.strict || (n += "/?"),
    r.end ? n += "$" : r.strict && (n += "(?:/|$)");
    const s = new RegExp(n,r.sensitive ? "" : "i");
    function i(o) {
        const l = o.match(s)
          , f = {};
        if (!l)
            return null;
        for (let p = 1; p < l.length; p++) {
            const h = l[p] || ""
              , d = a[p - 1];
            f[d.name] = h && d.repeatable ? h.split("/") : h
        }
        return f
    }
    function c(o) {
        let l = ""
          , f = !1;
        for (const p of e) {
            (!f || !l.endsWith("/")) && (l += "/"),
            f = !1;
            for (const h of p)
                if (h.type === 0)
                    l += h.value;
                else if (h.type === 1) {
                    const {value: d, repeatable: m, optional: v} = h
                      , w = d in o ? o[d] : "";
                    if (Kt(w) && !m)
                        throw new Error(`Provided param "${d}" is an array but it is not repeatable (* or + modifiers)`);
                    const A = Kt(w) ? w.join("/") : w;
                    if (!A)
                        if (v)
                            p.length < 2 && (l.endsWith("/") ? l = l.slice(0, -1) : f = !0);
                        else
                            throw new Error(`Missing required param "${d}"`);
                    l += A
                }
        }
        return l || "/"
    }
    return {
        re: s,
        score: u,
        keys: a,
        parse: i,
        stringify: c
    }
}
function e5(e, t) {
    let r = 0;
    for (; r < e.length && r < t.length; ) {
        const u = t[r] - e[r];
        if (u)
            return u;
        r++
    }
    return e.length < t.length ? e.length === 1 && e[0] === 40 + 40 ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === 40 + 40 ? 1 : -1 : 0
}
function eh(e, t) {
    let r = 0;
    const u = e.score
      , n = t.score;
    for (; r < u.length && r < n.length; ) {
        const a = e5(u[r], n[r]);
        if (a)
            return a;
        r++
    }
    if (Math.abs(n.length - u.length) === 1) {
        if (Kf(u))
            return 1;
        if (Kf(n))
            return -1
    }
    return n.length - u.length
}
function Kf(e) {
    const t = e[e.length - 1];
    return e.length > 0 && t[t.length - 1] < 0
}
const t5 = {
    type: 0,
    value: ""
}
  , r5 = /[a-zA-Z0-9_]/;
function u5(e) {
    if (!e)
        return [[]];
    if (e === "/")
        return [[t5]];
    if (!e.startsWith("/"))
        throw new Error(`Invalid path "${e}"`);
    function t(h) {
        throw new Error(`ERR (${r})/"${o}": ${h}`)
    }
    let r = 0
      , u = r;
    const n = [];
    let a;
    function s() {
        a && n.push(a),
        a = []
    }
    let i = 0, c, o = "", l = "";
    function f() {
        o && (r === 0 ? a.push({
            type: 0,
            value: o
        }) : r === 1 || r === 2 || r === 3 ? (a.length > 1 && (c === "*" || c === "+") && t(`A repeatable param (${o}) must be alone in its segment. eg: '/:ids+.`),
        a.push({
            type: 1,
            value: o,
            regexp: l,
            repeatable: c === "*" || c === "+",
            optional: c === "*" || c === "?"
        })) : t("Invalid state to consume buffer"),
        o = "")
    }
    function p() {
        o += c
    }
    for (; i < e.length; ) {
        if (c = e[i++],
        c === "\\" && r !== 2) {
            u = r,
            r = 4;
            continue
        }
        switch (r) {
        case 0:
            c === "/" ? (o && f(),
            s()) : c === ":" ? (f(),
            r = 1) : p();
            break;
        case 4:
            p(),
            r = u;
            break;
        case 1:
            c === "(" ? r = 2 : r5.test(c) ? p() : (f(),
            r = 0,
            c !== "*" && c !== "?" && c !== "+" && i--);
            break;
        case 2:
            c === ")" ? l[l.length - 1] == "\\" ? l = l.slice(0, -1) + c : r = 3 : l += c;
            break;
        case 3:
            f(),
            r = 0,
            c !== "*" && c !== "?" && c !== "+" && i--,
            l = "";
            break;
        default:
            t("Unknown state");
            break
        }
    }
    return r === 2 && t(`Unfinished custom RegExp for param "${o}"`),
    f(),
    s(),
    n
}
function n5(e, t, r) {
    const u = Q4(u5(e.path), r)
      , n = Le(u, {
        record: e,
        parent: t,
        children: [],
        alias: []
    });
    return t && !n.record.aliasOf == !t.record.aliasOf && t.children.push(n),
    n
}
function a5(e, t) {
    const r = []
      , u = new Map;
    t = Xf({
        strict: !1,
        end: !0,
        sensitive: !1
    }, t);
    function n(f) {
        return u.get(f)
    }
    function a(f, p, h) {
        const d = !h
          , m = s5(f);
        m.aliasOf = h && h.record;
        const v = Xf(t, f)
          , w = [m];
        if ("alias"in f) {
            const b = typeof f.alias == "string" ? [f.alias] : f.alias;
            for (const y of b)
                w.push(Le({}, m, {
                    components: h ? h.record.components : m.components,
                    path: y,
                    aliasOf: h ? h.record : m
                }))
        }
        let A, g;
        for (const b of w) {
            const {path: y} = b;
            if (p && y[0] !== "/") {
                const E = p.record.path
                  , x = E[E.length - 1] === "/" ? "" : "/";
                b.path = p.record.path + (y && x + y)
            }
            if (A = n5(b, p, v),
            h ? h.alias.push(A) : (g = g || A,
            g !== A && g.alias.push(A),
            d && f.name && !Jf(A) && s(f.name)),
            th(A) && c(A),
            m.children) {
                const E = m.children;
                for (let x = 0; x < E.length; x++)
                    a(E[x], A, h && h.children[x])
            }
            h = h || A
        }
        return g ? () => {
            s(g)
        }
        : aa
    }
    function s(f) {
        if (Z1(f)) {
            const p = u.get(f);
            p && (u.delete(f),
            r.splice(r.indexOf(p), 1),
            p.children.forEach(s),
            p.alias.forEach(s))
        } else {
            const p = r.indexOf(f);
            p > -1 && (r.splice(p, 1),
            f.record.name && u.delete(f.record.name),
            f.children.forEach(s),
            f.alias.forEach(s))
        }
    }
    function i() {
        return r
    }
    function c(f) {
        const p = c5(f, r);
        r.splice(p, 0, f),
        f.record.name && !Jf(f) && u.set(f.record.name, f)
    }
    function o(f, p) {
        let h, d = {}, m, v;
        if ("name"in f && f.name) {
            if (h = u.get(f.name),
            !h)
                throw An(1, {
                    location: f
                });
            v = h.record.name,
            d = Le(Yf(p.params, h.keys.filter(g => !g.optional).concat(h.parent ? h.parent.keys.filter(g => g.optional) : []).map(g => g.name)), f.params && Yf(f.params, h.keys.map(g => g.name))),
            m = h.stringify(d)
        } else if (f.path != null)
            m = f.path,
            h = r.find(g => g.re.test(m)),
            h && (d = h.parse(m),
            v = h.record.name);
        else {
            if (h = p.name ? u.get(p.name) : r.find(g => g.re.test(p.path)),
            !h)
                throw An(1, {
                    location: f,
                    currentLocation: p
                });
            v = h.record.name,
            d = Le({}, p.params, f.params),
            m = h.stringify(d)
        }
        const w = [];
        let A = h;
        for (; A; )
            w.unshift(A.record),
            A = A.parent;
        return {
            name: v,
            path: m,
            params: d,
            matched: w,
            meta: o5(w)
        }
    }
    e.forEach(f => a(f));
    function l() {
        r.length = 0,
        u.clear()
    }
    return {
        addRoute: a,
        resolve: o,
        removeRoute: s,
        clearRoutes: l,
        getRoutes: i,
        getRecordMatcher: n
    }
}
function Yf(e, t) {
    const r = {};
    for (const u of t)
        u in e && (r[u] = e[u]);
    return r
}
function s5(e) {
    return {
        path: e.path,
        redirect: e.redirect,
        name: e.name,
        meta: e.meta || {},
        aliasOf: void 0,
        beforeEnter: e.beforeEnter,
        props: i5(e),
        children: e.children || [],
        instances: {},
        leaveGuards: new Set,
        updateGuards: new Set,
        enterCallbacks: {},
        components: "components"in e ? e.components || null : e.component && {
            default: e.component
        }
    }
}
function i5(e) {
    const t = {}
      , r = e.props || !1;
    if ("component"in e)
        t.default = r;
    else
        for (const u in e.components)
            t[u] = typeof r == "object" ? r[u] : r;
    return t
}
function Jf(e) {
    for (; e; ) {
        if (e.record.aliasOf)
            return !0;
        e = e.parent
    }
    return !1
}
function o5(e) {
    return e.reduce( (t, r) => Le(t, r.meta), {})
}
function Xf(e, t) {
    const r = {};
    for (const u in e)
        r[u] = u in t ? t[u] : e[u];
    return r
}
function c5(e, t) {
    let r = 0
      , u = t.length;
    for (; r !== u; ) {
        const a = r + u >> 1;
        eh(e, t[a]) < 0 ? u = a : r = a + 1
    }
    const n = l5(e);
    return n && (u = t.lastIndexOf(n, u - 1)),
    u
}
function l5(e) {
    let t = e;
    for (; t = t.parent; )
        if (th(t) && eh(e, t) === 0)
            return t
}
function th({record: e}) {
    return !!(e.name || e.components && Object.keys(e.components).length || e.redirect)
}
function f5(e) {
    const t = {};
    if (e === "" || e === "?")
        return t;
    const u = (e[0] === "?" ? e.slice(1) : e).split("&");
    for (let n = 0; n < u.length; ++n) {
        const a = u[n].replace(W1, " ")
          , s = a.indexOf("=")
          , i = Da(s < 0 ? a : a.slice(0, s))
          , c = s < 0 ? null : Da(a.slice(s + 1));
        if (i in t) {
            let o = t[i];
            Kt(o) || (o = t[i] = [o]),
            o.push(c)
        } else
            t[i] = c
    }
    return t
}
function Zf(e) {
    let t = "";
    for (let r in e) {
        const u = e[r];
        if (r = L4(r),
        u == null) {
            u !== void 0 && (t += (t.length ? "&" : "") + r);
            continue
        }
        (Kt(u) ? u.map(a => a && ic(a)) : [u && ic(u)]).forEach(a => {
            a !== void 0 && (t += (t.length ? "&" : "") + r,
            a != null && (t += "=" + a))
        }
        )
    }
    return t
}
function d5(e) {
    const t = {};
    for (const r in e) {
        const u = e[r];
        u !== void 0 && (t[r] = Kt(u) ? u.map(n => n == null ? null : "" + n) : u == null ? u : "" + u)
    }
    return t
}
const _l = Symbol("")
  , Qf = Symbol("")
  , Ti = Symbol("")
  , yl = Symbol("")
  , cc = Symbol("");
function Un() {
    let e = [];
    function t(u) {
        return e.push(u),
        () => {
            const n = e.indexOf(u);
            n > -1 && e.splice(n, 1)
        }
    }
    function r() {
        e = []
    }
    return {
        add: t,
        list: () => e.slice(),
        reset: r
    }
}
function rh(e, t, r) {
    const u = () => {
        e[t].delete(r)
    }
    ;
    ku(u),
    Zc(u),
    Xc( () => {
        e[t].add(r)
    }
    ),
    e[t].add(r)
}
function p5(e) {
    const t = ze(_l, {}).value;
    t && rh(t, "leaveGuards", e)
}
function h5(e) {
    const t = ze(_l, {}).value;
    t && rh(t, "updateGuards", e)
}
function Hr(e, t, r, u, n, a=s => s()) {
    const s = u && (u.enterCallbacks[n] = u.enterCallbacks[n] || []);
    return () => new Promise( (i, c) => {
        const o = p => {
            p === !1 ? c(An(4, {
                from: r,
                to: t
            })) : p instanceof Error ? c(p) : J4(p) ? c(An(2, {
                from: t,
                to: p
            })) : (s && u.enterCallbacks[n] === s && typeof p == "function" && s.push(p),
            i())
        }
          , l = a( () => e.call(u && u.instances[n], t, r, o));
        let f = Promise.resolve(l);
        e.length < 3 && (f = f.then(o)),
        f.catch(p => c(p))
    }
    )
}
function mo(e, t, r, u, n=a => a()) {
    const a = [];
    for (const s of e)
        for (const i in s.components) {
            let c = s.components[i];
            if (!(t !== "beforeRouteEnter" && !s.instances[i]))
                if (m5(c)) {
                    const l = (c.__vccOpts || c)[t];
                    l && a.push(Hr(l, r, u, s, i, n))
                } else {
                    let o = c();
                    a.push( () => o.then(l => {
                        if (!l)
                            return Promise.reject(new Error(`Couldn't resolve component "${i}" at "${s.path}"`));
                        const f = _4(l) ? l.default : l;
                        s.components[i] = f;
                        const h = (f.__vccOpts || f)[t];
                        return h && Hr(h, r, u, s, i, n)()
                    }
                    ))
                }
        }
    return a
}
function m5(e) {
    return typeof e == "object" || "displayName"in e || "props"in e || "__vccOpts"in e
}
function ed(e) {
    const t = ze(Ti)
      , r = ze(yl)
      , u = ne( () => {
        const c = I(e.to);
        return t.resolve(c)
    }
    )
      , n = ne( () => {
        const {matched: c} = u.value
          , {length: o} = c
          , l = c[o - 1]
          , f = r.matched;
        if (!l || !f.length)
            return -1;
        const p = f.findIndex(En.bind(null, l));
        if (p > -1)
            return p;
        const h = td(c[o - 2]);
        return o > 1 && td(l) === h && f[f.length - 1].path !== h ? f.findIndex(En.bind(null, c[o - 2])) : p
    }
    )
      , a = ne( () => n.value > -1 && _5(r.params, u.value.params))
      , s = ne( () => n.value > -1 && n.value === r.matched.length - 1 && J1(r.params, u.value.params));
    function i(c={}) {
        return v5(c) ? t[I(e.replace) ? "replace" : "push"](I(e.to)).catch(aa) : Promise.resolve()
    }
    return {
        route: u,
        href: ne( () => u.value.href),
        isActive: a,
        isExactActive: s,
        navigate: i
    }
}
const g5 = Me({
    name: "RouterLink",
    compatConfig: {
        MODE: 3
    },
    props: {
        to: {
            type: [String, Object],
            required: !0
        },
        replace: Boolean,
        activeClass: String,
        exactActiveClass: String,
        custom: Boolean,
        ariaCurrentValue: {
            type: String,
            default: "page"
        }
    },
    useLink: ed,
    setup(e, {slots: t}) {
        const r = Yt(ed(e))
          , {options: u} = ze(Ti)
          , n = ne( () => ({
            [rd(e.activeClass, u.linkActiveClass, "router-link-active")]: r.isActive,
            [rd(e.exactActiveClass, u.linkExactActiveClass, "router-link-exact-active")]: r.isExactActive
        }));
        return () => {
            const a = t.default && t.default(r);
            return e.custom ? a : Ln("a", {
                "aria-current": r.isExactActive ? e.ariaCurrentValue : null,
                href: r.href,
                onClick: r.navigate,
                class: n.value
            }, a)
        }
    }
})
  , b5 = g5;
function v5(e) {
    if (!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) && !e.defaultPrevented && !(e.button !== void 0 && e.button !== 0)) {
        if (e.currentTarget && e.currentTarget.getAttribute) {
            const t = e.currentTarget.getAttribute("target");
            if (/\b_blank\b/i.test(t))
                return
        }
        return e.preventDefault && e.preventDefault(),
        !0
    }
}
function _5(e, t) {
    for (const r in t) {
        const u = t[r]
          , n = e[r];
        if (typeof u == "string") {
            if (u !== n)
                return !1
        } else if (!Kt(n) || n.length !== u.length || u.some( (a, s) => a !== n[s]))
            return !1
    }
    return !0
}
function td(e) {
    return e ? e.aliasOf ? e.aliasOf.path : e.path : ""
}
const rd = (e, t, r) => e ?? t ?? r
  , y5 = Me({
    name: "RouterView",
    inheritAttrs: !1,
    props: {
        name: {
            type: String,
            default: "default"
        },
        route: Object
    },
    compatConfig: {
        MODE: 3
    },
    setup(e, {attrs: t, slots: r}) {
        const u = ze(cc)
          , n = ne( () => e.route || u.value)
          , a = ze(Qf, 0)
          , s = ne( () => {
            let o = I(a);
            const {matched: l} = n.value;
            let f;
            for (; (f = l[o]) && !f.components; )
                o++;
            return o
        }
        )
          , i = ne( () => n.value.matched[s.value]);
        xu(Qf, ne( () => s.value + 1)),
        xu(_l, i),
        xu(cc, n);
        const c = le();
        return at( () => [c.value, i.value, e.name], ([o,l,f], [p,h,d]) => {
            l && (l.instances[f] = o,
            h && h !== l && o && o === p && (l.leaveGuards.size || (l.leaveGuards = h.leaveGuards),
            l.updateGuards.size || (l.updateGuards = h.updateGuards))),
            o && l && (!h || !En(l, h) || !p) && (l.enterCallbacks[f] || []).forEach(m => m(o))
        }
        , {
            flush: "post"
        }),
        () => {
            const o = n.value
              , l = e.name
              , f = i.value
              , p = f && f.components[l];
            if (!p)
                return ud(r.default, {
                    Component: p,
                    route: o
                });
            const h = f.props[l]
              , d = h ? h === !0 ? o.params : typeof h == "function" ? h(o) : h : null
              , v = Ln(p, Le({}, d, t, {
                onVnodeUnmounted: w => {
                    w.component.isUnmounted && (f.instances[l] = null)
                }
                ,
                ref: c
            }));
            return ud(r.default, {
                Component: v,
                route: o
            }) || v
        }
    }
});
function ud(e, t) {
    if (!e)
        return null;
    const r = e(t);
    return r.length === 1 ? r[0] : r
}
const E5 = y5;
function A5(e) {
    const t = a5(e.routes, e)
      , r = e.parseQuery || f5
      , u = e.stringifyQuery || Zf
      , n = e.history
      , a = Un()
      , s = Un()
      , i = Un()
      , c = oi(Ir);
    let o = Ir;
    zu && e.scrollBehavior && "scrollRestoration"in history && (history.scrollRestoration = "manual");
    const l = po.bind(null, $ => "" + $)
      , f = po.bind(null, R4)
      , p = po.bind(null, Da);
    function h($, re) {
        let Z, se;
        return Z1($) ? (Z = t.getRecordMatcher($),
        se = re) : se = $,
        t.addRoute(se, Z)
    }
    function d($) {
        const re = t.getRecordMatcher($);
        re && t.removeRoute(re)
    }
    function m() {
        return t.getRoutes().map($ => $.record)
    }
    function v($) {
        return !!t.getRecordMatcher($)
    }
    function w($, re) {
        if (re = Le({}, re || c.value),
        typeof $ == "string") {
            const T = ho(r, $, re.path)
              , B = t.resolve({
                path: T.path
            }, re)
              , V = n.createHref(T.fullPath);
            return Le(T, B, {
                params: p(B.params),
                hash: Da(T.hash),
                redirectedFrom: void 0,
                href: V
            })
        }
        let Z;
        if ($.path != null)
            Z = Le({}, $, {
                path: ho(r, $.path, re.path).path
            });
        else {
            const T = Le({}, $.params);
            for (const B in T)
                T[B] == null && delete T[B];
            Z = Le({}, $, {
                params: f(T)
            }),
            re.params = f(re.params)
        }
        const se = t.resolve(Z, re)
          , ye = $.hash || "";
        se.params = l(p(se.params));
        const xe = B4(u, Le({}, $, {
            hash: S4(ye),
            path: se.path
        }))
          , C = n.createHref(xe);
        return Le({
            fullPath: xe,
            hash: ye,
            query: u === Zf ? d5($.query) : $.query || {}
        }, se, {
            redirectedFrom: void 0,
            href: C
        })
    }
    function A($) {
        return typeof $ == "string" ? ho(r, $, c.value.path) : Le({}, $)
    }
    function g($, re) {
        if (o !== $)
            return An(8, {
                from: re,
                to: $
            })
    }
    function b($) {
        return x($)
    }
    function y($) {
        return b(Le(A($), {
            replace: !0
        }))
    }
    function E($) {
        const re = $.matched[$.matched.length - 1];
        if (re && re.redirect) {
            const {redirect: Z} = re;
            let se = typeof Z == "function" ? Z($) : Z;
            return typeof se == "string" && (se = se.includes("?") || se.includes("#") ? se = A(se) : {
                path: se
            },
            se.params = {}),
            Le({
                query: $.query,
                hash: $.hash,
                params: se.path != null ? {} : $.params
            }, se)
        }
    }
    function x($, re) {
        const Z = o = w($)
          , se = c.value
          , ye = $.state
          , xe = $.force
          , C = $.replace === !0
          , T = E(Z);
        if (T)
            return x(Le(A(T), {
                state: typeof T == "object" ? Le({}, ye, T.state) : ye,
                force: xe,
                replace: C
            }), re || Z);
        const B = Z;
        B.redirectedFrom = re;
        let V;
        return !xe && k4(u, se, Z) && (V = An(16, {
            to: B,
            from: se
        }),
        fe(se, se, !0, !1)),
        (V ? Promise.resolve(V) : q(B, se)).catch(j => hr(j) ? hr(j, 2) ? j : ue(j) : X(j, B, se)).then(j => {
            if (j) {
                if (hr(j, 2))
                    return x(Le({
                        replace: C
                    }, A(j.to), {
                        state: typeof j.to == "object" ? Le({}, ye, j.to.state) : ye,
                        force: xe
                    }), re || B)
            } else
                j = S(B, se, !0, C, ye);
            return O(B, se, j),
            j
        }
        )
    }
    function L($, re) {
        const Z = g($, re);
        return Z ? Promise.reject(Z) : Promise.resolve()
    }
    function R($) {
        const re = He.values().next().value;
        return re && typeof re.runWithContext == "function" ? re.runWithContext($) : $()
    }
    function q($, re) {
        let Z;
        const [se,ye,xe] = D5($, re);
        Z = mo(se.reverse(), "beforeRouteLeave", $, re);
        for (const T of se)
            T.leaveGuards.forEach(B => {
                Z.push(Hr(B, $, re))
            }
            );
        const C = L.bind(null, $, re);
        return Z.push(C),
        _e(Z).then( () => {
            Z = [];
            for (const T of a.list())
                Z.push(Hr(T, $, re));
            return Z.push(C),
            _e(Z)
        }
        ).then( () => {
            Z = mo(ye, "beforeRouteUpdate", $, re);
            for (const T of ye)
                T.updateGuards.forEach(B => {
                    Z.push(Hr(B, $, re))
                }
                );
            return Z.push(C),
            _e(Z)
        }
        ).then( () => {
            Z = [];
            for (const T of xe)
                if (T.beforeEnter)
                    if (Kt(T.beforeEnter))
                        for (const B of T.beforeEnter)
                            Z.push(Hr(B, $, re));
                    else
                        Z.push(Hr(T.beforeEnter, $, re));
            return Z.push(C),
            _e(Z)
        }
        ).then( () => ($.matched.forEach(T => T.enterCallbacks = {}),
        Z = mo(xe, "beforeRouteEnter", $, re, R),
        Z.push(C),
        _e(Z))).then( () => {
            Z = [];
            for (const T of s.list())
                Z.push(Hr(T, $, re));
            return Z.push(C),
            _e(Z)
        }
        ).catch(T => hr(T, 8) ? T : Promise.reject(T))
    }
    function O($, re, Z) {
        i.list().forEach(se => R( () => se($, re, Z)))
    }
    function S($, re, Z, se, ye) {
        const xe = g($, re);
        if (xe)
            return xe;
        const C = re === Ir
          , T = zu ? history.state : {};
        Z && (se || C ? n.replace($.fullPath, Le({
            scroll: C && T && T.scroll
        }, ye)) : n.push($.fullPath, ye)),
        c.value = $,
        fe($, re, Z, C),
        ue()
    }
    let F;
    function W() {
        F || (F = n.listen( ($, re, Z) => {
            if (!it.listening)
                return;
            const se = w($)
              , ye = E(se);
            if (ye) {
                x(Le(ye, {
                    replace: !0
                }), se).catch(aa);
                return
            }
            o = se;
            const xe = c.value;
            zu && H4(Hf(xe.fullPath, Z.delta), xi()),
            q(se, xe).catch(C => hr(C, 12) ? C : hr(C, 2) ? (x(C.to, se).then(T => {
                hr(T, 20) && !Z.delta && Z.type === wa.pop && n.go(-1, !1)
            }
            ).catch(aa),
            Promise.reject()) : (Z.delta && n.go(-Z.delta, !1),
            X(C, se, xe))).then(C => {
                C = C || S(se, xe, !1),
                C && (Z.delta && !hr(C, 8) ? n.go(-Z.delta, !1) : Z.type === wa.pop && hr(C, 20) && n.go(-1, !1)),
                O(se, xe, C)
            }
            ).catch(aa)
        }
        ))
    }
    let z = Un(), K = Un(), ae;
    function X($, re, Z) {
        ue($);
        const se = K.list();
        return se.length ? se.forEach(ye => ye($, re, Z)) : console.error($),
        Promise.reject($)
    }
    function Q() {
        return ae && c.value !== Ir ? Promise.resolve() : new Promise( ($, re) => {
            z.add([$, re])
        }
        )
    }
    function ue($) {
        return ae || (ae = !$,
        W(),
        z.list().forEach( ([re,Z]) => $ ? Z($) : re()),
        z.reset()),
        $
    }
    function fe($, re, Z, se) {
        const {scrollBehavior: ye} = e;
        if (!zu || !ye)
            return Promise.resolve();
        const xe = !Z && G4(Hf($.fullPath, 0)) || (se || !Z) && history.state && history.state.scroll || null;
        return cr().then( () => ye($, re, xe)).then(C => C && V4(C)).catch(C => X(C, $, re))
    }
    const be = $ => n.go($);
    let Ve;
    const He = new Set
      , it = {
        currentRoute: c,
        listening: !0,
        addRoute: h,
        removeRoute: d,
        clearRoutes: t.clearRoutes,
        hasRoute: v,
        getRoutes: m,
        resolve: w,
        options: e,
        push: b,
        replace: y,
        go: be,
        back: () => be(-1),
        forward: () => be(1),
        beforeEach: a.add,
        beforeResolve: s.add,
        afterEach: i.add,
        onError: K.add,
        isReady: Q,
        install($) {
            const re = this;
            $.component("RouterLink", b5),
            $.component("RouterView", E5),
            $.config.globalProperties.$router = re,
            Object.defineProperty($.config.globalProperties, "$route", {
                enumerable: !0,
                get: () => I(c)
            }),
            zu && !Ve && c.value === Ir && (Ve = !0,
            b(n.location).catch(ye => {}
            ));
            const Z = {};
            for (const ye in Ir)
                Object.defineProperty(Z, ye, {
                    get: () => c.value[ye],
                    enumerable: !0
                });
            $.provide(Ti, re),
            $.provide(yl, Fc(Z)),
            $.provide(cc, c);
            const se = $.unmount;
            He.add($),
            $.unmount = function() {
                He.delete($),
                He.size < 1 && (o = Ir,
                F && F(),
                F = null,
                c.value = Ir,
                Ve = !1,
                ae = !1),
                se()
            }
        }
    };
    function _e($) {
        return $.reduce( (re, Z) => re.then( () => R(Z)), Promise.resolve())
    }
    return it
}
function D5(e, t) {
    const r = []
      , u = []
      , n = []
      , a = Math.max(t.matched.length, e.matched.length);
    for (let s = 0; s < a; s++) {
        const i = t.matched[s];
        i && (e.matched.find(o => En(o, i)) ? u.push(i) : r.push(i));
        const c = e.matched[s];
        c && (t.matched.find(o => En(o, c)) || n.push(c))
    }
    return [r, u, n]
}
function Ua() {
    return ze(Ti)
}
function El(e) {
    return ze(yl)
}
function nd(e) {
    try {
        return JSON.parse(e || "{}")
    } catch (t) {
        return console.error("[SSR] On state deserialization -", t, e),
        {}
    }
}
const ad = e => {
    window.location.href = e
}
;
function w5(e=ad) {
    return {
        writeResponse: () => console.warn("[SSR] Do not call writeResponse in browser"),
        redirect: (t, r) => t.startsWith("/") ? e(t) : ad(t)
    }
}
const C5 = async function(t, r) {
    !r && typeof t == "function" && (r = t,
    t = {});
    const {url: u=new URL(window.location.href), transformState: n=nd, spaRedirect: a} = t || {}
      , s = await n(window.__INITIAL_STATE__, nd)
      , {redirect: i, writeResponse: c} = w5(a)
      , o = {
        url: u,
        isClient: !0,
        initialState: s || {},
        writeResponse: c,
        redirect: i
    };
    return r && await r(o),
    o
}
  , Jn = "/";
function lc(e, t) {
    return e.startsWith(t) ? e : t + e
}
function x5(e, t) {
    return e.startsWith(t) ? e.slice(t.length) : e
}
function sd(e, t) {
    return e.endsWith(t) ? e : e + t
}
function T5(e, t) {
    return e.endsWith(t) ? e.slice(0, -1 * t.length) : e
}
function O5(e) {
    return typeof e == "string" && !(e || "").includes("://") && (e = "http://e.g" + lc(e, Jn)),
    new URL(e.toString())
}
function S5(e, t) {
    e = O5(e),
    e.pathname = sd(e.pathname, Jn);
    let r = x5(e.href, e.origin);
    return t && (t = sd(lc(t, Jn), Jn),
    r.indexOf(t) === 0 && (r = lc(r.replace(t, ""), Jn))),
    r
}
function L5(e) {
    e.forEach(t => {
        const r = t.props;
        t.props = u => {
            const n = r === !0 ? u.params : typeof r == "function" ? r(u) : r;
            return {
                ...(u.meta.hmr || {}).value,
                ...u.meta.state || {},
                ...n || {}
            }
        }
    }
    )
}
const id = Me({
    name: "ClientOnly",
    setup(e, {slots: t}) {
        const r = le(!1);
        return jt( () => {
            r.value = !0
        }
        ),
        () => r.value && t.default ? t.default() : null
    }
})
  , uh = Symbol();
function N5(e, t) {
    e.provide(uh, t)
}
function p7() {
    return ze(uh)
}
const R5 = async function(t, {routes: r, base: u, routerOptions: n={}, pageProps: a={
    passToPage: !0
}, debug: s={}, ...i}, c) {
    a && a.passToPage && L5(r);
    const o = Bp(t)
      , l = new URL(window.location.href)
      , f = u && T5(u({
        url: l
    }), "/")
      , p = A5({
        ...n,
        history: Y4(f),
        routes: r
    })
      , h = await C5({
        ...i,
        url: l,
        spaRedirect: v => p.push(v)
    });
    N5(o, h);
    let d, m = !0;
    p.beforeEach(v => {
        (m || d && d === v.path) && (m = !1,
        d = v.path,
        v.meta.state = h.initialState)
    }
    ),
    c && await c({
        app: o,
        router: p,
        initialRoute: p.resolve(S5(l, f)),
        ...h
    }),
    o.use(p),
    s.mount !== !1 && (await p.isReady(),
    o.mount("#app", !0))
};
var P5 = !1;
/*!
  * pinia v2.0.22
  * (c) 2022 Eduardo San Martin Morote
  * @license MIT
  */
let nh;
const Oi = e => nh = e
  , ah = Symbol();
function fc(e) {
    return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function"
}
var ia;
(function(e) {
    e.direct = "direct",
    e.patchObject = "patch object",
    e.patchFunction = "patch function"
}
)(ia || (ia = {}));
function F5() {
    const e = ui(!0)
      , t = e.run( () => le({}));
    let r = []
      , u = [];
    const n = pn({
        install(a) {
            Oi(n),
            n._a = a,
            a.provide(ah, n),
            a.config.globalProperties.$pinia = n,
            u.forEach(s => r.push(s)),
            u = []
        },
        use(a) {
            return !this._a && !P5 ? u.push(a) : r.push(a),
            this
        },
        _p: r,
        _a: null,
        _e: e,
        _s: new Map,
        state: t
    });
    return n
}
const sh = () => {}
;
function od(e, t, r, u=sh) {
    e.push(t);
    const n = () => {
        const a = e.indexOf(t);
        a > -1 && (e.splice(a, 1),
        u())
    }
    ;
    return !r && dt() && ku(n),
    n
}
function Hu(e, ...t) {
    e.slice().forEach(r => {
        r(...t)
    }
    )
}
function dc(e, t) {
    e instanceof Map && t instanceof Map && t.forEach( (r, u) => e.set(u, r)),
    e instanceof Set && t instanceof Set && t.forEach(e.add, e);
    for (const r in t) {
        if (!t.hasOwnProperty(r))
            continue;
        const u = t[r]
          , n = e[r];
        fc(n) && fc(u) && e.hasOwnProperty(r) && !Be(u) && !nr(u) ? e[r] = dc(n, u) : e[r] = u
    }
    return e
}
const ih = Symbol();
function B5(e) {
    return Object.defineProperty(e, ih, {})
}
function k5(e) {
    return !fc(e) || !e.hasOwnProperty(ih)
}
const {assign: yr} = Object;
function I5(e) {
    return !!(Be(e) && e.effect)
}
function $5(e, t, r, u) {
    const {state: n, actions: a, getters: s} = t
      , i = r.state.value[e];
    let c;
    function o() {
        i || (r.state.value[e] = n ? n() : {});
        const l = b2(r.state.value[e]);
        return yr(l, a, Object.keys(s || {}).reduce( (f, p) => (f[p] = pn(ne( () => {
            Oi(r);
            const h = r._s.get(e);
            return s[p].call(h, h)
        }
        )),
        f), {}))
    }
    return c = oh(e, o, t, r, u, !0),
    c.$reset = function() {
        const f = n ? n() : {};
        this.$patch(p => {
            yr(p, f)
        }
        )
    }
    ,
    c
}
function oh(e, t, r={}, u, n, a) {
    let s;
    const i = yr({
        actions: {}
    }, r)
      , c = {
        deep: !0
    };
    let o, l, f = pn([]), p = pn([]), h;
    const d = u.state.value[e];
    !a && !d && (u.state.value[e] = {}),
    le({});
    let m;
    function v(x) {
        let L;
        o = l = !1,
        typeof x == "function" ? (x(u.state.value[e]),
        L = {
            type: ia.patchFunction,
            storeId: e,
            events: h
        }) : (dc(u.state.value[e], x),
        L = {
            type: ia.patchObject,
            payload: x,
            storeId: e,
            events: h
        });
        const R = m = Symbol();
        cr().then( () => {
            m === R && (o = !0)
        }
        ),
        l = !0,
        Hu(f, L, u.state.value[e])
    }
    const w = sh;
    function A() {
        s.stop(),
        f = [],
        p = [],
        u._s.delete(e)
    }
    function g(x, L) {
        return function() {
            Oi(u);
            const R = Array.from(arguments)
              , q = []
              , O = [];
            function S(z) {
                q.push(z)
            }
            function F(z) {
                O.push(z)
            }
            Hu(p, {
                args: R,
                name: x,
                store: y,
                after: S,
                onError: F
            });
            let W;
            try {
                W = L.apply(this && this.$id === e ? this : y, R)
            } catch (z) {
                throw Hu(O, z),
                z
            }
            return W instanceof Promise ? W.then(z => (Hu(q, z),
            z)).catch(z => (Hu(O, z),
            Promise.reject(z))) : (Hu(q, W),
            W)
        }
    }
    const b = {
        _p: u,
        $id: e,
        $onAction: od.bind(null, p),
        $patch: v,
        $reset: w,
        $subscribe(x, L={}) {
            const R = od(f, x, L.detached, () => q())
              , q = s.run( () => at( () => u.state.value[e], O => {
                (L.flush === "sync" ? l : o) && x({
                    storeId: e,
                    type: ia.direct,
                    events: h
                }, O)
            }
            , yr({}, c, L)));
            return R
        },
        $dispose: A
    }
      , y = Yt(yr({}, b));
    u._s.set(e, y);
    const E = u._e.run( () => (s = ui(),
    s.run( () => t())));
    for (const x in E) {
        const L = E[x];
        if (Be(L) && !I5(L) || nr(L))
            a || (d && k5(L) && (Be(L) ? L.value = d[x] : dc(L, d[x])),
            u.state.value[e][x] = L);
        else if (typeof L == "function") {
            const R = g(x, L);
            E[x] = R,
            i.actions[x] = L
        }
    }
    return yr(y, E),
    yr(De(y), E),
    Object.defineProperty(y, "$state", {
        get: () => u.state.value[e],
        set: x => {
            v(L => {
                yr(L, x)
            }
            )
        }
    }),
    u._p.forEach(x => {
        yr(y, s.run( () => x({
            store: y,
            app: u._a,
            pinia: u,
            options: i
        })))
    }
    ),
    d && a && r.hydrate && r.hydrate(y.$state, d),
    o = !0,
    l = !0,
    y
}
function Si(e, t, r) {
    let u, n;
    const a = typeof t == "function";
    typeof e == "string" ? (u = e,
    n = a ? r : t) : (n = e,
    u = e.id);
    function s(i, c) {
        const o = dt();
        return i = i || o && ze(ah),
        i && Oi(i),
        i = nh,
        i._s.has(u) || (a ? oh(u, t, n, i) : $5(u, n, i)),
        i._s.get(u)
    }
    return s.$id = u,
    s
}
function h7(e) {
    {
        e = De(e);
        const t = {};
        for (const r in e) {
            const u = e[r];
            (Be(u) || nr(u)) && (t[r] = v2(e, r))
        }
        return t
    }
}
const M5 = () => Ie( () => import("./index-e774e785.js"), ["assets/index-e774e785.js", "assets/route-block-83d24a4e.js", "assets/index-9bc21176.css"])
  , q5 = () => Ie( () => import("./delete_topup-c06ec327.js"), [])
  , j5 = () => Ie( () => import("./cart-e537fa6a.js").then(e => e.c), ["assets/cart-e537fa6a.js", "assets/TopUpModal-8b8db944.js", "assets/TopUpModal-dc1f33b7.css", "assets/route-block-83d24a4e.js", "assets/cart-4b10466b.css"])
  , U5 = () => Ie( () => import("./_...all_-5529e652.js"), ["assets/_...all_-5529e652.js", "assets/route-block-83d24a4e.js"])
  , V5 = () => Ie( () => import("./_slug_-cb5169bf.js").then(e => e.d), ["assets/_slug_-cb5169bf.js", "assets/TopUpModal-8b8db944.js", "assets/TopUpModal-dc1f33b7.css", "assets/vue-datepicker-748359e3.js", "assets/route-block-83d24a4e.js", "assets/_slug_-8d2b1ab4.css"])
  , H5 = () => Ie( () => import("./_slug_-38b8520d.js"), ["assets/_slug_-38b8520d.js", "assets/route-block-83d24a4e.js", "assets/_slug_-e120e8fb.css"])
  , G5 = [{
    name: "index",
    path: "/",
    component: M5,
    props: !0,
    meta: {
        requiresAuth: !1
    }
}, {
    name: "delete_topup",
    path: "/delete_topup",
    component: q5,
    props: !0,
    meta: {
        requiresAuth: !0
    }
}, {
    name: "cart",
    path: "/cart",
    component: j5,
    props: !0,
    meta: {
        requiresAuth: !0
    },
    requiresAuth: !0
}, {
    name: "all",
    path: "/:all(.*)*",
    component: U5,
    props: !0,
    redirect: {
        name: "index"
    },
    meta: {
        requiresAuth: !1
    }
}, {
    name: "slug",
    path: "/:slug",
    component: V5,
    props: !0,
    meta: {
        requiresAuth: !1
    }
}, {
    name: "news-slug",
    path: "/news/:slug",
    component: H5,
    props: !0,
    meta: {
        requiresAuth: !1
    }
}]
  , W5 = {
    class: "modal-content"
}
  , z5 = {
    class: "modal-card"
}
  , K5 = Me({
    __name: "NotificationModal",
    props: {
        noscroll: {
            type: Boolean,
            default: !1
        },
        noclose: {
            type: Boolean,
            default: !1
        }
    },
    setup(e, {expose: t}) {
        const r = le(!1)
          , u = e;
        mi( () => {
            r.value ? u.noscroll && document.body.classList.add("noscroll") : document.body.classList.remove("noscroll")
        }
        );
        const n = () => {
            r.value = !0
        }
          , a = () => {
            r.value = !1
        }
        ;
        return t({
            isOpen: r,
            open: n,
            close: a
        }),
        (s, i) => (de(),
        Xe(tl, {
            to: "body"
        }, [oe(Nn, {
            name: "fade-slow"
        }, {
            default: ke( () => [I(r) ? (de(),
            Ae("div", Ba({
                key: 0,
                class: "modal"
            }, s.$attrs, {
                onClick: i[1] || (i[1] = c => !s.noclose && a())
            }), [k("div", W5, [k("div", z5, [hi(s.$slots, "default", {}, void 0, !0)]), s.noclose ? Nt("", !0) : (de(),
            Ae("span", {
                key: 0,
                class: "modal-close",
                onClick: i[0] || (i[0] = c => a())
            }))])], 16)) : Nt("", !0)]),
            _: 3
        })]))
    }
});
const fu = (e, t) => {
    const r = e.__vccOpts || e;
    for (const [u,n] of t)
        r[u] = n;
    return r
}
  , Y5 = fu(K5, [["__scopeId", "data-v-7a7b9f75"]])
  , J5 = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "50",
    height: "43"
}
  , X5 = k("path", {
    style: {
        stroke: "none",
        "fill-rule": "evenodd",
        fill: "#000",
        "fill-opacity": "1"
    },
    d: "M4.621 0h14.422c1.238 0 2.371.504 3.18 1.313a4.468 4.468 0 0 1 1.316 3.171v12.711h-1.293V4.922H1.402v30.406H4.48v4.692c0 .636.11 1.25.313 1.82h-.172a4.497 4.497 0 0 1-3.18-1.313 4.47 4.47 0 0 1-1.316-3.175V4.484c0-1.23.508-2.363 1.316-3.171A4.462 4.462 0 0 1 4.621 0Zm27.59 3.02a.839.839 0 0 1 1.18.074.84.84 0 0 1-.078 1.176l-1.239 1.082a9.989 9.989 0 0 1 5.223 2.71c1.738 1.735 2.871 4.18 2.957 7.141a.837.837 0 0 1-1.672.043c-.074-2.5-1.016-4.55-2.469-5.996-1.12-1.121-2.554-1.879-4.129-2.215L33 8.25a.837.837 0 0 1-1.285 1.07l-2.313-2.765a.834.834 0 0 1 .086-1.164Zm17.664 21.1v14.395a4.5 4.5 0 0 1-1.316 3.172A4.469 4.469 0 0 1 45.379 43H13.438a4.511 4.511 0 0 1-3.18-1.313 4.468 4.468 0 0 1-1.317-3.171V24.12a4.49 4.49 0 0 1 4.496-4.484H45.38c1.238 0 2.371.504 3.18 1.312a4.454 4.454 0 0 1 1.316 3.172Zm-35.414 7.19c0 1.011-.82 1.843-1.852 1.843a1.845 1.845 0 1 1 0-3.691c1.024 0 1.852.82 1.852 1.848Zm1-10.403v20.805h29.484V20.906Zm0 0"
}, null, -1)
  , Z5 = [X5];
function Q5(e, t) {
    return de(),
    Ae("svg", J5, [...Z5])
}
const e8 = {
    class: "portrait-only-icon"
}
  , t8 = Me({
    __name: "PortraitOnlyModal",
    setup(e, {expose: t}) {
        const r = le();
        return t({
            modal: r
        }),
        (u, n) => {
            const a = Y5;
            return de(),
            Xe(a, {
                ref_key: "modal",
                ref: r
            }, {
                default: ke( () => [k("div", e8, [oe(I(Q5))])]),
                _: 1
            }, 512)
        }
    }
});
const r8 = fu(t8, [["__scopeId", "data-v-c5485363"]])
  , u8 = ["type", "disabled"]
  , Va = Me({
    __name: "VButton",
    props: {
        color: {},
        variant: {
            default: "grey"
        },
        size: {},
        type: {
            default: "button"
        },
        disabled: {
            type: Boolean,
            default: !1
        }
    },
    setup(e) {
        return (t, r) => (de(),
        Ae("button", {
            type: t.type,
            class: We(["button", [t.variant, `${t.variant}--${t.color}`, `button--${t.size}`]]),
            disabled: t.disabled
        }, [hi(t.$slots, "default")], 10, u8))
    }
});
const fs = le()
  , ds = le()
  , cd = le();
var ld;
const Al = typeof window < "u"
  , n8 = e => typeof e == "function"
  , a8 = e => typeof e == "string"
  , Gs = () => {}
  , s8 = Al && ((ld = window == null ? void 0 : window.navigator) == null ? void 0 : ld.userAgent) && /iP(ad|hone|od)/.test(window.navigator.userAgent);
function Ca(e) {
    return typeof e == "function" ? e() : I(e)
}
function ch(e, t) {
    function r(...u) {
        return new Promise( (n, a) => {
            Promise.resolve(e( () => t.apply(this, u), {
                fn: t,
                thisArg: this,
                args: u
            })).then(n).catch(a)
        }
        )
    }
    return r
}
const lh = e => e();
function i8(e, t={}) {
    let r, u, n = Gs;
    const a = i => {
        clearTimeout(i),
        n(),
        n = Gs
    }
    ;
    return i => {
        const c = Ca(e)
          , o = Ca(t.maxWait);
        return r && a(r),
        c <= 0 || o !== void 0 && o <= 0 ? (u && (a(u),
        u = null),
        Promise.resolve(i())) : new Promise( (l, f) => {
            n = t.rejectOnCancel ? f : l,
            o && !u && (u = setTimeout( () => {
                r && a(r),
                u = null,
                l(i())
            }
            , o)),
            r = setTimeout( () => {
                u && a(u),
                u = null,
                l(i())
            }
            , c)
        }
        )
    }
}
function o8(e=lh) {
    const t = le(!0);
    function r() {
        t.value = !1
    }
    function u() {
        t.value = !0
    }
    const n = (...a) => {
        t.value && e(...a)
    }
    ;
    return {
        isActive: si(t),
        pause: r,
        resume: u,
        eventFilter: n
    }
}
function c8(e) {
    return e
}
function fh(e) {
    return Lc() ? (e2(e),
    !0) : !1
}
function m7(e, t=200, r={}) {
    return ch(i8(t, r), e)
}
function l8(e) {
    return typeof e == "function" ? ne(e) : le(e)
}
function f8(e, t=!0) {
    dt() ? jt(e) : t ? e() : cr(e)
}
var fd = Object.getOwnPropertySymbols
  , d8 = Object.prototype.hasOwnProperty
  , p8 = Object.prototype.propertyIsEnumerable
  , h8 = (e, t) => {
    var r = {};
    for (var u in e)
        d8.call(e, u) && t.indexOf(u) < 0 && (r[u] = e[u]);
    if (e != null && fd)
        for (var u of fd(e))
            t.indexOf(u) < 0 && p8.call(e, u) && (r[u] = e[u]);
    return r
}
;
function m8(e, t, r={}) {
    const u = r
      , {eventFilter: n=lh} = u
      , a = h8(u, ["eventFilter"]);
    return at(e, ch(n, t), a)
}
var g8 = Object.defineProperty
  , b8 = Object.defineProperties
  , v8 = Object.getOwnPropertyDescriptors
  , Ws = Object.getOwnPropertySymbols
  , dh = Object.prototype.hasOwnProperty
  , ph = Object.prototype.propertyIsEnumerable
  , dd = (e, t, r) => t in e ? g8(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: r
}) : e[t] = r
  , _8 = (e, t) => {
    for (var r in t || (t = {}))
        dh.call(t, r) && dd(e, r, t[r]);
    if (Ws)
        for (var r of Ws(t))
            ph.call(t, r) && dd(e, r, t[r]);
    return e
}
  , y8 = (e, t) => b8(e, v8(t))
  , E8 = (e, t) => {
    var r = {};
    for (var u in e)
        dh.call(e, u) && t.indexOf(u) < 0 && (r[u] = e[u]);
    if (e != null && Ws)
        for (var u of Ws(e))
            t.indexOf(u) < 0 && ph.call(e, u) && (r[u] = e[u]);
    return r
}
;
function A8(e, t, r={}) {
    const u = r
      , {eventFilter: n} = u
      , a = E8(u, ["eventFilter"])
      , {eventFilter: s, pause: i, resume: c, isActive: o} = o8(n);
    return {
        stop: m8(e, t, y8(_8({}, a), {
            eventFilter: s
        })),
        pause: i,
        resume: c,
        isActive: o
    }
}
function Xn(e) {
    var t;
    const r = Ca(e);
    return (t = r == null ? void 0 : r.$el) != null ? t : r
}
const xa = Al ? window : void 0;
function oa(...e) {
    let t, r, u, n;
    if (a8(e[0]) || Array.isArray(e[0]) ? ([r,u,n] = e,
    t = xa) : [t,r,u,n] = e,
    !t)
        return Gs;
    Array.isArray(r) || (r = [r]),
    Array.isArray(u) || (u = [u]);
    const a = []
      , s = () => {
        a.forEach(l => l()),
        a.length = 0
    }
      , i = (l, f, p, h) => (l.addEventListener(f, p, h),
    () => l.removeEventListener(f, p, h))
      , c = at( () => [Xn(t), Ca(n)], ([l,f]) => {
        s(),
        l && a.push(...r.flatMap(p => u.map(h => i(l, p, h, f))))
    }
    , {
        immediate: !0,
        flush: "post"
    })
      , o = () => {
        c(),
        s()
    }
    ;
    return fh(o),
    o
}
let pd = !1;
function D8(e, t, r={}) {
    const {window: u=xa, ignore: n=[], capture: a=!0, detectIframe: s=!1} = r;
    if (!u)
        return;
    s8 && !pd && (pd = !0,
    Array.from(u.document.body.children).forEach(p => p.addEventListener("click", Gs)));
    let i = !0;
    const c = p => n.some(h => {
        if (typeof h == "string")
            return Array.from(u.document.querySelectorAll(h)).some(d => d === p.target || p.composedPath().includes(d));
        {
            const d = Xn(h);
            return d && (p.target === d || p.composedPath().includes(d))
        }
    }
    )
      , l = [oa(u, "click", p => {
        const h = Xn(e);
        if (!(!h || h === p.target || p.composedPath().includes(h))) {
            if (p.detail === 0 && (i = !c(p)),
            !i) {
                i = !0;
                return
            }
            t(p)
        }
    }
    , {
        passive: !0,
        capture: a
    }), oa(u, "pointerdown", p => {
        const h = Xn(e);
        h && (i = !p.composedPath().includes(h) && !c(p))
    }
    , {
        passive: !0
    }), s && oa(u, "blur", p => {
        var h;
        const d = Xn(e);
        ((h = u.document.activeElement) == null ? void 0 : h.tagName) === "IFRAME" && !(d != null && d.contains(u.document.activeElement)) && t(p)
    }
    )].filter(Boolean);
    return () => l.forEach(p => p())
}
function w8(e, t=!1) {
    const r = le()
      , u = () => r.value = !!e();
    return u(),
    f8(u, t),
    r
}
function Li(e, t={}) {
    const {window: r=xa} = t
      , u = w8( () => r && "matchMedia"in r && typeof r.matchMedia == "function");
    let n;
    const a = le(!1)
      , s = () => {
        n && ("removeEventListener"in n ? n.removeEventListener("change", i) : n.removeListener(i))
    }
      , i = () => {
        u.value && (s(),
        n = r.matchMedia(l8(e).value),
        a.value = n.matches,
        "addEventListener"in n ? n.addEventListener("change", i) : n.addListener(i))
    }
    ;
    return mi(i),
    fh( () => s()),
    a
}
const pc = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}
  , hc = "__vueuse_ssr_handlers__";
pc[hc] = pc[hc] || {};
const C8 = pc[hc];
function x8(e, t) {
    return C8[e] || t
}
function T8(e) {
    return e == null ? "any" : e instanceof Set ? "set" : e instanceof Map ? "map" : e instanceof Date ? "date" : typeof e == "boolean" ? "boolean" : typeof e == "string" ? "string" : typeof e == "object" ? "object" : Number.isNaN(e) ? "any" : "number"
}
var O8 = Object.defineProperty
  , hd = Object.getOwnPropertySymbols
  , S8 = Object.prototype.hasOwnProperty
  , L8 = Object.prototype.propertyIsEnumerable
  , md = (e, t, r) => t in e ? O8(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: r
}) : e[t] = r
  , gd = (e, t) => {
    for (var r in t || (t = {}))
        S8.call(t, r) && md(e, r, t[r]);
    if (hd)
        for (var r of hd(t))
            L8.call(t, r) && md(e, r, t[r]);
    return e
}
;
const N8 = {
    boolean: {
        read: e => e === "true",
        write: e => String(e)
    },
    object: {
        read: e => JSON.parse(e),
        write: e => JSON.stringify(e)
    },
    number: {
        read: e => Number.parseFloat(e),
        write: e => String(e)
    },
    any: {
        read: e => e,
        write: e => String(e)
    },
    string: {
        read: e => e,
        write: e => String(e)
    },
    map: {
        read: e => new Map(JSON.parse(e)),
        write: e => JSON.stringify(Array.from(e.entries()))
    },
    set: {
        read: e => new Set(JSON.parse(e)),
        write: e => JSON.stringify(Array.from(e))
    },
    date: {
        read: e => new Date(e),
        write: e => e.toISOString()
    }
}
  , bd = "vueuse-storage";
function go(e, t, r, u={}) {
    var n;
    const {flush: a="pre", deep: s=!0, listenToStorageChanges: i=!0, writeDefaults: c=!0, mergeDefaults: o=!1, shallow: l, window: f=xa, eventFilter: p, onError: h=L => {
        console.error(L)
    }
    } = u
      , d = (l ? oi : le)(t);
    if (!r)
        try {
            r = x8("getDefaultStorage", () => {
                var L;
                return (L = xa) == null ? void 0 : L.localStorage
            }
            )()
        } catch (L) {
            h(L)
        }
    if (!r)
        return d;
    const m = Ca(t)
      , v = T8(m)
      , w = (n = u.serializer) != null ? n : N8[v]
      , {pause: A, resume: g} = A8(d, () => b(d.value), {
        flush: a,
        deep: s,
        eventFilter: p
    });
    return f && i && (oa(f, "storage", x),
    oa(f, bd, E)),
    x(),
    d;
    function b(L) {
        try {
            if (L == null)
                r.removeItem(e);
            else {
                const R = w.write(L)
                  , q = r.getItem(e);
                q !== R && (r.setItem(e, R),
                f && f.dispatchEvent(new CustomEvent(bd,{
                    detail: {
                        key: e,
                        oldValue: q,
                        newValue: R,
                        storageArea: r
                    }
                })))
            }
        } catch (R) {
            h(R)
        }
    }
    function y(L) {
        const R = L ? L.newValue : r.getItem(e);
        if (R == null)
            return c && m !== null && r.setItem(e, w.write(m)),
            m;
        if (!L && o) {
            const q = w.read(R);
            return n8(o) ? o(q, m) : v === "object" && !Array.isArray(q) ? gd(gd({}, m), q) : q
        } else
            return typeof R != "string" ? R : w.read(R)
    }
    function E(L) {
        x(L.detail)
    }
    function x(L) {
        if (!(L && L.storageArea !== r)) {
            if (L && L.key == null) {
                d.value = m;
                return
            }
            if (!(L && L.key !== e)) {
                A();
                try {
                    d.value = y(L)
                } catch (R) {
                    h(R)
                } finally {
                    L ? cr(g) : g()
                }
            }
        }
    }
}
var vd;
(function(e) {
    e.UP = "UP",
    e.RIGHT = "RIGHT",
    e.DOWN = "DOWN",
    e.LEFT = "LEFT",
    e.NONE = "NONE"
}
)(vd || (vd = {}));
var R8 = Object.defineProperty
  , _d = Object.getOwnPropertySymbols
  , P8 = Object.prototype.hasOwnProperty
  , F8 = Object.prototype.propertyIsEnumerable
  , yd = (e, t, r) => t in e ? R8(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: r
}) : e[t] = r
  , B8 = (e, t) => {
    for (var r in t || (t = {}))
        P8.call(t, r) && yd(e, r, t[r]);
    if (_d)
        for (var r of _d(t))
            F8.call(t, r) && yd(e, r, t[r]);
    return e
}
;
const k8 = {
    easeInSine: [.12, 0, .39, 0],
    easeOutSine: [.61, 1, .88, 1],
    easeInOutSine: [.37, 0, .63, 1],
    easeInQuad: [.11, 0, .5, 0],
    easeOutQuad: [.5, 1, .89, 1],
    easeInOutQuad: [.45, 0, .55, 1],
    easeInCubic: [.32, 0, .67, 0],
    easeOutCubic: [.33, 1, .68, 1],
    easeInOutCubic: [.65, 0, .35, 1],
    easeInQuart: [.5, 0, .75, 0],
    easeOutQuart: [.25, 1, .5, 1],
    easeInOutQuart: [.76, 0, .24, 1],
    easeInQuint: [.64, 0, .78, 0],
    easeOutQuint: [.22, 1, .36, 1],
    easeInOutQuint: [.83, 0, .17, 1],
    easeInExpo: [.7, 0, .84, 0],
    easeOutExpo: [.16, 1, .3, 1],
    easeInOutExpo: [.87, 0, .13, 1],
    easeInCirc: [.55, 0, 1, .45],
    easeOutCirc: [0, .55, .45, 1],
    easeInOutCirc: [.85, 0, .15, 1],
    easeInBack: [.36, 0, .66, -.56],
    easeOutBack: [.34, 1.56, .64, 1],
    easeInOutBack: [.68, -.6, .32, 1.6]
};
B8({
    linear: c8
}, k8);
const ps = Li("(max-width: 952px)")
  , g7 = Li("(max-width: 450px)")
  , I8 = Li("(max-width: 768px)")
  , $8 = Li("(max-width: 1024px)")
  , M8 = () => {
    var n, a;
    const e = "maxTouchPoints"in navigator && navigator.maxTouchPoints > 0
      , t = (a = (n = window.matchMedia) == null ? void 0 : n.call(window, "(pointer:coarse)")) == null ? void 0 : a.matches
      , r = "orientation"in window
      , u = /(Android|iPhone|iPad|iPod|BlackBerry|webOS|IEMobile)/i.test(navigator.userAgent);
    return e && r && t && u
}
  , q8 = "portraitOnly"
  , j8 = "modal-close"
  , U8 = "button outlined button--lg control-buttons";
function V8() {
    var t, r;
    let e = (r = (t = window.screen) == null ? void 0 : t.orientation) == null ? void 0 : r.type;
    return window.orientation !== void 0 && (window.orientation === 0 ? e = "portrait-primary" : e = "landscape-primary"),
    e || (window.innerHeight > window.innerWidth ? e = "landscape-primary" : e = "portrait-primary"),
    e
}
function bo() {
    if (H8("fullScreen") || !window || !document.body || !M8() || G8())
        return;
    switch (V8()) {
    case "portrait-primary":
        Ad(),
        Vn("mobile-portrait");
        break;
    case "portrait-secondary":
        Ad(),
        Vn(`
        mobile-portrait
        revert-secondary
        `);
        break;
    case "landscape-primary":
        Dd(),
        Ed(),
        Vn("mobile-landscape");
        break;
    case "landscape-secondary":
        Vn("mobile-landscape"),
        Ed(),
        Vn("revert"),
        Dd();
        break;
    default:
        alert("Can't change orientation on this device, the application is portrait mode only, please rotate your device"),
        console.warn("Can't change orientation on this device")
    }
}
const Vn = e => {
    document.body && document.body.setAttribute("class", e)
}
  , H8 = e => {
    var t;
    return ((t = document.body) == null ? void 0 : t.classList.contains(e)) ?? !1
}
  , Ed = () => {
    const e = document.getElementById(q8);
    e && e.click()
}
  , Ad = () => {
    const e = document.getElementsByClassName(j8)[0];
    e && e.click()
}
  , Dd = () => {
    const e = document.getElementsByClassName(U8)[0];
    e && e.click()
}
;
function G8() {
    var t, r;
    const e = (r = (t = window.screen) == null ? void 0 : t.orientation) == null ? void 0 : r.type;
    return e === "landscape-primary" || e === "landscape-secondary" ? !I8.value : !$8.value
}
const W8 = {
    itemscope: "",
    itemtype: "https://schema.org/WPFooter"
}
  , z8 = {
    itemprop: "copyrightYear"
}
  , K8 = Me({
    __name: "Footer",
    setup(e) {
        return Ua(),
        jt( () => {
            window.onload = () => bo(),
            window.addEventListener("orientationchange", bo)
        }
        ),
        ou( () => {
            window.removeEventListener("orientationchange", bo)
        }
        ),
        (t, r) => {
            const u = Va
              , n = Qr("ClientOnly")
              , a = r8;
            return de(),
            Ae("footer", W8, [ut(" Verif Tools © 2020 - "), k("span", z8, ve(new Date().getFullYear()), 1), oe(n, null, {
                default: ke( () => [oe(u, {
                    id: "portraitOnly",
                    variant: "green",
                    hidden: "",
                    onClick: r[0] || (r[0] = s => I(cd).modal.open())
                })]),
                _: 1
            }), oe(n, null, {
                default: ke( () => [oe(a, {
                    ref_key: "portraitOnly",
                    ref: cd
                }, null, 512)]),
                _: 1
            })])
        }
    }
});
const Y8 = fu(K8, [["__scopeId", "data-v-046e0130"]])
  , hh = e => (qc("data-v-73f480d0"),
e = e(),
jc(),
e)
  , J8 = {
    class: "web-app"
}
  , X8 = {
    class: "web-app__description content web-app__description-first-block"
}
  , Z8 = {
    class: "web-app__faq"
}
  , Q8 = hh( () => k("h2", {
    class: "homepage_title"
}, "F.A.Q.", -1))
  , eE = {
    href: "/news/how-to-use-veriftools",
    style: {
        color: "#ff8200"
    }
}
  , tE = {
    href: "/news/error-helper",
    style: {
        color: "#ff8200"
    }
}
  , rE = {
    href: "/news/balance",
    style: {
        color: "#ff8200"
    }
}
  , uE = {
    href: "/news/signature",
    style: {
        color: "#ff8200"
    }
}
  , nE = {
    href: "/news/how-to-clean-exif",
    style: {
        color: "#ff8200"
    }
}
  , aE = {
    href: "/news/referral-system-guide",
    style: {
        color: "#ff8200"
    }
}
  , sE = {
    href: "/news/how-to-make-selfie/",
    style: {
        color: "#ff8200"
    }
}
  , iE = {
    href: "https://api.veriftools.com/api/schema/swagger-ui/",
    style: {
        color: "#ff8200"
    }
}
  , oE = {
    href: "https://t.me/veriftools_martin",
    style: {
        color: "#ff8200"
    }
}
  , cE = {
    class: "web-app__video"
}
  , lE = hh( () => k("h2", {
    class: "homepage_title"
}, "Video", -1))
  , fE = ["src"]
  , dE = {
    class: "web-app__description content"
}
  , pE = {
    class: "homepage_title"
}
  , hE = {
    href: "/news/signature"
}
  , mE = {
    class: "web-app__mygrid"
}
  , gE = ["href"]
  , bE = ["src"]
  , vE = ["href"]
  , _E = ["src"]
  , yE = ["href"]
  , EE = ["src"]
  , AE = ["href"]
  , DE = ["src"]
  , wE = ["href"]
  , CE = ["src"]
  , xE = ["href"]
  , TE = ["src"]
  , OE = ["href"]
  , SE = ["src"]
  , LE = ["href"]
  , NE = ["src"]
  , RE = ["href"]
  , PE = ["src"]
  , FE = ["href"]
  , BE = ["src"]
  , kE = ["href"]
  , IE = ["src"]
  , $E = ["href"]
  , ME = ["src"]
  , qE = ["href"]
  , jE = ["src"]
  , UE = ["href"]
  , VE = ["src"]
  , HE = ["href"]
  , GE = ["src"]
  , WE = {
    class: "web-app__description content"
}
  , zE = {
    href: "https://t.me/veriftools_martin/"
}
  , KE = {
    href: "https://t.me/veriftools_updates"
}
  , YE = Me({
    __name: "GeneratorApi",
    setup(e) {
        const t = "/";
        return (r, u) => (de(),
        Ae("div", J8, [k("div", X8, [k("section", Z8, [Q8, k("ul", null, [k("li", null, [k("a", eE, ve(r.$t("faq.how-to-create-document")), 1)]), k("li", null, [k("a", tE, ve(r.$t("faq.typical-problems")), 1)]), k("li", null, [k("a", rE, ve(r.$t("faq.how-to-top-up-balance")), 1)]), k("li", null, [k("a", uE, ve(r.$t("faq.how-to-create-signature")), 1)]), k("li", null, [k("a", nE, ve(r.$t("faq.how-to-remove-photoshop-traces")), 1)]), k("li", null, [k("a", aE, ve(r.$t("faq.referral-program-guide")), 1)]), k("li", null, [k("a", sE, ve(r.$t("faq.how-to-print-document")), 1)]), k("li", null, [k("a", iE, ve(r.$t("faq.verif-tools-api")), 1)]), k("li", null, [k("a", oE, ve(r.$t("faq.other-question-support")), 1)])])]), k("section", cE, [lE, k("video", {
            autoplay: "",
            muted: "",
            loop: "",
            playsinline: "",
            "webkit-playsinline": "",
            preload: "auto",
            src: `${I(t)}video/demo.mp4`
        }, null, 8, fE)])]), k("section", dE, [k("h2", pE, ve(r.$t("faq.signatures-title")), 1), k("p", null, [ut(ve(r.$t("faq.signatures-text")) + " ", 1), k("a", hE, ve(r.$t("faq.guide")), 1), ut(", " + ve(r.$t("faq.signatures-text-2")), 1)]), k("ul", mE, [k("li", null, [k("a", {
            href: `${I(t)}img/signatures/1.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/1.webp`,
            alt: "signature1",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, bE)], 8, gE)]), k("li", null, [k("a", {
            href: `${I(t)}img/signatures/2.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/2.webp`,
            alt: "signature2",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, _E)], 8, vE)]), k("li", null, [k("a", {
            href: `${I(t)}img/signatures/3.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/3.webp`,
            alt: "signature3",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, EE)], 8, yE)]), k("li", null, [k("a", {
            href: `${I(t)}img/signatures/4.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/4.webp`,
            alt: "signature4",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, DE)], 8, AE)]), k("li", null, [k("a", {
            href: `${I(t)}img/signatures/5.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/5.webp`,
            alt: "signature5",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, CE)], 8, wE)]), k("li", null, [k("a", {
            href: `${I(t)}img/signatures/6.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/6.webp`,
            alt: "signature6",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, TE)], 8, xE)]), k("li", null, [k("a", {
            href: `${I(t)}img/signatures/7.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/7.webp`,
            alt: "signature7",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, SE)], 8, OE)]), k("li", null, [k("a", {
            href: `${I(t)}img/signatures/8.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/8.webp`,
            alt: "signature8",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, NE)], 8, LE)]), k("li", null, [k("a", {
            href: `${I(t)}img/signatures/9.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/9.webp`,
            alt: "signature9",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, PE)], 8, RE)]), k("li", null, [k("a", {
            href: `${I(t)}img/signatures/10.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/10.webp`,
            alt: "signature10",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, BE)], 8, FE)]), k("li", null, [k("a", {
            href: `${I(t)}img/signatures/11.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/11.webp`,
            alt: "signature11",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, IE)], 8, kE)]), k("li", null, [k("a", {
            href: `${I(t)}img/signatures/12.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/12.webp`,
            alt: "signature12",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, ME)], 8, $E)]), k("li", null, [k("a", {
            href: `${I(t)}img/signatures/13.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/13.webp`,
            alt: "signature13",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, jE)], 8, qE)]), k("li", null, [k("a", {
            href: `${I(t)}img/signatures/14.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/14.webp`,
            alt: "signature14",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, VE)], 8, UE)]), k("li", null, [k("a", {
            href: `${I(t)}img/signatures/15.jpg`,
            download: ""
        }, [k("img", {
            src: `${I(t)}img/signatures/15.webp`,
            alt: "signature15",
            class: "scale",
            loading: "lazy",
            style: {
                width: "80px",
                "margin-bottom": "10px",
                "border-radius": "5px"
            }
        }, null, 8, GE)], 8, HE)])])]), k("section", WE, [k("h2", null, ve(r.$t("pages.index.contact-us")), 1), k("p", null, [ut(ve(r.$t("pages.index.need-help")) + " ", 1), k("a", zE, ve(r.$t("pages.index.support")) + ".", 1), ut(" " + ve(r.$t("pages.index.join-our")) + " ", 1), k("a", KE, ve(r.$t("pages.index.telegram-channel")), 1), ut(". " + ve(r.$t("pages.index.news-description")), 1)])])]))
    }
});
const JE = fu(YE, [["__scopeId", "data-v-73f480d0"]])
  , XE = {
    class: "generator-menu__type-icon"
}
  , ZE = {
    class: "generator-menu__type-content",
    itemprop: "name"
}
  , QE = {
    key: 0
}
  , eA = {
    key: 1
}
  , tA = {
    itemtype: "https://schema.org/ItemList",
    itemprop: "itemListElement",
    itemscope: ""
}
  , rA = {
    itemtype: "https://schema.org/ItemList",
    itemprop: "itemListElement",
    itemscope: ""
}
  , uA = Me({
    __name: "GeneratorChildren",
    props: {
        children: {}
    },
    setup(e) {
        const t = "https://api.veriftools.com"
          , r = "/"
          , u = e;
        Ua();
        const n = async () => {
            if (!u.children.slug)
                u.children.active = !u.children.active;
            else
                return
        }
        ;
        return (a, s) => {
            var c, o;
            const i = Qr("GeneratorChildren", !0);
            return de(),
            Ae(Re, null, [(de(),
            Xe(Ra(a.children.slug ? "RouterLink" : "div"), Ba(a.children.slug ? {
                to: {
                    name: "slug",
                    params: {
                        slug: a.children.slug
                    }
                }
            } : {}, {
                class: ["generator-menu__type-button", a.children.active ? "active" : ""],
                itemprop: a.children.slug ? "url" : "itemListElement",
                onClick: s[0] || (s[0] = l => n())
            }), {
                default: ke( () => [k("div", XE, [k("div", {
                    class: "generator-menu__icon",
                    style: or({
                        backgroundImage: `url('${encodeURI(I(t) + "/media/" + a.children.icon)}')`
                    })
                }, null, 4)]), k("div", ZE, [a.children.slug ? (de(),
                Ae("h4", QE, ve(a.children.title ? a.children.title : a.children.name), 1)) : Nt("", !0), a.children.slug ? Nt("", !0) : (de(),
                Ae("h3", eA, ve(a.children.title ? a.children.title : a.children.name), 1)), a.children.slug ? Nt("", !0) : (de(),
                Ae("div", {
                    key: 2,
                    class: "generator-menu__icon arrow",
                    style: or({
                        backgroundImage: `url(${I(r)}img/svg/arrow.svg)`
                    })
                }, null, 4))])]),
                _: 1
            }, 16, ["itemprop", "class"])), (c = a.children.child) != null && c.length ? (de(!0),
            Ae(Re, {
                key: 0
            }, Dr(a.children.child, l => (de(),
            Ae("ul", {
                class: We(["generator-menu__type-wrapper", a.children.active ? "active" : ""]),
                itemtype: "https://schema.org/ItemList",
                itemprop: "itemListElement",
                itemscope: ""
            }, [k("li", tA, [oe(i, {
                children: l
            }, null, 8, ["children"])])], 2))), 256)) : Nt("", !0), (o = a.children.generator) != null && o.length ? (de(!0),
            Ae(Re, {
                key: 1
            }, Dr(a.children.generator, l => (de(),
            Ae("ul", {
                class: We(["generator-menu__type-wrapper", a.children.active ? "active" : ""]),
                itemtype: "https://schema.org/ItemList",
                itemprop: "itemListElement",
                itemscope: ""
            }, [k("li", rA, [oe(i, {
                children: l
            }, null, 8, ["children"])])], 2))), 256)) : Nt("", !0)], 64)
        }
    }
});
var ct = {}
  , Ni = {}
  , Bn = {}
  , zs = {
    exports: {}
};
/*! https://mths.be/he v1.2.0 by @mathias | MIT license */
zs.exports;
(function(e, t) {
    (function(r) {
        var u = t
          , n = e && e.exports == u && e
          , a = typeof Y == "object" && Y;
        (a.global === a || a.window === a) && (r = a);
        var s = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g
          , i = /[\x01-\x7F]/g
          , c = /[\x01-\t\x0B\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g
          , o = /<\u20D2|=\u20E5|>\u20D2|\u205F\u200A|\u219D\u0338|\u2202\u0338|\u2220\u20D2|\u2229\uFE00|\u222A\uFE00|\u223C\u20D2|\u223D\u0331|\u223E\u0333|\u2242\u0338|\u224B\u0338|\u224D\u20D2|\u224E\u0338|\u224F\u0338|\u2250\u0338|\u2261\u20E5|\u2264\u20D2|\u2265\u20D2|\u2266\u0338|\u2267\u0338|\u2268\uFE00|\u2269\uFE00|\u226A\u0338|\u226A\u20D2|\u226B\u0338|\u226B\u20D2|\u227F\u0338|\u2282\u20D2|\u2283\u20D2|\u228A\uFE00|\u228B\uFE00|\u228F\u0338|\u2290\u0338|\u2293\uFE00|\u2294\uFE00|\u22B4\u20D2|\u22B5\u20D2|\u22D8\u0338|\u22D9\u0338|\u22DA\uFE00|\u22DB\uFE00|\u22F5\u0338|\u22F9\u0338|\u2933\u0338|\u29CF\u0338|\u29D0\u0338|\u2A6D\u0338|\u2A70\u0338|\u2A7D\u0338|\u2A7E\u0338|\u2AA1\u0338|\u2AA2\u0338|\u2AAC\uFE00|\u2AAD\uFE00|\u2AAF\u0338|\u2AB0\u0338|\u2AC5\u0338|\u2AC6\u0338|\u2ACB\uFE00|\u2ACC\uFE00|\u2AFD\u20E5|[\xA0-\u0113\u0116-\u0122\u0124-\u012B\u012E-\u014D\u0150-\u017E\u0192\u01B5\u01F5\u0237\u02C6\u02C7\u02D8-\u02DD\u0311\u0391-\u03A1\u03A3-\u03A9\u03B1-\u03C9\u03D1\u03D2\u03D5\u03D6\u03DC\u03DD\u03F0\u03F1\u03F5\u03F6\u0401-\u040C\u040E-\u044F\u0451-\u045C\u045E\u045F\u2002-\u2005\u2007-\u2010\u2013-\u2016\u2018-\u201A\u201C-\u201E\u2020-\u2022\u2025\u2026\u2030-\u2035\u2039\u203A\u203E\u2041\u2043\u2044\u204F\u2057\u205F-\u2063\u20AC\u20DB\u20DC\u2102\u2105\u210A-\u2113\u2115-\u211E\u2122\u2124\u2127-\u2129\u212C\u212D\u212F-\u2131\u2133-\u2138\u2145-\u2148\u2153-\u215E\u2190-\u219B\u219D-\u21A7\u21A9-\u21AE\u21B0-\u21B3\u21B5-\u21B7\u21BA-\u21DB\u21DD\u21E4\u21E5\u21F5\u21FD-\u2205\u2207-\u2209\u220B\u220C\u220F-\u2214\u2216-\u2218\u221A\u221D-\u2238\u223A-\u2257\u2259\u225A\u225C\u225F-\u2262\u2264-\u228B\u228D-\u229B\u229D-\u22A5\u22A7-\u22B0\u22B2-\u22BB\u22BD-\u22DB\u22DE-\u22E3\u22E6-\u22F7\u22F9-\u22FE\u2305\u2306\u2308-\u2310\u2312\u2313\u2315\u2316\u231C-\u231F\u2322\u2323\u232D\u232E\u2336\u233D\u233F\u237C\u23B0\u23B1\u23B4-\u23B6\u23DC-\u23DF\u23E2\u23E7\u2423\u24C8\u2500\u2502\u250C\u2510\u2514\u2518\u251C\u2524\u252C\u2534\u253C\u2550-\u256C\u2580\u2584\u2588\u2591-\u2593\u25A1\u25AA\u25AB\u25AD\u25AE\u25B1\u25B3-\u25B5\u25B8\u25B9\u25BD-\u25BF\u25C2\u25C3\u25CA\u25CB\u25EC\u25EF\u25F8-\u25FC\u2605\u2606\u260E\u2640\u2642\u2660\u2663\u2665\u2666\u266A\u266D-\u266F\u2713\u2717\u2720\u2736\u2758\u2772\u2773\u27C8\u27C9\u27E6-\u27ED\u27F5-\u27FA\u27FC\u27FF\u2902-\u2905\u290C-\u2913\u2916\u2919-\u2920\u2923-\u292A\u2933\u2935-\u2939\u293C\u293D\u2945\u2948-\u294B\u294E-\u2976\u2978\u2979\u297B-\u297F\u2985\u2986\u298B-\u2996\u299A\u299C\u299D\u29A4-\u29B7\u29B9\u29BB\u29BC\u29BE-\u29C5\u29C9\u29CD-\u29D0\u29DC-\u29DE\u29E3-\u29E5\u29EB\u29F4\u29F6\u2A00-\u2A02\u2A04\u2A06\u2A0C\u2A0D\u2A10-\u2A17\u2A22-\u2A27\u2A29\u2A2A\u2A2D-\u2A31\u2A33-\u2A3C\u2A3F\u2A40\u2A42-\u2A4D\u2A50\u2A53-\u2A58\u2A5A-\u2A5D\u2A5F\u2A66\u2A6A\u2A6D-\u2A75\u2A77-\u2A9A\u2A9D-\u2AA2\u2AA4-\u2AB0\u2AB3-\u2AC8\u2ACB\u2ACC\u2ACF-\u2ADB\u2AE4\u2AE6-\u2AE9\u2AEB-\u2AF3\u2AFD\uFB00-\uFB04]|\uD835[\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDCCF\uDD04\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDD6B]/g
          , l = {
            "­": "shy",
            "‌": "zwnj",
            "‍": "zwj",
            "‎": "lrm",
            "⁣": "ic",
            "⁢": "it",
            "⁡": "af",
            "‏": "rlm",
            "​": "ZeroWidthSpace",
            "⁠": "NoBreak",
            "̑": "DownBreve",
            "⃛": "tdot",
            "⃜": "DotDot",
            "	": "Tab",
            "\n": "NewLine",
            " ": "puncsp",
            " ": "MediumSpace",
            " ": "thinsp",
            " ": "hairsp",
            " ": "emsp13",
            " ": "ensp",
            " ": "emsp14",
            " ": "emsp",
            " ": "numsp",
            " ": "nbsp",
            "  ": "ThickSpace",
            "‾": "oline",
            _: "lowbar",
            "‐": "dash",
            "–": "ndash",
            "—": "mdash",
            "―": "horbar",
            ",": "comma",
            ";": "semi",
            "⁏": "bsemi",
            ":": "colon",
            "⩴": "Colone",
            "!": "excl",
            "¡": "iexcl",
            "?": "quest",
            "¿": "iquest",
            ".": "period",
            "‥": "nldr",
            "…": "mldr",
            "·": "middot",
            "'": "apos",
            "‘": "lsquo",
            "’": "rsquo",
            "‚": "sbquo",
            "‹": "lsaquo",
            "›": "rsaquo",
            '"': "quot",
            "“": "ldquo",
            "”": "rdquo",
            "„": "bdquo",
            "«": "laquo",
            "»": "raquo",
            "(": "lpar",
            ")": "rpar",
            "[": "lsqb",
            "]": "rsqb",
            "{": "lcub",
            "}": "rcub",
            "⌈": "lceil",
            "⌉": "rceil",
            "⌊": "lfloor",
            "⌋": "rfloor",
            "⦅": "lopar",
            "⦆": "ropar",
            "⦋": "lbrke",
            "⦌": "rbrke",
            "⦍": "lbrkslu",
            "⦎": "rbrksld",
            "⦏": "lbrksld",
            "⦐": "rbrkslu",
            "⦑": "langd",
            "⦒": "rangd",
            "⦓": "lparlt",
            "⦔": "rpargt",
            "⦕": "gtlPar",
            "⦖": "ltrPar",
            "⟦": "lobrk",
            "⟧": "robrk",
            "⟨": "lang",
            "⟩": "rang",
            "⟪": "Lang",
            "⟫": "Rang",
            "⟬": "loang",
            "⟭": "roang",
            "❲": "lbbrk",
            "❳": "rbbrk",
            "‖": "Vert",
            "§": "sect",
            "¶": "para",
            "@": "commat",
            "*": "ast",
            "/": "sol",
            undefined: null,
            "&": "amp",
            "#": "num",
            "%": "percnt",
            "‰": "permil",
            "‱": "pertenk",
            "†": "dagger",
            "‡": "Dagger",
            "•": "bull",
            "⁃": "hybull",
            "′": "prime",
            "″": "Prime",
            "‴": "tprime",
            "⁗": "qprime",
            "‵": "bprime",
            "⁁": "caret",
            "`": "grave",
            "´": "acute",
            "˜": "tilde",
            "^": "Hat",
            "¯": "macr",
            "˘": "breve",
            "˙": "dot",
            "¨": "die",
            "˚": "ring",
            "˝": "dblac",
            "¸": "cedil",
            "˛": "ogon",
            "ˆ": "circ",
            "ˇ": "caron",
            "°": "deg",
            "©": "copy",
            "®": "reg",
            "℗": "copysr",
            "℘": "wp",
            "℞": "rx",
            "℧": "mho",
            "℩": "iiota",
            "←": "larr",
            "↚": "nlarr",
            "→": "rarr",
            "↛": "nrarr",
            "↑": "uarr",
            "↓": "darr",
            "↔": "harr",
            "↮": "nharr",
            "↕": "varr",
            "↖": "nwarr",
            "↗": "nearr",
            "↘": "searr",
            "↙": "swarr",
            "↝": "rarrw",
            "↝̸": "nrarrw",
            "↞": "Larr",
            "↟": "Uarr",
            "↠": "Rarr",
            "↡": "Darr",
            "↢": "larrtl",
            "↣": "rarrtl",
            "↤": "mapstoleft",
            "↥": "mapstoup",
            "↦": "map",
            "↧": "mapstodown",
            "↩": "larrhk",
            "↪": "rarrhk",
            "↫": "larrlp",
            "↬": "rarrlp",
            "↭": "harrw",
            "↰": "lsh",
            "↱": "rsh",
            "↲": "ldsh",
            "↳": "rdsh",
            "↵": "crarr",
            "↶": "cularr",
            "↷": "curarr",
            "↺": "olarr",
            "↻": "orarr",
            "↼": "lharu",
            "↽": "lhard",
            "↾": "uharr",
            "↿": "uharl",
            "⇀": "rharu",
            "⇁": "rhard",
            "⇂": "dharr",
            "⇃": "dharl",
            "⇄": "rlarr",
            "⇅": "udarr",
            "⇆": "lrarr",
            "⇇": "llarr",
            "⇈": "uuarr",
            "⇉": "rrarr",
            "⇊": "ddarr",
            "⇋": "lrhar",
            "⇌": "rlhar",
            "⇐": "lArr",
            "⇍": "nlArr",
            "⇑": "uArr",
            "⇒": "rArr",
            "⇏": "nrArr",
            "⇓": "dArr",
            "⇔": "iff",
            "⇎": "nhArr",
            "⇕": "vArr",
            "⇖": "nwArr",
            "⇗": "neArr",
            "⇘": "seArr",
            "⇙": "swArr",
            "⇚": "lAarr",
            "⇛": "rAarr",
            "⇝": "zigrarr",
            "⇤": "larrb",
            "⇥": "rarrb",
            "⇵": "duarr",
            "⇽": "loarr",
            "⇾": "roarr",
            "⇿": "hoarr",
            "∀": "forall",
            "∁": "comp",
            "∂": "part",
            "∂̸": "npart",
            "∃": "exist",
            "∄": "nexist",
            "∅": "empty",
            "∇": "Del",
            "∈": "in",
            "∉": "notin",
            "∋": "ni",
            "∌": "notni",
            "϶": "bepsi",
            "∏": "prod",
            "∐": "coprod",
            "∑": "sum",
            "+": "plus",
            "±": "pm",
            "÷": "div",
            "×": "times",
            "<": "lt",
            "≮": "nlt",
            "<⃒": "nvlt",
            "=": "equals",
            "≠": "ne",
            "=⃥": "bne",
            "⩵": "Equal",
            ">": "gt",
            "≯": "ngt",
            ">⃒": "nvgt",
            "¬": "not",
            "|": "vert",
            "¦": "brvbar",
            "−": "minus",
            "∓": "mp",
            "∔": "plusdo",
            "⁄": "frasl",
            "∖": "setmn",
            "∗": "lowast",
            "∘": "compfn",
            "√": "Sqrt",
            "∝": "prop",
            "∞": "infin",
            "∟": "angrt",
            "∠": "ang",
            "∠⃒": "nang",
            "∡": "angmsd",
            "∢": "angsph",
            "∣": "mid",
            "∤": "nmid",
            "∥": "par",
            "∦": "npar",
            "∧": "and",
            "∨": "or",
            "∩": "cap",
            "∩︀": "caps",
            "∪": "cup",
            "∪︀": "cups",
            "∫": "int",
            "∬": "Int",
            "∭": "tint",
            "⨌": "qint",
            "∮": "oint",
            "∯": "Conint",
            "∰": "Cconint",
            "∱": "cwint",
            "∲": "cwconint",
            "∳": "awconint",
            "∴": "there4",
            "∵": "becaus",
            "∶": "ratio",
            "∷": "Colon",
            "∸": "minusd",
            "∺": "mDDot",
            "∻": "homtht",
            "∼": "sim",
            "≁": "nsim",
            "∼⃒": "nvsim",
            "∽": "bsim",
            "∽̱": "race",
            "∾": "ac",
            "∾̳": "acE",
            "∿": "acd",
            "≀": "wr",
            "≂": "esim",
            "≂̸": "nesim",
            "≃": "sime",
            "≄": "nsime",
            "≅": "cong",
            "≇": "ncong",
            "≆": "simne",
            "≈": "ap",
            "≉": "nap",
            "≊": "ape",
            "≋": "apid",
            "≋̸": "napid",
            "≌": "bcong",
            "≍": "CupCap",
            "≭": "NotCupCap",
            "≍⃒": "nvap",
            "≎": "bump",
            "≎̸": "nbump",
            "≏": "bumpe",
            "≏̸": "nbumpe",
            "≐": "doteq",
            "≐̸": "nedot",
            "≑": "eDot",
            "≒": "efDot",
            "≓": "erDot",
            "≔": "colone",
            "≕": "ecolon",
            "≖": "ecir",
            "≗": "cire",
            "≙": "wedgeq",
            "≚": "veeeq",
            "≜": "trie",
            "≟": "equest",
            "≡": "equiv",
            "≢": "nequiv",
            "≡⃥": "bnequiv",
            "≤": "le",
            "≰": "nle",
            "≤⃒": "nvle",
            "≥": "ge",
            "≱": "nge",
            "≥⃒": "nvge",
            "≦": "lE",
            "≦̸": "nlE",
            "≧": "gE",
            "≧̸": "ngE",
            "≨︀": "lvnE",
            "≨": "lnE",
            "≩": "gnE",
            "≩︀": "gvnE",
            "≪": "ll",
            "≪̸": "nLtv",
            "≪⃒": "nLt",
            "≫": "gg",
            "≫̸": "nGtv",
            "≫⃒": "nGt",
            "≬": "twixt",
            "≲": "lsim",
            "≴": "nlsim",
            "≳": "gsim",
            "≵": "ngsim",
            "≶": "lg",
            "≸": "ntlg",
            "≷": "gl",
            "≹": "ntgl",
            "≺": "pr",
            "⊀": "npr",
            "≻": "sc",
            "⊁": "nsc",
            "≼": "prcue",
            "⋠": "nprcue",
            "≽": "sccue",
            "⋡": "nsccue",
            "≾": "prsim",
            "≿": "scsim",
            "≿̸": "NotSucceedsTilde",
            "⊂": "sub",
            "⊄": "nsub",
            "⊂⃒": "vnsub",
            "⊃": "sup",
            "⊅": "nsup",
            "⊃⃒": "vnsup",
            "⊆": "sube",
            "⊈": "nsube",
            "⊇": "supe",
            "⊉": "nsupe",
            "⊊︀": "vsubne",
            "⊊": "subne",
            "⊋︀": "vsupne",
            "⊋": "supne",
            "⊍": "cupdot",
            "⊎": "uplus",
            "⊏": "sqsub",
            "⊏̸": "NotSquareSubset",
            "⊐": "sqsup",
            "⊐̸": "NotSquareSuperset",
            "⊑": "sqsube",
            "⋢": "nsqsube",
            "⊒": "sqsupe",
            "⋣": "nsqsupe",
            "⊓": "sqcap",
            "⊓︀": "sqcaps",
            "⊔": "sqcup",
            "⊔︀": "sqcups",
            "⊕": "oplus",
            "⊖": "ominus",
            "⊗": "otimes",
            "⊘": "osol",
            "⊙": "odot",
            "⊚": "ocir",
            "⊛": "oast",
            "⊝": "odash",
            "⊞": "plusb",
            "⊟": "minusb",
            "⊠": "timesb",
            "⊡": "sdotb",
            "⊢": "vdash",
            "⊬": "nvdash",
            "⊣": "dashv",
            "⊤": "top",
            "⊥": "bot",
            "⊧": "models",
            "⊨": "vDash",
            "⊭": "nvDash",
            "⊩": "Vdash",
            "⊮": "nVdash",
            "⊪": "Vvdash",
            "⊫": "VDash",
            "⊯": "nVDash",
            "⊰": "prurel",
            "⊲": "vltri",
            "⋪": "nltri",
            "⊳": "vrtri",
            "⋫": "nrtri",
            "⊴": "ltrie",
            "⋬": "nltrie",
            "⊴⃒": "nvltrie",
            "⊵": "rtrie",
            "⋭": "nrtrie",
            "⊵⃒": "nvrtrie",
            "⊶": "origof",
            "⊷": "imof",
            "⊸": "mumap",
            "⊹": "hercon",
            "⊺": "intcal",
            "⊻": "veebar",
            "⊽": "barvee",
            "⊾": "angrtvb",
            "⊿": "lrtri",
            "⋀": "Wedge",
            "⋁": "Vee",
            "⋂": "xcap",
            "⋃": "xcup",
            "⋄": "diam",
            "⋅": "sdot",
            "⋆": "Star",
            "⋇": "divonx",
            "⋈": "bowtie",
            "⋉": "ltimes",
            "⋊": "rtimes",
            "⋋": "lthree",
            "⋌": "rthree",
            "⋍": "bsime",
            "⋎": "cuvee",
            "⋏": "cuwed",
            "⋐": "Sub",
            "⋑": "Sup",
            "⋒": "Cap",
            "⋓": "Cup",
            "⋔": "fork",
            "⋕": "epar",
            "⋖": "ltdot",
            "⋗": "gtdot",
            "⋘": "Ll",
            "⋘̸": "nLl",
            "⋙": "Gg",
            "⋙̸": "nGg",
            "⋚︀": "lesg",
            "⋚": "leg",
            "⋛": "gel",
            "⋛︀": "gesl",
            "⋞": "cuepr",
            "⋟": "cuesc",
            "⋦": "lnsim",
            "⋧": "gnsim",
            "⋨": "prnsim",
            "⋩": "scnsim",
            "⋮": "vellip",
            "⋯": "ctdot",
            "⋰": "utdot",
            "⋱": "dtdot",
            "⋲": "disin",
            "⋳": "isinsv",
            "⋴": "isins",
            "⋵": "isindot",
            "⋵̸": "notindot",
            "⋶": "notinvc",
            "⋷": "notinvb",
            "⋹": "isinE",
            "⋹̸": "notinE",
            "⋺": "nisd",
            "⋻": "xnis",
            "⋼": "nis",
            "⋽": "notnivc",
            "⋾": "notnivb",
            "⌅": "barwed",
            "⌆": "Barwed",
            "⌌": "drcrop",
            "⌍": "dlcrop",
            "⌎": "urcrop",
            "⌏": "ulcrop",
            "⌐": "bnot",
            "⌒": "profline",
            "⌓": "profsurf",
            "⌕": "telrec",
            "⌖": "target",
            "⌜": "ulcorn",
            "⌝": "urcorn",
            "⌞": "dlcorn",
            "⌟": "drcorn",
            "⌢": "frown",
            "⌣": "smile",
            "⌭": "cylcty",
            "⌮": "profalar",
            "⌶": "topbot",
            "⌽": "ovbar",
            "⌿": "solbar",
            "⍼": "angzarr",
            "⎰": "lmoust",
            "⎱": "rmoust",
            "⎴": "tbrk",
            "⎵": "bbrk",
            "⎶": "bbrktbrk",
            "⏜": "OverParenthesis",
            "⏝": "UnderParenthesis",
            "⏞": "OverBrace",
            "⏟": "UnderBrace",
            "⏢": "trpezium",
            "⏧": "elinters",
            "␣": "blank",
            "─": "boxh",
            "│": "boxv",
            "┌": "boxdr",
            "┐": "boxdl",
            "└": "boxur",
            "┘": "boxul",
            "├": "boxvr",
            "┤": "boxvl",
            "┬": "boxhd",
            "┴": "boxhu",
            "┼": "boxvh",
            "═": "boxH",
            "║": "boxV",
            "╒": "boxdR",
            "╓": "boxDr",
            "╔": "boxDR",
            "╕": "boxdL",
            "╖": "boxDl",
            "╗": "boxDL",
            "╘": "boxuR",
            "╙": "boxUr",
            "╚": "boxUR",
            "╛": "boxuL",
            "╜": "boxUl",
            "╝": "boxUL",
            "╞": "boxvR",
            "╟": "boxVr",
            "╠": "boxVR",
            "╡": "boxvL",
            "╢": "boxVl",
            "╣": "boxVL",
            "╤": "boxHd",
            "╥": "boxhD",
            "╦": "boxHD",
            "╧": "boxHu",
            "╨": "boxhU",
            "╩": "boxHU",
            "╪": "boxvH",
            "╫": "boxVh",
            "╬": "boxVH",
            "▀": "uhblk",
            "▄": "lhblk",
            "█": "block",
            "░": "blk14",
            "▒": "blk12",
            "▓": "blk34",
            "□": "squ",
            "▪": "squf",
            "▫": "EmptyVerySmallSquare",
            "▭": "rect",
            "▮": "marker",
            "▱": "fltns",
            "△": "xutri",
            "▴": "utrif",
            "▵": "utri",
            "▸": "rtrif",
            "▹": "rtri",
            "▽": "xdtri",
            "▾": "dtrif",
            "▿": "dtri",
            "◂": "ltrif",
            "◃": "ltri",
            "◊": "loz",
            "○": "cir",
            "◬": "tridot",
            "◯": "xcirc",
            "◸": "ultri",
            "◹": "urtri",
            "◺": "lltri",
            "◻": "EmptySmallSquare",
            "◼": "FilledSmallSquare",
            "★": "starf",
            "☆": "star",
            "☎": "phone",
            "♀": "female",
            "♂": "male",
            "♠": "spades",
            "♣": "clubs",
            "♥": "hearts",
            "♦": "diams",
            "♪": "sung",
            "✓": "check",
            "✗": "cross",
            "✠": "malt",
            "✶": "sext",
            "❘": "VerticalSeparator",
            "⟈": "bsolhsub",
            "⟉": "suphsol",
            "⟵": "xlarr",
            "⟶": "xrarr",
            "⟷": "xharr",
            "⟸": "xlArr",
            "⟹": "xrArr",
            "⟺": "xhArr",
            "⟼": "xmap",
            "⟿": "dzigrarr",
            "⤂": "nvlArr",
            "⤃": "nvrArr",
            "⤄": "nvHarr",
            "⤅": "Map",
            "⤌": "lbarr",
            "⤍": "rbarr",
            "⤎": "lBarr",
            "⤏": "rBarr",
            "⤐": "RBarr",
            "⤑": "DDotrahd",
            "⤒": "UpArrowBar",
            "⤓": "DownArrowBar",
            "⤖": "Rarrtl",
            "⤙": "latail",
            "⤚": "ratail",
            "⤛": "lAtail",
            "⤜": "rAtail",
            "⤝": "larrfs",
            "⤞": "rarrfs",
            "⤟": "larrbfs",
            "⤠": "rarrbfs",
            "⤣": "nwarhk",
            "⤤": "nearhk",
            "⤥": "searhk",
            "⤦": "swarhk",
            "⤧": "nwnear",
            "⤨": "toea",
            "⤩": "tosa",
            "⤪": "swnwar",
            "⤳": "rarrc",
            "⤳̸": "nrarrc",
            "⤵": "cudarrr",
            "⤶": "ldca",
            "⤷": "rdca",
            "⤸": "cudarrl",
            "⤹": "larrpl",
            "⤼": "curarrm",
            "⤽": "cularrp",
            "⥅": "rarrpl",
            "⥈": "harrcir",
            "⥉": "Uarrocir",
            "⥊": "lurdshar",
            "⥋": "ldrushar",
            "⥎": "LeftRightVector",
            "⥏": "RightUpDownVector",
            "⥐": "DownLeftRightVector",
            "⥑": "LeftUpDownVector",
            "⥒": "LeftVectorBar",
            "⥓": "RightVectorBar",
            "⥔": "RightUpVectorBar",
            "⥕": "RightDownVectorBar",
            "⥖": "DownLeftVectorBar",
            "⥗": "DownRightVectorBar",
            "⥘": "LeftUpVectorBar",
            "⥙": "LeftDownVectorBar",
            "⥚": "LeftTeeVector",
            "⥛": "RightTeeVector",
            "⥜": "RightUpTeeVector",
            "⥝": "RightDownTeeVector",
            "⥞": "DownLeftTeeVector",
            "⥟": "DownRightTeeVector",
            "⥠": "LeftUpTeeVector",
            "⥡": "LeftDownTeeVector",
            "⥢": "lHar",
            "⥣": "uHar",
            "⥤": "rHar",
            "⥥": "dHar",
            "⥦": "luruhar",
            "⥧": "ldrdhar",
            "⥨": "ruluhar",
            "⥩": "rdldhar",
            "⥪": "lharul",
            "⥫": "llhard",
            "⥬": "rharul",
            "⥭": "lrhard",
            "⥮": "udhar",
            "⥯": "duhar",
            "⥰": "RoundImplies",
            "⥱": "erarr",
            "⥲": "simrarr",
            "⥳": "larrsim",
            "⥴": "rarrsim",
            "⥵": "rarrap",
            "⥶": "ltlarr",
            "⥸": "gtrarr",
            "⥹": "subrarr",
            "⥻": "suplarr",
            "⥼": "lfisht",
            "⥽": "rfisht",
            "⥾": "ufisht",
            "⥿": "dfisht",
            "⦚": "vzigzag",
            "⦜": "vangrt",
            "⦝": "angrtvbd",
            "⦤": "ange",
            "⦥": "range",
            "⦦": "dwangle",
            "⦧": "uwangle",
            "⦨": "angmsdaa",
            "⦩": "angmsdab",
            "⦪": "angmsdac",
            "⦫": "angmsdad",
            "⦬": "angmsdae",
            "⦭": "angmsdaf",
            "⦮": "angmsdag",
            "⦯": "angmsdah",
            "⦰": "bemptyv",
            "⦱": "demptyv",
            "⦲": "cemptyv",
            "⦳": "raemptyv",
            "⦴": "laemptyv",
            "⦵": "ohbar",
            "⦶": "omid",
            "⦷": "opar",
            "⦹": "operp",
            "⦻": "olcross",
            "⦼": "odsold",
            "⦾": "olcir",
            "⦿": "ofcir",
            "⧀": "olt",
            "⧁": "ogt",
            "⧂": "cirscir",
            "⧃": "cirE",
            "⧄": "solb",
            "⧅": "bsolb",
            "⧉": "boxbox",
            "⧍": "trisb",
            "⧎": "rtriltri",
            "⧏": "LeftTriangleBar",
            "⧏̸": "NotLeftTriangleBar",
            "⧐": "RightTriangleBar",
            "⧐̸": "NotRightTriangleBar",
            "⧜": "iinfin",
            "⧝": "infintie",
            "⧞": "nvinfin",
            "⧣": "eparsl",
            "⧤": "smeparsl",
            "⧥": "eqvparsl",
            "⧫": "lozf",
            "⧴": "RuleDelayed",
            "⧶": "dsol",
            "⨀": "xodot",
            "⨁": "xoplus",
            "⨂": "xotime",
            "⨄": "xuplus",
            "⨆": "xsqcup",
            "⨍": "fpartint",
            "⨐": "cirfnint",
            "⨑": "awint",
            "⨒": "rppolint",
            "⨓": "scpolint",
            "⨔": "npolint",
            "⨕": "pointint",
            "⨖": "quatint",
            "⨗": "intlarhk",
            "⨢": "pluscir",
            "⨣": "plusacir",
            "⨤": "simplus",
            "⨥": "plusdu",
            "⨦": "plussim",
            "⨧": "plustwo",
            "⨩": "mcomma",
            "⨪": "minusdu",
            "⨭": "loplus",
            "⨮": "roplus",
            "⨯": "Cross",
            "⨰": "timesd",
            "⨱": "timesbar",
            "⨳": "smashp",
            "⨴": "lotimes",
            "⨵": "rotimes",
            "⨶": "otimesas",
            "⨷": "Otimes",
            "⨸": "odiv",
            "⨹": "triplus",
            "⨺": "triminus",
            "⨻": "tritime",
            "⨼": "iprod",
            "⨿": "amalg",
            "⩀": "capdot",
            "⩂": "ncup",
            "⩃": "ncap",
            "⩄": "capand",
            "⩅": "cupor",
            "⩆": "cupcap",
            "⩇": "capcup",
            "⩈": "cupbrcap",
            "⩉": "capbrcup",
            "⩊": "cupcup",
            "⩋": "capcap",
            "⩌": "ccups",
            "⩍": "ccaps",
            "⩐": "ccupssm",
            "⩓": "And",
            "⩔": "Or",
            "⩕": "andand",
            "⩖": "oror",
            "⩗": "orslope",
            "⩘": "andslope",
            "⩚": "andv",
            "⩛": "orv",
            "⩜": "andd",
            "⩝": "ord",
            "⩟": "wedbar",
            "⩦": "sdote",
            "⩪": "simdot",
            "⩭": "congdot",
            "⩭̸": "ncongdot",
            "⩮": "easter",
            "⩯": "apacir",
            "⩰": "apE",
            "⩰̸": "napE",
            "⩱": "eplus",
            "⩲": "pluse",
            "⩳": "Esim",
            "⩷": "eDDot",
            "⩸": "equivDD",
            "⩹": "ltcir",
            "⩺": "gtcir",
            "⩻": "ltquest",
            "⩼": "gtquest",
            "⩽": "les",
            "⩽̸": "nles",
            "⩾": "ges",
            "⩾̸": "nges",
            "⩿": "lesdot",
            "⪀": "gesdot",
            "⪁": "lesdoto",
            "⪂": "gesdoto",
            "⪃": "lesdotor",
            "⪄": "gesdotol",
            "⪅": "lap",
            "⪆": "gap",
            "⪇": "lne",
            "⪈": "gne",
            "⪉": "lnap",
            "⪊": "gnap",
            "⪋": "lEg",
            "⪌": "gEl",
            "⪍": "lsime",
            "⪎": "gsime",
            "⪏": "lsimg",
            "⪐": "gsiml",
            "⪑": "lgE",
            "⪒": "glE",
            "⪓": "lesges",
            "⪔": "gesles",
            "⪕": "els",
            "⪖": "egs",
            "⪗": "elsdot",
            "⪘": "egsdot",
            "⪙": "el",
            "⪚": "eg",
            "⪝": "siml",
            "⪞": "simg",
            "⪟": "simlE",
            "⪠": "simgE",
            "⪡": "LessLess",
            "⪡̸": "NotNestedLessLess",
            "⪢": "GreaterGreater",
            "⪢̸": "NotNestedGreaterGreater",
            "⪤": "glj",
            "⪥": "gla",
            "⪦": "ltcc",
            "⪧": "gtcc",
            "⪨": "lescc",
            "⪩": "gescc",
            "⪪": "smt",
            "⪫": "lat",
            "⪬": "smte",
            "⪬︀": "smtes",
            "⪭": "late",
            "⪭︀": "lates",
            "⪮": "bumpE",
            "⪯": "pre",
            "⪯̸": "npre",
            "⪰": "sce",
            "⪰̸": "nsce",
            "⪳": "prE",
            "⪴": "scE",
            "⪵": "prnE",
            "⪶": "scnE",
            "⪷": "prap",
            "⪸": "scap",
            "⪹": "prnap",
            "⪺": "scnap",
            "⪻": "Pr",
            "⪼": "Sc",
            "⪽": "subdot",
            "⪾": "supdot",
            "⪿": "subplus",
            "⫀": "supplus",
            "⫁": "submult",
            "⫂": "supmult",
            "⫃": "subedot",
            "⫄": "supedot",
            "⫅": "subE",
            "⫅̸": "nsubE",
            "⫆": "supE",
            "⫆̸": "nsupE",
            "⫇": "subsim",
            "⫈": "supsim",
            "⫋︀": "vsubnE",
            "⫋": "subnE",
            "⫌︀": "vsupnE",
            "⫌": "supnE",
            "⫏": "csub",
            "⫐": "csup",
            "⫑": "csube",
            "⫒": "csupe",
            "⫓": "subsup",
            "⫔": "supsub",
            "⫕": "subsub",
            "⫖": "supsup",
            "⫗": "suphsub",
            "⫘": "supdsub",
            "⫙": "forkv",
            "⫚": "topfork",
            "⫛": "mlcp",
            "⫤": "Dashv",
            "⫦": "Vdashl",
            "⫧": "Barv",
            "⫨": "vBar",
            "⫩": "vBarv",
            "⫫": "Vbar",
            "⫬": "Not",
            "⫭": "bNot",
            "⫮": "rnmid",
            "⫯": "cirmid",
            "⫰": "midcir",
            "⫱": "topcir",
            "⫲": "nhpar",
            "⫳": "parsim",
            "⫽": "parsl",
            "⫽⃥": "nparsl",
            "♭": "flat",
            "♮": "natur",
            "♯": "sharp",
            "¤": "curren",
            "¢": "cent",
            $: "dollar",
            "£": "pound",
            "¥": "yen",
            "€": "euro",
            "¹": "sup1",
            "½": "half",
            "⅓": "frac13",
            "¼": "frac14",
            "⅕": "frac15",
            "⅙": "frac16",
            "⅛": "frac18",
            "²": "sup2",
            "⅔": "frac23",
            "⅖": "frac25",
            "³": "sup3",
            "¾": "frac34",
            "⅗": "frac35",
            "⅜": "frac38",
            "⅘": "frac45",
            "⅚": "frac56",
            "⅝": "frac58",
            "⅞": "frac78",
            "𝒶": "ascr",
            "𝕒": "aopf",
            "𝔞": "afr",
            "𝔸": "Aopf",
            "𝔄": "Afr",
            "𝒜": "Ascr",
            ª: "ordf",
            á: "aacute",
            Á: "Aacute",
            à: "agrave",
            À: "Agrave",
            ă: "abreve",
            Ă: "Abreve",
            â: "acirc",
            Â: "Acirc",
            å: "aring",
            Å: "angst",
            ä: "auml",
            Ä: "Auml",
            ã: "atilde",
            Ã: "Atilde",
            ą: "aogon",
            Ą: "Aogon",
            ā: "amacr",
            Ā: "Amacr",
            æ: "aelig",
            Æ: "AElig",
            "𝒷": "bscr",
            "𝕓": "bopf",
            "𝔟": "bfr",
            "𝔹": "Bopf",
            ℬ: "Bscr",
            "𝔅": "Bfr",
            "𝔠": "cfr",
            "𝒸": "cscr",
            "𝕔": "copf",
            ℭ: "Cfr",
            "𝒞": "Cscr",
            ℂ: "Copf",
            ć: "cacute",
            Ć: "Cacute",
            ĉ: "ccirc",
            Ĉ: "Ccirc",
            č: "ccaron",
            Č: "Ccaron",
            ċ: "cdot",
            Ċ: "Cdot",
            ç: "ccedil",
            Ç: "Ccedil",
            "℅": "incare",
            "𝔡": "dfr",
            "ⅆ": "dd",
            "𝕕": "dopf",
            "𝒹": "dscr",
            "𝒟": "Dscr",
            "𝔇": "Dfr",
            "ⅅ": "DD",
            "𝔻": "Dopf",
            ď: "dcaron",
            Ď: "Dcaron",
            đ: "dstrok",
            Đ: "Dstrok",
            ð: "eth",
            Ð: "ETH",
            "ⅇ": "ee",
            ℯ: "escr",
            "𝔢": "efr",
            "𝕖": "eopf",
            ℰ: "Escr",
            "𝔈": "Efr",
            "𝔼": "Eopf",
            é: "eacute",
            É: "Eacute",
            è: "egrave",
            È: "Egrave",
            ê: "ecirc",
            Ê: "Ecirc",
            ě: "ecaron",
            Ě: "Ecaron",
            ë: "euml",
            Ë: "Euml",
            ė: "edot",
            Ė: "Edot",
            ę: "eogon",
            Ę: "Eogon",
            ē: "emacr",
            Ē: "Emacr",
            "𝔣": "ffr",
            "𝕗": "fopf",
            "𝒻": "fscr",
            "𝔉": "Ffr",
            "𝔽": "Fopf",
            ℱ: "Fscr",
            ﬀ: "fflig",
            ﬃ: "ffilig",
            ﬄ: "ffllig",
            ﬁ: "filig",
            fj: "fjlig",
            ﬂ: "fllig",
            ƒ: "fnof",
            ℊ: "gscr",
            "𝕘": "gopf",
            "𝔤": "gfr",
            "𝒢": "Gscr",
            "𝔾": "Gopf",
            "𝔊": "Gfr",
            ǵ: "gacute",
            ğ: "gbreve",
            Ğ: "Gbreve",
            ĝ: "gcirc",
            Ĝ: "Gcirc",
            ġ: "gdot",
            Ġ: "Gdot",
            Ģ: "Gcedil",
            "𝔥": "hfr",
            ℎ: "planckh",
            "𝒽": "hscr",
            "𝕙": "hopf",
            ℋ: "Hscr",
            ℌ: "Hfr",
            ℍ: "Hopf",
            ĥ: "hcirc",
            Ĥ: "Hcirc",
            ℏ: "hbar",
            ħ: "hstrok",
            Ħ: "Hstrok",
            "𝕚": "iopf",
            "𝔦": "ifr",
            "𝒾": "iscr",
            "ⅈ": "ii",
            "𝕀": "Iopf",
            ℐ: "Iscr",
            ℑ: "Im",
            í: "iacute",
            Í: "Iacute",
            ì: "igrave",
            Ì: "Igrave",
            î: "icirc",
            Î: "Icirc",
            ï: "iuml",
            Ï: "Iuml",
            ĩ: "itilde",
            Ĩ: "Itilde",
            İ: "Idot",
            į: "iogon",
            Į: "Iogon",
            ī: "imacr",
            Ī: "Imacr",
            ĳ: "ijlig",
            Ĳ: "IJlig",
            ı: "imath",
            "𝒿": "jscr",
            "𝕛": "jopf",
            "𝔧": "jfr",
            "𝒥": "Jscr",
            "𝔍": "Jfr",
            "𝕁": "Jopf",
            ĵ: "jcirc",
            Ĵ: "Jcirc",
            "ȷ": "jmath",
            "𝕜": "kopf",
            "𝓀": "kscr",
            "𝔨": "kfr",
            "𝒦": "Kscr",
            "𝕂": "Kopf",
            "𝔎": "Kfr",
            ķ: "kcedil",
            Ķ: "Kcedil",
            "𝔩": "lfr",
            "𝓁": "lscr",
            ℓ: "ell",
            "𝕝": "lopf",
            ℒ: "Lscr",
            "𝔏": "Lfr",
            "𝕃": "Lopf",
            ĺ: "lacute",
            Ĺ: "Lacute",
            ľ: "lcaron",
            Ľ: "Lcaron",
            ļ: "lcedil",
            Ļ: "Lcedil",
            ł: "lstrok",
            Ł: "Lstrok",
            ŀ: "lmidot",
            Ŀ: "Lmidot",
            "𝔪": "mfr",
            "𝕞": "mopf",
            "𝓂": "mscr",
            "𝔐": "Mfr",
            "𝕄": "Mopf",
            ℳ: "Mscr",
            "𝔫": "nfr",
            "𝕟": "nopf",
            "𝓃": "nscr",
            ℕ: "Nopf",
            "𝒩": "Nscr",
            "𝔑": "Nfr",
            ń: "nacute",
            Ń: "Nacute",
            ň: "ncaron",
            Ň: "Ncaron",
            ñ: "ntilde",
            Ñ: "Ntilde",
            ņ: "ncedil",
            Ņ: "Ncedil",
            "№": "numero",
            ŋ: "eng",
            Ŋ: "ENG",
            "𝕠": "oopf",
            "𝔬": "ofr",
            ℴ: "oscr",
            "𝒪": "Oscr",
            "𝔒": "Ofr",
            "𝕆": "Oopf",
            º: "ordm",
            ó: "oacute",
            Ó: "Oacute",
            ò: "ograve",
            Ò: "Ograve",
            ô: "ocirc",
            Ô: "Ocirc",
            ö: "ouml",
            Ö: "Ouml",
            ő: "odblac",
            Ő: "Odblac",
            õ: "otilde",
            Õ: "Otilde",
            ø: "oslash",
            Ø: "Oslash",
            ō: "omacr",
            Ō: "Omacr",
            œ: "oelig",
            Œ: "OElig",
            "𝔭": "pfr",
            "𝓅": "pscr",
            "𝕡": "popf",
            ℙ: "Popf",
            "𝔓": "Pfr",
            "𝒫": "Pscr",
            "𝕢": "qopf",
            "𝔮": "qfr",
            "𝓆": "qscr",
            "𝒬": "Qscr",
            "𝔔": "Qfr",
            ℚ: "Qopf",
            ĸ: "kgreen",
            "𝔯": "rfr",
            "𝕣": "ropf",
            "𝓇": "rscr",
            ℛ: "Rscr",
            ℜ: "Re",
            ℝ: "Ropf",
            ŕ: "racute",
            Ŕ: "Racute",
            ř: "rcaron",
            Ř: "Rcaron",
            ŗ: "rcedil",
            Ŗ: "Rcedil",
            "𝕤": "sopf",
            "𝓈": "sscr",
            "𝔰": "sfr",
            "𝕊": "Sopf",
            "𝔖": "Sfr",
            "𝒮": "Sscr",
            "Ⓢ": "oS",
            ś: "sacute",
            Ś: "Sacute",
            ŝ: "scirc",
            Ŝ: "Scirc",
            š: "scaron",
            Š: "Scaron",
            ş: "scedil",
            Ş: "Scedil",
            ß: "szlig",
            "𝔱": "tfr",
            "𝓉": "tscr",
            "𝕥": "topf",
            "𝒯": "Tscr",
            "𝔗": "Tfr",
            "𝕋": "Topf",
            ť: "tcaron",
            Ť: "Tcaron",
            ţ: "tcedil",
            Ţ: "Tcedil",
            "™": "trade",
            ŧ: "tstrok",
            Ŧ: "Tstrok",
            "𝓊": "uscr",
            "𝕦": "uopf",
            "𝔲": "ufr",
            "𝕌": "Uopf",
            "𝔘": "Ufr",
            "𝒰": "Uscr",
            ú: "uacute",
            Ú: "Uacute",
            ù: "ugrave",
            Ù: "Ugrave",
            ŭ: "ubreve",
            Ŭ: "Ubreve",
            û: "ucirc",
            Û: "Ucirc",
            ů: "uring",
            Ů: "Uring",
            ü: "uuml",
            Ü: "Uuml",
            ű: "udblac",
            Ű: "Udblac",
            ũ: "utilde",
            Ũ: "Utilde",
            ų: "uogon",
            Ų: "Uogon",
            ū: "umacr",
            Ū: "Umacr",
            "𝔳": "vfr",
            "𝕧": "vopf",
            "𝓋": "vscr",
            "𝔙": "Vfr",
            "𝕍": "Vopf",
            "𝒱": "Vscr",
            "𝕨": "wopf",
            "𝓌": "wscr",
            "𝔴": "wfr",
            "𝒲": "Wscr",
            "𝕎": "Wopf",
            "𝔚": "Wfr",
            ŵ: "wcirc",
            Ŵ: "Wcirc",
            "𝔵": "xfr",
            "𝓍": "xscr",
            "𝕩": "xopf",
            "𝕏": "Xopf",
            "𝔛": "Xfr",
            "𝒳": "Xscr",
            "𝔶": "yfr",
            "𝓎": "yscr",
            "𝕪": "yopf",
            "𝒴": "Yscr",
            "𝔜": "Yfr",
            "𝕐": "Yopf",
            ý: "yacute",
            Ý: "Yacute",
            ŷ: "ycirc",
            Ŷ: "Ycirc",
            ÿ: "yuml",
            Ÿ: "Yuml",
            "𝓏": "zscr",
            "𝔷": "zfr",
            "𝕫": "zopf",
            ℨ: "Zfr",
            ℤ: "Zopf",
            "𝒵": "Zscr",
            ź: "zacute",
            Ź: "Zacute",
            ž: "zcaron",
            Ž: "Zcaron",
            ż: "zdot",
            Ż: "Zdot",
            Ƶ: "imped",
            þ: "thorn",
            Þ: "THORN",
            ŉ: "napos",
            α: "alpha",
            Α: "Alpha",
            β: "beta",
            Β: "Beta",
            γ: "gamma",
            Γ: "Gamma",
            δ: "delta",
            Δ: "Delta",
            ε: "epsi",
            "ϵ": "epsiv",
            Ε: "Epsilon",
            ϝ: "gammad",
            Ϝ: "Gammad",
            ζ: "zeta",
            Ζ: "Zeta",
            η: "eta",
            Η: "Eta",
            θ: "theta",
            ϑ: "thetav",
            Θ: "Theta",
            ι: "iota",
            Ι: "Iota",
            κ: "kappa",
            ϰ: "kappav",
            Κ: "Kappa",
            λ: "lambda",
            Λ: "Lambda",
            μ: "mu",
            µ: "micro",
            Μ: "Mu",
            ν: "nu",
            Ν: "Nu",
            ξ: "xi",
            Ξ: "Xi",
            ο: "omicron",
            Ο: "Omicron",
            π: "pi",
            ϖ: "piv",
            Π: "Pi",
            ρ: "rho",
            ϱ: "rhov",
            Ρ: "Rho",
            σ: "sigma",
            Σ: "Sigma",
            ς: "sigmaf",
            τ: "tau",
            Τ: "Tau",
            υ: "upsi",
            Υ: "Upsilon",
            ϒ: "Upsi",
            φ: "phi",
            ϕ: "phiv",
            Φ: "Phi",
            χ: "chi",
            Χ: "Chi",
            ψ: "psi",
            Ψ: "Psi",
            ω: "omega",
            Ω: "ohm",
            а: "acy",
            А: "Acy",
            б: "bcy",
            Б: "Bcy",
            в: "vcy",
            В: "Vcy",
            г: "gcy",
            Г: "Gcy",
            ѓ: "gjcy",
            Ѓ: "GJcy",
            д: "dcy",
            Д: "Dcy",
            ђ: "djcy",
            Ђ: "DJcy",
            е: "iecy",
            Е: "IEcy",
            ё: "iocy",
            Ё: "IOcy",
            є: "jukcy",
            Є: "Jukcy",
            ж: "zhcy",
            Ж: "ZHcy",
            з: "zcy",
            З: "Zcy",
            ѕ: "dscy",
            Ѕ: "DScy",
            и: "icy",
            И: "Icy",
            і: "iukcy",
            І: "Iukcy",
            ї: "yicy",
            Ї: "YIcy",
            й: "jcy",
            Й: "Jcy",
            ј: "jsercy",
            Ј: "Jsercy",
            к: "kcy",
            К: "Kcy",
            ќ: "kjcy",
            Ќ: "KJcy",
            л: "lcy",
            Л: "Lcy",
            љ: "ljcy",
            Љ: "LJcy",
            м: "mcy",
            М: "Mcy",
            н: "ncy",
            Н: "Ncy",
            њ: "njcy",
            Њ: "NJcy",
            о: "ocy",
            О: "Ocy",
            п: "pcy",
            П: "Pcy",
            р: "rcy",
            Р: "Rcy",
            с: "scy",
            С: "Scy",
            т: "tcy",
            Т: "Tcy",
            ћ: "tshcy",
            Ћ: "TSHcy",
            у: "ucy",
            У: "Ucy",
            ў: "ubrcy",
            Ў: "Ubrcy",
            ф: "fcy",
            Ф: "Fcy",
            х: "khcy",
            Х: "KHcy",
            ц: "tscy",
            Ц: "TScy",
            ч: "chcy",
            Ч: "CHcy",
            џ: "dzcy",
            Џ: "DZcy",
            ш: "shcy",
            Ш: "SHcy",
            щ: "shchcy",
            Щ: "SHCHcy",
            ъ: "hardcy",
            Ъ: "HARDcy",
            ы: "ycy",
            Ы: "Ycy",
            ь: "softcy",
            Ь: "SOFTcy",
            э: "ecy",
            Э: "Ecy",
            ю: "yucy",
            Ю: "YUcy",
            я: "yacy",
            Я: "YAcy",
            ℵ: "aleph",
            ℶ: "beth",
            ℷ: "gimel",
            ℸ: "daleth"
        }
          , f = /["&'<>`]/g
          , p = {
            '"': "&quot;",
            "&": "&amp;",
            "'": "&#x27;",
            "<": "&lt;",
            ">": "&gt;",
            "`": "&#x60;"
        }
          , h = /&#(?:[xX][^a-fA-F0-9]|[^0-9xX])/
          , d = /[\0-\x08\x0B\x0E-\x1F\x7F-\x9F\uFDD0-\uFDEF\uFFFE\uFFFF]|[\uD83F\uD87F\uD8BF\uD8FF\uD93F\uD97F\uD9BF\uD9FF\uDA3F\uDA7F\uDABF\uDAFF\uDB3F\uDB7F\uDBBF\uDBFF][\uDFFE\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/
          , m = /&(CounterClockwiseContourIntegral|DoubleLongLeftRightArrow|ClockwiseContourIntegral|NotNestedGreaterGreater|NotSquareSupersetEqual|DiacriticalDoubleAcute|NotRightTriangleEqual|NotSucceedsSlantEqual|NotPrecedesSlantEqual|CloseCurlyDoubleQuote|NegativeVeryThinSpace|DoubleContourIntegral|FilledVerySmallSquare|CapitalDifferentialD|OpenCurlyDoubleQuote|EmptyVerySmallSquare|NestedGreaterGreater|DoubleLongRightArrow|NotLeftTriangleEqual|NotGreaterSlantEqual|ReverseUpEquilibrium|DoubleLeftRightArrow|NotSquareSubsetEqual|NotDoubleVerticalBar|RightArrowLeftArrow|NotGreaterFullEqual|NotRightTriangleBar|SquareSupersetEqual|DownLeftRightVector|DoubleLongLeftArrow|leftrightsquigarrow|LeftArrowRightArrow|NegativeMediumSpace|blacktriangleright|RightDownVectorBar|PrecedesSlantEqual|RightDoubleBracket|SucceedsSlantEqual|NotLeftTriangleBar|RightTriangleEqual|SquareIntersection|RightDownTeeVector|ReverseEquilibrium|NegativeThickSpace|longleftrightarrow|Longleftrightarrow|LongLeftRightArrow|DownRightTeeVector|DownRightVectorBar|GreaterSlantEqual|SquareSubsetEqual|LeftDownVectorBar|LeftDoubleBracket|VerticalSeparator|rightleftharpoons|NotGreaterGreater|NotSquareSuperset|blacktriangleleft|blacktriangledown|NegativeThinSpace|LeftDownTeeVector|NotLessSlantEqual|leftrightharpoons|DoubleUpDownArrow|DoubleVerticalBar|LeftTriangleEqual|FilledSmallSquare|twoheadrightarrow|NotNestedLessLess|DownLeftTeeVector|DownLeftVectorBar|RightAngleBracket|NotTildeFullEqual|NotReverseElement|RightUpDownVector|DiacriticalTilde|NotSucceedsTilde|circlearrowright|NotPrecedesEqual|rightharpoondown|DoubleRightArrow|NotSucceedsEqual|NonBreakingSpace|NotRightTriangle|LessEqualGreater|RightUpTeeVector|LeftAngleBracket|GreaterFullEqual|DownArrowUpArrow|RightUpVectorBar|twoheadleftarrow|GreaterEqualLess|downharpoonright|RightTriangleBar|ntrianglerighteq|NotSupersetEqual|LeftUpDownVector|DiacriticalAcute|rightrightarrows|vartriangleright|UpArrowDownArrow|DiacriticalGrave|UnderParenthesis|EmptySmallSquare|LeftUpVectorBar|leftrightarrows|DownRightVector|downharpoonleft|trianglerighteq|ShortRightArrow|OverParenthesis|DoubleLeftArrow|DoubleDownArrow|NotSquareSubset|bigtriangledown|ntrianglelefteq|UpperRightArrow|curvearrowright|vartriangleleft|NotLeftTriangle|nleftrightarrow|LowerRightArrow|NotHumpDownHump|NotGreaterTilde|rightthreetimes|LeftUpTeeVector|NotGreaterEqual|straightepsilon|LeftTriangleBar|rightsquigarrow|ContourIntegral|rightleftarrows|CloseCurlyQuote|RightDownVector|LeftRightVector|nLeftrightarrow|leftharpoondown|circlearrowleft|SquareSuperset|OpenCurlyQuote|hookrightarrow|HorizontalLine|DiacriticalDot|NotLessGreater|ntriangleright|DoubleRightTee|InvisibleComma|InvisibleTimes|LowerLeftArrow|DownLeftVector|NotSubsetEqual|curvearrowleft|trianglelefteq|NotVerticalBar|TildeFullEqual|downdownarrows|NotGreaterLess|RightTeeVector|ZeroWidthSpace|looparrowright|LongRightArrow|doublebarwedge|ShortLeftArrow|ShortDownArrow|RightVectorBar|GreaterGreater|ReverseElement|rightharpoonup|LessSlantEqual|leftthreetimes|upharpoonright|rightarrowtail|LeftDownVector|Longrightarrow|NestedLessLess|UpperLeftArrow|nshortparallel|leftleftarrows|leftrightarrow|Leftrightarrow|LeftRightArrow|longrightarrow|upharpoonleft|RightArrowBar|ApplyFunction|LeftTeeVector|leftarrowtail|NotEqualTilde|varsubsetneqq|varsupsetneqq|RightTeeArrow|SucceedsEqual|SucceedsTilde|LeftVectorBar|SupersetEqual|hookleftarrow|DifferentialD|VerticalTilde|VeryThinSpace|blacktriangle|bigtriangleup|LessFullEqual|divideontimes|leftharpoonup|UpEquilibrium|ntriangleleft|RightTriangle|measuredangle|shortparallel|longleftarrow|Longleftarrow|LongLeftArrow|DoubleLeftTee|Poincareplane|PrecedesEqual|triangleright|DoubleUpArrow|RightUpVector|fallingdotseq|looparrowleft|PrecedesTilde|NotTildeEqual|NotTildeTilde|smallsetminus|Proportional|triangleleft|triangledown|UnderBracket|NotHumpEqual|exponentiale|ExponentialE|NotLessTilde|HilbertSpace|RightCeiling|blacklozenge|varsupsetneq|HumpDownHump|GreaterEqual|VerticalLine|LeftTeeArrow|NotLessEqual|DownTeeArrow|LeftTriangle|varsubsetneq|Intersection|NotCongruent|DownArrowBar|LeftUpVector|LeftArrowBar|risingdotseq|GreaterTilde|RoundImplies|SquareSubset|ShortUpArrow|NotSuperset|quaternions|precnapprox|backepsilon|preccurlyeq|OverBracket|blacksquare|MediumSpace|VerticalBar|circledcirc|circleddash|CircleMinus|CircleTimes|LessGreater|curlyeqprec|curlyeqsucc|diamondsuit|UpDownArrow|Updownarrow|RuleDelayed|Rrightarrow|updownarrow|RightVector|nRightarrow|nrightarrow|eqslantless|LeftCeiling|Equilibrium|SmallCircle|expectation|NotSucceeds|thickapprox|GreaterLess|SquareUnion|NotPrecedes|NotLessLess|straightphi|succnapprox|succcurlyeq|SubsetEqual|sqsupseteq|Proportion|Laplacetrf|ImaginaryI|supsetneqq|NotGreater|gtreqqless|NotElement|ThickSpace|TildeEqual|TildeTilde|Fouriertrf|rmoustache|EqualTilde|eqslantgtr|UnderBrace|LeftVector|UpArrowBar|nLeftarrow|nsubseteqq|subsetneqq|nsupseteqq|nleftarrow|succapprox|lessapprox|UpTeeArrow|upuparrows|curlywedge|lesseqqgtr|varepsilon|varnothing|RightFloor|complement|CirclePlus|sqsubseteq|Lleftarrow|circledast|RightArrow|Rightarrow|rightarrow|lmoustache|Bernoullis|precapprox|mapstoleft|mapstodown|longmapsto|dotsquare|downarrow|DoubleDot|nsubseteq|supsetneq|leftarrow|nsupseteq|subsetneq|ThinSpace|ngeqslant|subseteqq|HumpEqual|NotSubset|triangleq|NotCupCap|lesseqgtr|heartsuit|TripleDot|Leftarrow|Coproduct|Congruent|varpropto|complexes|gvertneqq|LeftArrow|LessTilde|supseteqq|MinusPlus|CircleDot|nleqslant|NotExists|gtreqless|nparallel|UnionPlus|LeftFloor|checkmark|CenterDot|centerdot|Mellintrf|gtrapprox|bigotimes|OverBrace|spadesuit|therefore|pitchfork|rationals|PlusMinus|Backslash|Therefore|DownBreve|backsimeq|backprime|DownArrow|nshortmid|Downarrow|lvertneqq|eqvparsl|imagline|imagpart|infintie|integers|Integral|intercal|LessLess|Uarrocir|intlarhk|sqsupset|angmsdaf|sqsubset|llcorner|vartheta|cupbrcap|lnapprox|Superset|SuchThat|succnsim|succneqq|angmsdag|biguplus|curlyvee|trpezium|Succeeds|NotTilde|bigwedge|angmsdah|angrtvbd|triminus|cwconint|fpartint|lrcorner|smeparsl|subseteq|urcorner|lurdshar|laemptyv|DDotrahd|approxeq|ldrushar|awconint|mapstoup|backcong|shortmid|triangle|geqslant|gesdotol|timesbar|circledR|circledS|setminus|multimap|naturals|scpolint|ncongdot|RightTee|boxminus|gnapprox|boxtimes|andslope|thicksim|angmsdaa|varsigma|cirfnint|rtriltri|angmsdab|rppolint|angmsdac|barwedge|drbkarow|clubsuit|thetasym|bsolhsub|capbrcup|dzigrarr|doteqdot|DotEqual|dotminus|UnderBar|NotEqual|realpart|otimesas|ulcorner|hksearow|hkswarow|parallel|PartialD|elinters|emptyset|plusacir|bbrktbrk|angmsdad|pointint|bigoplus|angmsdae|Precedes|bigsqcup|varkappa|notindot|supseteq|precneqq|precnsim|profalar|profline|profsurf|leqslant|lesdotor|raemptyv|subplus|notnivb|notnivc|subrarr|zigrarr|vzigzag|submult|subedot|Element|between|cirscir|larrbfs|larrsim|lotimes|lbrksld|lbrkslu|lozenge|ldrdhar|dbkarow|bigcirc|epsilon|simrarr|simplus|ltquest|Epsilon|luruhar|gtquest|maltese|npolint|eqcolon|npreceq|bigodot|ddagger|gtrless|bnequiv|harrcir|ddotseq|equivDD|backsim|demptyv|nsqsube|nsqsupe|Upsilon|nsubset|upsilon|minusdu|nsucceq|swarrow|nsupset|coloneq|searrow|boxplus|napprox|natural|asympeq|alefsym|congdot|nearrow|bigstar|diamond|supplus|tritime|LeftTee|nvinfin|triplus|NewLine|nvltrie|nvrtrie|nwarrow|nexists|Diamond|ruluhar|Implies|supmult|angzarr|suplarr|suphsub|questeq|because|digamma|Because|olcross|bemptyv|omicron|Omicron|rotimes|NoBreak|intprod|angrtvb|orderof|uwangle|suphsol|lesdoto|orslope|DownTee|realine|cudarrl|rdldhar|OverBar|supedot|lessdot|supdsub|topfork|succsim|rbrkslu|rbrksld|pertenk|cudarrr|isindot|planckh|lessgtr|pluscir|gesdoto|plussim|plustwo|lesssim|cularrp|rarrsim|Cayleys|notinva|notinvb|notinvc|UpArrow|Uparrow|uparrow|NotLess|dwangle|precsim|Product|curarrm|Cconint|dotplus|rarrbfs|ccupssm|Cedilla|cemptyv|notniva|quatint|frac35|frac38|frac45|frac56|frac58|frac78|tridot|xoplus|gacute|gammad|Gammad|lfisht|lfloor|bigcup|sqsupe|gbreve|Gbreve|lharul|sqsube|sqcups|Gcedil|apacir|llhard|lmidot|Lmidot|lmoust|andand|sqcaps|approx|Abreve|spades|circeq|tprime|divide|topcir|Assign|topbot|gesdot|divonx|xuplus|timesd|gesles|atilde|solbar|SOFTcy|loplus|timesb|lowast|lowbar|dlcorn|dlcrop|softcy|dollar|lparlt|thksim|lrhard|Atilde|lsaquo|smashp|bigvee|thinsp|wreath|bkarow|lsquor|lstrok|Lstrok|lthree|ltimes|ltlarr|DotDot|simdot|ltrPar|weierp|xsqcup|angmsd|sigmav|sigmaf|zeetrf|Zcaron|zcaron|mapsto|vsupne|thetav|cirmid|marker|mcomma|Zacute|vsubnE|there4|gtlPar|vsubne|bottom|gtrarr|SHCHcy|shchcy|midast|midcir|middot|minusb|minusd|gtrdot|bowtie|sfrown|mnplus|models|colone|seswar|Colone|mstpos|searhk|gtrsim|nacute|Nacute|boxbox|telrec|hairsp|Tcedil|nbumpe|scnsim|ncaron|Ncaron|ncedil|Ncedil|hamilt|Scedil|nearhk|hardcy|HARDcy|tcedil|Tcaron|commat|nequiv|nesear|tcaron|target|hearts|nexist|varrho|scedil|Scaron|scaron|hellip|Sacute|sacute|hercon|swnwar|compfn|rtimes|rthree|rsquor|rsaquo|zacute|wedgeq|homtht|barvee|barwed|Barwed|rpargt|horbar|conint|swarhk|roplus|nltrie|hslash|hstrok|Hstrok|rmoust|Conint|bprime|hybull|hyphen|iacute|Iacute|supsup|supsub|supsim|varphi|coprod|brvbar|agrave|Supset|supset|igrave|Igrave|notinE|Agrave|iiiint|iinfin|copysr|wedbar|Verbar|vangrt|becaus|incare|verbar|inodot|bullet|drcorn|intcal|drcrop|cularr|vellip|Utilde|bumpeq|cupcap|dstrok|Dstrok|CupCap|cupcup|cupdot|eacute|Eacute|supdot|iquest|easter|ecaron|Ecaron|ecolon|isinsv|utilde|itilde|Itilde|curarr|succeq|Bumpeq|cacute|ulcrop|nparsl|Cacute|nprcue|egrave|Egrave|nrarrc|nrarrw|subsup|subsub|nrtrie|jsercy|nsccue|Jsercy|kappav|kcedil|Kcedil|subsim|ulcorn|nsimeq|egsdot|veebar|kgreen|capand|elsdot|Subset|subset|curren|aacute|lacute|Lacute|emptyv|ntilde|Ntilde|lagran|lambda|Lambda|capcap|Ugrave|langle|subdot|emsp13|numero|emsp14|nvdash|nvDash|nVdash|nVDash|ugrave|ufisht|nvHarr|larrfs|nvlArr|larrhk|larrlp|larrpl|nvrArr|Udblac|nwarhk|larrtl|nwnear|oacute|Oacute|latail|lAtail|sstarf|lbrace|odblac|Odblac|lbrack|udblac|odsold|eparsl|lcaron|Lcaron|ograve|Ograve|lcedil|Lcedil|Aacute|ssmile|ssetmn|squarf|ldquor|capcup|ominus|cylcty|rharul|eqcirc|dagger|rfloor|rfisht|Dagger|daleth|equals|origof|capdot|equest|dcaron|Dcaron|rdquor|oslash|Oslash|otilde|Otilde|otimes|Otimes|urcrop|Ubreve|ubreve|Yacute|Uacute|uacute|Rcedil|rcedil|urcorn|parsim|Rcaron|Vdashl|rcaron|Tstrok|percnt|period|permil|Exists|yacute|rbrack|rbrace|phmmat|ccaron|Ccaron|planck|ccedil|plankv|tstrok|female|plusdo|plusdu|ffilig|plusmn|ffllig|Ccedil|rAtail|dfisht|bernou|ratail|Rarrtl|rarrtl|angsph|rarrpl|rarrlp|rarrhk|xwedge|xotime|forall|ForAll|Vvdash|vsupnE|preceq|bigcap|frac12|frac13|frac14|primes|rarrfs|prnsim|frac15|Square|frac16|square|lesdot|frac18|frac23|propto|prurel|rarrap|rangle|puncsp|frac25|Racute|qprime|racute|lesges|frac34|abreve|AElig|eqsim|utdot|setmn|urtri|Equal|Uring|seArr|uring|searr|dashv|Dashv|mumap|nabla|iogon|Iogon|sdote|sdotb|scsim|napid|napos|equiv|natur|Acirc|dblac|erarr|nbump|iprod|erDot|ucirc|awint|esdot|angrt|ncong|isinE|scnap|Scirc|scirc|ndash|isins|Ubrcy|nearr|neArr|isinv|nedot|ubrcy|acute|Ycirc|iukcy|Iukcy|xutri|nesim|caret|jcirc|Jcirc|caron|twixt|ddarr|sccue|exist|jmath|sbquo|ngeqq|angst|ccaps|lceil|ngsim|UpTee|delta|Delta|rtrif|nharr|nhArr|nhpar|rtrie|jukcy|Jukcy|kappa|rsquo|Kappa|nlarr|nlArr|TSHcy|rrarr|aogon|Aogon|fflig|xrarr|tshcy|ccirc|nleqq|filig|upsih|nless|dharl|nlsim|fjlig|ropar|nltri|dharr|robrk|roarr|fllig|fltns|roang|rnmid|subnE|subne|lAarr|trisb|Ccirc|acirc|ccups|blank|VDash|forkv|Vdash|langd|cedil|blk12|blk14|laquo|strns|diams|notin|vDash|larrb|blk34|block|disin|uplus|vdash|vBarv|aelig|starf|Wedge|check|xrArr|lates|lbarr|lBarr|notni|lbbrk|bcong|frasl|lbrke|frown|vrtri|vprop|vnsup|gamma|Gamma|wedge|xodot|bdquo|srarr|doteq|ldquo|boxdl|boxdL|gcirc|Gcirc|boxDl|boxDL|boxdr|boxdR|boxDr|TRADE|trade|rlhar|boxDR|vnsub|npart|vltri|rlarr|boxhd|boxhD|nprec|gescc|nrarr|nrArr|boxHd|boxHD|boxhu|boxhU|nrtri|boxHu|clubs|boxHU|times|colon|Colon|gimel|xlArr|Tilde|nsime|tilde|nsmid|nspar|THORN|thorn|xlarr|nsube|nsubE|thkap|xhArr|comma|nsucc|boxul|boxuL|nsupe|nsupE|gneqq|gnsim|boxUl|boxUL|grave|boxur|boxuR|boxUr|boxUR|lescc|angle|bepsi|boxvh|varpi|boxvH|numsp|Theta|gsime|gsiml|theta|boxVh|boxVH|boxvl|gtcir|gtdot|boxvL|boxVl|boxVL|crarr|cross|Cross|nvsim|boxvr|nwarr|nwArr|sqsup|dtdot|Uogon|lhard|lharu|dtrif|ocirc|Ocirc|lhblk|duarr|odash|sqsub|Hacek|sqcup|llarr|duhar|oelig|OElig|ofcir|boxvR|uogon|lltri|boxVr|csube|uuarr|ohbar|csupe|ctdot|olarr|olcir|harrw|oline|sqcap|omacr|Omacr|omega|Omega|boxVR|aleph|lneqq|lnsim|loang|loarr|rharu|lobrk|hcirc|operp|oplus|rhard|Hcirc|orarr|Union|order|ecirc|Ecirc|cuepr|szlig|cuesc|breve|reals|eDDot|Breve|hoarr|lopar|utrif|rdquo|Umacr|umacr|efDot|swArr|ultri|alpha|rceil|ovbar|swarr|Wcirc|wcirc|smtes|smile|bsemi|lrarr|aring|parsl|lrhar|bsime|uhblk|lrtri|cupor|Aring|uharr|uharl|slarr|rbrke|bsolb|lsime|rbbrk|RBarr|lsimg|phone|rBarr|rbarr|icirc|lsquo|Icirc|emacr|Emacr|ratio|simne|plusb|simlE|simgE|simeq|pluse|ltcir|ltdot|empty|xharr|xdtri|iexcl|Alpha|ltrie|rarrw|pound|ltrif|xcirc|bumpe|prcue|bumpE|asymp|amacr|cuvee|Sigma|sigma|iiint|udhar|iiota|ijlig|IJlig|supnE|imacr|Imacr|prime|Prime|image|prnap|eogon|Eogon|rarrc|mdash|mDDot|cuwed|imath|supne|imped|Amacr|udarr|prsim|micro|rarrb|cwint|raquo|infin|eplus|range|rangd|Ucirc|radic|minus|amalg|veeeq|rAarr|epsiv|ycirc|quest|sharp|quot|zwnj|Qscr|race|qscr|Qopf|qopf|qint|rang|Rang|Zscr|zscr|Zopf|zopf|rarr|rArr|Rarr|Pscr|pscr|prop|prod|prnE|prec|ZHcy|zhcy|prap|Zeta|zeta|Popf|popf|Zdot|plus|zdot|Yuml|yuml|phiv|YUcy|yucy|Yscr|yscr|perp|Yopf|yopf|part|para|YIcy|Ouml|rcub|yicy|YAcy|rdca|ouml|osol|Oscr|rdsh|yacy|real|oscr|xvee|andd|rect|andv|Xscr|oror|ordm|ordf|xscr|ange|aopf|Aopf|rHar|Xopf|opar|Oopf|xopf|xnis|rhov|oopf|omid|xmap|oint|apid|apos|ogon|ascr|Ascr|odot|odiv|xcup|xcap|ocir|oast|nvlt|nvle|nvgt|nvge|nvap|Wscr|wscr|auml|ntlg|ntgl|nsup|nsub|nsim|Nscr|nscr|nsce|Wopf|ring|npre|wopf|npar|Auml|Barv|bbrk|Nopf|nopf|nmid|nLtv|beta|ropf|Ropf|Beta|beth|nles|rpar|nleq|bnot|bNot|nldr|NJcy|rscr|Rscr|Vscr|vscr|rsqb|njcy|bopf|nisd|Bopf|rtri|Vopf|nGtv|ngtr|vopf|boxh|boxH|boxv|nges|ngeq|boxV|bscr|scap|Bscr|bsim|Vert|vert|bsol|bull|bump|caps|cdot|ncup|scnE|ncap|nbsp|napE|Cdot|cent|sdot|Vbar|nang|vBar|chcy|Mscr|mscr|sect|semi|CHcy|Mopf|mopf|sext|circ|cire|mldr|mlcp|cirE|comp|shcy|SHcy|vArr|varr|cong|copf|Copf|copy|COPY|malt|male|macr|lvnE|cscr|ltri|sime|ltcc|simg|Cscr|siml|csub|Uuml|lsqb|lsim|uuml|csup|Lscr|lscr|utri|smid|lpar|cups|smte|lozf|darr|Lopf|Uscr|solb|lopf|sopf|Sopf|lneq|uscr|spar|dArr|lnap|Darr|dash|Sqrt|LJcy|ljcy|lHar|dHar|Upsi|upsi|diam|lesg|djcy|DJcy|leqq|dopf|Dopf|dscr|Dscr|dscy|ldsh|ldca|squf|DScy|sscr|Sscr|dsol|lcub|late|star|Star|Uopf|Larr|lArr|larr|uopf|dtri|dzcy|sube|subE|Lang|lang|Kscr|kscr|Kopf|kopf|KJcy|kjcy|KHcy|khcy|DZcy|ecir|edot|eDot|Jscr|jscr|succ|Jopf|jopf|Edot|uHar|emsp|ensp|Iuml|iuml|eopf|isin|Iscr|iscr|Eopf|epar|sung|epsi|escr|sup1|sup2|sup3|Iota|iota|supe|supE|Iopf|iopf|IOcy|iocy|Escr|esim|Esim|imof|Uarr|QUOT|uArr|uarr|euml|IEcy|iecy|Idot|Euml|euro|excl|Hscr|hscr|Hopf|hopf|TScy|tscy|Tscr|hbar|tscr|flat|tbrk|fnof|hArr|harr|half|fopf|Fopf|tdot|gvnE|fork|trie|gtcc|fscr|Fscr|gdot|gsim|Gscr|gscr|Gopf|gopf|gneq|Gdot|tosa|gnap|Topf|topf|geqq|toea|GJcy|gjcy|tint|gesl|mid|Sfr|ggg|top|ges|gla|glE|glj|geq|gne|gEl|gel|gnE|Gcy|gcy|gap|Tfr|tfr|Tcy|tcy|Hat|Tau|Ffr|tau|Tab|hfr|Hfr|ffr|Fcy|fcy|icy|Icy|iff|ETH|eth|ifr|Ifr|Eta|eta|int|Int|Sup|sup|ucy|Ucy|Sum|sum|jcy|ENG|ufr|Ufr|eng|Jcy|jfr|els|ell|egs|Efr|efr|Jfr|uml|kcy|Kcy|Ecy|ecy|kfr|Kfr|lap|Sub|sub|lat|lcy|Lcy|leg|Dot|dot|lEg|leq|les|squ|div|die|lfr|Lfr|lgE|Dfr|dfr|Del|deg|Dcy|dcy|lne|lnE|sol|loz|smt|Cup|lrm|cup|lsh|Lsh|sim|shy|map|Map|mcy|Mcy|mfr|Mfr|mho|gfr|Gfr|sfr|cir|Chi|chi|nap|Cfr|vcy|Vcy|cfr|Scy|scy|ncy|Ncy|vee|Vee|Cap|cap|nfr|scE|sce|Nfr|nge|ngE|nGg|vfr|Vfr|ngt|bot|nGt|nis|niv|Rsh|rsh|nle|nlE|bne|Bfr|bfr|nLl|nlt|nLt|Bcy|bcy|not|Not|rlm|wfr|Wfr|npr|nsc|num|ocy|ast|Ocy|ofr|xfr|Xfr|Ofr|ogt|ohm|apE|olt|Rho|ape|rho|Rfr|rfr|ord|REG|ang|reg|orv|And|and|AMP|Rcy|amp|Afr|ycy|Ycy|yen|yfr|Yfr|rcy|par|pcy|Pcy|pfr|Pfr|phi|Phi|afr|Acy|acy|zcy|Zcy|piv|acE|acd|zfr|Zfr|pre|prE|psi|Psi|qfr|Qfr|zwj|Or|ge|Gg|gt|gg|el|oS|lt|Lt|LT|Re|lg|gl|eg|ne|Im|it|le|DD|wp|wr|nu|Nu|dd|lE|Sc|sc|pi|Pi|ee|af|ll|Ll|rx|gE|xi|pm|Xi|ic|pr|Pr|in|ni|mp|mu|ac|Mu|or|ap|Gt|GT|ii);|&(Aacute|Agrave|Atilde|Ccedil|Eacute|Egrave|Iacute|Igrave|Ntilde|Oacute|Ograve|Oslash|Otilde|Uacute|Ugrave|Yacute|aacute|agrave|atilde|brvbar|ccedil|curren|divide|eacute|egrave|frac12|frac14|frac34|iacute|igrave|iquest|middot|ntilde|oacute|ograve|oslash|otilde|plusmn|uacute|ugrave|yacute|AElig|Acirc|Aring|Ecirc|Icirc|Ocirc|THORN|Ucirc|acirc|acute|aelig|aring|cedil|ecirc|icirc|iexcl|laquo|micro|ocirc|pound|raquo|szlig|thorn|times|ucirc|Auml|COPY|Euml|Iuml|Ouml|QUOT|Uuml|auml|cent|copy|euml|iuml|macr|nbsp|ordf|ordm|ouml|para|quot|sect|sup1|sup2|sup3|uuml|yuml|AMP|ETH|REG|amp|deg|eth|not|reg|shy|uml|yen|GT|LT|gt|lt)(?!;)([=a-zA-Z0-9]?)|&#([0-9]+)(;?)|&#[xX]([a-fA-F0-9]+)(;?)|&([0-9a-zA-Z]+)/g
          , v = {
            aacute: "á",
            Aacute: "Á",
            abreve: "ă",
            Abreve: "Ă",
            ac: "∾",
            acd: "∿",
            acE: "∾̳",
            acirc: "â",
            Acirc: "Â",
            acute: "´",
            acy: "а",
            Acy: "А",
            aelig: "æ",
            AElig: "Æ",
            af: "⁡",
            afr: "𝔞",
            Afr: "𝔄",
            agrave: "à",
            Agrave: "À",
            alefsym: "ℵ",
            aleph: "ℵ",
            alpha: "α",
            Alpha: "Α",
            amacr: "ā",
            Amacr: "Ā",
            amalg: "⨿",
            amp: "&",
            AMP: "&",
            and: "∧",
            And: "⩓",
            andand: "⩕",
            andd: "⩜",
            andslope: "⩘",
            andv: "⩚",
            ang: "∠",
            ange: "⦤",
            angle: "∠",
            angmsd: "∡",
            angmsdaa: "⦨",
            angmsdab: "⦩",
            angmsdac: "⦪",
            angmsdad: "⦫",
            angmsdae: "⦬",
            angmsdaf: "⦭",
            angmsdag: "⦮",
            angmsdah: "⦯",
            angrt: "∟",
            angrtvb: "⊾",
            angrtvbd: "⦝",
            angsph: "∢",
            angst: "Å",
            angzarr: "⍼",
            aogon: "ą",
            Aogon: "Ą",
            aopf: "𝕒",
            Aopf: "𝔸",
            ap: "≈",
            apacir: "⩯",
            ape: "≊",
            apE: "⩰",
            apid: "≋",
            apos: "'",
            ApplyFunction: "⁡",
            approx: "≈",
            approxeq: "≊",
            aring: "å",
            Aring: "Å",
            ascr: "𝒶",
            Ascr: "𝒜",
            Assign: "≔",
            ast: "*",
            asymp: "≈",
            asympeq: "≍",
            atilde: "ã",
            Atilde: "Ã",
            auml: "ä",
            Auml: "Ä",
            awconint: "∳",
            awint: "⨑",
            backcong: "≌",
            backepsilon: "϶",
            backprime: "‵",
            backsim: "∽",
            backsimeq: "⋍",
            Backslash: "∖",
            Barv: "⫧",
            barvee: "⊽",
            barwed: "⌅",
            Barwed: "⌆",
            barwedge: "⌅",
            bbrk: "⎵",
            bbrktbrk: "⎶",
            bcong: "≌",
            bcy: "б",
            Bcy: "Б",
            bdquo: "„",
            becaus: "∵",
            because: "∵",
            Because: "∵",
            bemptyv: "⦰",
            bepsi: "϶",
            bernou: "ℬ",
            Bernoullis: "ℬ",
            beta: "β",
            Beta: "Β",
            beth: "ℶ",
            between: "≬",
            bfr: "𝔟",
            Bfr: "𝔅",
            bigcap: "⋂",
            bigcirc: "◯",
            bigcup: "⋃",
            bigodot: "⨀",
            bigoplus: "⨁",
            bigotimes: "⨂",
            bigsqcup: "⨆",
            bigstar: "★",
            bigtriangledown: "▽",
            bigtriangleup: "△",
            biguplus: "⨄",
            bigvee: "⋁",
            bigwedge: "⋀",
            bkarow: "⤍",
            blacklozenge: "⧫",
            blacksquare: "▪",
            blacktriangle: "▴",
            blacktriangledown: "▾",
            blacktriangleleft: "◂",
            blacktriangleright: "▸",
            blank: "␣",
            blk12: "▒",
            blk14: "░",
            blk34: "▓",
            block: "█",
            bne: "=⃥",
            bnequiv: "≡⃥",
            bnot: "⌐",
            bNot: "⫭",
            bopf: "𝕓",
            Bopf: "𝔹",
            bot: "⊥",
            bottom: "⊥",
            bowtie: "⋈",
            boxbox: "⧉",
            boxdl: "┐",
            boxdL: "╕",
            boxDl: "╖",
            boxDL: "╗",
            boxdr: "┌",
            boxdR: "╒",
            boxDr: "╓",
            boxDR: "╔",
            boxh: "─",
            boxH: "═",
            boxhd: "┬",
            boxhD: "╥",
            boxHd: "╤",
            boxHD: "╦",
            boxhu: "┴",
            boxhU: "╨",
            boxHu: "╧",
            boxHU: "╩",
            boxminus: "⊟",
            boxplus: "⊞",
            boxtimes: "⊠",
            boxul: "┘",
            boxuL: "╛",
            boxUl: "╜",
            boxUL: "╝",
            boxur: "└",
            boxuR: "╘",
            boxUr: "╙",
            boxUR: "╚",
            boxv: "│",
            boxV: "║",
            boxvh: "┼",
            boxvH: "╪",
            boxVh: "╫",
            boxVH: "╬",
            boxvl: "┤",
            boxvL: "╡",
            boxVl: "╢",
            boxVL: "╣",
            boxvr: "├",
            boxvR: "╞",
            boxVr: "╟",
            boxVR: "╠",
            bprime: "‵",
            breve: "˘",
            Breve: "˘",
            brvbar: "¦",
            bscr: "𝒷",
            Bscr: "ℬ",
            bsemi: "⁏",
            bsim: "∽",
            bsime: "⋍",
            bsol: "\\",
            bsolb: "⧅",
            bsolhsub: "⟈",
            bull: "•",
            bullet: "•",
            bump: "≎",
            bumpe: "≏",
            bumpE: "⪮",
            bumpeq: "≏",
            Bumpeq: "≎",
            cacute: "ć",
            Cacute: "Ć",
            cap: "∩",
            Cap: "⋒",
            capand: "⩄",
            capbrcup: "⩉",
            capcap: "⩋",
            capcup: "⩇",
            capdot: "⩀",
            CapitalDifferentialD: "ⅅ",
            caps: "∩︀",
            caret: "⁁",
            caron: "ˇ",
            Cayleys: "ℭ",
            ccaps: "⩍",
            ccaron: "č",
            Ccaron: "Č",
            ccedil: "ç",
            Ccedil: "Ç",
            ccirc: "ĉ",
            Ccirc: "Ĉ",
            Cconint: "∰",
            ccups: "⩌",
            ccupssm: "⩐",
            cdot: "ċ",
            Cdot: "Ċ",
            cedil: "¸",
            Cedilla: "¸",
            cemptyv: "⦲",
            cent: "¢",
            centerdot: "·",
            CenterDot: "·",
            cfr: "𝔠",
            Cfr: "ℭ",
            chcy: "ч",
            CHcy: "Ч",
            check: "✓",
            checkmark: "✓",
            chi: "χ",
            Chi: "Χ",
            cir: "○",
            circ: "ˆ",
            circeq: "≗",
            circlearrowleft: "↺",
            circlearrowright: "↻",
            circledast: "⊛",
            circledcirc: "⊚",
            circleddash: "⊝",
            CircleDot: "⊙",
            circledR: "®",
            circledS: "Ⓢ",
            CircleMinus: "⊖",
            CirclePlus: "⊕",
            CircleTimes: "⊗",
            cire: "≗",
            cirE: "⧃",
            cirfnint: "⨐",
            cirmid: "⫯",
            cirscir: "⧂",
            ClockwiseContourIntegral: "∲",
            CloseCurlyDoubleQuote: "”",
            CloseCurlyQuote: "’",
            clubs: "♣",
            clubsuit: "♣",
            colon: ":",
            Colon: "∷",
            colone: "≔",
            Colone: "⩴",
            coloneq: "≔",
            comma: ",",
            commat: "@",
            comp: "∁",
            compfn: "∘",
            complement: "∁",
            complexes: "ℂ",
            cong: "≅",
            congdot: "⩭",
            Congruent: "≡",
            conint: "∮",
            Conint: "∯",
            ContourIntegral: "∮",
            copf: "𝕔",
            Copf: "ℂ",
            coprod: "∐",
            Coproduct: "∐",
            copy: "©",
            COPY: "©",
            copysr: "℗",
            CounterClockwiseContourIntegral: "∳",
            crarr: "↵",
            cross: "✗",
            Cross: "⨯",
            cscr: "𝒸",
            Cscr: "𝒞",
            csub: "⫏",
            csube: "⫑",
            csup: "⫐",
            csupe: "⫒",
            ctdot: "⋯",
            cudarrl: "⤸",
            cudarrr: "⤵",
            cuepr: "⋞",
            cuesc: "⋟",
            cularr: "↶",
            cularrp: "⤽",
            cup: "∪",
            Cup: "⋓",
            cupbrcap: "⩈",
            cupcap: "⩆",
            CupCap: "≍",
            cupcup: "⩊",
            cupdot: "⊍",
            cupor: "⩅",
            cups: "∪︀",
            curarr: "↷",
            curarrm: "⤼",
            curlyeqprec: "⋞",
            curlyeqsucc: "⋟",
            curlyvee: "⋎",
            curlywedge: "⋏",
            curren: "¤",
            curvearrowleft: "↶",
            curvearrowright: "↷",
            cuvee: "⋎",
            cuwed: "⋏",
            cwconint: "∲",
            cwint: "∱",
            cylcty: "⌭",
            dagger: "†",
            Dagger: "‡",
            daleth: "ℸ",
            darr: "↓",
            dArr: "⇓",
            Darr: "↡",
            dash: "‐",
            dashv: "⊣",
            Dashv: "⫤",
            dbkarow: "⤏",
            dblac: "˝",
            dcaron: "ď",
            Dcaron: "Ď",
            dcy: "д",
            Dcy: "Д",
            dd: "ⅆ",
            DD: "ⅅ",
            ddagger: "‡",
            ddarr: "⇊",
            DDotrahd: "⤑",
            ddotseq: "⩷",
            deg: "°",
            Del: "∇",
            delta: "δ",
            Delta: "Δ",
            demptyv: "⦱",
            dfisht: "⥿",
            dfr: "𝔡",
            Dfr: "𝔇",
            dHar: "⥥",
            dharl: "⇃",
            dharr: "⇂",
            DiacriticalAcute: "´",
            DiacriticalDot: "˙",
            DiacriticalDoubleAcute: "˝",
            DiacriticalGrave: "`",
            DiacriticalTilde: "˜",
            diam: "⋄",
            diamond: "⋄",
            Diamond: "⋄",
            diamondsuit: "♦",
            diams: "♦",
            die: "¨",
            DifferentialD: "ⅆ",
            digamma: "ϝ",
            disin: "⋲",
            div: "÷",
            divide: "÷",
            divideontimes: "⋇",
            divonx: "⋇",
            djcy: "ђ",
            DJcy: "Ђ",
            dlcorn: "⌞",
            dlcrop: "⌍",
            dollar: "$",
            dopf: "𝕕",
            Dopf: "𝔻",
            dot: "˙",
            Dot: "¨",
            DotDot: "⃜",
            doteq: "≐",
            doteqdot: "≑",
            DotEqual: "≐",
            dotminus: "∸",
            dotplus: "∔",
            dotsquare: "⊡",
            doublebarwedge: "⌆",
            DoubleContourIntegral: "∯",
            DoubleDot: "¨",
            DoubleDownArrow: "⇓",
            DoubleLeftArrow: "⇐",
            DoubleLeftRightArrow: "⇔",
            DoubleLeftTee: "⫤",
            DoubleLongLeftArrow: "⟸",
            DoubleLongLeftRightArrow: "⟺",
            DoubleLongRightArrow: "⟹",
            DoubleRightArrow: "⇒",
            DoubleRightTee: "⊨",
            DoubleUpArrow: "⇑",
            DoubleUpDownArrow: "⇕",
            DoubleVerticalBar: "∥",
            downarrow: "↓",
            Downarrow: "⇓",
            DownArrow: "↓",
            DownArrowBar: "⤓",
            DownArrowUpArrow: "⇵",
            DownBreve: "̑",
            downdownarrows: "⇊",
            downharpoonleft: "⇃",
            downharpoonright: "⇂",
            DownLeftRightVector: "⥐",
            DownLeftTeeVector: "⥞",
            DownLeftVector: "↽",
            DownLeftVectorBar: "⥖",
            DownRightTeeVector: "⥟",
            DownRightVector: "⇁",
            DownRightVectorBar: "⥗",
            DownTee: "⊤",
            DownTeeArrow: "↧",
            drbkarow: "⤐",
            drcorn: "⌟",
            drcrop: "⌌",
            dscr: "𝒹",
            Dscr: "𝒟",
            dscy: "ѕ",
            DScy: "Ѕ",
            dsol: "⧶",
            dstrok: "đ",
            Dstrok: "Đ",
            dtdot: "⋱",
            dtri: "▿",
            dtrif: "▾",
            duarr: "⇵",
            duhar: "⥯",
            dwangle: "⦦",
            dzcy: "џ",
            DZcy: "Џ",
            dzigrarr: "⟿",
            eacute: "é",
            Eacute: "É",
            easter: "⩮",
            ecaron: "ě",
            Ecaron: "Ě",
            ecir: "≖",
            ecirc: "ê",
            Ecirc: "Ê",
            ecolon: "≕",
            ecy: "э",
            Ecy: "Э",
            eDDot: "⩷",
            edot: "ė",
            eDot: "≑",
            Edot: "Ė",
            ee: "ⅇ",
            efDot: "≒",
            efr: "𝔢",
            Efr: "𝔈",
            eg: "⪚",
            egrave: "è",
            Egrave: "È",
            egs: "⪖",
            egsdot: "⪘",
            el: "⪙",
            Element: "∈",
            elinters: "⏧",
            ell: "ℓ",
            els: "⪕",
            elsdot: "⪗",
            emacr: "ē",
            Emacr: "Ē",
            empty: "∅",
            emptyset: "∅",
            EmptySmallSquare: "◻",
            emptyv: "∅",
            EmptyVerySmallSquare: "▫",
            emsp: " ",
            emsp13: " ",
            emsp14: " ",
            eng: "ŋ",
            ENG: "Ŋ",
            ensp: " ",
            eogon: "ę",
            Eogon: "Ę",
            eopf: "𝕖",
            Eopf: "𝔼",
            epar: "⋕",
            eparsl: "⧣",
            eplus: "⩱",
            epsi: "ε",
            epsilon: "ε",
            Epsilon: "Ε",
            epsiv: "ϵ",
            eqcirc: "≖",
            eqcolon: "≕",
            eqsim: "≂",
            eqslantgtr: "⪖",
            eqslantless: "⪕",
            Equal: "⩵",
            equals: "=",
            EqualTilde: "≂",
            equest: "≟",
            Equilibrium: "⇌",
            equiv: "≡",
            equivDD: "⩸",
            eqvparsl: "⧥",
            erarr: "⥱",
            erDot: "≓",
            escr: "ℯ",
            Escr: "ℰ",
            esdot: "≐",
            esim: "≂",
            Esim: "⩳",
            eta: "η",
            Eta: "Η",
            eth: "ð",
            ETH: "Ð",
            euml: "ë",
            Euml: "Ë",
            euro: "€",
            excl: "!",
            exist: "∃",
            Exists: "∃",
            expectation: "ℰ",
            exponentiale: "ⅇ",
            ExponentialE: "ⅇ",
            fallingdotseq: "≒",
            fcy: "ф",
            Fcy: "Ф",
            female: "♀",
            ffilig: "ﬃ",
            fflig: "ﬀ",
            ffllig: "ﬄ",
            ffr: "𝔣",
            Ffr: "𝔉",
            filig: "ﬁ",
            FilledSmallSquare: "◼",
            FilledVerySmallSquare: "▪",
            fjlig: "fj",
            flat: "♭",
            fllig: "ﬂ",
            fltns: "▱",
            fnof: "ƒ",
            fopf: "𝕗",
            Fopf: "𝔽",
            forall: "∀",
            ForAll: "∀",
            fork: "⋔",
            forkv: "⫙",
            Fouriertrf: "ℱ",
            fpartint: "⨍",
            frac12: "½",
            frac13: "⅓",
            frac14: "¼",
            frac15: "⅕",
            frac16: "⅙",
            frac18: "⅛",
            frac23: "⅔",
            frac25: "⅖",
            frac34: "¾",
            frac35: "⅗",
            frac38: "⅜",
            frac45: "⅘",
            frac56: "⅚",
            frac58: "⅝",
            frac78: "⅞",
            frasl: "⁄",
            frown: "⌢",
            fscr: "𝒻",
            Fscr: "ℱ",
            gacute: "ǵ",
            gamma: "γ",
            Gamma: "Γ",
            gammad: "ϝ",
            Gammad: "Ϝ",
            gap: "⪆",
            gbreve: "ğ",
            Gbreve: "Ğ",
            Gcedil: "Ģ",
            gcirc: "ĝ",
            Gcirc: "Ĝ",
            gcy: "г",
            Gcy: "Г",
            gdot: "ġ",
            Gdot: "Ġ",
            ge: "≥",
            gE: "≧",
            gel: "⋛",
            gEl: "⪌",
            geq: "≥",
            geqq: "≧",
            geqslant: "⩾",
            ges: "⩾",
            gescc: "⪩",
            gesdot: "⪀",
            gesdoto: "⪂",
            gesdotol: "⪄",
            gesl: "⋛︀",
            gesles: "⪔",
            gfr: "𝔤",
            Gfr: "𝔊",
            gg: "≫",
            Gg: "⋙",
            ggg: "⋙",
            gimel: "ℷ",
            gjcy: "ѓ",
            GJcy: "Ѓ",
            gl: "≷",
            gla: "⪥",
            glE: "⪒",
            glj: "⪤",
            gnap: "⪊",
            gnapprox: "⪊",
            gne: "⪈",
            gnE: "≩",
            gneq: "⪈",
            gneqq: "≩",
            gnsim: "⋧",
            gopf: "𝕘",
            Gopf: "𝔾",
            grave: "`",
            GreaterEqual: "≥",
            GreaterEqualLess: "⋛",
            GreaterFullEqual: "≧",
            GreaterGreater: "⪢",
            GreaterLess: "≷",
            GreaterSlantEqual: "⩾",
            GreaterTilde: "≳",
            gscr: "ℊ",
            Gscr: "𝒢",
            gsim: "≳",
            gsime: "⪎",
            gsiml: "⪐",
            gt: ">",
            Gt: "≫",
            GT: ">",
            gtcc: "⪧",
            gtcir: "⩺",
            gtdot: "⋗",
            gtlPar: "⦕",
            gtquest: "⩼",
            gtrapprox: "⪆",
            gtrarr: "⥸",
            gtrdot: "⋗",
            gtreqless: "⋛",
            gtreqqless: "⪌",
            gtrless: "≷",
            gtrsim: "≳",
            gvertneqq: "≩︀",
            gvnE: "≩︀",
            Hacek: "ˇ",
            hairsp: " ",
            half: "½",
            hamilt: "ℋ",
            hardcy: "ъ",
            HARDcy: "Ъ",
            harr: "↔",
            hArr: "⇔",
            harrcir: "⥈",
            harrw: "↭",
            Hat: "^",
            hbar: "ℏ",
            hcirc: "ĥ",
            Hcirc: "Ĥ",
            hearts: "♥",
            heartsuit: "♥",
            hellip: "…",
            hercon: "⊹",
            hfr: "𝔥",
            Hfr: "ℌ",
            HilbertSpace: "ℋ",
            hksearow: "⤥",
            hkswarow: "⤦",
            hoarr: "⇿",
            homtht: "∻",
            hookleftarrow: "↩",
            hookrightarrow: "↪",
            hopf: "𝕙",
            Hopf: "ℍ",
            horbar: "―",
            HorizontalLine: "─",
            hscr: "𝒽",
            Hscr: "ℋ",
            hslash: "ℏ",
            hstrok: "ħ",
            Hstrok: "Ħ",
            HumpDownHump: "≎",
            HumpEqual: "≏",
            hybull: "⁃",
            hyphen: "‐",
            iacute: "í",
            Iacute: "Í",
            ic: "⁣",
            icirc: "î",
            Icirc: "Î",
            icy: "и",
            Icy: "И",
            Idot: "İ",
            iecy: "е",
            IEcy: "Е",
            iexcl: "¡",
            iff: "⇔",
            ifr: "𝔦",
            Ifr: "ℑ",
            igrave: "ì",
            Igrave: "Ì",
            ii: "ⅈ",
            iiiint: "⨌",
            iiint: "∭",
            iinfin: "⧜",
            iiota: "℩",
            ijlig: "ĳ",
            IJlig: "Ĳ",
            Im: "ℑ",
            imacr: "ī",
            Imacr: "Ī",
            image: "ℑ",
            ImaginaryI: "ⅈ",
            imagline: "ℐ",
            imagpart: "ℑ",
            imath: "ı",
            imof: "⊷",
            imped: "Ƶ",
            Implies: "⇒",
            in: "∈",
            incare: "℅",
            infin: "∞",
            infintie: "⧝",
            inodot: "ı",
            int: "∫",
            Int: "∬",
            intcal: "⊺",
            integers: "ℤ",
            Integral: "∫",
            intercal: "⊺",
            Intersection: "⋂",
            intlarhk: "⨗",
            intprod: "⨼",
            InvisibleComma: "⁣",
            InvisibleTimes: "⁢",
            iocy: "ё",
            IOcy: "Ё",
            iogon: "į",
            Iogon: "Į",
            iopf: "𝕚",
            Iopf: "𝕀",
            iota: "ι",
            Iota: "Ι",
            iprod: "⨼",
            iquest: "¿",
            iscr: "𝒾",
            Iscr: "ℐ",
            isin: "∈",
            isindot: "⋵",
            isinE: "⋹",
            isins: "⋴",
            isinsv: "⋳",
            isinv: "∈",
            it: "⁢",
            itilde: "ĩ",
            Itilde: "Ĩ",
            iukcy: "і",
            Iukcy: "І",
            iuml: "ï",
            Iuml: "Ï",
            jcirc: "ĵ",
            Jcirc: "Ĵ",
            jcy: "й",
            Jcy: "Й",
            jfr: "𝔧",
            Jfr: "𝔍",
            jmath: "ȷ",
            jopf: "𝕛",
            Jopf: "𝕁",
            jscr: "𝒿",
            Jscr: "𝒥",
            jsercy: "ј",
            Jsercy: "Ј",
            jukcy: "є",
            Jukcy: "Є",
            kappa: "κ",
            Kappa: "Κ",
            kappav: "ϰ",
            kcedil: "ķ",
            Kcedil: "Ķ",
            kcy: "к",
            Kcy: "К",
            kfr: "𝔨",
            Kfr: "𝔎",
            kgreen: "ĸ",
            khcy: "х",
            KHcy: "Х",
            kjcy: "ќ",
            KJcy: "Ќ",
            kopf: "𝕜",
            Kopf: "𝕂",
            kscr: "𝓀",
            Kscr: "𝒦",
            lAarr: "⇚",
            lacute: "ĺ",
            Lacute: "Ĺ",
            laemptyv: "⦴",
            lagran: "ℒ",
            lambda: "λ",
            Lambda: "Λ",
            lang: "⟨",
            Lang: "⟪",
            langd: "⦑",
            langle: "⟨",
            lap: "⪅",
            Laplacetrf: "ℒ",
            laquo: "«",
            larr: "←",
            lArr: "⇐",
            Larr: "↞",
            larrb: "⇤",
            larrbfs: "⤟",
            larrfs: "⤝",
            larrhk: "↩",
            larrlp: "↫",
            larrpl: "⤹",
            larrsim: "⥳",
            larrtl: "↢",
            lat: "⪫",
            latail: "⤙",
            lAtail: "⤛",
            late: "⪭",
            lates: "⪭︀",
            lbarr: "⤌",
            lBarr: "⤎",
            lbbrk: "❲",
            lbrace: "{",
            lbrack: "[",
            lbrke: "⦋",
            lbrksld: "⦏",
            lbrkslu: "⦍",
            lcaron: "ľ",
            Lcaron: "Ľ",
            lcedil: "ļ",
            Lcedil: "Ļ",
            lceil: "⌈",
            lcub: "{",
            lcy: "л",
            Lcy: "Л",
            ldca: "⤶",
            ldquo: "“",
            ldquor: "„",
            ldrdhar: "⥧",
            ldrushar: "⥋",
            ldsh: "↲",
            le: "≤",
            lE: "≦",
            LeftAngleBracket: "⟨",
            leftarrow: "←",
            Leftarrow: "⇐",
            LeftArrow: "←",
            LeftArrowBar: "⇤",
            LeftArrowRightArrow: "⇆",
            leftarrowtail: "↢",
            LeftCeiling: "⌈",
            LeftDoubleBracket: "⟦",
            LeftDownTeeVector: "⥡",
            LeftDownVector: "⇃",
            LeftDownVectorBar: "⥙",
            LeftFloor: "⌊",
            leftharpoondown: "↽",
            leftharpoonup: "↼",
            leftleftarrows: "⇇",
            leftrightarrow: "↔",
            Leftrightarrow: "⇔",
            LeftRightArrow: "↔",
            leftrightarrows: "⇆",
            leftrightharpoons: "⇋",
            leftrightsquigarrow: "↭",
            LeftRightVector: "⥎",
            LeftTee: "⊣",
            LeftTeeArrow: "↤",
            LeftTeeVector: "⥚",
            leftthreetimes: "⋋",
            LeftTriangle: "⊲",
            LeftTriangleBar: "⧏",
            LeftTriangleEqual: "⊴",
            LeftUpDownVector: "⥑",
            LeftUpTeeVector: "⥠",
            LeftUpVector: "↿",
            LeftUpVectorBar: "⥘",
            LeftVector: "↼",
            LeftVectorBar: "⥒",
            leg: "⋚",
            lEg: "⪋",
            leq: "≤",
            leqq: "≦",
            leqslant: "⩽",
            les: "⩽",
            lescc: "⪨",
            lesdot: "⩿",
            lesdoto: "⪁",
            lesdotor: "⪃",
            lesg: "⋚︀",
            lesges: "⪓",
            lessapprox: "⪅",
            lessdot: "⋖",
            lesseqgtr: "⋚",
            lesseqqgtr: "⪋",
            LessEqualGreater: "⋚",
            LessFullEqual: "≦",
            LessGreater: "≶",
            lessgtr: "≶",
            LessLess: "⪡",
            lesssim: "≲",
            LessSlantEqual: "⩽",
            LessTilde: "≲",
            lfisht: "⥼",
            lfloor: "⌊",
            lfr: "𝔩",
            Lfr: "𝔏",
            lg: "≶",
            lgE: "⪑",
            lHar: "⥢",
            lhard: "↽",
            lharu: "↼",
            lharul: "⥪",
            lhblk: "▄",
            ljcy: "љ",
            LJcy: "Љ",
            ll: "≪",
            Ll: "⋘",
            llarr: "⇇",
            llcorner: "⌞",
            Lleftarrow: "⇚",
            llhard: "⥫",
            lltri: "◺",
            lmidot: "ŀ",
            Lmidot: "Ŀ",
            lmoust: "⎰",
            lmoustache: "⎰",
            lnap: "⪉",
            lnapprox: "⪉",
            lne: "⪇",
            lnE: "≨",
            lneq: "⪇",
            lneqq: "≨",
            lnsim: "⋦",
            loang: "⟬",
            loarr: "⇽",
            lobrk: "⟦",
            longleftarrow: "⟵",
            Longleftarrow: "⟸",
            LongLeftArrow: "⟵",
            longleftrightarrow: "⟷",
            Longleftrightarrow: "⟺",
            LongLeftRightArrow: "⟷",
            longmapsto: "⟼",
            longrightarrow: "⟶",
            Longrightarrow: "⟹",
            LongRightArrow: "⟶",
            looparrowleft: "↫",
            looparrowright: "↬",
            lopar: "⦅",
            lopf: "𝕝",
            Lopf: "𝕃",
            loplus: "⨭",
            lotimes: "⨴",
            lowast: "∗",
            lowbar: "_",
            LowerLeftArrow: "↙",
            LowerRightArrow: "↘",
            loz: "◊",
            lozenge: "◊",
            lozf: "⧫",
            lpar: "(",
            lparlt: "⦓",
            lrarr: "⇆",
            lrcorner: "⌟",
            lrhar: "⇋",
            lrhard: "⥭",
            lrm: "‎",
            lrtri: "⊿",
            lsaquo: "‹",
            lscr: "𝓁",
            Lscr: "ℒ",
            lsh: "↰",
            Lsh: "↰",
            lsim: "≲",
            lsime: "⪍",
            lsimg: "⪏",
            lsqb: "[",
            lsquo: "‘",
            lsquor: "‚",
            lstrok: "ł",
            Lstrok: "Ł",
            lt: "<",
            Lt: "≪",
            LT: "<",
            ltcc: "⪦",
            ltcir: "⩹",
            ltdot: "⋖",
            lthree: "⋋",
            ltimes: "⋉",
            ltlarr: "⥶",
            ltquest: "⩻",
            ltri: "◃",
            ltrie: "⊴",
            ltrif: "◂",
            ltrPar: "⦖",
            lurdshar: "⥊",
            luruhar: "⥦",
            lvertneqq: "≨︀",
            lvnE: "≨︀",
            macr: "¯",
            male: "♂",
            malt: "✠",
            maltese: "✠",
            map: "↦",
            Map: "⤅",
            mapsto: "↦",
            mapstodown: "↧",
            mapstoleft: "↤",
            mapstoup: "↥",
            marker: "▮",
            mcomma: "⨩",
            mcy: "м",
            Mcy: "М",
            mdash: "—",
            mDDot: "∺",
            measuredangle: "∡",
            MediumSpace: " ",
            Mellintrf: "ℳ",
            mfr: "𝔪",
            Mfr: "𝔐",
            mho: "℧",
            micro: "µ",
            mid: "∣",
            midast: "*",
            midcir: "⫰",
            middot: "·",
            minus: "−",
            minusb: "⊟",
            minusd: "∸",
            minusdu: "⨪",
            MinusPlus: "∓",
            mlcp: "⫛",
            mldr: "…",
            mnplus: "∓",
            models: "⊧",
            mopf: "𝕞",
            Mopf: "𝕄",
            mp: "∓",
            mscr: "𝓂",
            Mscr: "ℳ",
            mstpos: "∾",
            mu: "μ",
            Mu: "Μ",
            multimap: "⊸",
            mumap: "⊸",
            nabla: "∇",
            nacute: "ń",
            Nacute: "Ń",
            nang: "∠⃒",
            nap: "≉",
            napE: "⩰̸",
            napid: "≋̸",
            napos: "ŉ",
            napprox: "≉",
            natur: "♮",
            natural: "♮",
            naturals: "ℕ",
            nbsp: " ",
            nbump: "≎̸",
            nbumpe: "≏̸",
            ncap: "⩃",
            ncaron: "ň",
            Ncaron: "Ň",
            ncedil: "ņ",
            Ncedil: "Ņ",
            ncong: "≇",
            ncongdot: "⩭̸",
            ncup: "⩂",
            ncy: "н",
            Ncy: "Н",
            ndash: "–",
            ne: "≠",
            nearhk: "⤤",
            nearr: "↗",
            neArr: "⇗",
            nearrow: "↗",
            nedot: "≐̸",
            NegativeMediumSpace: "​",
            NegativeThickSpace: "​",
            NegativeThinSpace: "​",
            NegativeVeryThinSpace: "​",
            nequiv: "≢",
            nesear: "⤨",
            nesim: "≂̸",
            NestedGreaterGreater: "≫",
            NestedLessLess: "≪",
            NewLine: `
`,
            nexist: "∄",
            nexists: "∄",
            nfr: "𝔫",
            Nfr: "𝔑",
            nge: "≱",
            ngE: "≧̸",
            ngeq: "≱",
            ngeqq: "≧̸",
            ngeqslant: "⩾̸",
            nges: "⩾̸",
            nGg: "⋙̸",
            ngsim: "≵",
            ngt: "≯",
            nGt: "≫⃒",
            ngtr: "≯",
            nGtv: "≫̸",
            nharr: "↮",
            nhArr: "⇎",
            nhpar: "⫲",
            ni: "∋",
            nis: "⋼",
            nisd: "⋺",
            niv: "∋",
            njcy: "њ",
            NJcy: "Њ",
            nlarr: "↚",
            nlArr: "⇍",
            nldr: "‥",
            nle: "≰",
            nlE: "≦̸",
            nleftarrow: "↚",
            nLeftarrow: "⇍",
            nleftrightarrow: "↮",
            nLeftrightarrow: "⇎",
            nleq: "≰",
            nleqq: "≦̸",
            nleqslant: "⩽̸",
            nles: "⩽̸",
            nless: "≮",
            nLl: "⋘̸",
            nlsim: "≴",
            nlt: "≮",
            nLt: "≪⃒",
            nltri: "⋪",
            nltrie: "⋬",
            nLtv: "≪̸",
            nmid: "∤",
            NoBreak: "⁠",
            NonBreakingSpace: " ",
            nopf: "𝕟",
            Nopf: "ℕ",
            not: "¬",
            Not: "⫬",
            NotCongruent: "≢",
            NotCupCap: "≭",
            NotDoubleVerticalBar: "∦",
            NotElement: "∉",
            NotEqual: "≠",
            NotEqualTilde: "≂̸",
            NotExists: "∄",
            NotGreater: "≯",
            NotGreaterEqual: "≱",
            NotGreaterFullEqual: "≧̸",
            NotGreaterGreater: "≫̸",
            NotGreaterLess: "≹",
            NotGreaterSlantEqual: "⩾̸",
            NotGreaterTilde: "≵",
            NotHumpDownHump: "≎̸",
            NotHumpEqual: "≏̸",
            notin: "∉",
            notindot: "⋵̸",
            notinE: "⋹̸",
            notinva: "∉",
            notinvb: "⋷",
            notinvc: "⋶",
            NotLeftTriangle: "⋪",
            NotLeftTriangleBar: "⧏̸",
            NotLeftTriangleEqual: "⋬",
            NotLess: "≮",
            NotLessEqual: "≰",
            NotLessGreater: "≸",
            NotLessLess: "≪̸",
            NotLessSlantEqual: "⩽̸",
            NotLessTilde: "≴",
            NotNestedGreaterGreater: "⪢̸",
            NotNestedLessLess: "⪡̸",
            notni: "∌",
            notniva: "∌",
            notnivb: "⋾",
            notnivc: "⋽",
            NotPrecedes: "⊀",
            NotPrecedesEqual: "⪯̸",
            NotPrecedesSlantEqual: "⋠",
            NotReverseElement: "∌",
            NotRightTriangle: "⋫",
            NotRightTriangleBar: "⧐̸",
            NotRightTriangleEqual: "⋭",
            NotSquareSubset: "⊏̸",
            NotSquareSubsetEqual: "⋢",
            NotSquareSuperset: "⊐̸",
            NotSquareSupersetEqual: "⋣",
            NotSubset: "⊂⃒",
            NotSubsetEqual: "⊈",
            NotSucceeds: "⊁",
            NotSucceedsEqual: "⪰̸",
            NotSucceedsSlantEqual: "⋡",
            NotSucceedsTilde: "≿̸",
            NotSuperset: "⊃⃒",
            NotSupersetEqual: "⊉",
            NotTilde: "≁",
            NotTildeEqual: "≄",
            NotTildeFullEqual: "≇",
            NotTildeTilde: "≉",
            NotVerticalBar: "∤",
            npar: "∦",
            nparallel: "∦",
            nparsl: "⫽⃥",
            npart: "∂̸",
            npolint: "⨔",
            npr: "⊀",
            nprcue: "⋠",
            npre: "⪯̸",
            nprec: "⊀",
            npreceq: "⪯̸",
            nrarr: "↛",
            nrArr: "⇏",
            nrarrc: "⤳̸",
            nrarrw: "↝̸",
            nrightarrow: "↛",
            nRightarrow: "⇏",
            nrtri: "⋫",
            nrtrie: "⋭",
            nsc: "⊁",
            nsccue: "⋡",
            nsce: "⪰̸",
            nscr: "𝓃",
            Nscr: "𝒩",
            nshortmid: "∤",
            nshortparallel: "∦",
            nsim: "≁",
            nsime: "≄",
            nsimeq: "≄",
            nsmid: "∤",
            nspar: "∦",
            nsqsube: "⋢",
            nsqsupe: "⋣",
            nsub: "⊄",
            nsube: "⊈",
            nsubE: "⫅̸",
            nsubset: "⊂⃒",
            nsubseteq: "⊈",
            nsubseteqq: "⫅̸",
            nsucc: "⊁",
            nsucceq: "⪰̸",
            nsup: "⊅",
            nsupe: "⊉",
            nsupE: "⫆̸",
            nsupset: "⊃⃒",
            nsupseteq: "⊉",
            nsupseteqq: "⫆̸",
            ntgl: "≹",
            ntilde: "ñ",
            Ntilde: "Ñ",
            ntlg: "≸",
            ntriangleleft: "⋪",
            ntrianglelefteq: "⋬",
            ntriangleright: "⋫",
            ntrianglerighteq: "⋭",
            nu: "ν",
            Nu: "Ν",
            num: "#",
            numero: "№",
            numsp: " ",
            nvap: "≍⃒",
            nvdash: "⊬",
            nvDash: "⊭",
            nVdash: "⊮",
            nVDash: "⊯",
            nvge: "≥⃒",
            nvgt: ">⃒",
            nvHarr: "⤄",
            nvinfin: "⧞",
            nvlArr: "⤂",
            nvle: "≤⃒",
            nvlt: "<⃒",
            nvltrie: "⊴⃒",
            nvrArr: "⤃",
            nvrtrie: "⊵⃒",
            nvsim: "∼⃒",
            nwarhk: "⤣",
            nwarr: "↖",
            nwArr: "⇖",
            nwarrow: "↖",
            nwnear: "⤧",
            oacute: "ó",
            Oacute: "Ó",
            oast: "⊛",
            ocir: "⊚",
            ocirc: "ô",
            Ocirc: "Ô",
            ocy: "о",
            Ocy: "О",
            odash: "⊝",
            odblac: "ő",
            Odblac: "Ő",
            odiv: "⨸",
            odot: "⊙",
            odsold: "⦼",
            oelig: "œ",
            OElig: "Œ",
            ofcir: "⦿",
            ofr: "𝔬",
            Ofr: "𝔒",
            ogon: "˛",
            ograve: "ò",
            Ograve: "Ò",
            ogt: "⧁",
            ohbar: "⦵",
            ohm: "Ω",
            oint: "∮",
            olarr: "↺",
            olcir: "⦾",
            olcross: "⦻",
            oline: "‾",
            olt: "⧀",
            omacr: "ō",
            Omacr: "Ō",
            omega: "ω",
            Omega: "Ω",
            omicron: "ο",
            Omicron: "Ο",
            omid: "⦶",
            ominus: "⊖",
            oopf: "𝕠",
            Oopf: "𝕆",
            opar: "⦷",
            OpenCurlyDoubleQuote: "“",
            OpenCurlyQuote: "‘",
            operp: "⦹",
            oplus: "⊕",
            or: "∨",
            Or: "⩔",
            orarr: "↻",
            ord: "⩝",
            order: "ℴ",
            orderof: "ℴ",
            ordf: "ª",
            ordm: "º",
            origof: "⊶",
            oror: "⩖",
            orslope: "⩗",
            orv: "⩛",
            oS: "Ⓢ",
            oscr: "ℴ",
            Oscr: "𝒪",
            oslash: "ø",
            Oslash: "Ø",
            osol: "⊘",
            otilde: "õ",
            Otilde: "Õ",
            otimes: "⊗",
            Otimes: "⨷",
            otimesas: "⨶",
            ouml: "ö",
            Ouml: "Ö",
            ovbar: "⌽",
            OverBar: "‾",
            OverBrace: "⏞",
            OverBracket: "⎴",
            OverParenthesis: "⏜",
            par: "∥",
            para: "¶",
            parallel: "∥",
            parsim: "⫳",
            parsl: "⫽",
            part: "∂",
            PartialD: "∂",
            pcy: "п",
            Pcy: "П",
            percnt: "%",
            period: ".",
            permil: "‰",
            perp: "⊥",
            pertenk: "‱",
            pfr: "𝔭",
            Pfr: "𝔓",
            phi: "φ",
            Phi: "Φ",
            phiv: "ϕ",
            phmmat: "ℳ",
            phone: "☎",
            pi: "π",
            Pi: "Π",
            pitchfork: "⋔",
            piv: "ϖ",
            planck: "ℏ",
            planckh: "ℎ",
            plankv: "ℏ",
            plus: "+",
            plusacir: "⨣",
            plusb: "⊞",
            pluscir: "⨢",
            plusdo: "∔",
            plusdu: "⨥",
            pluse: "⩲",
            PlusMinus: "±",
            plusmn: "±",
            plussim: "⨦",
            plustwo: "⨧",
            pm: "±",
            Poincareplane: "ℌ",
            pointint: "⨕",
            popf: "𝕡",
            Popf: "ℙ",
            pound: "£",
            pr: "≺",
            Pr: "⪻",
            prap: "⪷",
            prcue: "≼",
            pre: "⪯",
            prE: "⪳",
            prec: "≺",
            precapprox: "⪷",
            preccurlyeq: "≼",
            Precedes: "≺",
            PrecedesEqual: "⪯",
            PrecedesSlantEqual: "≼",
            PrecedesTilde: "≾",
            preceq: "⪯",
            precnapprox: "⪹",
            precneqq: "⪵",
            precnsim: "⋨",
            precsim: "≾",
            prime: "′",
            Prime: "″",
            primes: "ℙ",
            prnap: "⪹",
            prnE: "⪵",
            prnsim: "⋨",
            prod: "∏",
            Product: "∏",
            profalar: "⌮",
            profline: "⌒",
            profsurf: "⌓",
            prop: "∝",
            Proportion: "∷",
            Proportional: "∝",
            propto: "∝",
            prsim: "≾",
            prurel: "⊰",
            pscr: "𝓅",
            Pscr: "𝒫",
            psi: "ψ",
            Psi: "Ψ",
            puncsp: " ",
            qfr: "𝔮",
            Qfr: "𝔔",
            qint: "⨌",
            qopf: "𝕢",
            Qopf: "ℚ",
            qprime: "⁗",
            qscr: "𝓆",
            Qscr: "𝒬",
            quaternions: "ℍ",
            quatint: "⨖",
            quest: "?",
            questeq: "≟",
            quot: '"',
            QUOT: '"',
            rAarr: "⇛",
            race: "∽̱",
            racute: "ŕ",
            Racute: "Ŕ",
            radic: "√",
            raemptyv: "⦳",
            rang: "⟩",
            Rang: "⟫",
            rangd: "⦒",
            range: "⦥",
            rangle: "⟩",
            raquo: "»",
            rarr: "→",
            rArr: "⇒",
            Rarr: "↠",
            rarrap: "⥵",
            rarrb: "⇥",
            rarrbfs: "⤠",
            rarrc: "⤳",
            rarrfs: "⤞",
            rarrhk: "↪",
            rarrlp: "↬",
            rarrpl: "⥅",
            rarrsim: "⥴",
            rarrtl: "↣",
            Rarrtl: "⤖",
            rarrw: "↝",
            ratail: "⤚",
            rAtail: "⤜",
            ratio: "∶",
            rationals: "ℚ",
            rbarr: "⤍",
            rBarr: "⤏",
            RBarr: "⤐",
            rbbrk: "❳",
            rbrace: "}",
            rbrack: "]",
            rbrke: "⦌",
            rbrksld: "⦎",
            rbrkslu: "⦐",
            rcaron: "ř",
            Rcaron: "Ř",
            rcedil: "ŗ",
            Rcedil: "Ŗ",
            rceil: "⌉",
            rcub: "}",
            rcy: "р",
            Rcy: "Р",
            rdca: "⤷",
            rdldhar: "⥩",
            rdquo: "”",
            rdquor: "”",
            rdsh: "↳",
            Re: "ℜ",
            real: "ℜ",
            realine: "ℛ",
            realpart: "ℜ",
            reals: "ℝ",
            rect: "▭",
            reg: "®",
            REG: "®",
            ReverseElement: "∋",
            ReverseEquilibrium: "⇋",
            ReverseUpEquilibrium: "⥯",
            rfisht: "⥽",
            rfloor: "⌋",
            rfr: "𝔯",
            Rfr: "ℜ",
            rHar: "⥤",
            rhard: "⇁",
            rharu: "⇀",
            rharul: "⥬",
            rho: "ρ",
            Rho: "Ρ",
            rhov: "ϱ",
            RightAngleBracket: "⟩",
            rightarrow: "→",
            Rightarrow: "⇒",
            RightArrow: "→",
            RightArrowBar: "⇥",
            RightArrowLeftArrow: "⇄",
            rightarrowtail: "↣",
            RightCeiling: "⌉",
            RightDoubleBracket: "⟧",
            RightDownTeeVector: "⥝",
            RightDownVector: "⇂",
            RightDownVectorBar: "⥕",
            RightFloor: "⌋",
            rightharpoondown: "⇁",
            rightharpoonup: "⇀",
            rightleftarrows: "⇄",
            rightleftharpoons: "⇌",
            rightrightarrows: "⇉",
            rightsquigarrow: "↝",
            RightTee: "⊢",
            RightTeeArrow: "↦",
            RightTeeVector: "⥛",
            rightthreetimes: "⋌",
            RightTriangle: "⊳",
            RightTriangleBar: "⧐",
            RightTriangleEqual: "⊵",
            RightUpDownVector: "⥏",
            RightUpTeeVector: "⥜",
            RightUpVector: "↾",
            RightUpVectorBar: "⥔",
            RightVector: "⇀",
            RightVectorBar: "⥓",
            ring: "˚",
            risingdotseq: "≓",
            rlarr: "⇄",
            rlhar: "⇌",
            rlm: "‏",
            rmoust: "⎱",
            rmoustache: "⎱",
            rnmid: "⫮",
            roang: "⟭",
            roarr: "⇾",
            robrk: "⟧",
            ropar: "⦆",
            ropf: "𝕣",
            Ropf: "ℝ",
            roplus: "⨮",
            rotimes: "⨵",
            RoundImplies: "⥰",
            rpar: ")",
            rpargt: "⦔",
            rppolint: "⨒",
            rrarr: "⇉",
            Rrightarrow: "⇛",
            rsaquo: "›",
            rscr: "𝓇",
            Rscr: "ℛ",
            rsh: "↱",
            Rsh: "↱",
            rsqb: "]",
            rsquo: "’",
            rsquor: "’",
            rthree: "⋌",
            rtimes: "⋊",
            rtri: "▹",
            rtrie: "⊵",
            rtrif: "▸",
            rtriltri: "⧎",
            RuleDelayed: "⧴",
            ruluhar: "⥨",
            rx: "℞",
            sacute: "ś",
            Sacute: "Ś",
            sbquo: "‚",
            sc: "≻",
            Sc: "⪼",
            scap: "⪸",
            scaron: "š",
            Scaron: "Š",
            sccue: "≽",
            sce: "⪰",
            scE: "⪴",
            scedil: "ş",
            Scedil: "Ş",
            scirc: "ŝ",
            Scirc: "Ŝ",
            scnap: "⪺",
            scnE: "⪶",
            scnsim: "⋩",
            scpolint: "⨓",
            scsim: "≿",
            scy: "с",
            Scy: "С",
            sdot: "⋅",
            sdotb: "⊡",
            sdote: "⩦",
            searhk: "⤥",
            searr: "↘",
            seArr: "⇘",
            searrow: "↘",
            sect: "§",
            semi: ";",
            seswar: "⤩",
            setminus: "∖",
            setmn: "∖",
            sext: "✶",
            sfr: "𝔰",
            Sfr: "𝔖",
            sfrown: "⌢",
            sharp: "♯",
            shchcy: "щ",
            SHCHcy: "Щ",
            shcy: "ш",
            SHcy: "Ш",
            ShortDownArrow: "↓",
            ShortLeftArrow: "←",
            shortmid: "∣",
            shortparallel: "∥",
            ShortRightArrow: "→",
            ShortUpArrow: "↑",
            shy: "­",
            sigma: "σ",
            Sigma: "Σ",
            sigmaf: "ς",
            sigmav: "ς",
            sim: "∼",
            simdot: "⩪",
            sime: "≃",
            simeq: "≃",
            simg: "⪞",
            simgE: "⪠",
            siml: "⪝",
            simlE: "⪟",
            simne: "≆",
            simplus: "⨤",
            simrarr: "⥲",
            slarr: "←",
            SmallCircle: "∘",
            smallsetminus: "∖",
            smashp: "⨳",
            smeparsl: "⧤",
            smid: "∣",
            smile: "⌣",
            smt: "⪪",
            smte: "⪬",
            smtes: "⪬︀",
            softcy: "ь",
            SOFTcy: "Ь",
            sol: "/",
            solb: "⧄",
            solbar: "⌿",
            sopf: "𝕤",
            Sopf: "𝕊",
            spades: "♠",
            spadesuit: "♠",
            spar: "∥",
            sqcap: "⊓",
            sqcaps: "⊓︀",
            sqcup: "⊔",
            sqcups: "⊔︀",
            Sqrt: "√",
            sqsub: "⊏",
            sqsube: "⊑",
            sqsubset: "⊏",
            sqsubseteq: "⊑",
            sqsup: "⊐",
            sqsupe: "⊒",
            sqsupset: "⊐",
            sqsupseteq: "⊒",
            squ: "□",
            square: "□",
            Square: "□",
            SquareIntersection: "⊓",
            SquareSubset: "⊏",
            SquareSubsetEqual: "⊑",
            SquareSuperset: "⊐",
            SquareSupersetEqual: "⊒",
            SquareUnion: "⊔",
            squarf: "▪",
            squf: "▪",
            srarr: "→",
            sscr: "𝓈",
            Sscr: "𝒮",
            ssetmn: "∖",
            ssmile: "⌣",
            sstarf: "⋆",
            star: "☆",
            Star: "⋆",
            starf: "★",
            straightepsilon: "ϵ",
            straightphi: "ϕ",
            strns: "¯",
            sub: "⊂",
            Sub: "⋐",
            subdot: "⪽",
            sube: "⊆",
            subE: "⫅",
            subedot: "⫃",
            submult: "⫁",
            subne: "⊊",
            subnE: "⫋",
            subplus: "⪿",
            subrarr: "⥹",
            subset: "⊂",
            Subset: "⋐",
            subseteq: "⊆",
            subseteqq: "⫅",
            SubsetEqual: "⊆",
            subsetneq: "⊊",
            subsetneqq: "⫋",
            subsim: "⫇",
            subsub: "⫕",
            subsup: "⫓",
            succ: "≻",
            succapprox: "⪸",
            succcurlyeq: "≽",
            Succeeds: "≻",
            SucceedsEqual: "⪰",
            SucceedsSlantEqual: "≽",
            SucceedsTilde: "≿",
            succeq: "⪰",
            succnapprox: "⪺",
            succneqq: "⪶",
            succnsim: "⋩",
            succsim: "≿",
            SuchThat: "∋",
            sum: "∑",
            Sum: "∑",
            sung: "♪",
            sup: "⊃",
            Sup: "⋑",
            sup1: "¹",
            sup2: "²",
            sup3: "³",
            supdot: "⪾",
            supdsub: "⫘",
            supe: "⊇",
            supE: "⫆",
            supedot: "⫄",
            Superset: "⊃",
            SupersetEqual: "⊇",
            suphsol: "⟉",
            suphsub: "⫗",
            suplarr: "⥻",
            supmult: "⫂",
            supne: "⊋",
            supnE: "⫌",
            supplus: "⫀",
            supset: "⊃",
            Supset: "⋑",
            supseteq: "⊇",
            supseteqq: "⫆",
            supsetneq: "⊋",
            supsetneqq: "⫌",
            supsim: "⫈",
            supsub: "⫔",
            supsup: "⫖",
            swarhk: "⤦",
            swarr: "↙",
            swArr: "⇙",
            swarrow: "↙",
            swnwar: "⤪",
            szlig: "ß",
            Tab: "	",
            target: "⌖",
            tau: "τ",
            Tau: "Τ",
            tbrk: "⎴",
            tcaron: "ť",
            Tcaron: "Ť",
            tcedil: "ţ",
            Tcedil: "Ţ",
            tcy: "т",
            Tcy: "Т",
            tdot: "⃛",
            telrec: "⌕",
            tfr: "𝔱",
            Tfr: "𝔗",
            there4: "∴",
            therefore: "∴",
            Therefore: "∴",
            theta: "θ",
            Theta: "Θ",
            thetasym: "ϑ",
            thetav: "ϑ",
            thickapprox: "≈",
            thicksim: "∼",
            ThickSpace: "  ",
            thinsp: " ",
            ThinSpace: " ",
            thkap: "≈",
            thksim: "∼",
            thorn: "þ",
            THORN: "Þ",
            tilde: "˜",
            Tilde: "∼",
            TildeEqual: "≃",
            TildeFullEqual: "≅",
            TildeTilde: "≈",
            times: "×",
            timesb: "⊠",
            timesbar: "⨱",
            timesd: "⨰",
            tint: "∭",
            toea: "⤨",
            top: "⊤",
            topbot: "⌶",
            topcir: "⫱",
            topf: "𝕥",
            Topf: "𝕋",
            topfork: "⫚",
            tosa: "⤩",
            tprime: "‴",
            trade: "™",
            TRADE: "™",
            triangle: "▵",
            triangledown: "▿",
            triangleleft: "◃",
            trianglelefteq: "⊴",
            triangleq: "≜",
            triangleright: "▹",
            trianglerighteq: "⊵",
            tridot: "◬",
            trie: "≜",
            triminus: "⨺",
            TripleDot: "⃛",
            triplus: "⨹",
            trisb: "⧍",
            tritime: "⨻",
            trpezium: "⏢",
            tscr: "𝓉",
            Tscr: "𝒯",
            tscy: "ц",
            TScy: "Ц",
            tshcy: "ћ",
            TSHcy: "Ћ",
            tstrok: "ŧ",
            Tstrok: "Ŧ",
            twixt: "≬",
            twoheadleftarrow: "↞",
            twoheadrightarrow: "↠",
            uacute: "ú",
            Uacute: "Ú",
            uarr: "↑",
            uArr: "⇑",
            Uarr: "↟",
            Uarrocir: "⥉",
            ubrcy: "ў",
            Ubrcy: "Ў",
            ubreve: "ŭ",
            Ubreve: "Ŭ",
            ucirc: "û",
            Ucirc: "Û",
            ucy: "у",
            Ucy: "У",
            udarr: "⇅",
            udblac: "ű",
            Udblac: "Ű",
            udhar: "⥮",
            ufisht: "⥾",
            ufr: "𝔲",
            Ufr: "𝔘",
            ugrave: "ù",
            Ugrave: "Ù",
            uHar: "⥣",
            uharl: "↿",
            uharr: "↾",
            uhblk: "▀",
            ulcorn: "⌜",
            ulcorner: "⌜",
            ulcrop: "⌏",
            ultri: "◸",
            umacr: "ū",
            Umacr: "Ū",
            uml: "¨",
            UnderBar: "_",
            UnderBrace: "⏟",
            UnderBracket: "⎵",
            UnderParenthesis: "⏝",
            Union: "⋃",
            UnionPlus: "⊎",
            uogon: "ų",
            Uogon: "Ų",
            uopf: "𝕦",
            Uopf: "𝕌",
            uparrow: "↑",
            Uparrow: "⇑",
            UpArrow: "↑",
            UpArrowBar: "⤒",
            UpArrowDownArrow: "⇅",
            updownarrow: "↕",
            Updownarrow: "⇕",
            UpDownArrow: "↕",
            UpEquilibrium: "⥮",
            upharpoonleft: "↿",
            upharpoonright: "↾",
            uplus: "⊎",
            UpperLeftArrow: "↖",
            UpperRightArrow: "↗",
            upsi: "υ",
            Upsi: "ϒ",
            upsih: "ϒ",
            upsilon: "υ",
            Upsilon: "Υ",
            UpTee: "⊥",
            UpTeeArrow: "↥",
            upuparrows: "⇈",
            urcorn: "⌝",
            urcorner: "⌝",
            urcrop: "⌎",
            uring: "ů",
            Uring: "Ů",
            urtri: "◹",
            uscr: "𝓊",
            Uscr: "𝒰",
            utdot: "⋰",
            utilde: "ũ",
            Utilde: "Ũ",
            utri: "▵",
            utrif: "▴",
            uuarr: "⇈",
            uuml: "ü",
            Uuml: "Ü",
            uwangle: "⦧",
            vangrt: "⦜",
            varepsilon: "ϵ",
            varkappa: "ϰ",
            varnothing: "∅",
            varphi: "ϕ",
            varpi: "ϖ",
            varpropto: "∝",
            varr: "↕",
            vArr: "⇕",
            varrho: "ϱ",
            varsigma: "ς",
            varsubsetneq: "⊊︀",
            varsubsetneqq: "⫋︀",
            varsupsetneq: "⊋︀",
            varsupsetneqq: "⫌︀",
            vartheta: "ϑ",
            vartriangleleft: "⊲",
            vartriangleright: "⊳",
            vBar: "⫨",
            Vbar: "⫫",
            vBarv: "⫩",
            vcy: "в",
            Vcy: "В",
            vdash: "⊢",
            vDash: "⊨",
            Vdash: "⊩",
            VDash: "⊫",
            Vdashl: "⫦",
            vee: "∨",
            Vee: "⋁",
            veebar: "⊻",
            veeeq: "≚",
            vellip: "⋮",
            verbar: "|",
            Verbar: "‖",
            vert: "|",
            Vert: "‖",
            VerticalBar: "∣",
            VerticalLine: "|",
            VerticalSeparator: "❘",
            VerticalTilde: "≀",
            VeryThinSpace: " ",
            vfr: "𝔳",
            Vfr: "𝔙",
            vltri: "⊲",
            vnsub: "⊂⃒",
            vnsup: "⊃⃒",
            vopf: "𝕧",
            Vopf: "𝕍",
            vprop: "∝",
            vrtri: "⊳",
            vscr: "𝓋",
            Vscr: "𝒱",
            vsubne: "⊊︀",
            vsubnE: "⫋︀",
            vsupne: "⊋︀",
            vsupnE: "⫌︀",
            Vvdash: "⊪",
            vzigzag: "⦚",
            wcirc: "ŵ",
            Wcirc: "Ŵ",
            wedbar: "⩟",
            wedge: "∧",
            Wedge: "⋀",
            wedgeq: "≙",
            weierp: "℘",
            wfr: "𝔴",
            Wfr: "𝔚",
            wopf: "𝕨",
            Wopf: "𝕎",
            wp: "℘",
            wr: "≀",
            wreath: "≀",
            wscr: "𝓌",
            Wscr: "𝒲",
            xcap: "⋂",
            xcirc: "◯",
            xcup: "⋃",
            xdtri: "▽",
            xfr: "𝔵",
            Xfr: "𝔛",
            xharr: "⟷",
            xhArr: "⟺",
            xi: "ξ",
            Xi: "Ξ",
            xlarr: "⟵",
            xlArr: "⟸",
            xmap: "⟼",
            xnis: "⋻",
            xodot: "⨀",
            xopf: "𝕩",
            Xopf: "𝕏",
            xoplus: "⨁",
            xotime: "⨂",
            xrarr: "⟶",
            xrArr: "⟹",
            xscr: "𝓍",
            Xscr: "𝒳",
            xsqcup: "⨆",
            xuplus: "⨄",
            xutri: "△",
            xvee: "⋁",
            xwedge: "⋀",
            yacute: "ý",
            Yacute: "Ý",
            yacy: "я",
            YAcy: "Я",
            ycirc: "ŷ",
            Ycirc: "Ŷ",
            ycy: "ы",
            Ycy: "Ы",
            yen: "¥",
            yfr: "𝔶",
            Yfr: "𝔜",
            yicy: "ї",
            YIcy: "Ї",
            yopf: "𝕪",
            Yopf: "𝕐",
            yscr: "𝓎",
            Yscr: "𝒴",
            yucy: "ю",
            YUcy: "Ю",
            yuml: "ÿ",
            Yuml: "Ÿ",
            zacute: "ź",
            Zacute: "Ź",
            zcaron: "ž",
            Zcaron: "Ž",
            zcy: "з",
            Zcy: "З",
            zdot: "ż",
            Zdot: "Ż",
            zeetrf: "ℨ",
            ZeroWidthSpace: "​",
            zeta: "ζ",
            Zeta: "Ζ",
            zfr: "𝔷",
            Zfr: "ℨ",
            zhcy: "ж",
            ZHcy: "Ж",
            zigrarr: "⇝",
            zopf: "𝕫",
            Zopf: "ℤ",
            zscr: "𝓏",
            Zscr: "𝒵",
            zwj: "‍",
            zwnj: "‌"
        }
          , w = {
            aacute: "á",
            Aacute: "Á",
            acirc: "â",
            Acirc: "Â",
            acute: "´",
            aelig: "æ",
            AElig: "Æ",
            agrave: "à",
            Agrave: "À",
            amp: "&",
            AMP: "&",
            aring: "å",
            Aring: "Å",
            atilde: "ã",
            Atilde: "Ã",
            auml: "ä",
            Auml: "Ä",
            brvbar: "¦",
            ccedil: "ç",
            Ccedil: "Ç",
            cedil: "¸",
            cent: "¢",
            copy: "©",
            COPY: "©",
            curren: "¤",
            deg: "°",
            divide: "÷",
            eacute: "é",
            Eacute: "É",
            ecirc: "ê",
            Ecirc: "Ê",
            egrave: "è",
            Egrave: "È",
            eth: "ð",
            ETH: "Ð",
            euml: "ë",
            Euml: "Ë",
            frac12: "½",
            frac14: "¼",
            frac34: "¾",
            gt: ">",
            GT: ">",
            iacute: "í",
            Iacute: "Í",
            icirc: "î",
            Icirc: "Î",
            iexcl: "¡",
            igrave: "ì",
            Igrave: "Ì",
            iquest: "¿",
            iuml: "ï",
            Iuml: "Ï",
            laquo: "«",
            lt: "<",
            LT: "<",
            macr: "¯",
            micro: "µ",
            middot: "·",
            nbsp: " ",
            not: "¬",
            ntilde: "ñ",
            Ntilde: "Ñ",
            oacute: "ó",
            Oacute: "Ó",
            ocirc: "ô",
            Ocirc: "Ô",
            ograve: "ò",
            Ograve: "Ò",
            ordf: "ª",
            ordm: "º",
            oslash: "ø",
            Oslash: "Ø",
            otilde: "õ",
            Otilde: "Õ",
            ouml: "ö",
            Ouml: "Ö",
            para: "¶",
            plusmn: "±",
            pound: "£",
            quot: '"',
            QUOT: '"',
            raquo: "»",
            reg: "®",
            REG: "®",
            sect: "§",
            shy: "­",
            sup1: "¹",
            sup2: "²",
            sup3: "³",
            szlig: "ß",
            thorn: "þ",
            THORN: "Þ",
            times: "×",
            uacute: "ú",
            Uacute: "Ú",
            ucirc: "û",
            Ucirc: "Û",
            ugrave: "ù",
            Ugrave: "Ù",
            uml: "¨",
            uuml: "ü",
            Uuml: "Ü",
            yacute: "ý",
            Yacute: "Ý",
            yen: "¥",
            yuml: "ÿ"
        }
          , A = {
            0: "�",
            128: "€",
            130: "‚",
            131: "ƒ",
            132: "„",
            133: "…",
            134: "†",
            135: "‡",
            136: "ˆ",
            137: "‰",
            138: "Š",
            139: "‹",
            140: "Œ",
            142: "Ž",
            145: "‘",
            146: "’",
            147: "“",
            148: "”",
            149: "•",
            150: "–",
            151: "—",
            152: "˜",
            153: "™",
            154: "š",
            155: "›",
            156: "œ",
            158: "ž",
            159: "Ÿ"
        }
          , g = [1, 2, 3, 4, 5, 6, 7, 8, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 64976, 64977, 64978, 64979, 64980, 64981, 64982, 64983, 64984, 64985, 64986, 64987, 64988, 64989, 64990, 64991, 64992, 64993, 64994, 64995, 64996, 64997, 64998, 64999, 65e3, 65001, 65002, 65003, 65004, 65005, 65006, 65007, 65534, 65535, 131070, 131071, 196606, 196607, 262142, 262143, 327678, 327679, 393214, 393215, 458750, 458751, 524286, 524287, 589822, 589823, 655358, 655359, 720894, 720895, 786430, 786431, 851966, 851967, 917502, 917503, 983038, 983039, 1048574, 1048575, 1114110, 1114111]
          , b = String.fromCharCode
          , y = {}
          , E = y.hasOwnProperty
          , x = function(Q, ue) {
            return E.call(Q, ue)
        }
          , L = function(Q, ue) {
            for (var fe = -1, be = Q.length; ++fe < be; )
                if (Q[fe] == ue)
                    return !0;
            return !1
        }
          , R = function(Q, ue) {
            if (!Q)
                return ue;
            var fe = {}, be;
            for (be in ue)
                fe[be] = x(Q, be) ? Q[be] : ue[be];
            return fe
        }
          , q = function(Q, ue) {
            var fe = "";
            return Q >= 55296 && Q <= 57343 || Q > 1114111 ? (ue && F("character reference outside the permissible Unicode range"),
            "�") : x(A, Q) ? (ue && F("disallowed character reference"),
            A[Q]) : (ue && L(g, Q) && F("disallowed character reference"),
            Q > 65535 && (Q -= 65536,
            fe += b(Q >>> 10 & 1023 | 55296),
            Q = 56320 | Q & 1023),
            fe += b(Q),
            fe)
        }
          , O = function(Q) {
            return "&#x" + Q.toString(16).toUpperCase() + ";"
        }
          , S = function(Q) {
            return "&#" + Q + ";"
        }
          , F = function(Q) {
            throw Error("Parse error: " + Q)
        }
          , W = function(Q, ue) {
            ue = R(ue, W.options);
            var fe = ue.strict;
            fe && d.test(Q) && F("forbidden code point");
            var be = ue.encodeEverything
              , Ve = ue.useNamedReferences
              , He = ue.allowUnsafeSymbols
              , it = ue.decimal ? S : O
              , _e = function($) {
                return it($.charCodeAt(0))
            };
            return be ? (Q = Q.replace(i, function($) {
                return Ve && x(l, $) ? "&" + l[$] + ";" : _e($)
            }),
            Ve && (Q = Q.replace(/&gt;\u20D2/g, "&nvgt;").replace(/&lt;\u20D2/g, "&nvlt;").replace(/&#x66;&#x6A;/g, "&fjlig;")),
            Ve && (Q = Q.replace(o, function($) {
                return "&" + l[$] + ";"
            }))) : Ve ? (He || (Q = Q.replace(f, function($) {
                return "&" + l[$] + ";"
            })),
            Q = Q.replace(/&gt;\u20D2/g, "&nvgt;").replace(/&lt;\u20D2/g, "&nvlt;"),
            Q = Q.replace(o, function($) {
                return "&" + l[$] + ";"
            })) : He || (Q = Q.replace(f, _e)),
            Q.replace(s, function($) {
                var re = $.charCodeAt(0)
                  , Z = $.charCodeAt(1)
                  , se = (re - 55296) * 1024 + Z - 56320 + 65536;
                return it(se)
            }).replace(c, _e)
        };
        W.options = {
            allowUnsafeSymbols: !1,
            encodeEverything: !1,
            strict: !1,
            useNamedReferences: !1,
            decimal: !1
        };
        var z = function(Q, ue) {
            ue = R(ue, z.options);
            var fe = ue.strict;
            return fe && h.test(Q) && F("malformed character reference"),
            Q.replace(m, function(be, Ve, He, it, _e, $, re, Z, se) {
                var ye, xe, C, T, B, V;
                return Ve ? (B = Ve,
                v[B]) : He ? (B = He,
                V = it,
                V && ue.isAttributeValue ? (fe && V == "=" && F("`&` did not start a character reference"),
                be) : (fe && F("named character reference was not terminated by a semicolon"),
                w[B] + (V || ""))) : _e ? (C = _e,
                xe = $,
                fe && !xe && F("character reference was not terminated by a semicolon"),
                ye = parseInt(C, 10),
                q(ye, fe)) : re ? (T = re,
                xe = Z,
                fe && !xe && F("character reference was not terminated by a semicolon"),
                ye = parseInt(T, 16),
                q(ye, fe)) : (fe && F("named character reference was not terminated by a semicolon"),
                be)
            })
        };
        z.options = {
            isAttributeValue: !1,
            strict: !1
        };
        var K = function(Q) {
            return Q.replace(f, function(ue) {
                return p[ue]
            })
        }
          , ae = {
            version: "1.2.0",
            encode: W,
            decode: z,
            escape: K,
            unescape: z
        };
        if (u && !u.nodeType)
            if (n)
                n.exports = ae;
            else
                for (var X in ae)
                    x(ae, X) && (u[X] = ae[X]);
        else
            r.he = ae
    }
    )(Y)
}
)(zs, zs.exports);
var Dl = zs.exports;
Object.defineProperty(Bn, "__esModule", {
    value: !0
});
var wd = Dl
  , nA = function() {
    function e(t, r) {
        t === void 0 && (t = null),
        this.parentNode = t,
        this.childNodes = [],
        Object.defineProperty(this, "range", {
            enumerable: !1,
            writable: !0,
            configurable: !0,
            value: r ?? [-1, -1]
        })
    }
    return e.prototype.remove = function() {
        var t = this;
        if (this.parentNode) {
            var r = this.parentNode.childNodes;
            this.parentNode.childNodes = r.filter(function(u) {
                return t !== u
            }),
            this.parentNode = null
        }
        return this
    }
    ,
    Object.defineProperty(e.prototype, "innerText", {
        get: function() {
            return this.rawText
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(e.prototype, "textContent", {
        get: function() {
            return (0,
            wd.decode)(this.rawText)
        },
        set: function(t) {
            this.rawText = (0,
            wd.encode)(t)
        },
        enumerable: !1,
        configurable: !0
    }),
    e
}();
Bn.default = nA;
var Iu = {};
Object.defineProperty(Iu, "__esModule", {
    value: !0
});
var mc;
(function(e) {
    e[e.ELEMENT_NODE = 1] = "ELEMENT_NODE",
    e[e.TEXT_NODE = 3] = "TEXT_NODE",
    e[e.COMMENT_NODE = 8] = "COMMENT_NODE"
}
)(mc || (mc = {}));
Iu.default = mc;
var aA = Y && Y.__extends || function() {
    var e = function(t, r) {
        return e = Object.setPrototypeOf || {
            __proto__: []
        }instanceof Array && function(u, n) {
            u.__proto__ = n
        }
        || function(u, n) {
            for (var a in n)
                Object.prototype.hasOwnProperty.call(n, a) && (u[a] = n[a])
        }
        ,
        e(t, r)
    };
    return function(t, r) {
        if (typeof r != "function" && r !== null)
            throw new TypeError("Class extends value " + String(r) + " is not a constructor or null");
        e(t, r);
        function u() {
            this.constructor = t
        }
        t.prototype = r === null ? Object.create(r) : (u.prototype = r.prototype,
        new u)
    }
}()
  , mh = Y && Y.__importDefault || function(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
;
Object.defineProperty(Ni, "__esModule", {
    value: !0
});
var sA = mh(Bn)
  , iA = mh(Iu)
  , oA = function(e) {
    aA(t, e);
    function t(r, u, n, a) {
        u === void 0 && (u = null),
        a === void 0 && (a = "!--");
        var s = e.call(this, u, n) || this;
        return s.rawText = r,
        s.rawTagName = a,
        s.nodeType = iA.default.COMMENT_NODE,
        s
    }
    return t.prototype.clone = function() {
        return new t(this.rawText,null,void 0,this.rawTagName)
    }
    ,
    Object.defineProperty(t.prototype, "text", {
        get: function() {
            return this.rawText
        },
        enumerable: !1,
        configurable: !0
    }),
    t.prototype.toString = function() {
        return "<!--".concat(this.rawText, "-->")
    }
    ,
    t
}(sA.default);
Ni.default = oA;
var Or = {}
  , gh = {}
  , bh = {}
  , Rt = {}
  , $u = {}
  , Ha = {};
(function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.Doctype = e.CDATA = e.Tag = e.Style = e.Script = e.Comment = e.Directive = e.Text = e.Root = e.isTag = e.ElementType = void 0;
    var t;
    (function(u) {
        u.Root = "root",
        u.Text = "text",
        u.Directive = "directive",
        u.Comment = "comment",
        u.Script = "script",
        u.Style = "style",
        u.Tag = "tag",
        u.CDATA = "cdata",
        u.Doctype = "doctype"
    }
    )(t = e.ElementType || (e.ElementType = {}));
    function r(u) {
        return u.type === t.Tag || u.type === t.Script || u.type === t.Style
    }
    e.isTag = r,
    e.Root = t.Root,
    e.Text = t.Text,
    e.Directive = t.Directive,
    e.Comment = t.Comment,
    e.Script = t.Script,
    e.Style = t.Style,
    e.Tag = t.Tag,
    e.CDATA = t.CDATA,
    e.Doctype = t.Doctype
}
)(Ha);
var Ee = {}
  , du = Y && Y.__extends || function() {
    var e = function(t, r) {
        return e = Object.setPrototypeOf || {
            __proto__: []
        }instanceof Array && function(u, n) {
            u.__proto__ = n
        }
        || function(u, n) {
            for (var a in n)
                Object.prototype.hasOwnProperty.call(n, a) && (u[a] = n[a])
        }
        ,
        e(t, r)
    };
    return function(t, r) {
        if (typeof r != "function" && r !== null)
            throw new TypeError("Class extends value " + String(r) + " is not a constructor or null");
        e(t, r);
        function u() {
            this.constructor = t
        }
        t.prototype = r === null ? Object.create(r) : (u.prototype = r.prototype,
        new u)
    }
}()
  , ca = Y && Y.__assign || function() {
    return ca = Object.assign || function(e) {
        for (var t, r = 1, u = arguments.length; r < u; r++) {
            t = arguments[r];
            for (var n in t)
                Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
        }
        return e
    }
    ,
    ca.apply(this, arguments)
}
;
Object.defineProperty(Ee, "__esModule", {
    value: !0
});
Ee.cloneNode = Ee.hasChildren = Ee.isDocument = Ee.isDirective = Ee.isComment = Ee.isText = Ee.isCDATA = Ee.isTag = Ee.Element = Ee.Document = Ee.CDATA = Ee.NodeWithChildren = Ee.ProcessingInstruction = Ee.Comment = Ee.Text = Ee.DataNode = Ee.Node = void 0;
var Dt = Ha
  , wl = function() {
    function e() {
        this.parent = null,
        this.prev = null,
        this.next = null,
        this.startIndex = null,
        this.endIndex = null
    }
    return Object.defineProperty(e.prototype, "parentNode", {
        get: function() {
            return this.parent
        },
        set: function(t) {
            this.parent = t
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(e.prototype, "previousSibling", {
        get: function() {
            return this.prev
        },
        set: function(t) {
            this.prev = t
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(e.prototype, "nextSibling", {
        get: function() {
            return this.next
        },
        set: function(t) {
            this.next = t
        },
        enumerable: !1,
        configurable: !0
    }),
    e.prototype.cloneNode = function(t) {
        return t === void 0 && (t = !1),
        Cl(this, t)
    }
    ,
    e
}();
Ee.Node = wl;
var Ri = function(e) {
    du(t, e);
    function t(r) {
        var u = e.call(this) || this;
        return u.data = r,
        u
    }
    return Object.defineProperty(t.prototype, "nodeValue", {
        get: function() {
            return this.data
        },
        set: function(r) {
            this.data = r
        },
        enumerable: !1,
        configurable: !0
    }),
    t
}(wl);
Ee.DataNode = Ri;
var vh = function(e) {
    du(t, e);
    function t() {
        var r = e !== null && e.apply(this, arguments) || this;
        return r.type = Dt.ElementType.Text,
        r
    }
    return Object.defineProperty(t.prototype, "nodeType", {
        get: function() {
            return 3
        },
        enumerable: !1,
        configurable: !0
    }),
    t
}(Ri);
Ee.Text = vh;
var _h = function(e) {
    du(t, e);
    function t() {
        var r = e !== null && e.apply(this, arguments) || this;
        return r.type = Dt.ElementType.Comment,
        r
    }
    return Object.defineProperty(t.prototype, "nodeType", {
        get: function() {
            return 8
        },
        enumerable: !1,
        configurable: !0
    }),
    t
}(Ri);
Ee.Comment = _h;
var yh = function(e) {
    du(t, e);
    function t(r, u) {
        var n = e.call(this, u) || this;
        return n.name = r,
        n.type = Dt.ElementType.Directive,
        n
    }
    return Object.defineProperty(t.prototype, "nodeType", {
        get: function() {
            return 1
        },
        enumerable: !1,
        configurable: !0
    }),
    t
}(Ri);
Ee.ProcessingInstruction = yh;
var Pi = function(e) {
    du(t, e);
    function t(r) {
        var u = e.call(this) || this;
        return u.children = r,
        u
    }
    return Object.defineProperty(t.prototype, "firstChild", {
        get: function() {
            var r;
            return (r = this.children[0]) !== null && r !== void 0 ? r : null
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "lastChild", {
        get: function() {
            return this.children.length > 0 ? this.children[this.children.length - 1] : null
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "childNodes", {
        get: function() {
            return this.children
        },
        set: function(r) {
            this.children = r
        },
        enumerable: !1,
        configurable: !0
    }),
    t
}(wl);
Ee.NodeWithChildren = Pi;
var Eh = function(e) {
    du(t, e);
    function t() {
        var r = e !== null && e.apply(this, arguments) || this;
        return r.type = Dt.ElementType.CDATA,
        r
    }
    return Object.defineProperty(t.prototype, "nodeType", {
        get: function() {
            return 4
        },
        enumerable: !1,
        configurable: !0
    }),
    t
}(Pi);
Ee.CDATA = Eh;
var Ah = function(e) {
    du(t, e);
    function t() {
        var r = e !== null && e.apply(this, arguments) || this;
        return r.type = Dt.ElementType.Root,
        r
    }
    return Object.defineProperty(t.prototype, "nodeType", {
        get: function() {
            return 9
        },
        enumerable: !1,
        configurable: !0
    }),
    t
}(Pi);
Ee.Document = Ah;
var Dh = function(e) {
    du(t, e);
    function t(r, u, n, a) {
        n === void 0 && (n = []),
        a === void 0 && (a = r === "script" ? Dt.ElementType.Script : r === "style" ? Dt.ElementType.Style : Dt.ElementType.Tag);
        var s = e.call(this, n) || this;
        return s.name = r,
        s.attribs = u,
        s.type = a,
        s
    }
    return Object.defineProperty(t.prototype, "nodeType", {
        get: function() {
            return 1
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "tagName", {
        get: function() {
            return this.name
        },
        set: function(r) {
            this.name = r
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "attributes", {
        get: function() {
            var r = this;
            return Object.keys(this.attribs).map(function(u) {
                var n, a;
                return {
                    name: u,
                    value: r.attribs[u],
                    namespace: (n = r["x-attribsNamespace"]) === null || n === void 0 ? void 0 : n[u],
                    prefix: (a = r["x-attribsPrefix"]) === null || a === void 0 ? void 0 : a[u]
                }
            })
        },
        enumerable: !1,
        configurable: !0
    }),
    t
}(Pi);
Ee.Element = Dh;
function wh(e) {
    return (0,
    Dt.isTag)(e)
}
Ee.isTag = wh;
function Ch(e) {
    return e.type === Dt.ElementType.CDATA
}
Ee.isCDATA = Ch;
function xh(e) {
    return e.type === Dt.ElementType.Text
}
Ee.isText = xh;
function Th(e) {
    return e.type === Dt.ElementType.Comment
}
Ee.isComment = Th;
function Oh(e) {
    return e.type === Dt.ElementType.Directive
}
Ee.isDirective = Oh;
function Sh(e) {
    return e.type === Dt.ElementType.Root
}
Ee.isDocument = Sh;
function cA(e) {
    return Object.prototype.hasOwnProperty.call(e, "children")
}
Ee.hasChildren = cA;
function Cl(e, t) {
    t === void 0 && (t = !1);
    var r;
    if (xh(e))
        r = new vh(e.data);
    else if (Th(e))
        r = new _h(e.data);
    else if (wh(e)) {
        var u = t ? vo(e.children) : []
          , n = new Dh(e.name,ca({}, e.attribs),u);
        u.forEach(function(c) {
            return c.parent = n
        }),
        e.namespace != null && (n.namespace = e.namespace),
        e["x-attribsNamespace"] && (n["x-attribsNamespace"] = ca({}, e["x-attribsNamespace"])),
        e["x-attribsPrefix"] && (n["x-attribsPrefix"] = ca({}, e["x-attribsPrefix"])),
        r = n
    } else if (Ch(e)) {
        var u = t ? vo(e.children) : []
          , a = new Eh(u);
        u.forEach(function(o) {
            return o.parent = a
        }),
        r = a
    } else if (Sh(e)) {
        var u = t ? vo(e.children) : []
          , s = new Ah(u);
        u.forEach(function(o) {
            return o.parent = s
        }),
        e["x-mode"] && (s["x-mode"] = e["x-mode"]),
        r = s
    } else if (Oh(e)) {
        var i = new yh(e.name,e.data);
        e["x-name"] != null && (i["x-name"] = e["x-name"],
        i["x-publicId"] = e["x-publicId"],
        i["x-systemId"] = e["x-systemId"]),
        r = i
    } else
        throw new Error("Not implemented yet: ".concat(e.type));
    return r.startIndex = e.startIndex,
    r.endIndex = e.endIndex,
    e.sourceCodeLocation != null && (r.sourceCodeLocation = e.sourceCodeLocation),
    r
}
Ee.cloneNode = Cl;
function vo(e) {
    for (var t = e.map(function(u) {
        return Cl(u, !0)
    }), r = 1; r < t.length; r++)
        t[r].prev = t[r - 1],
        t[r - 1].next = t[r];
    return t
}
(function(e) {
    var t = Y && Y.__createBinding || (Object.create ? function(i, c, o, l) {
        l === void 0 && (l = o);
        var f = Object.getOwnPropertyDescriptor(c, o);
        (!f || ("get"in f ? !c.__esModule : f.writable || f.configurable)) && (f = {
            enumerable: !0,
            get: function() {
                return c[o]
            }
        }),
        Object.defineProperty(i, l, f)
    }
    : function(i, c, o, l) {
        l === void 0 && (l = o),
        i[l] = c[o]
    }
    )
      , r = Y && Y.__exportStar || function(i, c) {
        for (var o in i)
            o !== "default" && !Object.prototype.hasOwnProperty.call(c, o) && t(c, i, o)
    }
    ;
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.DomHandler = void 0;
    var u = Ha
      , n = Ee;
    r(Ee, e);
    var a = {
        withStartIndices: !1,
        withEndIndices: !1,
        xmlMode: !1
    }
      , s = function() {
        function i(c, o, l) {
            this.dom = [],
            this.root = new n.Document(this.dom),
            this.done = !1,
            this.tagStack = [this.root],
            this.lastNode = null,
            this.parser = null,
            typeof o == "function" && (l = o,
            o = a),
            typeof c == "object" && (o = c,
            c = void 0),
            this.callback = c ?? null,
            this.options = o ?? a,
            this.elementCB = l ?? null
        }
        return i.prototype.onparserinit = function(c) {
            this.parser = c
        }
        ,
        i.prototype.onreset = function() {
            this.dom = [],
            this.root = new n.Document(this.dom),
            this.done = !1,
            this.tagStack = [this.root],
            this.lastNode = null,
            this.parser = null
        }
        ,
        i.prototype.onend = function() {
            this.done || (this.done = !0,
            this.parser = null,
            this.handleCallback(null))
        }
        ,
        i.prototype.onerror = function(c) {
            this.handleCallback(c)
        }
        ,
        i.prototype.onclosetag = function() {
            this.lastNode = null;
            var c = this.tagStack.pop();
            this.options.withEndIndices && (c.endIndex = this.parser.endIndex),
            this.elementCB && this.elementCB(c)
        }
        ,
        i.prototype.onopentag = function(c, o) {
            var l = this.options.xmlMode ? u.ElementType.Tag : void 0
              , f = new n.Element(c,o,void 0,l);
            this.addNode(f),
            this.tagStack.push(f)
        }
        ,
        i.prototype.ontext = function(c) {
            var o = this.lastNode;
            if (o && o.type === u.ElementType.Text)
                o.data += c,
                this.options.withEndIndices && (o.endIndex = this.parser.endIndex);
            else {
                var l = new n.Text(c);
                this.addNode(l),
                this.lastNode = l
            }
        }
        ,
        i.prototype.oncomment = function(c) {
            if (this.lastNode && this.lastNode.type === u.ElementType.Comment) {
                this.lastNode.data += c;
                return
            }
            var o = new n.Comment(c);
            this.addNode(o),
            this.lastNode = o
        }
        ,
        i.prototype.oncommentend = function() {
            this.lastNode = null
        }
        ,
        i.prototype.oncdatastart = function() {
            var c = new n.Text("")
              , o = new n.CDATA([c]);
            this.addNode(o),
            c.parent = o,
            this.lastNode = c
        }
        ,
        i.prototype.oncdataend = function() {
            this.lastNode = null
        }
        ,
        i.prototype.onprocessinginstruction = function(c, o) {
            var l = new n.ProcessingInstruction(c,o);
            this.addNode(l)
        }
        ,
        i.prototype.handleCallback = function(c) {
            if (typeof this.callback == "function")
                this.callback(c, this.dom);
            else if (c)
                throw c
        }
        ,
        i.prototype.addNode = function(c) {
            var o = this.tagStack[this.tagStack.length - 1]
              , l = o.children[o.children.length - 1];
            this.options.withStartIndices && (c.startIndex = this.parser.startIndex),
            this.options.withEndIndices && (c.endIndex = this.parser.endIndex),
            o.children.push(c),
            l && (c.prev = l,
            l.next = c),
            c.parent = o,
            this.lastNode = null
        }
        ,
        i
    }();
    e.DomHandler = s,
    e.default = s
}
)($u);
var Ga = {}
  , Lh = {}
  , gc = {}
  , xl = {};
Object.defineProperty(xl, "__esModule", {
    value: !0
});
xl.default = new Uint16Array('ᵁ<Õıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms¦³¹ÈÏlig耻Æ䃆P耻&䀦cute耻Á䃁reve;䄂Āiyx}rc耻Â䃂;䐐r;쀀𝔄rave耻À䃀pha;䎑acr;䄀d;橓Āgp¡on;䄄f;쀀𝔸plyFunction;恡ing耻Å䃅Ācs¾Ãr;쀀𝒜ign;扔ilde耻Ã䃃ml耻Ä䃄ЀaceforsuåûþėĜĢħĪĀcrêòkslash;或Ŷöø;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀𝔅pf;쀀𝔹eve;䋘còēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻©䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻Ç䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷òſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀𝒞pĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀𝔇Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀𝔻ƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegraìȹoɴ͹\0\0ͻ»͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔eåˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀𝒟rok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻Ð䃐cute耻É䃉ƀaiyӒӗӜron;䄚rc耻Ê䃊;䐭ot;䄖r;쀀𝔈rave耻È䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀𝔼silon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻Ë䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀𝔉lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀𝔽All;戀riertrf;愱cò׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀𝔊;拙pf;쀀𝔾eater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀𝒢;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅòکrok;䄦mpńېۘownHumðįqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻Í䃍Āiyܓܘrc耻Î䃎;䐘ot;䄰r;愑rave耻Ì䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lieóϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀𝕀a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻Ï䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀𝔍pf;쀀𝕁ǣ߇\0ߌr;쀀𝒥rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀𝔎pf;쀀𝕂cr;쀀𝒦րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ightáΜs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀𝔏Ā;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊightáοightáϊf;쀀𝕃erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂòࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀𝔐nusPlus;戓pf;쀀𝕄cò੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘ë૙eryThiî૙tedĀGL૸ଆreaterGreateòٳessLesóੈLine;䀊r;쀀𝔑ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀𝒩ilde耻Ñ䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻Ó䃓Āiy෎ීrc耻Ô䃔;䐞blac;䅐r;쀀𝔒rave耻Ò䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀𝕆enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀𝒪ash耻Ø䃘iŬื฼de耻Õ䃕es;樷ml耻Ö䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀𝔓i;䎦;䎠usMinus;䂱Āipຢອncareplanåڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀𝒫;䎨ȀUfos༑༖༛༟OT耻"䀢r;쀀𝔔pf;愚cr;쀀𝒬؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻®䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r»ཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀𝔖ortȀDLRUᄪᄴᄾᅉownArrow»ОeftArrow»࢚ightArrow»࿝pArrow;憑gma;䎣allCircle;战pf;쀀𝕊ɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀𝒮ar;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Tháྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et»ሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻Þ䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀𝔗Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀𝕋ipleDot;惛Āctዖዛr;쀀𝒯rok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻Ú䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻Û䃛;䐣blac;䅰r;쀀𝔘rave耻Ù䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀𝕌ЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥ownáϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀𝒰ilde;䅨ml耻Ü䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀𝔙pf;쀀𝕍cr;쀀𝒱dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀𝔚pf;쀀𝕎cr;쀀𝒲Ȁfiosᓋᓐᓒᓘr;쀀𝔛;䎞pf;쀀𝕏cr;쀀𝒳ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻Ý䃝Āiyᔉᔍrc;䅶;䐫r;쀀𝔜pf;쀀𝕐cr;쀀𝒴ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidtè૙a;䎖r;愨pf;愤cr;쀀𝒵௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻á䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻â䃢te肻´̆;䐰lig耻æ䃦Ā;r²ᖺ;쀀𝔞rave耻à䃠ĀepᗊᗖĀfpᗏᗔsym;愵èᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e»ᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢»¹arr;捼Āgpᙣᙧon;䄅f;쀀𝕒΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒñᚃing耻å䃥ƀctyᚡᚦᚨr;쀀𝒶;䀪mpĀ;e዁ᚯñʈilde耻ã䃣ml耻ä䃤Āciᛂᛈoninôɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e»ᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰séᜌnoõēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀𝔟g΀costuvwឍឝឳេ៕៛៞ƀaiuបពរðݠrc;旯p»፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄eåᑄåᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀𝕓Ā;tᏋᡣom»Ꮜtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻¦䂦Ȁceioᥑᥖᥚᥠr;쀀𝒷mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t»᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁îړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻ç䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻¸ƭptyv;榲t脀¢;eᨭᨮ䂢räƲr;쀀𝔠ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark»ᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟»ཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it»᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;qÇÆɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁îᅠeĀmx᫱᫶ent»᫩eóɍǧ᫾\0ᬇĀ;dኻᬂot;橭nôɆƀfryᬐᬔᬗ;쀀𝕔oäɔ脀©;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀𝒸Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒreã᭳uã᭵ee;拎edge;拏en耻¤䂤earrowĀlrᯮ᯳eft»ᮀight»ᮽeäᯝĀciᰁᰇoninôǷnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍rò΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸òᄳhĀ;vᱚᱛ怐»ऊūᱡᱧarow;椏aã̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻°䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀𝔡arĀlrᲳᲵ»ࣜ»သʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀÷;o᳧ᳰntimes;拇nø᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀𝕕ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedgåúnƀadhᄮᵝᵧownarrowóᲃarpoonĀlrᵲᵶefôᲴighôᲶŢᵿᶅkaro÷གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀𝒹;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃ròЩaòྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴoôᲉĀcsḎḔute耻é䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻ê䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀𝔢ƀ;rsṐṑṗ檚ave耻è䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et»ẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀𝕖ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on»ớ;䏵ȀcsuvỪỳἋἣĀioữḱrc»Ḯɩỹ\0\0ỻíՈantĀglἂἆtr»ṝess»Ṻƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯oô͒ĀahὉὋ;䎷耻ð䃰Āmrὓὗl耻ë䃫o;悬ƀcipὡὤὧl;䀡sôծĀeoὬὴctatioîՙnentialåչৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotseñṄy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀𝔣lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀𝕗ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻½䂽;慓耻¼䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻¾䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀𝒻ࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lanô٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀𝔤Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox»ℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀𝕘Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎proø₞r;楸qĀlqؿ↖lesó₈ií٫Āen↣↭rtneqq;쀀≩︀Å↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽ròΠȀilmr⇐⇔⇗⇛rsðᒄf»․ilôکĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it»∊lip;怦con;抹r;쀀𝔥sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀𝕙bar;怕ƀclt≯≴≸r;쀀𝒽asè⇴rok;䄧Ābp⊂⊇ull;恃hen»ᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻í䃭ƀ;iyݱ⊰⊵rc耻î䃮;䐸Ācx⊼⊿y;䐵cl耻¡䂡ĀfrΟ⋉;쀀𝔦rave耻ì䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓inåގarôܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝doô⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙eróᕣã⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀𝕚a;䎹uest耻¿䂿Āci⎊⎏r;쀀𝒾nʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻ï䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀𝔧ath;䈷pf;쀀𝕛ǣ⏬\0⏱r;쀀𝒿rcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀𝔨reen;䄸cy;䑅cy;䑜pf;쀀𝕜cr;쀀𝓀஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼rò৆òΕail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴raîࡌbda;䎻gƀ;dlࢎⓁⓃ;榑åࢎ;檅uo耻«䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝ë≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼ìࢰâ┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□aé⓶arpoonĀdu▯▴own»њp»०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoonó྘quigarro÷⇰hreetimes;拋ƀ;qs▋ও◺lanôবʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋pproøⓆot;拖qĀgq♃♅ôউgtò⒌ôছiíলƀilr♕࣡♚sht;楼;쀀𝔩Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖rò◁orneòᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che»⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox»⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽rëࣁgƀlmr⛿✍✔eftĀar০✇ightá৲apsto;柼ightá৽parrowĀlr✥✩efô⓭ight;憬ƀafl✶✹✽r;榅;쀀𝕝us;樭imes;樴š❋❏st;戗áፎƀ;ef❗❘᠀旊nge»❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇ròࢨorneòᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀𝓁mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹reå◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀Å⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻¯䂯Āet⡗⡙;時Ā;e⡞⡟朠se»⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻owîҌefôएðᏑker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle»ᘦr;쀀𝔪o;愧ƀcdn⢯⢴⣉ro耻µ䂵Ȁ;acdᑤ⢽⣀⣄sôᚧir;櫰ot肻·Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛ò−ðઁĀdp⣩⣮els;抧f;쀀𝕞Āct⣸⣽r;쀀𝓂pos»ᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la»˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉roø඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻 ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸uiöୣĀei⩊⩎ar;椨í஘istĀ;s஠டr;쀀𝔫ȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lanô௢ií௪Ā;rஶ⪁»ஷƀAap⪊⪍⪑rò⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹rò⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro÷⫁ightarro÷⪐ƀ;qs఻⪺⫪lanôౕĀ;sౕ⫴»శiíౝĀ;rవ⫾iĀ;eచథiäඐĀpt⬌⬑f;쀀𝕟膀¬;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lleì୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳uåಥĀ;cಘ⭸Ā;eಒ⭽ñಘȀAait⮈⮋⮝⮧rò⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow»⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉uå൅;쀀𝓃ortɭ⬅\0\0⯖ará⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭å೸åഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗñസȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇìௗlde耻ñ䃱çృiangleĀlrⱒⱜeftĀ;eచⱚñదightĀ;eೋⱥñ೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻ó䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻ô䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀𝔬ͯ⵹\0\0⵼\0ⶂn;䋛ave耻ò䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨrò᪀Āir⶝ⶠr;榾oss;榻nå๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀𝕠ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨rò᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f»ⷿ耻ª䂪耻º䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧ò⸁ash耻ø䃸l;折iŬⸯ⸴de耻õ䃵esĀ;aǛ⸺s;樶ml耻ö䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀¶;l⹭⹮䂶leìЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀𝔭ƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕maô੶ne;明ƀ;tv⺿⻀⻈䏀chfork»´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎ö⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻±ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀𝕡nd耻£䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷uå໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾pproø⽃urlyeñ໙ñ໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨iíໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺ð⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴ï໻rel;抰Āci⿀⿅r;쀀𝓅;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀𝔮pf;쀀𝕢rime;恗cr;쀀𝓆ƀaeo⿸〉〓tĀei⿾々rnionóڰnt;樖stĀ;e【】䀿ñἙô༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがròႳòϝail;検aròᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕iãᅮmptyv;榳gȀ;del࿑らるろ;榒;榥å࿑uo耻»䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞ë≝ð✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶aló༞ƀabrョリヮrò៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗ì࿲âヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜnåႻarôྩt;断ƀilrㅩဣㅮsht;楽;쀀𝔯ĀaoㅷㆆrĀduㅽㅿ»ѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭaéトarpoonĀduㆻㆿowîㅾp»႒eftĀah㇊㇐rrowó࿪arpoonóՑightarrows;應quigarro÷ニhreetimes;拌g;䋚ingdotseñἲƀahm㈍㈐㈓rò࿪aòՑ;怏oustĀ;a㈞㈟掱che»㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾rëဃƀafl㉇㉊㉎r;榆;쀀𝕣us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒arò㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀𝓇Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠reåㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛quï➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡uåᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓iíሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒ë∨Ā;oਸ਼਴t耻§䂧i;䀻war;椩mĀin㍩ðnuóñt;朶rĀ;o㍶⁕쀀𝔰Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜iäᑤaraì⹯耻­䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲aròᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetmé㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀𝕤aĀdr㑍ЂesĀ;u㑔㑕晠it»㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍ñᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝ñᆮƀ;afᅻ㒦ְrť㒫ֱ»ᅼaròᅈȀcemt㒹㒾㓂㓅r;쀀𝓈tmîñiì㐕aræᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psiloîỠhé⺯s»⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦pproø㋺urlyeñᇾñᇳƀaes㖂㖈㌛pproø㌚qñ㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻¹䂹耻²䂲耻³䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨ë∮Ā;oਫ਩war;椪lig耻ß䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄rë๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀𝔱Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮pproø዁im»ኬsðኞĀas㚺㚮ð዁rn耻þ䃾Ǭ̟㛆⋧es膀×;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀á⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀𝕥rk;櫚á㍢rime;怴ƀaip㜏㜒㝤dåቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own»ᶻeftĀ;e⠀㜾ñम;扜ightĀ;e㊪㝋ñၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀𝓉;䑆cy;䑛rok;䅧Āio㞋㞎xô᝷headĀlr㞗㞠eftarro÷ࡏightarrow»ཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶ròϭar;楣Ācr㟜㟢ute耻ú䃺òᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻û䃻;䑃ƀabh㠃㠆㠋ròᎭlac;䅱aòᏃĀir㠓㠘sht;楾;쀀𝔲rave耻ù䃹š㠧㠱rĀlr㠬㠮»ॗ»ႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r»㡆op;挏ri;旸Āal㡖㡚cr;䅫肻¨͉Āgp㡢㡦on;䅳f;쀀𝕦̀adhlsuᅋ㡸㡽፲㢑㢠ownáᎳarpoonĀlr㢈㢌efô㠭ighô㠯iƀ;hl㢙㢚㢜䏅»ᏺon»㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r»㢽op;挎ng;䅯ri;旹cr;쀀𝓊ƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨»᠓Āam㣯㣲rò㢨l耻ü䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠ròϷarĀ;v㤦㤧櫨;櫩asèϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖appá␕othinçẖƀhir㓫⻈㥙opô⾵Ā;hᎷ㥢ïㆍĀiu㥩㥭gmá㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟etá㚜iangleĀlr㦪㦯eft»थight»ၑy;䐲ash»ံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨaòᑩr;쀀𝔳tré㦮suĀbp㧯㧱»ജ»൙pf;쀀𝕧roð໻tré㦴Ācu㨆㨋r;쀀𝓋Ābp㨐㨘nĀEe㦀㨖»㥾nĀEe㦒㨞»㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀𝔴pf;쀀𝕨Ā;eᑹ㩦atèᑹcr;쀀𝓌ૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tré៑r;쀀𝔵ĀAa㪔㪗ròσrò৶;䎾ĀAa㪡㪤ròθrò৫að✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀𝕩imåឲĀAa㫇㫊ròώròਁĀcq㫒ីr;쀀𝓍Āpt៖㫜ré។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻ý䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻¥䂥r;쀀𝔶cy;䑗pf;쀀𝕪cr;쀀𝓎Ācm㬦㬩y;䑎l耻ÿ䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡træᕟa;䎶r;쀀𝔷cy;䐶grarr;懝pf;쀀𝕫cr;쀀𝓏Ājn㮅㮇;怍j;怌'.split("").map(function(e) {
    return e.charCodeAt(0)
}));
var Tl = {};
Object.defineProperty(Tl, "__esModule", {
    value: !0
});
Tl.default = new Uint16Array("Ȁaglq	\x1Bɭ\0\0p;䀦os;䀧t;䀾t;䀼uot;䀢".split("").map(function(e) {
    return e.charCodeAt(0)
}));
var bc = {};
(function(e) {
    var t;
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.replaceCodePoint = e.fromCodePoint = void 0;
    var r = new Map([[0, 65533], [128, 8364], [130, 8218], [131, 402], [132, 8222], [133, 8230], [134, 8224], [135, 8225], [136, 710], [137, 8240], [138, 352], [139, 8249], [140, 338], [142, 381], [145, 8216], [146, 8217], [147, 8220], [148, 8221], [149, 8226], [150, 8211], [151, 8212], [152, 732], [153, 8482], [154, 353], [155, 8250], [156, 339], [158, 382], [159, 376]]);
    e.fromCodePoint = (t = String.fromCodePoint) !== null && t !== void 0 ? t : function(a) {
        var s = "";
        return a > 65535 && (a -= 65536,
        s += String.fromCharCode(a >>> 10 & 1023 | 55296),
        a = 56320 | a & 1023),
        s += String.fromCharCode(a),
        s
    }
    ;
    function u(a) {
        var s;
        return a >= 55296 && a <= 57343 || a > 1114111 ? 65533 : (s = r.get(a)) !== null && s !== void 0 ? s : a
    }
    e.replaceCodePoint = u;
    function n(a) {
        return (0,
        e.fromCodePoint)(u(a))
    }
    e.default = n
}
)(bc);
(function(e) {
    var t = Y && Y.__createBinding || (Object.create ? function(O, S, F, W) {
        W === void 0 && (W = F);
        var z = Object.getOwnPropertyDescriptor(S, F);
        (!z || ("get"in z ? !S.__esModule : z.writable || z.configurable)) && (z = {
            enumerable: !0,
            get: function() {
                return S[F]
            }
        }),
        Object.defineProperty(O, W, z)
    }
    : function(O, S, F, W) {
        W === void 0 && (W = F),
        O[W] = S[F]
    }
    )
      , r = Y && Y.__setModuleDefault || (Object.create ? function(O, S) {
        Object.defineProperty(O, "default", {
            enumerable: !0,
            value: S
        })
    }
    : function(O, S) {
        O.default = S
    }
    )
      , u = Y && Y.__importStar || function(O) {
        if (O && O.__esModule)
            return O;
        var S = {};
        if (O != null)
            for (var F in O)
                F !== "default" && Object.prototype.hasOwnProperty.call(O, F) && t(S, O, F);
        return r(S, O),
        S
    }
      , n = Y && Y.__importDefault || function(O) {
        return O && O.__esModule ? O : {
            default: O
        }
    }
    ;
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.decodeXML = e.decodeHTMLStrict = e.decodeHTMLAttribute = e.decodeHTML = e.determineBranch = e.EntityDecoder = e.DecodingMode = e.BinTrieFlags = e.fromCodePoint = e.replaceCodePoint = e.decodeCodePoint = e.xmlDecodeTree = e.htmlDecodeTree = void 0;
    var a = n(xl);
    e.htmlDecodeTree = a.default;
    var s = n(Tl);
    e.xmlDecodeTree = s.default;
    var i = u(bc);
    e.decodeCodePoint = i.default;
    var c = bc;
    Object.defineProperty(e, "replaceCodePoint", {
        enumerable: !0,
        get: function() {
            return c.replaceCodePoint
        }
    }),
    Object.defineProperty(e, "fromCodePoint", {
        enumerable: !0,
        get: function() {
            return c.fromCodePoint
        }
    });
    var o;
    (function(O) {
        O[O.NUM = 35] = "NUM",
        O[O.SEMI = 59] = "SEMI",
        O[O.EQUALS = 61] = "EQUALS",
        O[O.ZERO = 48] = "ZERO",
        O[O.NINE = 57] = "NINE",
        O[O.LOWER_A = 97] = "LOWER_A",
        O[O.LOWER_F = 102] = "LOWER_F",
        O[O.LOWER_X = 120] = "LOWER_X",
        O[O.LOWER_Z = 122] = "LOWER_Z",
        O[O.UPPER_A = 65] = "UPPER_A",
        O[O.UPPER_F = 70] = "UPPER_F",
        O[O.UPPER_Z = 90] = "UPPER_Z"
    }
    )(o || (o = {}));
    var l = 32, f;
    (function(O) {
        O[O.VALUE_LENGTH = 49152] = "VALUE_LENGTH",
        O[O.BRANCH_LENGTH = 16256] = "BRANCH_LENGTH",
        O[O.JUMP_TABLE = 127] = "JUMP_TABLE"
    }
    )(f = e.BinTrieFlags || (e.BinTrieFlags = {}));
    function p(O) {
        return O >= o.ZERO && O <= o.NINE
    }
    function h(O) {
        return O >= o.UPPER_A && O <= o.UPPER_F || O >= o.LOWER_A && O <= o.LOWER_F
    }
    function d(O) {
        return O >= o.UPPER_A && O <= o.UPPER_Z || O >= o.LOWER_A && O <= o.LOWER_Z || p(O)
    }
    function m(O) {
        return O === o.EQUALS || d(O)
    }
    var v;
    (function(O) {
        O[O.EntityStart = 0] = "EntityStart",
        O[O.NumericStart = 1] = "NumericStart",
        O[O.NumericDecimal = 2] = "NumericDecimal",
        O[O.NumericHex = 3] = "NumericHex",
        O[O.NamedEntity = 4] = "NamedEntity"
    }
    )(v || (v = {}));
    var w;
    (function(O) {
        O[O.Legacy = 0] = "Legacy",
        O[O.Strict = 1] = "Strict",
        O[O.Attribute = 2] = "Attribute"
    }
    )(w = e.DecodingMode || (e.DecodingMode = {}));
    var A = function() {
        function O(S, F, W) {
            this.decodeTree = S,
            this.emitCodePoint = F,
            this.errors = W,
            this.state = v.EntityStart,
            this.consumed = 1,
            this.result = 0,
            this.treeIndex = 0,
            this.excess = 1,
            this.decodeMode = w.Strict
        }
        return O.prototype.startEntity = function(S) {
            this.decodeMode = S,
            this.state = v.EntityStart,
            this.result = 0,
            this.treeIndex = 0,
            this.excess = 1,
            this.consumed = 1
        }
        ,
        O.prototype.write = function(S, F) {
            switch (this.state) {
            case v.EntityStart:
                return S.charCodeAt(F) === o.NUM ? (this.state = v.NumericStart,
                this.consumed += 1,
                this.stateNumericStart(S, F + 1)) : (this.state = v.NamedEntity,
                this.stateNamedEntity(S, F));
            case v.NumericStart:
                return this.stateNumericStart(S, F);
            case v.NumericDecimal:
                return this.stateNumericDecimal(S, F);
            case v.NumericHex:
                return this.stateNumericHex(S, F);
            case v.NamedEntity:
                return this.stateNamedEntity(S, F)
            }
        }
        ,
        O.prototype.stateNumericStart = function(S, F) {
            return F >= S.length ? -1 : (S.charCodeAt(F) | l) === o.LOWER_X ? (this.state = v.NumericHex,
            this.consumed += 1,
            this.stateNumericHex(S, F + 1)) : (this.state = v.NumericDecimal,
            this.stateNumericDecimal(S, F))
        }
        ,
        O.prototype.addToNumericResult = function(S, F, W, z) {
            if (F !== W) {
                var K = W - F;
                this.result = this.result * Math.pow(z, K) + parseInt(S.substr(F, K), z),
                this.consumed += K
            }
        }
        ,
        O.prototype.stateNumericHex = function(S, F) {
            for (var W = F; F < S.length; ) {
                var z = S.charCodeAt(F);
                if (p(z) || h(z))
                    F += 1;
                else
                    return this.addToNumericResult(S, W, F, 16),
                    this.emitNumericEntity(z, 3)
            }
            return this.addToNumericResult(S, W, F, 16),
            -1
        }
        ,
        O.prototype.stateNumericDecimal = function(S, F) {
            for (var W = F; F < S.length; ) {
                var z = S.charCodeAt(F);
                if (p(z))
                    F += 1;
                else
                    return this.addToNumericResult(S, W, F, 10),
                    this.emitNumericEntity(z, 2)
            }
            return this.addToNumericResult(S, W, F, 10),
            -1
        }
        ,
        O.prototype.emitNumericEntity = function(S, F) {
            var W;
            if (this.consumed <= F)
                return (W = this.errors) === null || W === void 0 || W.absenceOfDigitsInNumericCharacterReference(this.consumed),
                0;
            if (S === o.SEMI)
                this.consumed += 1;
            else if (this.decodeMode === w.Strict)
                return 0;
            return this.emitCodePoint((0,
            i.replaceCodePoint)(this.result), this.consumed),
            this.errors && (S !== o.SEMI && this.errors.missingSemicolonAfterCharacterReference(),
            this.errors.validateNumericCharacterReference(this.result)),
            this.consumed
        }
        ,
        O.prototype.stateNamedEntity = function(S, F) {
            for (var W = this.decodeTree, z = W[this.treeIndex], K = (z & f.VALUE_LENGTH) >> 14; F < S.length; F++,
            this.excess++) {
                var ae = S.charCodeAt(F);
                if (this.treeIndex = b(W, z, this.treeIndex + Math.max(1, K), ae),
                this.treeIndex < 0)
                    return this.result === 0 || this.decodeMode === w.Attribute && (K === 0 || m(ae)) ? 0 : this.emitNotTerminatedNamedEntity();
                if (z = W[this.treeIndex],
                K = (z & f.VALUE_LENGTH) >> 14,
                K !== 0) {
                    if (ae === o.SEMI)
                        return this.emitNamedEntityData(this.treeIndex, K, this.consumed + this.excess);
                    this.decodeMode !== w.Strict && (this.result = this.treeIndex,
                    this.consumed += this.excess,
                    this.excess = 0)
                }
            }
            return -1
        }
        ,
        O.prototype.emitNotTerminatedNamedEntity = function() {
            var S, F = this, W = F.result, z = F.decodeTree, K = (z[W] & f.VALUE_LENGTH) >> 14;
            return this.emitNamedEntityData(W, K, this.consumed),
            (S = this.errors) === null || S === void 0 || S.missingSemicolonAfterCharacterReference(),
            this.consumed
        }
        ,
        O.prototype.emitNamedEntityData = function(S, F, W) {
            var z = this.decodeTree;
            return this.emitCodePoint(F === 1 ? z[S] & ~f.VALUE_LENGTH : z[S + 1], W),
            F === 3 && this.emitCodePoint(z[S + 2], W),
            W
        }
        ,
        O.prototype.end = function() {
            var S;
            switch (this.state) {
            case v.NamedEntity:
                return this.result !== 0 && (this.decodeMode !== w.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
            case v.NumericDecimal:
                return this.emitNumericEntity(0, 2);
            case v.NumericHex:
                return this.emitNumericEntity(0, 3);
            case v.NumericStart:
                return (S = this.errors) === null || S === void 0 || S.absenceOfDigitsInNumericCharacterReference(this.consumed),
                0;
            case v.EntityStart:
                return 0
            }
        }
        ,
        O
    }();
    e.EntityDecoder = A;
    function g(O) {
        var S = ""
          , F = new A(O,function(W) {
            return S += (0,
            i.fromCodePoint)(W)
        }
        );
        return function(z, K) {
            for (var ae = 0, X = 0; (X = z.indexOf("&", X)) >= 0; ) {
                S += z.slice(ae, X),
                F.startEntity(K);
                var Q = F.write(z, X + 1);
                if (Q < 0) {
                    ae = X + F.end();
                    break
                }
                ae = X + Q,
                X = Q === 0 ? ae + 1 : ae
            }
            var ue = S + z.slice(ae);
            return S = "",
            ue
        }
    }
    function b(O, S, F, W) {
        var z = (S & f.BRANCH_LENGTH) >> 7
          , K = S & f.JUMP_TABLE;
        if (z === 0)
            return K !== 0 && W === K ? F : -1;
        if (K) {
            var ae = W - K;
            return ae < 0 || ae >= z ? -1 : O[F + ae] - 1
        }
        for (var X = F, Q = X + z - 1; X <= Q; ) {
            var ue = X + Q >>> 1
              , fe = O[ue];
            if (fe < W)
                X = ue + 1;
            else if (fe > W)
                Q = ue - 1;
            else
                return O[ue + z]
        }
        return -1
    }
    e.determineBranch = b;
    var y = g(a.default)
      , E = g(s.default);
    function x(O, S) {
        return S === void 0 && (S = w.Legacy),
        y(O, S)
    }
    e.decodeHTML = x;
    function L(O) {
        return y(O, w.Attribute)
    }
    e.decodeHTMLAttribute = L;
    function R(O) {
        return y(O, w.Strict)
    }
    e.decodeHTMLStrict = R;
    function q(O) {
        return E(O, w.Strict)
    }
    e.decodeXML = q
}
)(gc);
var Pu = {}
  , Ol = {};
Object.defineProperty(Ol, "__esModule", {
    value: !0
});
function hs(e) {
    for (var t = 1; t < e.length; t++)
        e[t][0] += e[t - 1][0] + 1;
    return e
}
Ol.default = new Map(hs([[9, "&Tab;"], [0, "&NewLine;"], [22, "&excl;"], [0, "&quot;"], [0, "&num;"], [0, "&dollar;"], [0, "&percnt;"], [0, "&amp;"], [0, "&apos;"], [0, "&lpar;"], [0, "&rpar;"], [0, "&ast;"], [0, "&plus;"], [0, "&comma;"], [1, "&period;"], [0, "&sol;"], [10, "&colon;"], [0, "&semi;"], [0, {
    v: "&lt;",
    n: 8402,
    o: "&nvlt;"
}], [0, {
    v: "&equals;",
    n: 8421,
    o: "&bne;"
}], [0, {
    v: "&gt;",
    n: 8402,
    o: "&nvgt;"
}], [0, "&quest;"], [0, "&commat;"], [26, "&lbrack;"], [0, "&bsol;"], [0, "&rbrack;"], [0, "&Hat;"], [0, "&lowbar;"], [0, "&DiacriticalGrave;"], [5, {
    n: 106,
    o: "&fjlig;"
}], [20, "&lbrace;"], [0, "&verbar;"], [0, "&rbrace;"], [34, "&nbsp;"], [0, "&iexcl;"], [0, "&cent;"], [0, "&pound;"], [0, "&curren;"], [0, "&yen;"], [0, "&brvbar;"], [0, "&sect;"], [0, "&die;"], [0, "&copy;"], [0, "&ordf;"], [0, "&laquo;"], [0, "&not;"], [0, "&shy;"], [0, "&circledR;"], [0, "&macr;"], [0, "&deg;"], [0, "&PlusMinus;"], [0, "&sup2;"], [0, "&sup3;"], [0, "&acute;"], [0, "&micro;"], [0, "&para;"], [0, "&centerdot;"], [0, "&cedil;"], [0, "&sup1;"], [0, "&ordm;"], [0, "&raquo;"], [0, "&frac14;"], [0, "&frac12;"], [0, "&frac34;"], [0, "&iquest;"], [0, "&Agrave;"], [0, "&Aacute;"], [0, "&Acirc;"], [0, "&Atilde;"], [0, "&Auml;"], [0, "&angst;"], [0, "&AElig;"], [0, "&Ccedil;"], [0, "&Egrave;"], [0, "&Eacute;"], [0, "&Ecirc;"], [0, "&Euml;"], [0, "&Igrave;"], [0, "&Iacute;"], [0, "&Icirc;"], [0, "&Iuml;"], [0, "&ETH;"], [0, "&Ntilde;"], [0, "&Ograve;"], [0, "&Oacute;"], [0, "&Ocirc;"], [0, "&Otilde;"], [0, "&Ouml;"], [0, "&times;"], [0, "&Oslash;"], [0, "&Ugrave;"], [0, "&Uacute;"], [0, "&Ucirc;"], [0, "&Uuml;"], [0, "&Yacute;"], [0, "&THORN;"], [0, "&szlig;"], [0, "&agrave;"], [0, "&aacute;"], [0, "&acirc;"], [0, "&atilde;"], [0, "&auml;"], [0, "&aring;"], [0, "&aelig;"], [0, "&ccedil;"], [0, "&egrave;"], [0, "&eacute;"], [0, "&ecirc;"], [0, "&euml;"], [0, "&igrave;"], [0, "&iacute;"], [0, "&icirc;"], [0, "&iuml;"], [0, "&eth;"], [0, "&ntilde;"], [0, "&ograve;"], [0, "&oacute;"], [0, "&ocirc;"], [0, "&otilde;"], [0, "&ouml;"], [0, "&div;"], [0, "&oslash;"], [0, "&ugrave;"], [0, "&uacute;"], [0, "&ucirc;"], [0, "&uuml;"], [0, "&yacute;"], [0, "&thorn;"], [0, "&yuml;"], [0, "&Amacr;"], [0, "&amacr;"], [0, "&Abreve;"], [0, "&abreve;"], [0, "&Aogon;"], [0, "&aogon;"], [0, "&Cacute;"], [0, "&cacute;"], [0, "&Ccirc;"], [0, "&ccirc;"], [0, "&Cdot;"], [0, "&cdot;"], [0, "&Ccaron;"], [0, "&ccaron;"], [0, "&Dcaron;"], [0, "&dcaron;"], [0, "&Dstrok;"], [0, "&dstrok;"], [0, "&Emacr;"], [0, "&emacr;"], [2, "&Edot;"], [0, "&edot;"], [0, "&Eogon;"], [0, "&eogon;"], [0, "&Ecaron;"], [0, "&ecaron;"], [0, "&Gcirc;"], [0, "&gcirc;"], [0, "&Gbreve;"], [0, "&gbreve;"], [0, "&Gdot;"], [0, "&gdot;"], [0, "&Gcedil;"], [1, "&Hcirc;"], [0, "&hcirc;"], [0, "&Hstrok;"], [0, "&hstrok;"], [0, "&Itilde;"], [0, "&itilde;"], [0, "&Imacr;"], [0, "&imacr;"], [2, "&Iogon;"], [0, "&iogon;"], [0, "&Idot;"], [0, "&imath;"], [0, "&IJlig;"], [0, "&ijlig;"], [0, "&Jcirc;"], [0, "&jcirc;"], [0, "&Kcedil;"], [0, "&kcedil;"], [0, "&kgreen;"], [0, "&Lacute;"], [0, "&lacute;"], [0, "&Lcedil;"], [0, "&lcedil;"], [0, "&Lcaron;"], [0, "&lcaron;"], [0, "&Lmidot;"], [0, "&lmidot;"], [0, "&Lstrok;"], [0, "&lstrok;"], [0, "&Nacute;"], [0, "&nacute;"], [0, "&Ncedil;"], [0, "&ncedil;"], [0, "&Ncaron;"], [0, "&ncaron;"], [0, "&napos;"], [0, "&ENG;"], [0, "&eng;"], [0, "&Omacr;"], [0, "&omacr;"], [2, "&Odblac;"], [0, "&odblac;"], [0, "&OElig;"], [0, "&oelig;"], [0, "&Racute;"], [0, "&racute;"], [0, "&Rcedil;"], [0, "&rcedil;"], [0, "&Rcaron;"], [0, "&rcaron;"], [0, "&Sacute;"], [0, "&sacute;"], [0, "&Scirc;"], [0, "&scirc;"], [0, "&Scedil;"], [0, "&scedil;"], [0, "&Scaron;"], [0, "&scaron;"], [0, "&Tcedil;"], [0, "&tcedil;"], [0, "&Tcaron;"], [0, "&tcaron;"], [0, "&Tstrok;"], [0, "&tstrok;"], [0, "&Utilde;"], [0, "&utilde;"], [0, "&Umacr;"], [0, "&umacr;"], [0, "&Ubreve;"], [0, "&ubreve;"], [0, "&Uring;"], [0, "&uring;"], [0, "&Udblac;"], [0, "&udblac;"], [0, "&Uogon;"], [0, "&uogon;"], [0, "&Wcirc;"], [0, "&wcirc;"], [0, "&Ycirc;"], [0, "&ycirc;"], [0, "&Yuml;"], [0, "&Zacute;"], [0, "&zacute;"], [0, "&Zdot;"], [0, "&zdot;"], [0, "&Zcaron;"], [0, "&zcaron;"], [19, "&fnof;"], [34, "&imped;"], [63, "&gacute;"], [65, "&jmath;"], [142, "&circ;"], [0, "&caron;"], [16, "&breve;"], [0, "&DiacriticalDot;"], [0, "&ring;"], [0, "&ogon;"], [0, "&DiacriticalTilde;"], [0, "&dblac;"], [51, "&DownBreve;"], [127, "&Alpha;"], [0, "&Beta;"], [0, "&Gamma;"], [0, "&Delta;"], [0, "&Epsilon;"], [0, "&Zeta;"], [0, "&Eta;"], [0, "&Theta;"], [0, "&Iota;"], [0, "&Kappa;"], [0, "&Lambda;"], [0, "&Mu;"], [0, "&Nu;"], [0, "&Xi;"], [0, "&Omicron;"], [0, "&Pi;"], [0, "&Rho;"], [1, "&Sigma;"], [0, "&Tau;"], [0, "&Upsilon;"], [0, "&Phi;"], [0, "&Chi;"], [0, "&Psi;"], [0, "&ohm;"], [7, "&alpha;"], [0, "&beta;"], [0, "&gamma;"], [0, "&delta;"], [0, "&epsi;"], [0, "&zeta;"], [0, "&eta;"], [0, "&theta;"], [0, "&iota;"], [0, "&kappa;"], [0, "&lambda;"], [0, "&mu;"], [0, "&nu;"], [0, "&xi;"], [0, "&omicron;"], [0, "&pi;"], [0, "&rho;"], [0, "&sigmaf;"], [0, "&sigma;"], [0, "&tau;"], [0, "&upsi;"], [0, "&phi;"], [0, "&chi;"], [0, "&psi;"], [0, "&omega;"], [7, "&thetasym;"], [0, "&Upsi;"], [2, "&phiv;"], [0, "&piv;"], [5, "&Gammad;"], [0, "&digamma;"], [18, "&kappav;"], [0, "&rhov;"], [3, "&epsiv;"], [0, "&backepsilon;"], [10, "&IOcy;"], [0, "&DJcy;"], [0, "&GJcy;"], [0, "&Jukcy;"], [0, "&DScy;"], [0, "&Iukcy;"], [0, "&YIcy;"], [0, "&Jsercy;"], [0, "&LJcy;"], [0, "&NJcy;"], [0, "&TSHcy;"], [0, "&KJcy;"], [1, "&Ubrcy;"], [0, "&DZcy;"], [0, "&Acy;"], [0, "&Bcy;"], [0, "&Vcy;"], [0, "&Gcy;"], [0, "&Dcy;"], [0, "&IEcy;"], [0, "&ZHcy;"], [0, "&Zcy;"], [0, "&Icy;"], [0, "&Jcy;"], [0, "&Kcy;"], [0, "&Lcy;"], [0, "&Mcy;"], [0, "&Ncy;"], [0, "&Ocy;"], [0, "&Pcy;"], [0, "&Rcy;"], [0, "&Scy;"], [0, "&Tcy;"], [0, "&Ucy;"], [0, "&Fcy;"], [0, "&KHcy;"], [0, "&TScy;"], [0, "&CHcy;"], [0, "&SHcy;"], [0, "&SHCHcy;"], [0, "&HARDcy;"], [0, "&Ycy;"], [0, "&SOFTcy;"], [0, "&Ecy;"], [0, "&YUcy;"], [0, "&YAcy;"], [0, "&acy;"], [0, "&bcy;"], [0, "&vcy;"], [0, "&gcy;"], [0, "&dcy;"], [0, "&iecy;"], [0, "&zhcy;"], [0, "&zcy;"], [0, "&icy;"], [0, "&jcy;"], [0, "&kcy;"], [0, "&lcy;"], [0, "&mcy;"], [0, "&ncy;"], [0, "&ocy;"], [0, "&pcy;"], [0, "&rcy;"], [0, "&scy;"], [0, "&tcy;"], [0, "&ucy;"], [0, "&fcy;"], [0, "&khcy;"], [0, "&tscy;"], [0, "&chcy;"], [0, "&shcy;"], [0, "&shchcy;"], [0, "&hardcy;"], [0, "&ycy;"], [0, "&softcy;"], [0, "&ecy;"], [0, "&yucy;"], [0, "&yacy;"], [1, "&iocy;"], [0, "&djcy;"], [0, "&gjcy;"], [0, "&jukcy;"], [0, "&dscy;"], [0, "&iukcy;"], [0, "&yicy;"], [0, "&jsercy;"], [0, "&ljcy;"], [0, "&njcy;"], [0, "&tshcy;"], [0, "&kjcy;"], [1, "&ubrcy;"], [0, "&dzcy;"], [7074, "&ensp;"], [0, "&emsp;"], [0, "&emsp13;"], [0, "&emsp14;"], [1, "&numsp;"], [0, "&puncsp;"], [0, "&ThinSpace;"], [0, "&hairsp;"], [0, "&NegativeMediumSpace;"], [0, "&zwnj;"], [0, "&zwj;"], [0, "&lrm;"], [0, "&rlm;"], [0, "&dash;"], [2, "&ndash;"], [0, "&mdash;"], [0, "&horbar;"], [0, "&Verbar;"], [1, "&lsquo;"], [0, "&CloseCurlyQuote;"], [0, "&lsquor;"], [1, "&ldquo;"], [0, "&CloseCurlyDoubleQuote;"], [0, "&bdquo;"], [1, "&dagger;"], [0, "&Dagger;"], [0, "&bull;"], [2, "&nldr;"], [0, "&hellip;"], [9, "&permil;"], [0, "&pertenk;"], [0, "&prime;"], [0, "&Prime;"], [0, "&tprime;"], [0, "&backprime;"], [3, "&lsaquo;"], [0, "&rsaquo;"], [3, "&oline;"], [2, "&caret;"], [1, "&hybull;"], [0, "&frasl;"], [10, "&bsemi;"], [7, "&qprime;"], [7, {
    v: "&MediumSpace;",
    n: 8202,
    o: "&ThickSpace;"
}], [0, "&NoBreak;"], [0, "&af;"], [0, "&InvisibleTimes;"], [0, "&ic;"], [72, "&euro;"], [46, "&tdot;"], [0, "&DotDot;"], [37, "&complexes;"], [2, "&incare;"], [4, "&gscr;"], [0, "&hamilt;"], [0, "&Hfr;"], [0, "&Hopf;"], [0, "&planckh;"], [0, "&hbar;"], [0, "&imagline;"], [0, "&Ifr;"], [0, "&lagran;"], [0, "&ell;"], [1, "&naturals;"], [0, "&numero;"], [0, "&copysr;"], [0, "&weierp;"], [0, "&Popf;"], [0, "&Qopf;"], [0, "&realine;"], [0, "&real;"], [0, "&reals;"], [0, "&rx;"], [3, "&trade;"], [1, "&integers;"], [2, "&mho;"], [0, "&zeetrf;"], [0, "&iiota;"], [2, "&bernou;"], [0, "&Cayleys;"], [1, "&escr;"], [0, "&Escr;"], [0, "&Fouriertrf;"], [1, "&Mellintrf;"], [0, "&order;"], [0, "&alefsym;"], [0, "&beth;"], [0, "&gimel;"], [0, "&daleth;"], [12, "&CapitalDifferentialD;"], [0, "&dd;"], [0, "&ee;"], [0, "&ii;"], [10, "&frac13;"], [0, "&frac23;"], [0, "&frac15;"], [0, "&frac25;"], [0, "&frac35;"], [0, "&frac45;"], [0, "&frac16;"], [0, "&frac56;"], [0, "&frac18;"], [0, "&frac38;"], [0, "&frac58;"], [0, "&frac78;"], [49, "&larr;"], [0, "&ShortUpArrow;"], [0, "&rarr;"], [0, "&darr;"], [0, "&harr;"], [0, "&updownarrow;"], [0, "&nwarr;"], [0, "&nearr;"], [0, "&LowerRightArrow;"], [0, "&LowerLeftArrow;"], [0, "&nlarr;"], [0, "&nrarr;"], [1, {
    v: "&rarrw;",
    n: 824,
    o: "&nrarrw;"
}], [0, "&Larr;"], [0, "&Uarr;"], [0, "&Rarr;"], [0, "&Darr;"], [0, "&larrtl;"], [0, "&rarrtl;"], [0, "&LeftTeeArrow;"], [0, "&mapstoup;"], [0, "&map;"], [0, "&DownTeeArrow;"], [1, "&hookleftarrow;"], [0, "&hookrightarrow;"], [0, "&larrlp;"], [0, "&looparrowright;"], [0, "&harrw;"], [0, "&nharr;"], [1, "&lsh;"], [0, "&rsh;"], [0, "&ldsh;"], [0, "&rdsh;"], [1, "&crarr;"], [0, "&cularr;"], [0, "&curarr;"], [2, "&circlearrowleft;"], [0, "&circlearrowright;"], [0, "&leftharpoonup;"], [0, "&DownLeftVector;"], [0, "&RightUpVector;"], [0, "&LeftUpVector;"], [0, "&rharu;"], [0, "&DownRightVector;"], [0, "&dharr;"], [0, "&dharl;"], [0, "&RightArrowLeftArrow;"], [0, "&udarr;"], [0, "&LeftArrowRightArrow;"], [0, "&leftleftarrows;"], [0, "&upuparrows;"], [0, "&rightrightarrows;"], [0, "&ddarr;"], [0, "&leftrightharpoons;"], [0, "&Equilibrium;"], [0, "&nlArr;"], [0, "&nhArr;"], [0, "&nrArr;"], [0, "&DoubleLeftArrow;"], [0, "&DoubleUpArrow;"], [0, "&DoubleRightArrow;"], [0, "&dArr;"], [0, "&DoubleLeftRightArrow;"], [0, "&DoubleUpDownArrow;"], [0, "&nwArr;"], [0, "&neArr;"], [0, "&seArr;"], [0, "&swArr;"], [0, "&lAarr;"], [0, "&rAarr;"], [1, "&zigrarr;"], [6, "&larrb;"], [0, "&rarrb;"], [15, "&DownArrowUpArrow;"], [7, "&loarr;"], [0, "&roarr;"], [0, "&hoarr;"], [0, "&forall;"], [0, "&comp;"], [0, {
    v: "&part;",
    n: 824,
    o: "&npart;"
}], [0, "&exist;"], [0, "&nexist;"], [0, "&empty;"], [1, "&Del;"], [0, "&Element;"], [0, "&NotElement;"], [1, "&ni;"], [0, "&notni;"], [2, "&prod;"], [0, "&coprod;"], [0, "&sum;"], [0, "&minus;"], [0, "&MinusPlus;"], [0, "&dotplus;"], [1, "&Backslash;"], [0, "&lowast;"], [0, "&compfn;"], [1, "&radic;"], [2, "&prop;"], [0, "&infin;"], [0, "&angrt;"], [0, {
    v: "&ang;",
    n: 8402,
    o: "&nang;"
}], [0, "&angmsd;"], [0, "&angsph;"], [0, "&mid;"], [0, "&nmid;"], [0, "&DoubleVerticalBar;"], [0, "&NotDoubleVerticalBar;"], [0, "&and;"], [0, "&or;"], [0, {
    v: "&cap;",
    n: 65024,
    o: "&caps;"
}], [0, {
    v: "&cup;",
    n: 65024,
    o: "&cups;"
}], [0, "&int;"], [0, "&Int;"], [0, "&iiint;"], [0, "&conint;"], [0, "&Conint;"], [0, "&Cconint;"], [0, "&cwint;"], [0, "&ClockwiseContourIntegral;"], [0, "&awconint;"], [0, "&there4;"], [0, "&becaus;"], [0, "&ratio;"], [0, "&Colon;"], [0, "&dotminus;"], [1, "&mDDot;"], [0, "&homtht;"], [0, {
    v: "&sim;",
    n: 8402,
    o: "&nvsim;"
}], [0, {
    v: "&backsim;",
    n: 817,
    o: "&race;"
}], [0, {
    v: "&ac;",
    n: 819,
    o: "&acE;"
}], [0, "&acd;"], [0, "&VerticalTilde;"], [0, "&NotTilde;"], [0, {
    v: "&eqsim;",
    n: 824,
    o: "&nesim;"
}], [0, "&sime;"], [0, "&NotTildeEqual;"], [0, "&cong;"], [0, "&simne;"], [0, "&ncong;"], [0, "&ap;"], [0, "&nap;"], [0, "&ape;"], [0, {
    v: "&apid;",
    n: 824,
    o: "&napid;"
}], [0, "&backcong;"], [0, {
    v: "&asympeq;",
    n: 8402,
    o: "&nvap;"
}], [0, {
    v: "&bump;",
    n: 824,
    o: "&nbump;"
}], [0, {
    v: "&bumpe;",
    n: 824,
    o: "&nbumpe;"
}], [0, {
    v: "&doteq;",
    n: 824,
    o: "&nedot;"
}], [0, "&doteqdot;"], [0, "&efDot;"], [0, "&erDot;"], [0, "&Assign;"], [0, "&ecolon;"], [0, "&ecir;"], [0, "&circeq;"], [1, "&wedgeq;"], [0, "&veeeq;"], [1, "&triangleq;"], [2, "&equest;"], [0, "&ne;"], [0, {
    v: "&Congruent;",
    n: 8421,
    o: "&bnequiv;"
}], [0, "&nequiv;"], [1, {
    v: "&le;",
    n: 8402,
    o: "&nvle;"
}], [0, {
    v: "&ge;",
    n: 8402,
    o: "&nvge;"
}], [0, {
    v: "&lE;",
    n: 824,
    o: "&nlE;"
}], [0, {
    v: "&gE;",
    n: 824,
    o: "&ngE;"
}], [0, {
    v: "&lnE;",
    n: 65024,
    o: "&lvertneqq;"
}], [0, {
    v: "&gnE;",
    n: 65024,
    o: "&gvertneqq;"
}], [0, {
    v: "&ll;",
    n: new Map(hs([[824, "&nLtv;"], [7577, "&nLt;"]]))
}], [0, {
    v: "&gg;",
    n: new Map(hs([[824, "&nGtv;"], [7577, "&nGt;"]]))
}], [0, "&between;"], [0, "&NotCupCap;"], [0, "&nless;"], [0, "&ngt;"], [0, "&nle;"], [0, "&nge;"], [0, "&lesssim;"], [0, "&GreaterTilde;"], [0, "&nlsim;"], [0, "&ngsim;"], [0, "&LessGreater;"], [0, "&gl;"], [0, "&NotLessGreater;"], [0, "&NotGreaterLess;"], [0, "&pr;"], [0, "&sc;"], [0, "&prcue;"], [0, "&sccue;"], [0, "&PrecedesTilde;"], [0, {
    v: "&scsim;",
    n: 824,
    o: "&NotSucceedsTilde;"
}], [0, "&NotPrecedes;"], [0, "&NotSucceeds;"], [0, {
    v: "&sub;",
    n: 8402,
    o: "&NotSubset;"
}], [0, {
    v: "&sup;",
    n: 8402,
    o: "&NotSuperset;"
}], [0, "&nsub;"], [0, "&nsup;"], [0, "&sube;"], [0, "&supe;"], [0, "&NotSubsetEqual;"], [0, "&NotSupersetEqual;"], [0, {
    v: "&subne;",
    n: 65024,
    o: "&varsubsetneq;"
}], [0, {
    v: "&supne;",
    n: 65024,
    o: "&varsupsetneq;"
}], [1, "&cupdot;"], [0, "&UnionPlus;"], [0, {
    v: "&sqsub;",
    n: 824,
    o: "&NotSquareSubset;"
}], [0, {
    v: "&sqsup;",
    n: 824,
    o: "&NotSquareSuperset;"
}], [0, "&sqsube;"], [0, "&sqsupe;"], [0, {
    v: "&sqcap;",
    n: 65024,
    o: "&sqcaps;"
}], [0, {
    v: "&sqcup;",
    n: 65024,
    o: "&sqcups;"
}], [0, "&CirclePlus;"], [0, "&CircleMinus;"], [0, "&CircleTimes;"], [0, "&osol;"], [0, "&CircleDot;"], [0, "&circledcirc;"], [0, "&circledast;"], [1, "&circleddash;"], [0, "&boxplus;"], [0, "&boxminus;"], [0, "&boxtimes;"], [0, "&dotsquare;"], [0, "&RightTee;"], [0, "&dashv;"], [0, "&DownTee;"], [0, "&bot;"], [1, "&models;"], [0, "&DoubleRightTee;"], [0, "&Vdash;"], [0, "&Vvdash;"], [0, "&VDash;"], [0, "&nvdash;"], [0, "&nvDash;"], [0, "&nVdash;"], [0, "&nVDash;"], [0, "&prurel;"], [1, "&LeftTriangle;"], [0, "&RightTriangle;"], [0, {
    v: "&LeftTriangleEqual;",
    n: 8402,
    o: "&nvltrie;"
}], [0, {
    v: "&RightTriangleEqual;",
    n: 8402,
    o: "&nvrtrie;"
}], [0, "&origof;"], [0, "&imof;"], [0, "&multimap;"], [0, "&hercon;"], [0, "&intcal;"], [0, "&veebar;"], [1, "&barvee;"], [0, "&angrtvb;"], [0, "&lrtri;"], [0, "&bigwedge;"], [0, "&bigvee;"], [0, "&bigcap;"], [0, "&bigcup;"], [0, "&diam;"], [0, "&sdot;"], [0, "&sstarf;"], [0, "&divideontimes;"], [0, "&bowtie;"], [0, "&ltimes;"], [0, "&rtimes;"], [0, "&leftthreetimes;"], [0, "&rightthreetimes;"], [0, "&backsimeq;"], [0, "&curlyvee;"], [0, "&curlywedge;"], [0, "&Sub;"], [0, "&Sup;"], [0, "&Cap;"], [0, "&Cup;"], [0, "&fork;"], [0, "&epar;"], [0, "&lessdot;"], [0, "&gtdot;"], [0, {
    v: "&Ll;",
    n: 824,
    o: "&nLl;"
}], [0, {
    v: "&Gg;",
    n: 824,
    o: "&nGg;"
}], [0, {
    v: "&leg;",
    n: 65024,
    o: "&lesg;"
}], [0, {
    v: "&gel;",
    n: 65024,
    o: "&gesl;"
}], [2, "&cuepr;"], [0, "&cuesc;"], [0, "&NotPrecedesSlantEqual;"], [0, "&NotSucceedsSlantEqual;"], [0, "&NotSquareSubsetEqual;"], [0, "&NotSquareSupersetEqual;"], [2, "&lnsim;"], [0, "&gnsim;"], [0, "&precnsim;"], [0, "&scnsim;"], [0, "&nltri;"], [0, "&NotRightTriangle;"], [0, "&nltrie;"], [0, "&NotRightTriangleEqual;"], [0, "&vellip;"], [0, "&ctdot;"], [0, "&utdot;"], [0, "&dtdot;"], [0, "&disin;"], [0, "&isinsv;"], [0, "&isins;"], [0, {
    v: "&isindot;",
    n: 824,
    o: "&notindot;"
}], [0, "&notinvc;"], [0, "&notinvb;"], [1, {
    v: "&isinE;",
    n: 824,
    o: "&notinE;"
}], [0, "&nisd;"], [0, "&xnis;"], [0, "&nis;"], [0, "&notnivc;"], [0, "&notnivb;"], [6, "&barwed;"], [0, "&Barwed;"], [1, "&lceil;"], [0, "&rceil;"], [0, "&LeftFloor;"], [0, "&rfloor;"], [0, "&drcrop;"], [0, "&dlcrop;"], [0, "&urcrop;"], [0, "&ulcrop;"], [0, "&bnot;"], [1, "&profline;"], [0, "&profsurf;"], [1, "&telrec;"], [0, "&target;"], [5, "&ulcorn;"], [0, "&urcorn;"], [0, "&dlcorn;"], [0, "&drcorn;"], [2, "&frown;"], [0, "&smile;"], [9, "&cylcty;"], [0, "&profalar;"], [7, "&topbot;"], [6, "&ovbar;"], [1, "&solbar;"], [60, "&angzarr;"], [51, "&lmoustache;"], [0, "&rmoustache;"], [2, "&OverBracket;"], [0, "&bbrk;"], [0, "&bbrktbrk;"], [37, "&OverParenthesis;"], [0, "&UnderParenthesis;"], [0, "&OverBrace;"], [0, "&UnderBrace;"], [2, "&trpezium;"], [4, "&elinters;"], [59, "&blank;"], [164, "&circledS;"], [55, "&boxh;"], [1, "&boxv;"], [9, "&boxdr;"], [3, "&boxdl;"], [3, "&boxur;"], [3, "&boxul;"], [3, "&boxvr;"], [7, "&boxvl;"], [7, "&boxhd;"], [7, "&boxhu;"], [7, "&boxvh;"], [19, "&boxH;"], [0, "&boxV;"], [0, "&boxdR;"], [0, "&boxDr;"], [0, "&boxDR;"], [0, "&boxdL;"], [0, "&boxDl;"], [0, "&boxDL;"], [0, "&boxuR;"], [0, "&boxUr;"], [0, "&boxUR;"], [0, "&boxuL;"], [0, "&boxUl;"], [0, "&boxUL;"], [0, "&boxvR;"], [0, "&boxVr;"], [0, "&boxVR;"], [0, "&boxvL;"], [0, "&boxVl;"], [0, "&boxVL;"], [0, "&boxHd;"], [0, "&boxhD;"], [0, "&boxHD;"], [0, "&boxHu;"], [0, "&boxhU;"], [0, "&boxHU;"], [0, "&boxvH;"], [0, "&boxVh;"], [0, "&boxVH;"], [19, "&uhblk;"], [3, "&lhblk;"], [3, "&block;"], [8, "&blk14;"], [0, "&blk12;"], [0, "&blk34;"], [13, "&square;"], [8, "&blacksquare;"], [0, "&EmptyVerySmallSquare;"], [1, "&rect;"], [0, "&marker;"], [2, "&fltns;"], [1, "&bigtriangleup;"], [0, "&blacktriangle;"], [0, "&triangle;"], [2, "&blacktriangleright;"], [0, "&rtri;"], [3, "&bigtriangledown;"], [0, "&blacktriangledown;"], [0, "&dtri;"], [2, "&blacktriangleleft;"], [0, "&ltri;"], [6, "&loz;"], [0, "&cir;"], [32, "&tridot;"], [2, "&bigcirc;"], [8, "&ultri;"], [0, "&urtri;"], [0, "&lltri;"], [0, "&EmptySmallSquare;"], [0, "&FilledSmallSquare;"], [8, "&bigstar;"], [0, "&star;"], [7, "&phone;"], [49, "&female;"], [1, "&male;"], [29, "&spades;"], [2, "&clubs;"], [1, "&hearts;"], [0, "&diamondsuit;"], [3, "&sung;"], [2, "&flat;"], [0, "&natural;"], [0, "&sharp;"], [163, "&check;"], [3, "&cross;"], [8, "&malt;"], [21, "&sext;"], [33, "&VerticalSeparator;"], [25, "&lbbrk;"], [0, "&rbbrk;"], [84, "&bsolhsub;"], [0, "&suphsol;"], [28, "&LeftDoubleBracket;"], [0, "&RightDoubleBracket;"], [0, "&lang;"], [0, "&rang;"], [0, "&Lang;"], [0, "&Rang;"], [0, "&loang;"], [0, "&roang;"], [7, "&longleftarrow;"], [0, "&longrightarrow;"], [0, "&longleftrightarrow;"], [0, "&DoubleLongLeftArrow;"], [0, "&DoubleLongRightArrow;"], [0, "&DoubleLongLeftRightArrow;"], [1, "&longmapsto;"], [2, "&dzigrarr;"], [258, "&nvlArr;"], [0, "&nvrArr;"], [0, "&nvHarr;"], [0, "&Map;"], [6, "&lbarr;"], [0, "&bkarow;"], [0, "&lBarr;"], [0, "&dbkarow;"], [0, "&drbkarow;"], [0, "&DDotrahd;"], [0, "&UpArrowBar;"], [0, "&DownArrowBar;"], [2, "&Rarrtl;"], [2, "&latail;"], [0, "&ratail;"], [0, "&lAtail;"], [0, "&rAtail;"], [0, "&larrfs;"], [0, "&rarrfs;"], [0, "&larrbfs;"], [0, "&rarrbfs;"], [2, "&nwarhk;"], [0, "&nearhk;"], [0, "&hksearow;"], [0, "&hkswarow;"], [0, "&nwnear;"], [0, "&nesear;"], [0, "&seswar;"], [0, "&swnwar;"], [8, {
    v: "&rarrc;",
    n: 824,
    o: "&nrarrc;"
}], [1, "&cudarrr;"], [0, "&ldca;"], [0, "&rdca;"], [0, "&cudarrl;"], [0, "&larrpl;"], [2, "&curarrm;"], [0, "&cularrp;"], [7, "&rarrpl;"], [2, "&harrcir;"], [0, "&Uarrocir;"], [0, "&lurdshar;"], [0, "&ldrushar;"], [2, "&LeftRightVector;"], [0, "&RightUpDownVector;"], [0, "&DownLeftRightVector;"], [0, "&LeftUpDownVector;"], [0, "&LeftVectorBar;"], [0, "&RightVectorBar;"], [0, "&RightUpVectorBar;"], [0, "&RightDownVectorBar;"], [0, "&DownLeftVectorBar;"], [0, "&DownRightVectorBar;"], [0, "&LeftUpVectorBar;"], [0, "&LeftDownVectorBar;"], [0, "&LeftTeeVector;"], [0, "&RightTeeVector;"], [0, "&RightUpTeeVector;"], [0, "&RightDownTeeVector;"], [0, "&DownLeftTeeVector;"], [0, "&DownRightTeeVector;"], [0, "&LeftUpTeeVector;"], [0, "&LeftDownTeeVector;"], [0, "&lHar;"], [0, "&uHar;"], [0, "&rHar;"], [0, "&dHar;"], [0, "&luruhar;"], [0, "&ldrdhar;"], [0, "&ruluhar;"], [0, "&rdldhar;"], [0, "&lharul;"], [0, "&llhard;"], [0, "&rharul;"], [0, "&lrhard;"], [0, "&udhar;"], [0, "&duhar;"], [0, "&RoundImplies;"], [0, "&erarr;"], [0, "&simrarr;"], [0, "&larrsim;"], [0, "&rarrsim;"], [0, "&rarrap;"], [0, "&ltlarr;"], [1, "&gtrarr;"], [0, "&subrarr;"], [1, "&suplarr;"], [0, "&lfisht;"], [0, "&rfisht;"], [0, "&ufisht;"], [0, "&dfisht;"], [5, "&lopar;"], [0, "&ropar;"], [4, "&lbrke;"], [0, "&rbrke;"], [0, "&lbrkslu;"], [0, "&rbrksld;"], [0, "&lbrksld;"], [0, "&rbrkslu;"], [0, "&langd;"], [0, "&rangd;"], [0, "&lparlt;"], [0, "&rpargt;"], [0, "&gtlPar;"], [0, "&ltrPar;"], [3, "&vzigzag;"], [1, "&vangrt;"], [0, "&angrtvbd;"], [6, "&ange;"], [0, "&range;"], [0, "&dwangle;"], [0, "&uwangle;"], [0, "&angmsdaa;"], [0, "&angmsdab;"], [0, "&angmsdac;"], [0, "&angmsdad;"], [0, "&angmsdae;"], [0, "&angmsdaf;"], [0, "&angmsdag;"], [0, "&angmsdah;"], [0, "&bemptyv;"], [0, "&demptyv;"], [0, "&cemptyv;"], [0, "&raemptyv;"], [0, "&laemptyv;"], [0, "&ohbar;"], [0, "&omid;"], [0, "&opar;"], [1, "&operp;"], [1, "&olcross;"], [0, "&odsold;"], [1, "&olcir;"], [0, "&ofcir;"], [0, "&olt;"], [0, "&ogt;"], [0, "&cirscir;"], [0, "&cirE;"], [0, "&solb;"], [0, "&bsolb;"], [3, "&boxbox;"], [3, "&trisb;"], [0, "&rtriltri;"], [0, {
    v: "&LeftTriangleBar;",
    n: 824,
    o: "&NotLeftTriangleBar;"
}], [0, {
    v: "&RightTriangleBar;",
    n: 824,
    o: "&NotRightTriangleBar;"
}], [11, "&iinfin;"], [0, "&infintie;"], [0, "&nvinfin;"], [4, "&eparsl;"], [0, "&smeparsl;"], [0, "&eqvparsl;"], [5, "&blacklozenge;"], [8, "&RuleDelayed;"], [1, "&dsol;"], [9, "&bigodot;"], [0, "&bigoplus;"], [0, "&bigotimes;"], [1, "&biguplus;"], [1, "&bigsqcup;"], [5, "&iiiint;"], [0, "&fpartint;"], [2, "&cirfnint;"], [0, "&awint;"], [0, "&rppolint;"], [0, "&scpolint;"], [0, "&npolint;"], [0, "&pointint;"], [0, "&quatint;"], [0, "&intlarhk;"], [10, "&pluscir;"], [0, "&plusacir;"], [0, "&simplus;"], [0, "&plusdu;"], [0, "&plussim;"], [0, "&plustwo;"], [1, "&mcomma;"], [0, "&minusdu;"], [2, "&loplus;"], [0, "&roplus;"], [0, "&Cross;"], [0, "&timesd;"], [0, "&timesbar;"], [1, "&smashp;"], [0, "&lotimes;"], [0, "&rotimes;"], [0, "&otimesas;"], [0, "&Otimes;"], [0, "&odiv;"], [0, "&triplus;"], [0, "&triminus;"], [0, "&tritime;"], [0, "&intprod;"], [2, "&amalg;"], [0, "&capdot;"], [1, "&ncup;"], [0, "&ncap;"], [0, "&capand;"], [0, "&cupor;"], [0, "&cupcap;"], [0, "&capcup;"], [0, "&cupbrcap;"], [0, "&capbrcup;"], [0, "&cupcup;"], [0, "&capcap;"], [0, "&ccups;"], [0, "&ccaps;"], [2, "&ccupssm;"], [2, "&And;"], [0, "&Or;"], [0, "&andand;"], [0, "&oror;"], [0, "&orslope;"], [0, "&andslope;"], [1, "&andv;"], [0, "&orv;"], [0, "&andd;"], [0, "&ord;"], [1, "&wedbar;"], [6, "&sdote;"], [3, "&simdot;"], [2, {
    v: "&congdot;",
    n: 824,
    o: "&ncongdot;"
}], [0, "&easter;"], [0, "&apacir;"], [0, {
    v: "&apE;",
    n: 824,
    o: "&napE;"
}], [0, "&eplus;"], [0, "&pluse;"], [0, "&Esim;"], [0, "&Colone;"], [0, "&Equal;"], [1, "&ddotseq;"], [0, "&equivDD;"], [0, "&ltcir;"], [0, "&gtcir;"], [0, "&ltquest;"], [0, "&gtquest;"], [0, {
    v: "&leqslant;",
    n: 824,
    o: "&nleqslant;"
}], [0, {
    v: "&geqslant;",
    n: 824,
    o: "&ngeqslant;"
}], [0, "&lesdot;"], [0, "&gesdot;"], [0, "&lesdoto;"], [0, "&gesdoto;"], [0, "&lesdotor;"], [0, "&gesdotol;"], [0, "&lap;"], [0, "&gap;"], [0, "&lne;"], [0, "&gne;"], [0, "&lnap;"], [0, "&gnap;"], [0, "&lEg;"], [0, "&gEl;"], [0, "&lsime;"], [0, "&gsime;"], [0, "&lsimg;"], [0, "&gsiml;"], [0, "&lgE;"], [0, "&glE;"], [0, "&lesges;"], [0, "&gesles;"], [0, "&els;"], [0, "&egs;"], [0, "&elsdot;"], [0, "&egsdot;"], [0, "&el;"], [0, "&eg;"], [2, "&siml;"], [0, "&simg;"], [0, "&simlE;"], [0, "&simgE;"], [0, {
    v: "&LessLess;",
    n: 824,
    o: "&NotNestedLessLess;"
}], [0, {
    v: "&GreaterGreater;",
    n: 824,
    o: "&NotNestedGreaterGreater;"
}], [1, "&glj;"], [0, "&gla;"], [0, "&ltcc;"], [0, "&gtcc;"], [0, "&lescc;"], [0, "&gescc;"], [0, "&smt;"], [0, "&lat;"], [0, {
    v: "&smte;",
    n: 65024,
    o: "&smtes;"
}], [0, {
    v: "&late;",
    n: 65024,
    o: "&lates;"
}], [0, "&bumpE;"], [0, {
    v: "&PrecedesEqual;",
    n: 824,
    o: "&NotPrecedesEqual;"
}], [0, {
    v: "&sce;",
    n: 824,
    o: "&NotSucceedsEqual;"
}], [2, "&prE;"], [0, "&scE;"], [0, "&precneqq;"], [0, "&scnE;"], [0, "&prap;"], [0, "&scap;"], [0, "&precnapprox;"], [0, "&scnap;"], [0, "&Pr;"], [0, "&Sc;"], [0, "&subdot;"], [0, "&supdot;"], [0, "&subplus;"], [0, "&supplus;"], [0, "&submult;"], [0, "&supmult;"], [0, "&subedot;"], [0, "&supedot;"], [0, {
    v: "&subE;",
    n: 824,
    o: "&nsubE;"
}], [0, {
    v: "&supE;",
    n: 824,
    o: "&nsupE;"
}], [0, "&subsim;"], [0, "&supsim;"], [2, {
    v: "&subnE;",
    n: 65024,
    o: "&varsubsetneqq;"
}], [0, {
    v: "&supnE;",
    n: 65024,
    o: "&varsupsetneqq;"
}], [2, "&csub;"], [0, "&csup;"], [0, "&csube;"], [0, "&csupe;"], [0, "&subsup;"], [0, "&supsub;"], [0, "&subsub;"], [0, "&supsup;"], [0, "&suphsub;"], [0, "&supdsub;"], [0, "&forkv;"], [0, "&topfork;"], [0, "&mlcp;"], [8, "&Dashv;"], [1, "&Vdashl;"], [0, "&Barv;"], [0, "&vBar;"], [0, "&vBarv;"], [1, "&Vbar;"], [0, "&Not;"], [0, "&bNot;"], [0, "&rnmid;"], [0, "&cirmid;"], [0, "&midcir;"], [0, "&topcir;"], [0, "&nhpar;"], [0, "&parsim;"], [9, {
    v: "&parsl;",
    n: 8421,
    o: "&nparsl;"
}], [44343, {
    n: new Map(hs([[56476, "&Ascr;"], [1, "&Cscr;"], [0, "&Dscr;"], [2, "&Gscr;"], [2, "&Jscr;"], [0, "&Kscr;"], [2, "&Nscr;"], [0, "&Oscr;"], [0, "&Pscr;"], [0, "&Qscr;"], [1, "&Sscr;"], [0, "&Tscr;"], [0, "&Uscr;"], [0, "&Vscr;"], [0, "&Wscr;"], [0, "&Xscr;"], [0, "&Yscr;"], [0, "&Zscr;"], [0, "&ascr;"], [0, "&bscr;"], [0, "&cscr;"], [0, "&dscr;"], [1, "&fscr;"], [1, "&hscr;"], [0, "&iscr;"], [0, "&jscr;"], [0, "&kscr;"], [0, "&lscr;"], [0, "&mscr;"], [0, "&nscr;"], [1, "&pscr;"], [0, "&qscr;"], [0, "&rscr;"], [0, "&sscr;"], [0, "&tscr;"], [0, "&uscr;"], [0, "&vscr;"], [0, "&wscr;"], [0, "&xscr;"], [0, "&yscr;"], [0, "&zscr;"], [52, "&Afr;"], [0, "&Bfr;"], [1, "&Dfr;"], [0, "&Efr;"], [0, "&Ffr;"], [0, "&Gfr;"], [2, "&Jfr;"], [0, "&Kfr;"], [0, "&Lfr;"], [0, "&Mfr;"], [0, "&Nfr;"], [0, "&Ofr;"], [0, "&Pfr;"], [0, "&Qfr;"], [1, "&Sfr;"], [0, "&Tfr;"], [0, "&Ufr;"], [0, "&Vfr;"], [0, "&Wfr;"], [0, "&Xfr;"], [0, "&Yfr;"], [1, "&afr;"], [0, "&bfr;"], [0, "&cfr;"], [0, "&dfr;"], [0, "&efr;"], [0, "&ffr;"], [0, "&gfr;"], [0, "&hfr;"], [0, "&ifr;"], [0, "&jfr;"], [0, "&kfr;"], [0, "&lfr;"], [0, "&mfr;"], [0, "&nfr;"], [0, "&ofr;"], [0, "&pfr;"], [0, "&qfr;"], [0, "&rfr;"], [0, "&sfr;"], [0, "&tfr;"], [0, "&ufr;"], [0, "&vfr;"], [0, "&wfr;"], [0, "&xfr;"], [0, "&yfr;"], [0, "&zfr;"], [0, "&Aopf;"], [0, "&Bopf;"], [1, "&Dopf;"], [0, "&Eopf;"], [0, "&Fopf;"], [0, "&Gopf;"], [1, "&Iopf;"], [0, "&Jopf;"], [0, "&Kopf;"], [0, "&Lopf;"], [0, "&Mopf;"], [1, "&Oopf;"], [3, "&Sopf;"], [0, "&Topf;"], [0, "&Uopf;"], [0, "&Vopf;"], [0, "&Wopf;"], [0, "&Xopf;"], [0, "&Yopf;"], [1, "&aopf;"], [0, "&bopf;"], [0, "&copf;"], [0, "&dopf;"], [0, "&eopf;"], [0, "&fopf;"], [0, "&gopf;"], [0, "&hopf;"], [0, "&iopf;"], [0, "&jopf;"], [0, "&kopf;"], [0, "&lopf;"], [0, "&mopf;"], [0, "&nopf;"], [0, "&oopf;"], [0, "&popf;"], [0, "&qopf;"], [0, "&ropf;"], [0, "&sopf;"], [0, "&topf;"], [0, "&uopf;"], [0, "&vopf;"], [0, "&wopf;"], [0, "&xopf;"], [0, "&yopf;"], [0, "&zopf;"]]))
}], [8906, "&fflig;"], [0, "&filig;"], [0, "&fllig;"], [0, "&ffilig;"], [0, "&ffllig;"]]));
var Ks = {};
(function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.escapeText = e.escapeAttribute = e.escapeUTF8 = e.escape = e.encodeXML = e.getCodePoint = e.xmlReplacer = void 0,
    e.xmlReplacer = /["&'<>$\x80-\uFFFF]/g;
    var t = new Map([[34, "&quot;"], [38, "&amp;"], [39, "&apos;"], [60, "&lt;"], [62, "&gt;"]]);
    e.getCodePoint = String.prototype.codePointAt != null ? function(n, a) {
        return n.codePointAt(a)
    }
    : function(n, a) {
        return (n.charCodeAt(a) & 64512) === 55296 ? (n.charCodeAt(a) - 55296) * 1024 + n.charCodeAt(a + 1) - 56320 + 65536 : n.charCodeAt(a)
    }
    ;
    function r(n) {
        for (var a = "", s = 0, i; (i = e.xmlReplacer.exec(n)) !== null; ) {
            var c = i.index
              , o = n.charCodeAt(c)
              , l = t.get(o);
            l !== void 0 ? (a += n.substring(s, c) + l,
            s = c + 1) : (a += "".concat(n.substring(s, c), "&#x").concat((0,
            e.getCodePoint)(n, c).toString(16), ";"),
            s = e.xmlReplacer.lastIndex += +((o & 64512) === 55296))
        }
        return a + n.substr(s)
    }
    e.encodeXML = r,
    e.escape = r;
    function u(n, a) {
        return function(i) {
            for (var c, o = 0, l = ""; c = n.exec(i); )
                o !== c.index && (l += i.substring(o, c.index)),
                l += a.get(c[0].charCodeAt(0)),
                o = c.index + 1;
            return l + i.substring(o)
        }
    }
    e.escapeUTF8 = u(/[&<>'"]/g, t),
    e.escapeAttribute = u(/["&\u00A0]/g, new Map([[34, "&quot;"], [38, "&amp;"], [160, "&nbsp;"]])),
    e.escapeText = u(/[&<>\u00A0]/g, new Map([[38, "&amp;"], [60, "&lt;"], [62, "&gt;"], [160, "&nbsp;"]]))
}
)(Ks);
var lA = Y && Y.__importDefault || function(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
;
Object.defineProperty(Pu, "__esModule", {
    value: !0
});
Pu.encodeNonAsciiHTML = Pu.encodeHTML = void 0;
var fA = lA(Ol)
  , Nh = Ks
  , dA = /[\t\n!-,./:-@[-`\f{-}$\x80-\uFFFF]/g;
function pA(e) {
    return Rh(dA, e)
}
Pu.encodeHTML = pA;
function hA(e) {
    return Rh(Nh.xmlReplacer, e)
}
Pu.encodeNonAsciiHTML = hA;
function Rh(e, t) {
    for (var r = "", u = 0, n; (n = e.exec(t)) !== null; ) {
        var a = n.index;
        r += t.substring(u, a);
        var s = t.charCodeAt(a)
          , i = fA.default.get(s);
        if (typeof i == "object") {
            if (a + 1 < t.length) {
                var c = t.charCodeAt(a + 1)
                  , o = typeof i.n == "number" ? i.n === c ? i.o : void 0 : i.n.get(c);
                if (o !== void 0) {
                    r += o,
                    u = e.lastIndex += 1;
                    continue
                }
            }
            i = i.v
        }
        if (i !== void 0)
            r += i,
            u = a + 1;
        else {
            var l = (0,
            Nh.getCodePoint)(t, a);
            r += "&#x".concat(l.toString(16), ";"),
            u = e.lastIndex += +(l !== s)
        }
    }
    return r + t.substr(u)
}
(function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.decodeXMLStrict = e.decodeHTML5Strict = e.decodeHTML4Strict = e.decodeHTML5 = e.decodeHTML4 = e.decodeHTMLAttribute = e.decodeHTMLStrict = e.decodeHTML = e.decodeXML = e.DecodingMode = e.EntityDecoder = e.encodeHTML5 = e.encodeHTML4 = e.encodeNonAsciiHTML = e.encodeHTML = e.escapeText = e.escapeAttribute = e.escapeUTF8 = e.escape = e.encodeXML = e.encode = e.decodeStrict = e.decode = e.EncodingMode = e.EntityLevel = void 0;
    var t = gc, r = Pu, u = Ks, n;
    (function(p) {
        p[p.XML = 0] = "XML",
        p[p.HTML = 1] = "HTML"
    }
    )(n = e.EntityLevel || (e.EntityLevel = {}));
    var a;
    (function(p) {
        p[p.UTF8 = 0] = "UTF8",
        p[p.ASCII = 1] = "ASCII",
        p[p.Extensive = 2] = "Extensive",
        p[p.Attribute = 3] = "Attribute",
        p[p.Text = 4] = "Text"
    }
    )(a = e.EncodingMode || (e.EncodingMode = {}));
    function s(p, h) {
        h === void 0 && (h = n.XML);
        var d = typeof h == "number" ? h : h.level;
        if (d === n.HTML) {
            var m = typeof h == "object" ? h.mode : void 0;
            return (0,
            t.decodeHTML)(p, m)
        }
        return (0,
        t.decodeXML)(p)
    }
    e.decode = s;
    function i(p, h) {
        var d;
        h === void 0 && (h = n.XML);
        var m = typeof h == "number" ? {
            level: h
        } : h;
        return (d = m.mode) !== null && d !== void 0 || (m.mode = t.DecodingMode.Strict),
        s(p, m)
    }
    e.decodeStrict = i;
    function c(p, h) {
        h === void 0 && (h = n.XML);
        var d = typeof h == "number" ? {
            level: h
        } : h;
        return d.mode === a.UTF8 ? (0,
        u.escapeUTF8)(p) : d.mode === a.Attribute ? (0,
        u.escapeAttribute)(p) : d.mode === a.Text ? (0,
        u.escapeText)(p) : d.level === n.HTML ? d.mode === a.ASCII ? (0,
        r.encodeNonAsciiHTML)(p) : (0,
        r.encodeHTML)(p) : (0,
        u.encodeXML)(p)
    }
    e.encode = c;
    var o = Ks;
    Object.defineProperty(e, "encodeXML", {
        enumerable: !0,
        get: function() {
            return o.encodeXML
        }
    }),
    Object.defineProperty(e, "escape", {
        enumerable: !0,
        get: function() {
            return o.escape
        }
    }),
    Object.defineProperty(e, "escapeUTF8", {
        enumerable: !0,
        get: function() {
            return o.escapeUTF8
        }
    }),
    Object.defineProperty(e, "escapeAttribute", {
        enumerable: !0,
        get: function() {
            return o.escapeAttribute
        }
    }),
    Object.defineProperty(e, "escapeText", {
        enumerable: !0,
        get: function() {
            return o.escapeText
        }
    });
    var l = Pu;
    Object.defineProperty(e, "encodeHTML", {
        enumerable: !0,
        get: function() {
            return l.encodeHTML
        }
    }),
    Object.defineProperty(e, "encodeNonAsciiHTML", {
        enumerable: !0,
        get: function() {
            return l.encodeNonAsciiHTML
        }
    }),
    Object.defineProperty(e, "encodeHTML4", {
        enumerable: !0,
        get: function() {
            return l.encodeHTML
        }
    }),
    Object.defineProperty(e, "encodeHTML5", {
        enumerable: !0,
        get: function() {
            return l.encodeHTML
        }
    });
    var f = gc;
    Object.defineProperty(e, "EntityDecoder", {
        enumerable: !0,
        get: function() {
            return f.EntityDecoder
        }
    }),
    Object.defineProperty(e, "DecodingMode", {
        enumerable: !0,
        get: function() {
            return f.DecodingMode
        }
    }),
    Object.defineProperty(e, "decodeXML", {
        enumerable: !0,
        get: function() {
            return f.decodeXML
        }
    }),
    Object.defineProperty(e, "decodeHTML", {
        enumerable: !0,
        get: function() {
            return f.decodeHTML
        }
    }),
    Object.defineProperty(e, "decodeHTMLStrict", {
        enumerable: !0,
        get: function() {
            return f.decodeHTMLStrict
        }
    }),
    Object.defineProperty(e, "decodeHTMLAttribute", {
        enumerable: !0,
        get: function() {
            return f.decodeHTMLAttribute
        }
    }),
    Object.defineProperty(e, "decodeHTML4", {
        enumerable: !0,
        get: function() {
            return f.decodeHTML
        }
    }),
    Object.defineProperty(e, "decodeHTML5", {
        enumerable: !0,
        get: function() {
            return f.decodeHTML
        }
    }),
    Object.defineProperty(e, "decodeHTML4Strict", {
        enumerable: !0,
        get: function() {
            return f.decodeHTMLStrict
        }
    }),
    Object.defineProperty(e, "decodeHTML5Strict", {
        enumerable: !0,
        get: function() {
            return f.decodeHTMLStrict
        }
    }),
    Object.defineProperty(e, "decodeXMLStrict", {
        enumerable: !0,
        get: function() {
            return f.decodeXML
        }
    })
}
)(Lh);
var Dn = {};
Object.defineProperty(Dn, "__esModule", {
    value: !0
});
Dn.attributeNames = Dn.elementNames = void 0;
Dn.elementNames = new Map(["altGlyph", "altGlyphDef", "altGlyphItem", "animateColor", "animateMotion", "animateTransform", "clipPath", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "foreignObject", "glyphRef", "linearGradient", "radialGradient", "textPath"].map(function(e) {
    return [e.toLowerCase(), e]
}));
Dn.attributeNames = new Map(["definitionURL", "attributeName", "attributeType", "baseFrequency", "baseProfile", "calcMode", "clipPathUnits", "diffuseConstant", "edgeMode", "filterUnits", "glyphRef", "gradientTransform", "gradientUnits", "kernelMatrix", "kernelUnitLength", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "limitingConeAngle", "markerHeight", "markerUnits", "markerWidth", "maskContentUnits", "maskUnits", "numOctaves", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "refX", "refY", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "specularConstant", "specularExponent", "spreadMethod", "startOffset", "stdDeviation", "stitchTiles", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textLength", "viewBox", "viewTarget", "xChannelSelector", "yChannelSelector", "zoomAndPan"].map(function(e) {
    return [e.toLowerCase(), e]
}));
var Ju = Y && Y.__assign || function() {
    return Ju = Object.assign || function(e) {
        for (var t, r = 1, u = arguments.length; r < u; r++) {
            t = arguments[r];
            for (var n in t)
                Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
        }
        return e
    }
    ,
    Ju.apply(this, arguments)
}
  , mA = Y && Y.__createBinding || (Object.create ? function(e, t, r, u) {
    u === void 0 && (u = r);
    var n = Object.getOwnPropertyDescriptor(t, r);
    (!n || ("get"in n ? !t.__esModule : n.writable || n.configurable)) && (n = {
        enumerable: !0,
        get: function() {
            return t[r]
        }
    }),
    Object.defineProperty(e, u, n)
}
: function(e, t, r, u) {
    u === void 0 && (u = r),
    e[u] = t[r]
}
)
  , gA = Y && Y.__setModuleDefault || (Object.create ? function(e, t) {
    Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
    })
}
: function(e, t) {
    e.default = t
}
)
  , bA = Y && Y.__importStar || function(e) {
    if (e && e.__esModule)
        return e;
    var t = {};
    if (e != null)
        for (var r in e)
            r !== "default" && Object.prototype.hasOwnProperty.call(e, r) && mA(t, e, r);
    return gA(t, e),
    t
}
;
Object.defineProperty(Ga, "__esModule", {
    value: !0
});
Ga.render = void 0;
var mr = bA(Ha)
  , Ys = Lh
  , Ph = Dn
  , vA = new Set(["style", "script", "xmp", "iframe", "noembed", "noframes", "plaintext", "noscript"]);
function _A(e) {
    return e.replace(/"/g, "&quot;")
}
function yA(e, t) {
    var r;
    if (e) {
        var u = ((r = t.encodeEntities) !== null && r !== void 0 ? r : t.decodeEntities) === !1 ? _A : t.xmlMode || t.encodeEntities !== "utf8" ? Ys.encodeXML : Ys.escapeAttribute;
        return Object.keys(e).map(function(n) {
            var a, s, i = (a = e[n]) !== null && a !== void 0 ? a : "";
            return t.xmlMode === "foreign" && (n = (s = Ph.attributeNames.get(n)) !== null && s !== void 0 ? s : n),
            !t.emptyAttrs && !t.xmlMode && i === "" ? n : "".concat(n, '="').concat(u(i), '"')
        }).join(" ")
    }
}
var Cd = new Set(["area", "base", "basefont", "br", "col", "command", "embed", "frame", "hr", "img", "input", "isindex", "keygen", "link", "meta", "param", "source", "track", "wbr"]);
function Fi(e, t) {
    t === void 0 && (t = {});
    for (var r = ("length"in e) ? e : [e], u = "", n = 0; n < r.length; n++)
        u += EA(r[n], t);
    return u
}
Ga.render = Fi;
Ga.default = Fi;
function EA(e, t) {
    switch (e.type) {
    case mr.Root:
        return Fi(e.children, t);
    case mr.Doctype:
    case mr.Directive:
        return CA(e);
    case mr.Comment:
        return OA(e);
    case mr.CDATA:
        return TA(e);
    case mr.Script:
    case mr.Style:
    case mr.Tag:
        return wA(e, t);
    case mr.Text:
        return xA(e, t)
    }
}
var AA = new Set(["mi", "mo", "mn", "ms", "mtext", "annotation-xml", "foreignObject", "desc", "title"])
  , DA = new Set(["svg", "math"]);
function wA(e, t) {
    var r;
    t.xmlMode === "foreign" && (e.name = (r = Ph.elementNames.get(e.name)) !== null && r !== void 0 ? r : e.name,
    e.parent && AA.has(e.parent.name) && (t = Ju(Ju({}, t), {
        xmlMode: !1
    }))),
    !t.xmlMode && DA.has(e.name) && (t = Ju(Ju({}, t), {
        xmlMode: "foreign"
    }));
    var u = "<".concat(e.name)
      , n = yA(e.attribs, t);
    return n && (u += " ".concat(n)),
    e.children.length === 0 && (t.xmlMode ? t.selfClosingTags !== !1 : t.selfClosingTags && Cd.has(e.name)) ? (t.xmlMode || (u += " "),
    u += "/>") : (u += ">",
    e.children.length > 0 && (u += Fi(e.children, t)),
    (t.xmlMode || !Cd.has(e.name)) && (u += "</".concat(e.name, ">"))),
    u
}
function CA(e) {
    return "<".concat(e.data, ">")
}
function xA(e, t) {
    var r, u = e.data || "";
    return ((r = t.encodeEntities) !== null && r !== void 0 ? r : t.decodeEntities) !== !1 && !(!t.xmlMode && e.parent && vA.has(e.parent.name)) && (u = t.xmlMode || t.encodeEntities !== "utf8" ? (0,
    Ys.encodeXML)(u) : (0,
    Ys.escapeText)(u)),
    u
}
function TA(e) {
    return "<![CDATA[".concat(e.children[0].data, "]]>")
}
function OA(e) {
    return "<!--".concat(e.data, "-->")
}
var SA = Y && Y.__importDefault || function(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
;
Object.defineProperty(Rt, "__esModule", {
    value: !0
});
Rt.innerText = Rt.textContent = Rt.getText = Rt.getInnerHTML = Rt.getOuterHTML = void 0;
var sr = $u
  , LA = SA(Ga)
  , NA = Ha;
function Fh(e, t) {
    return (0,
    LA.default)(e, t)
}
Rt.getOuterHTML = Fh;
function RA(e, t) {
    return (0,
    sr.hasChildren)(e) ? e.children.map(function(r) {
        return Fh(r, t)
    }).join("") : ""
}
Rt.getInnerHTML = RA;
function ws(e) {
    return Array.isArray(e) ? e.map(ws).join("") : (0,
    sr.isTag)(e) ? e.name === "br" ? `
` : ws(e.children) : (0,
    sr.isCDATA)(e) ? ws(e.children) : (0,
    sr.isText)(e) ? e.data : ""
}
Rt.getText = ws;
function vc(e) {
    return Array.isArray(e) ? e.map(vc).join("") : (0,
    sr.hasChildren)(e) && !(0,
    sr.isComment)(e) ? vc(e.children) : (0,
    sr.isText)(e) ? e.data : ""
}
Rt.textContent = vc;
function _c(e) {
    return Array.isArray(e) ? e.map(_c).join("") : (0,
    sr.hasChildren)(e) && (e.type === NA.ElementType.Tag || (0,
    sr.isCDATA)(e)) ? _c(e.children) : (0,
    sr.isText)(e) ? e.data : ""
}
Rt.innerText = _c;
var tt = {};
Object.defineProperty(tt, "__esModule", {
    value: !0
});
tt.prevElementSibling = tt.nextElementSibling = tt.getName = tt.hasAttrib = tt.getAttributeValue = tt.getSiblings = tt.getParent = tt.getChildren = void 0;
var Sl = $u;
function Bh(e) {
    return (0,
    Sl.hasChildren)(e) ? e.children : []
}
tt.getChildren = Bh;
function kh(e) {
    return e.parent || null
}
tt.getParent = kh;
function PA(e) {
    var t, r, u = kh(e);
    if (u != null)
        return Bh(u);
    for (var n = [e], a = e.prev, s = e.next; a != null; )
        n.unshift(a),
        t = a,
        a = t.prev;
    for (; s != null; )
        n.push(s),
        r = s,
        s = r.next;
    return n
}
tt.getSiblings = PA;
function FA(e, t) {
    var r;
    return (r = e.attribs) === null || r === void 0 ? void 0 : r[t]
}
tt.getAttributeValue = FA;
function BA(e, t) {
    return e.attribs != null && Object.prototype.hasOwnProperty.call(e.attribs, t) && e.attribs[t] != null
}
tt.hasAttrib = BA;
function kA(e) {
    return e.name
}
tt.getName = kA;
function IA(e) {
    for (var t, r = e.next; r !== null && !(0,
    Sl.isTag)(r); )
        t = r,
        r = t.next;
    return r
}
tt.nextElementSibling = IA;
function $A(e) {
    for (var t, r = e.prev; r !== null && !(0,
    Sl.isTag)(r); )
        t = r,
        r = t.prev;
    return r
}
tt.prevElementSibling = $A;
var Et = {};
Object.defineProperty(Et, "__esModule", {
    value: !0
});
Et.prepend = Et.prependChild = Et.append = Et.appendChild = Et.replaceElement = Et.removeElement = void 0;
function Wa(e) {
    if (e.prev && (e.prev.next = e.next),
    e.next && (e.next.prev = e.prev),
    e.parent) {
        var t = e.parent.children
          , r = t.lastIndexOf(e);
        r >= 0 && t.splice(r, 1)
    }
    e.next = null,
    e.prev = null,
    e.parent = null
}
Et.removeElement = Wa;
function MA(e, t) {
    var r = t.prev = e.prev;
    r && (r.next = t);
    var u = t.next = e.next;
    u && (u.prev = t);
    var n = t.parent = e.parent;
    if (n) {
        var a = n.children;
        a[a.lastIndexOf(e)] = t,
        e.parent = null
    }
}
Et.replaceElement = MA;
function qA(e, t) {
    if (Wa(t),
    t.next = null,
    t.parent = e,
    e.children.push(t) > 1) {
        var r = e.children[e.children.length - 2];
        r.next = t,
        t.prev = r
    } else
        t.prev = null
}
Et.appendChild = qA;
function jA(e, t) {
    Wa(t);
    var r = e.parent
      , u = e.next;
    if (t.next = u,
    t.prev = e,
    e.next = t,
    t.parent = r,
    u) {
        if (u.prev = t,
        r) {
            var n = r.children;
            n.splice(n.lastIndexOf(u), 0, t)
        }
    } else
        r && r.children.push(t)
}
Et.append = jA;
function UA(e, t) {
    if (Wa(t),
    t.parent = e,
    t.prev = null,
    e.children.unshift(t) !== 1) {
        var r = e.children[1];
        r.prev = t,
        t.next = r
    } else
        t.next = null
}
Et.prependChild = UA;
function VA(e, t) {
    Wa(t);
    var r = e.parent;
    if (r) {
        var u = r.children;
        u.splice(u.indexOf(e), 0, t)
    }
    e.prev && (e.prev.next = t),
    t.parent = r,
    t.prev = e.prev,
    t.next = e,
    e.prev = t
}
Et.prepend = VA;
var mt = {};
Object.defineProperty(mt, "__esModule", {
    value: !0
});
mt.findAll = mt.existsOne = mt.findOne = mt.findOneChild = mt.find = mt.filter = void 0;
var Bi = $u;
function HA(e, t, r, u) {
    return r === void 0 && (r = !0),
    u === void 0 && (u = 1 / 0),
    Ih(e, Array.isArray(t) ? t : [t], r, u)
}
mt.filter = HA;
function Ih(e, t, r, u) {
    for (var n = [], a = [t], s = [0]; ; ) {
        if (s[0] >= a[0].length) {
            if (s.length === 1)
                return n;
            a.shift(),
            s.shift();
            continue
        }
        var i = a[0][s[0]++];
        if (e(i) && (n.push(i),
        --u <= 0))
            return n;
        r && (0,
        Bi.hasChildren)(i) && i.children.length > 0 && (s.unshift(0),
        a.unshift(i.children))
    }
}
mt.find = Ih;
function GA(e, t) {
    return t.find(e)
}
mt.findOneChild = GA;
function $h(e, t, r) {
    r === void 0 && (r = !0);
    for (var u = null, n = 0; n < t.length && !u; n++) {
        var a = t[n];
        if ((0,
        Bi.isTag)(a))
            e(a) ? u = a : r && a.children.length > 0 && (u = $h(e, a.children, !0));
        else
            continue
    }
    return u
}
mt.findOne = $h;
function Mh(e, t) {
    return t.some(function(r) {
        return (0,
        Bi.isTag)(r) && (e(r) || Mh(e, r.children))
    })
}
mt.existsOne = Mh;
function WA(e, t) {
    for (var r = [], u = [t], n = [0]; ; ) {
        if (n[0] >= u[0].length) {
            if (u.length === 1)
                return r;
            u.shift(),
            n.shift();
            continue
        }
        var a = u[0][n[0]++];
        (0,
        Bi.isTag)(a) && (e(a) && r.push(a),
        a.children.length > 0 && (n.unshift(0),
        u.unshift(a.children)))
    }
}
mt.findAll = WA;
var Pt = {};
Object.defineProperty(Pt, "__esModule", {
    value: !0
});
Pt.getElementsByTagType = Pt.getElementsByTagName = Pt.getElementById = Pt.getElements = Pt.testElement = void 0;
var Eu = $u
  , ki = mt
  , Js = {
    tag_name: function(e) {
        return typeof e == "function" ? function(t) {
            return (0,
            Eu.isTag)(t) && e(t.name)
        }
        : e === "*" ? Eu.isTag : function(t) {
            return (0,
            Eu.isTag)(t) && t.name === e
        }
    },
    tag_type: function(e) {
        return typeof e == "function" ? function(t) {
            return e(t.type)
        }
        : function(t) {
            return t.type === e
        }
    },
    tag_contains: function(e) {
        return typeof e == "function" ? function(t) {
            return (0,
            Eu.isText)(t) && e(t.data)
        }
        : function(t) {
            return (0,
            Eu.isText)(t) && t.data === e
        }
    }
};
function qh(e, t) {
    return typeof t == "function" ? function(r) {
        return (0,
        Eu.isTag)(r) && t(r.attribs[e])
    }
    : function(r) {
        return (0,
        Eu.isTag)(r) && r.attribs[e] === t
    }
}
function zA(e, t) {
    return function(r) {
        return e(r) || t(r)
    }
}
function jh(e) {
    var t = Object.keys(e).map(function(r) {
        var u = e[r];
        return Object.prototype.hasOwnProperty.call(Js, r) ? Js[r](u) : qh(r, u)
    });
    return t.length === 0 ? null : t.reduce(zA)
}
function KA(e, t) {
    var r = jh(e);
    return r ? r(t) : !0
}
Pt.testElement = KA;
function YA(e, t, r, u) {
    u === void 0 && (u = 1 / 0);
    var n = jh(e);
    return n ? (0,
    ki.filter)(n, t, r, u) : []
}
Pt.getElements = YA;
function JA(e, t, r) {
    return r === void 0 && (r = !0),
    Array.isArray(t) || (t = [t]),
    (0,
    ki.findOne)(qh("id", e), t, r)
}
Pt.getElementById = JA;
function XA(e, t, r, u) {
    return r === void 0 && (r = !0),
    u === void 0 && (u = 1 / 0),
    (0,
    ki.filter)(Js.tag_name(e), t, r, u)
}
Pt.getElementsByTagName = XA;
function ZA(e, t, r, u) {
    return r === void 0 && (r = !0),
    u === void 0 && (u = 1 / 0),
    (0,
    ki.filter)(Js.tag_type(e), t, r, u)
}
Pt.getElementsByTagType = ZA;
var Uh = {};
(function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.uniqueSort = e.compareDocumentPosition = e.DocumentPosition = e.removeSubsets = void 0;
    var t = $u;
    function r(s) {
        for (var i = s.length; --i >= 0; ) {
            var c = s[i];
            if (i > 0 && s.lastIndexOf(c, i - 1) >= 0) {
                s.splice(i, 1);
                continue
            }
            for (var o = c.parent; o; o = o.parent)
                if (s.includes(o)) {
                    s.splice(i, 1);
                    break
                }
        }
        return s
    }
    e.removeSubsets = r;
    var u;
    (function(s) {
        s[s.DISCONNECTED = 1] = "DISCONNECTED",
        s[s.PRECEDING = 2] = "PRECEDING",
        s[s.FOLLOWING = 4] = "FOLLOWING",
        s[s.CONTAINS = 8] = "CONTAINS",
        s[s.CONTAINED_BY = 16] = "CONTAINED_BY"
    }
    )(u = e.DocumentPosition || (e.DocumentPosition = {}));
    function n(s, i) {
        var c = []
          , o = [];
        if (s === i)
            return 0;
        for (var l = (0,
        t.hasChildren)(s) ? s : s.parent; l; )
            c.unshift(l),
            l = l.parent;
        for (l = (0,
        t.hasChildren)(i) ? i : i.parent; l; )
            o.unshift(l),
            l = l.parent;
        for (var f = Math.min(c.length, o.length), p = 0; p < f && c[p] === o[p]; )
            p++;
        if (p === 0)
            return u.DISCONNECTED;
        var h = c[p - 1]
          , d = h.children
          , m = c[p]
          , v = o[p];
        return d.indexOf(m) > d.indexOf(v) ? h === i ? u.FOLLOWING | u.CONTAINED_BY : u.FOLLOWING : h === s ? u.PRECEDING | u.CONTAINS : u.PRECEDING
    }
    e.compareDocumentPosition = n;
    function a(s) {
        return s = s.filter(function(i, c, o) {
            return !o.includes(i, c + 1)
        }),
        s.sort(function(i, c) {
            var o = n(i, c);
            return o & u.PRECEDING ? -1 : o & u.FOLLOWING ? 1 : 0
        }),
        s
    }
    e.uniqueSort = a
}
)(Uh);
var Ii = {};
Object.defineProperty(Ii, "__esModule", {
    value: !0
});
Ii.getFeed = void 0;
var QA = Rt
  , za = Pt;
function eD(e) {
    var t = Xs(aD, e);
    return t ? t.name === "feed" ? tD(t) : rD(t) : null
}
Ii.getFeed = eD;
function tD(e) {
    var t, r = e.children, u = {
        type: "atom",
        items: (0,
        za.getElementsByTagName)("entry", r).map(function(s) {
            var i, c = s.children, o = {
                media: Vh(c)
            };
            yt(o, "id", "id", c),
            yt(o, "title", "title", c);
            var l = (i = Xs("link", c)) === null || i === void 0 ? void 0 : i.attribs.href;
            l && (o.link = l);
            var f = zr("summary", c) || zr("content", c);
            f && (o.description = f);
            var p = zr("updated", c);
            return p && (o.pubDate = new Date(p)),
            o
        })
    };
    yt(u, "id", "id", r),
    yt(u, "title", "title", r);
    var n = (t = Xs("link", r)) === null || t === void 0 ? void 0 : t.attribs.href;
    n && (u.link = n),
    yt(u, "description", "subtitle", r);
    var a = zr("updated", r);
    return a && (u.updated = new Date(a)),
    yt(u, "author", "email", r, !0),
    u
}
function rD(e) {
    var t, r, u = (r = (t = Xs("channel", e.children)) === null || t === void 0 ? void 0 : t.children) !== null && r !== void 0 ? r : [], n = {
        type: e.name.substr(0, 3),
        id: "",
        items: (0,
        za.getElementsByTagName)("item", e.children).map(function(s) {
            var i = s.children
              , c = {
                media: Vh(i)
            };
            yt(c, "id", "guid", i),
            yt(c, "title", "title", i),
            yt(c, "link", "link", i),
            yt(c, "description", "description", i);
            var o = zr("pubDate", i) || zr("dc:date", i);
            return o && (c.pubDate = new Date(o)),
            c
        })
    };
    yt(n, "title", "title", u),
    yt(n, "link", "link", u),
    yt(n, "description", "description", u);
    var a = zr("lastBuildDate", u);
    return a && (n.updated = new Date(a)),
    yt(n, "author", "managingEditor", u, !0),
    n
}
var uD = ["url", "type", "lang"]
  , nD = ["fileSize", "bitrate", "framerate", "samplingrate", "channels", "duration", "height", "width"];
function Vh(e) {
    return (0,
    za.getElementsByTagName)("media:content", e).map(function(t) {
        for (var r = t.attribs, u = {
            medium: r.medium,
            isDefault: !!r.isDefault
        }, n = 0, a = uD; n < a.length; n++) {
            var s = a[n];
            r[s] && (u[s] = r[s])
        }
        for (var i = 0, c = nD; i < c.length; i++) {
            var s = c[i];
            r[s] && (u[s] = parseInt(r[s], 10))
        }
        return r.expression && (u.expression = r.expression),
        u
    })
}
function Xs(e, t) {
    return (0,
    za.getElementsByTagName)(e, t, !0, 1)[0]
}
function zr(e, t, r) {
    return r === void 0 && (r = !1),
    (0,
    QA.textContent)((0,
    za.getElementsByTagName)(e, t, r, 1)).trim()
}
function yt(e, t, r, u, n) {
    n === void 0 && (n = !1);
    var a = zr(r, u, n);
    a && (e[t] = a)
}
function aD(e) {
    return e === "rss" || e === "feed" || e === "rdf:RDF"
}
(function(e) {
    var t = Y && Y.__createBinding || (Object.create ? function(n, a, s, i) {
        i === void 0 && (i = s);
        var c = Object.getOwnPropertyDescriptor(a, s);
        (!c || ("get"in c ? !a.__esModule : c.writable || c.configurable)) && (c = {
            enumerable: !0,
            get: function() {
                return a[s]
            }
        }),
        Object.defineProperty(n, i, c)
    }
    : function(n, a, s, i) {
        i === void 0 && (i = s),
        n[i] = a[s]
    }
    )
      , r = Y && Y.__exportStar || function(n, a) {
        for (var s in n)
            s !== "default" && !Object.prototype.hasOwnProperty.call(a, s) && t(a, n, s)
    }
    ;
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.hasChildren = e.isDocument = e.isComment = e.isText = e.isCDATA = e.isTag = void 0,
    r(Rt, e),
    r(tt, e),
    r(Et, e),
    r(mt, e),
    r(Pt, e),
    r(Uh, e),
    r(Ii, e);
    var u = $u;
    Object.defineProperty(e, "isTag", {
        enumerable: !0,
        get: function() {
            return u.isTag
        }
    }),
    Object.defineProperty(e, "isCDATA", {
        enumerable: !0,
        get: function() {
            return u.isCDATA
        }
    }),
    Object.defineProperty(e, "isText", {
        enumerable: !0,
        get: function() {
            return u.isText
        }
    }),
    Object.defineProperty(e, "isComment", {
        enumerable: !0,
        get: function() {
            return u.isComment
        }
    }),
    Object.defineProperty(e, "isDocument", {
        enumerable: !0,
        get: function() {
            return u.isDocument
        }
    }),
    Object.defineProperty(e, "hasChildren", {
        enumerable: !0,
        get: function() {
            return u.hasChildren
        }
    })
}
)(bh);
var kn = {
    trueFunc: function() {
        return !0
    },
    falseFunc: function() {
        return !1
    }
}, Xr = {}, we;
(function(e) {
    e.Attribute = "attribute",
    e.Pseudo = "pseudo",
    e.PseudoElement = "pseudo-element",
    e.Tag = "tag",
    e.Universal = "universal",
    e.Adjacent = "adjacent",
    e.Child = "child",
    e.Descendant = "descendant",
    e.Parent = "parent",
    e.Sibling = "sibling",
    e.ColumnCombinator = "column-combinator"
}
)(we || (we = {}));
const sD = {
    Unknown: null,
    QuirksMode: "quirks",
    IgnoreCase: !0,
    CaseSensitive: !1
};
var qe;
(function(e) {
    e.Any = "any",
    e.Element = "element",
    e.End = "end",
    e.Equals = "equals",
    e.Exists = "exists",
    e.Hyphen = "hyphen",
    e.Not = "not",
    e.Start = "start"
}
)(qe || (qe = {}));
const xd = /^[^\\#]?(?:\\(?:[\da-f]{1,6}\s?|.)|[\w\-\u00b0-\uFFFF])+/
  , iD = /\\([\da-f]{1,6}\s?|(\s)|.)/gi
  , oD = new Map([[126, qe.Element], [94, qe.Start], [36, qe.End], [42, qe.Any], [33, qe.Not], [124, qe.Hyphen]])
  , cD = new Set(["has", "not", "matches", "is", "where", "host", "host-context"]);
function Hh(e) {
    switch (e.type) {
    case we.Adjacent:
    case we.Child:
    case we.Descendant:
    case we.Parent:
    case we.Sibling:
    case we.ColumnCombinator:
        return !0;
    default:
        return !1
    }
}
const lD = new Set(["contains", "icontains"]);
function fD(e, t, r) {
    const u = parseInt(t, 16) - 65536;
    return u !== u || r ? t : u < 0 ? String.fromCharCode(u + 65536) : String.fromCharCode(u >> 10 | 55296, u & 1023 | 56320)
}
function Hn(e) {
    return e.replace(iD, fD)
}
function _o(e) {
    return e === 39 || e === 34
}
function Td(e) {
    return e === 32 || e === 9 || e === 10 || e === 12 || e === 13
}
function dD(e) {
    const t = []
      , r = Gh(t, `${e}`, 0);
    if (r < e.length)
        throw new Error(`Unmatched selector: ${e.slice(r)}`);
    return t
}
function Gh(e, t, r) {
    let u = [];
    function n(p) {
        const h = t.slice(r + p).match(xd);
        if (!h)
            throw new Error(`Expected name, found ${t.slice(r)}`);
        const [d] = h;
        return r += p + d.length,
        Hn(d)
    }
    function a(p) {
        for (r += p; r < t.length && Td(t.charCodeAt(r)); )
            r++
    }
    function s() {
        r += 1;
        const p = r;
        let h = 1;
        for (; h > 0 && r < t.length; r++)
            t.charCodeAt(r) === 40 && !i(r) ? h++ : t.charCodeAt(r) === 41 && !i(r) && h--;
        if (h)
            throw new Error("Parenthesis not matched");
        return Hn(t.slice(p, r - 1))
    }
    function i(p) {
        let h = 0;
        for (; t.charCodeAt(--p) === 92; )
            h++;
        return (h & 1) === 1
    }
    function c() {
        if (u.length > 0 && Hh(u[u.length - 1]))
            throw new Error("Did not expect successive traversals.")
    }
    function o(p) {
        if (u.length > 0 && u[u.length - 1].type === we.Descendant) {
            u[u.length - 1].type = p;
            return
        }
        c(),
        u.push({
            type: p
        })
    }
    function l(p, h) {
        u.push({
            type: we.Attribute,
            name: p,
            action: h,
            value: n(1),
            namespace: null,
            ignoreCase: "quirks"
        })
    }
    function f() {
        if (u.length && u[u.length - 1].type === we.Descendant && u.pop(),
        u.length === 0)
            throw new Error("Empty sub-selector");
        e.push(u)
    }
    if (a(0),
    t.length === r)
        return r;
    e: for (; r < t.length; ) {
        const p = t.charCodeAt(r);
        switch (p) {
        case 32:
        case 9:
        case 10:
        case 12:
        case 13:
            {
                (u.length === 0 || u[0].type !== we.Descendant) && (c(),
                u.push({
                    type: we.Descendant
                })),
                a(1);
                break
            }
        case 62:
            {
                o(we.Child),
                a(1);
                break
            }
        case 60:
            {
                o(we.Parent),
                a(1);
                break
            }
        case 126:
            {
                o(we.Sibling),
                a(1);
                break
            }
        case 43:
            {
                o(we.Adjacent),
                a(1);
                break
            }
        case 46:
            {
                l("class", qe.Element);
                break
            }
        case 35:
            {
                l("id", qe.Equals);
                break
            }
        case 91:
            {
                a(1);
                let h, d = null;
                t.charCodeAt(r) === 124 ? h = n(1) : t.startsWith("*|", r) ? (d = "*",
                h = n(2)) : (h = n(0),
                t.charCodeAt(r) === 124 && t.charCodeAt(r + 1) !== 61 && (d = h,
                h = n(1))),
                a(0);
                let m = qe.Exists;
                const v = oD.get(t.charCodeAt(r));
                if (v) {
                    if (m = v,
                    t.charCodeAt(r + 1) !== 61)
                        throw new Error("Expected `=`");
                    a(2)
                } else
                    t.charCodeAt(r) === 61 && (m = qe.Equals,
                    a(1));
                let w = ""
                  , A = null;
                if (m !== "exists") {
                    if (_o(t.charCodeAt(r))) {
                        const y = t.charCodeAt(r);
                        let E = r + 1;
                        for (; E < t.length && (t.charCodeAt(E) !== y || i(E)); )
                            E += 1;
                        if (t.charCodeAt(E) !== y)
                            throw new Error("Attribute value didn't end");
                        w = Hn(t.slice(r + 1, E)),
                        r = E + 1
                    } else {
                        const y = r;
                        for (; r < t.length && (!Td(t.charCodeAt(r)) && t.charCodeAt(r) !== 93 || i(r)); )
                            r += 1;
                        w = Hn(t.slice(y, r))
                    }
                    a(0);
                    const b = t.charCodeAt(r) | 32;
                    b === 115 ? (A = !1,
                    a(1)) : b === 105 && (A = !0,
                    a(1))
                }
                if (t.charCodeAt(r) !== 93)
                    throw new Error("Attribute selector didn't terminate");
                r += 1;
                const g = {
                    type: we.Attribute,
                    name: h,
                    action: m,
                    value: w,
                    namespace: d,
                    ignoreCase: A
                };
                u.push(g);
                break
            }
        case 58:
            {
                if (t.charCodeAt(r + 1) === 58) {
                    u.push({
                        type: we.PseudoElement,
                        name: n(2).toLowerCase(),
                        data: t.charCodeAt(r) === 40 ? s() : null
                    });
                    continue
                }
                const h = n(1).toLowerCase();
                let d = null;
                if (t.charCodeAt(r) === 40)
                    if (cD.has(h)) {
                        if (_o(t.charCodeAt(r + 1)))
                            throw new Error(`Pseudo-selector ${h} cannot be quoted`);
                        if (d = [],
                        r = Gh(d, t, r + 1),
                        t.charCodeAt(r) !== 41)
                            throw new Error(`Missing closing parenthesis in :${h} (${t})`);
                        r += 1
                    } else {
                        if (d = s(),
                        lD.has(h)) {
                            const m = d.charCodeAt(0);
                            m === d.charCodeAt(d.length - 1) && _o(m) && (d = d.slice(1, -1))
                        }
                        d = Hn(d)
                    }
                u.push({
                    type: we.Pseudo,
                    name: h,
                    data: d
                });
                break
            }
        case 44:
            {
                f(),
                u = [],
                a(1);
                break
            }
        default:
            {
                if (t.startsWith("/*", r)) {
                    const m = t.indexOf("*/", r + 2);
                    if (m < 0)
                        throw new Error("Comment was not terminated");
                    r = m + 2,
                    u.length === 0 && a(0);
                    break
                }
                let h = null, d;
                if (p === 42)
                    r += 1,
                    d = "*";
                else if (p === 124) {
                    if (d = "",
                    t.charCodeAt(r + 1) === 124) {
                        o(we.ColumnCombinator),
                        a(2);
                        break
                    }
                } else if (xd.test(t.slice(r)))
                    d = n(0);
                else
                    break e;
                t.charCodeAt(r) === 124 && t.charCodeAt(r + 1) !== 124 && (h = d,
                t.charCodeAt(r + 1) === 42 ? (d = "*",
                r += 2) : d = n(1)),
                u.push(d === "*" ? {
                    type: we.Universal,
                    namespace: h
                } : {
                    type: we.Tag,
                    name: d,
                    namespace: h
                })
            }
        }
    }
    return f(),
    r
}
const Wh = ["\\", '"']
  , zh = [...Wh, "(", ")"]
  , pD = new Set(Wh.map(e => e.charCodeAt(0)))
  , Od = new Set(zh.map(e => e.charCodeAt(0)))
  , Xu = new Set([...zh, "~", "^", "$", "*", "+", "!", "|", ":", "[", "]", " ", "."].map(e => e.charCodeAt(0)));
function Kh(e) {
    return e.map(t => t.map(hD).join("")).join(", ")
}
function hD(e, t, r) {
    switch (e.type) {
    case we.Child:
        return t === 0 ? "> " : " > ";
    case we.Parent:
        return t === 0 ? "< " : " < ";
    case we.Sibling:
        return t === 0 ? "~ " : " ~ ";
    case we.Adjacent:
        return t === 0 ? "+ " : " + ";
    case we.Descendant:
        return " ";
    case we.ColumnCombinator:
        return t === 0 ? "|| " : " || ";
    case we.Universal:
        return e.namespace === "*" && t + 1 < r.length && "name"in r[t + 1] ? "" : `${Yh(e.namespace)}*`;
    case we.Tag:
        return Sd(e);
    case we.PseudoElement:
        return `::${Er(e.name, Xu)}${e.data === null ? "" : `(${Er(e.data, Od)})`}`;
    case we.Pseudo:
        return `:${Er(e.name, Xu)}${e.data === null ? "" : `(${typeof e.data == "string" ? Er(e.data, Od) : Kh(e.data)})`}`;
    case we.Attribute:
        {
            if (e.name === "id" && e.action === qe.Equals && e.ignoreCase === "quirks" && !e.namespace)
                return `#${Er(e.value, Xu)}`;
            if (e.name === "class" && e.action === qe.Element && e.ignoreCase === "quirks" && !e.namespace)
                return `.${Er(e.value, Xu)}`;
            const u = Sd(e);
            return e.action === qe.Exists ? `[${u}]` : `[${u}${mD(e.action)}="${Er(e.value, pD)}"${e.ignoreCase === null ? "" : e.ignoreCase ? " i" : " s"}]`
        }
    }
}
function mD(e) {
    switch (e) {
    case qe.Equals:
        return "";
    case qe.Element:
        return "~";
    case qe.Start:
        return "^";
    case qe.End:
        return "$";
    case qe.Any:
        return "*";
    case qe.Not:
        return "!";
    case qe.Hyphen:
        return "|";
    case qe.Exists:
        throw new Error("Shouldn't be here")
    }
}
function Sd(e) {
    return `${Yh(e.namespace)}${Er(e.name, Xu)}`
}
function Yh(e) {
    return e !== null ? `${e === "*" ? "*" : Er(e, Xu)}|` : ""
}
function Er(e, t) {
    let r = 0
      , u = "";
    for (let n = 0; n < e.length; n++)
        t.has(e.charCodeAt(n)) && (u += `${e.slice(r, n)}\\${e.charAt(n)}`,
        r = n + 1);
    return u.length > 0 ? u + e.slice(r) : e
}
const gD = Object.freeze(Object.defineProperty({
    __proto__: null,
    get AttributeAction() {
        return qe
    },
    IgnoreCaseMode: sD,
    get SelectorType() {
        return we
    },
    isTraversal: Hh,
    parse: dD,
    stringify: Kh
}, Symbol.toStringTag, {
    value: "Module"
}))
  , $i = F1(gD);
var In = {};
Object.defineProperty(In, "__esModule", {
    value: !0
});
In.isTraversal = void 0;
var St = $i
  , Jh = new Map([[St.SelectorType.Universal, 50], [St.SelectorType.Tag, 30], [St.SelectorType.Attribute, 1], [St.SelectorType.Pseudo, 0]]);
function bD(e) {
    return !Jh.has(e.type)
}
In.isTraversal = bD;
var vD = new Map([[St.AttributeAction.Exists, 10], [St.AttributeAction.Equals, 8], [St.AttributeAction.Not, 7], [St.AttributeAction.Start, 6], [St.AttributeAction.End, 6], [St.AttributeAction.Any, 5]]);
function _D(e) {
    for (var t = e.map(Xh), r = 1; r < e.length; r++) {
        var u = t[r];
        if (!(u < 0))
            for (var n = r - 1; n >= 0 && u < t[n]; n--) {
                var a = e[n + 1];
                e[n + 1] = e[n],
                e[n] = a,
                t[n + 1] = t[n],
                t[n] = u
            }
    }
}
In.default = _D;
function Xh(e) {
    var t, r, u = (t = Jh.get(e.type)) !== null && t !== void 0 ? t : -1;
    return e.type === St.SelectorType.Attribute ? (u = (r = vD.get(e.action)) !== null && r !== void 0 ? r : 4,
    e.action === St.AttributeAction.Equals && e.name === "id" && (u = 9),
    e.ignoreCase && (u >>= 1)) : e.type === St.SelectorType.Pseudo && (e.data ? e.name === "has" || e.name === "contains" ? u = 0 : Array.isArray(e.data) ? (u = Math.min.apply(Math, e.data.map(function(n) {
        return Math.min.apply(Math, n.map(Xh))
    })),
    u < 0 && (u = 0)) : u = 2 : u = 3),
    u
}
var Mi = {}
  , qi = {}
  , yD = Y && Y.__importDefault || function(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
;
Object.defineProperty(qi, "__esModule", {
    value: !0
});
qi.attributeRules = void 0;
var ms = yD(kn)
  , ED = /[-[\]{}()*+?.,\\^$|#\s]/g;
function Ld(e) {
    return e.replace(ED, "\\$&")
}
var AD = new Set(["accept", "accept-charset", "align", "alink", "axis", "bgcolor", "charset", "checked", "clear", "codetype", "color", "compact", "declare", "defer", "dir", "direction", "disabled", "enctype", "face", "frame", "hreflang", "http-equiv", "lang", "language", "link", "media", "method", "multiple", "nohref", "noresize", "noshade", "nowrap", "readonly", "rel", "rev", "rules", "scope", "scrolling", "selected", "shape", "target", "text", "type", "valign", "valuetype", "vlink"]);
function _u(e, t) {
    return typeof e.ignoreCase == "boolean" ? e.ignoreCase : e.ignoreCase === "quirks" ? !!t.quirksMode : !t.xmlMode && AD.has(e.name)
}
qi.attributeRules = {
    equals: function(e, t, r) {
        var u = r.adapter
          , n = t.name
          , a = t.value;
        return _u(t, r) ? (a = a.toLowerCase(),
        function(s) {
            var i = u.getAttributeValue(s, n);
            return i != null && i.length === a.length && i.toLowerCase() === a && e(s)
        }
        ) : function(s) {
            return u.getAttributeValue(s, n) === a && e(s)
        }
    },
    hyphen: function(e, t, r) {
        var u = r.adapter
          , n = t.name
          , a = t.value
          , s = a.length;
        return _u(t, r) ? (a = a.toLowerCase(),
        function(c) {
            var o = u.getAttributeValue(c, n);
            return o != null && (o.length === s || o.charAt(s) === "-") && o.substr(0, s).toLowerCase() === a && e(c)
        }
        ) : function(c) {
            var o = u.getAttributeValue(c, n);
            return o != null && (o.length === s || o.charAt(s) === "-") && o.substr(0, s) === a && e(c)
        }
    },
    element: function(e, t, r) {
        var u = r.adapter
          , n = t.name
          , a = t.value;
        if (/\s/.test(a))
            return ms.default.falseFunc;
        var s = new RegExp("(?:^|\\s)".concat(Ld(a), "(?:$|\\s)"),_u(t, r) ? "i" : "");
        return function(c) {
            var o = u.getAttributeValue(c, n);
            return o != null && o.length >= a.length && s.test(o) && e(c)
        }
    },
    exists: function(e, t, r) {
        var u = t.name
          , n = r.adapter;
        return function(a) {
            return n.hasAttrib(a, u) && e(a)
        }
    },
    start: function(e, t, r) {
        var u = r.adapter
          , n = t.name
          , a = t.value
          , s = a.length;
        return s === 0 ? ms.default.falseFunc : _u(t, r) ? (a = a.toLowerCase(),
        function(i) {
            var c = u.getAttributeValue(i, n);
            return c != null && c.length >= s && c.substr(0, s).toLowerCase() === a && e(i)
        }
        ) : function(i) {
            var c;
            return !!(!((c = u.getAttributeValue(i, n)) === null || c === void 0) && c.startsWith(a)) && e(i)
        }
    },
    end: function(e, t, r) {
        var u = r.adapter
          , n = t.name
          , a = t.value
          , s = -a.length;
        return s === 0 ? ms.default.falseFunc : _u(t, r) ? (a = a.toLowerCase(),
        function(i) {
            var c;
            return ((c = u.getAttributeValue(i, n)) === null || c === void 0 ? void 0 : c.substr(s).toLowerCase()) === a && e(i)
        }
        ) : function(i) {
            var c;
            return !!(!((c = u.getAttributeValue(i, n)) === null || c === void 0) && c.endsWith(a)) && e(i)
        }
    },
    any: function(e, t, r) {
        var u = r.adapter
          , n = t.name
          , a = t.value;
        if (a === "")
            return ms.default.falseFunc;
        if (_u(t, r)) {
            var s = new RegExp(Ld(a),"i");
            return function(c) {
                var o = u.getAttributeValue(c, n);
                return o != null && o.length >= a.length && s.test(o) && e(c)
            }
        }
        return function(i) {
            var c;
            return !!(!((c = u.getAttributeValue(i, n)) === null || c === void 0) && c.includes(a)) && e(i)
        }
    },
    not: function(e, t, r) {
        var u = r.adapter
          , n = t.name
          , a = t.value;
        return a === "" ? function(s) {
            return !!u.getAttributeValue(s, n) && e(s)
        }
        : _u(t, r) ? (a = a.toLowerCase(),
        function(s) {
            var i = u.getAttributeValue(s, n);
            return (i == null || i.length !== a.length || i.toLowerCase() !== a) && e(s)
        }
        ) : function(s) {
            return u.getAttributeValue(s, n) !== a && e(s)
        }
    }
};
var Ll = {}
  , Zh = {}
  , Qh = {}
  , ji = {};
Object.defineProperty(ji, "__esModule", {
    value: !0
});
ji.parse = void 0;
var DD = new Set([9, 10, 12, 13, 32])
  , Nd = "0".charCodeAt(0)
  , wD = "9".charCodeAt(0);
function CD(e) {
    if (e = e.trim().toLowerCase(),
    e === "even")
        return [2, 0];
    if (e === "odd")
        return [2, 1];
    var t = 0
      , r = 0
      , u = a()
      , n = s();
    if (t < e.length && e.charAt(t) === "n" && (t++,
    r = u * (n ?? 1),
    i(),
    t < e.length ? (u = a(),
    i(),
    n = s()) : u = n = 0),
    n === null || t < e.length)
        throw new Error("n-th rule couldn't be parsed ('".concat(e, "')"));
    return [r, u * n];
    function a() {
        return e.charAt(t) === "-" ? (t++,
        -1) : (e.charAt(t) === "+" && t++,
        1)
    }
    function s() {
        for (var c = t, o = 0; t < e.length && e.charCodeAt(t) >= Nd && e.charCodeAt(t) <= wD; )
            o = o * 10 + (e.charCodeAt(t) - Nd),
            t++;
        return t === c ? null : o
    }
    function i() {
        for (; t < e.length && DD.has(e.charCodeAt(t)); )
            t++
    }
}
ji.parse = CD;
var wn = {}
  , xD = Y && Y.__importDefault || function(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
;
Object.defineProperty(wn, "__esModule", {
    value: !0
});
wn.generate = wn.compile = void 0;
var Rd = xD(kn);
function TD(e) {
    var t = e[0]
      , r = e[1] - 1;
    if (r < 0 && t <= 0)
        return Rd.default.falseFunc;
    if (t === -1)
        return function(a) {
            return a <= r
        }
        ;
    if (t === 0)
        return function(a) {
            return a === r
        }
        ;
    if (t === 1)
        return r < 0 ? Rd.default.trueFunc : function(a) {
            return a >= r
        }
        ;
    var u = Math.abs(t)
      , n = (r % u + u) % u;
    return t > 1 ? function(a) {
        return a >= r && a % u === n
    }
    : function(a) {
        return a <= r && a % u === n
    }
}
wn.compile = TD;
function OD(e) {
    var t = e[0]
      , r = e[1] - 1
      , u = 0;
    if (t < 0) {
        var n = -t
          , a = (r % n + n) % n;
        return function() {
            var s = a + n * u++;
            return s > r ? null : s
        }
    }
    return t === 0 ? r < 0 ? function() {
        return null
    }
    : function() {
        return u++ === 0 ? r : null
    }
    : (r < 0 && (r += t * Math.ceil(-r / t)),
    function() {
        return t * u++ + r
    }
    )
}
wn.generate = OD;
(function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.sequence = e.generate = e.compile = e.parse = void 0;
    var t = ji;
    Object.defineProperty(e, "parse", {
        enumerable: !0,
        get: function() {
            return t.parse
        }
    });
    var r = wn;
    Object.defineProperty(e, "compile", {
        enumerable: !0,
        get: function() {
            return r.compile
        }
    }),
    Object.defineProperty(e, "generate", {
        enumerable: !0,
        get: function() {
            return r.generate
        }
    });
    function u(a) {
        return (0,
        r.compile)((0,
        t.parse)(a))
    }
    e.default = u;
    function n(a) {
        return (0,
        r.generate)((0,
        t.parse)(a))
    }
    e.sequence = n
}
)(Qh);
(function(e) {
    var t = Y && Y.__importDefault || function(s) {
        return s && s.__esModule ? s : {
            default: s
        }
    }
    ;
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.filters = void 0;
    var r = t(Qh)
      , u = t(kn);
    function n(s, i) {
        return function(c) {
            var o = i.getParent(c);
            return o != null && i.isTag(o) && s(c)
        }
    }
    e.filters = {
        contains: function(s, i, c) {
            var o = c.adapter;
            return function(f) {
                return s(f) && o.getText(f).includes(i)
            }
        },
        icontains: function(s, i, c) {
            var o = c.adapter
              , l = i.toLowerCase();
            return function(p) {
                return s(p) && o.getText(p).toLowerCase().includes(l)
            }
        },
        "nth-child": function(s, i, c) {
            var o = c.adapter
              , l = c.equals
              , f = (0,
            r.default)(i);
            return f === u.default.falseFunc ? u.default.falseFunc : f === u.default.trueFunc ? n(s, o) : function(h) {
                for (var d = o.getSiblings(h), m = 0, v = 0; v < d.length && !l(h, d[v]); v++)
                    o.isTag(d[v]) && m++;
                return f(m) && s(h)
            }
        },
        "nth-last-child": function(s, i, c) {
            var o = c.adapter
              , l = c.equals
              , f = (0,
            r.default)(i);
            return f === u.default.falseFunc ? u.default.falseFunc : f === u.default.trueFunc ? n(s, o) : function(h) {
                for (var d = o.getSiblings(h), m = 0, v = d.length - 1; v >= 0 && !l(h, d[v]); v--)
                    o.isTag(d[v]) && m++;
                return f(m) && s(h)
            }
        },
        "nth-of-type": function(s, i, c) {
            var o = c.adapter
              , l = c.equals
              , f = (0,
            r.default)(i);
            return f === u.default.falseFunc ? u.default.falseFunc : f === u.default.trueFunc ? n(s, o) : function(h) {
                for (var d = o.getSiblings(h), m = 0, v = 0; v < d.length; v++) {
                    var w = d[v];
                    if (l(h, w))
                        break;
                    o.isTag(w) && o.getName(w) === o.getName(h) && m++
                }
                return f(m) && s(h)
            }
        },
        "nth-last-of-type": function(s, i, c) {
            var o = c.adapter
              , l = c.equals
              , f = (0,
            r.default)(i);
            return f === u.default.falseFunc ? u.default.falseFunc : f === u.default.trueFunc ? n(s, o) : function(h) {
                for (var d = o.getSiblings(h), m = 0, v = d.length - 1; v >= 0; v--) {
                    var w = d[v];
                    if (l(h, w))
                        break;
                    o.isTag(w) && o.getName(w) === o.getName(h) && m++
                }
                return f(m) && s(h)
            }
        },
        root: function(s, i, c) {
            var o = c.adapter;
            return function(l) {
                var f = o.getParent(l);
                return (f == null || !o.isTag(f)) && s(l)
            }
        },
        scope: function(s, i, c, o) {
            var l = c.equals;
            return !o || o.length === 0 ? e.filters.root(s, i, c) : o.length === 1 ? function(f) {
                return l(o[0], f) && s(f)
            }
            : function(f) {
                return o.includes(f) && s(f)
            }
        },
        hover: a("isHovered"),
        visited: a("isVisited"),
        active: a("isActive")
    };
    function a(s) {
        return function(c, o, l) {
            var f = l.adapter
              , p = f[s];
            return typeof p != "function" ? u.default.falseFunc : function(d) {
                return p(d) && c(d)
            }
        }
    }
}
)(Zh);
var Cn = {};
Object.defineProperty(Cn, "__esModule", {
    value: !0
});
Cn.verifyPseudoArgs = Cn.pseudos = void 0;
Cn.pseudos = {
    empty: function(e, t) {
        var r = t.adapter;
        return !r.getChildren(e).some(function(u) {
            return r.isTag(u) || r.getText(u) !== ""
        })
    },
    "first-child": function(e, t) {
        var r = t.adapter
          , u = t.equals;
        if (r.prevElementSibling)
            return r.prevElementSibling(e) == null;
        var n = r.getSiblings(e).find(function(a) {
            return r.isTag(a)
        });
        return n != null && u(e, n)
    },
    "last-child": function(e, t) {
        for (var r = t.adapter, u = t.equals, n = r.getSiblings(e), a = n.length - 1; a >= 0; a--) {
            if (u(e, n[a]))
                return !0;
            if (r.isTag(n[a]))
                break
        }
        return !1
    },
    "first-of-type": function(e, t) {
        for (var r = t.adapter, u = t.equals, n = r.getSiblings(e), a = r.getName(e), s = 0; s < n.length; s++) {
            var i = n[s];
            if (u(e, i))
                return !0;
            if (r.isTag(i) && r.getName(i) === a)
                break
        }
        return !1
    },
    "last-of-type": function(e, t) {
        for (var r = t.adapter, u = t.equals, n = r.getSiblings(e), a = r.getName(e), s = n.length - 1; s >= 0; s--) {
            var i = n[s];
            if (u(e, i))
                return !0;
            if (r.isTag(i) && r.getName(i) === a)
                break
        }
        return !1
    },
    "only-of-type": function(e, t) {
        var r = t.adapter
          , u = t.equals
          , n = r.getName(e);
        return r.getSiblings(e).every(function(a) {
            return u(e, a) || !r.isTag(a) || r.getName(a) !== n
        })
    },
    "only-child": function(e, t) {
        var r = t.adapter
          , u = t.equals;
        return r.getSiblings(e).every(function(n) {
            return u(e, n) || !r.isTag(n)
        })
    }
};
function SD(e, t, r, u) {
    if (r === null) {
        if (e.length > u)
            throw new Error("Pseudo-class :".concat(t, " requires an argument"))
    } else if (e.length === u)
        throw new Error("Pseudo-class :".concat(t, " doesn't have any arguments"))
}
Cn.verifyPseudoArgs = SD;
var Ui = {};
Object.defineProperty(Ui, "__esModule", {
    value: !0
});
Ui.aliases = void 0;
Ui.aliases = {
    "any-link": ":is(a, area, link)[href]",
    link: ":any-link:not(:visited)",
    disabled: `:is(
        :is(button, input, select, textarea, optgroup, option)[disabled],
        optgroup[disabled] > option,
        fieldset[disabled]:not(fieldset[disabled] legend:first-of-type *)
    )`,
    enabled: ":not(:disabled)",
    checked: ":is(:is(input[type=radio], input[type=checkbox])[checked], option:selected)",
    required: ":is(input, select, textarea)[required]",
    optional: ":is(input, select, textarea):not([required])",
    selected: "option:is([selected], select:not([multiple]):not(:has(> option[selected])) > :first-of-type)",
    checkbox: "[type=checkbox]",
    file: "[type=file]",
    password: "[type=password]",
    radio: "[type=radio]",
    reset: "[type=reset]",
    image: "[type=image]",
    submit: "[type=submit]",
    parent: ":not(:empty)",
    header: ":is(h1, h2, h3, h4, h5, h6)",
    button: ":is(button, input[type=button])",
    input: ":is(input, textarea, select, button)",
    text: "input:is(:not([type!='']), [type=text])"
};
var Vi = {};
(function(e) {
    var t = Y && Y.__spreadArray || function(o, l, f) {
        if (f || arguments.length === 2)
            for (var p = 0, h = l.length, d; p < h; p++)
                (d || !(p in l)) && (d || (d = Array.prototype.slice.call(l, 0, p)),
                d[p] = l[p]);
        return o.concat(d || Array.prototype.slice.call(l))
    }
      , r = Y && Y.__importDefault || function(o) {
        return o && o.__esModule ? o : {
            default: o
        }
    }
    ;
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.subselects = e.getNextSiblings = e.ensureIsTag = e.PLACEHOLDER_ELEMENT = void 0;
    var u = r(kn)
      , n = In;
    e.PLACEHOLDER_ELEMENT = {};
    function a(o, l) {
        return o === u.default.falseFunc ? u.default.falseFunc : function(f) {
            return l.isTag(f) && o(f)
        }
    }
    e.ensureIsTag = a;
    function s(o, l) {
        var f = l.getSiblings(o);
        if (f.length <= 1)
            return [];
        var p = f.indexOf(o);
        return p < 0 || p === f.length - 1 ? [] : f.slice(p + 1).filter(l.isTag)
    }
    e.getNextSiblings = s;
    function i(o) {
        return {
            xmlMode: !!o.xmlMode,
            lowerCaseAttributeNames: !!o.lowerCaseAttributeNames,
            lowerCaseTags: !!o.lowerCaseTags,
            quirksMode: !!o.quirksMode,
            cacheResults: !!o.cacheResults,
            pseudos: o.pseudos,
            adapter: o.adapter,
            equals: o.equals
        }
    }
    var c = function(o, l, f, p, h) {
        var d = h(l, i(f), p);
        return d === u.default.trueFunc ? o : d === u.default.falseFunc ? u.default.falseFunc : function(m) {
            return d(m) && o(m)
        }
    };
    e.subselects = {
        is: c,
        matches: c,
        where: c,
        not: function(o, l, f, p, h) {
            var d = h(l, i(f), p);
            return d === u.default.falseFunc ? o : d === u.default.trueFunc ? u.default.falseFunc : function(m) {
                return !d(m) && o(m)
            }
        },
        has: function(o, l, f, p, h) {
            var d = f.adapter
              , m = i(f);
            m.relativeSelector = !0;
            var v = l.some(function(y) {
                return y.some(n.isTraversal)
            }) ? [e.PLACEHOLDER_ELEMENT] : void 0
              , w = h(l, m, v);
            if (w === u.default.falseFunc)
                return u.default.falseFunc;
            var A = a(w, d);
            if (v && w !== u.default.trueFunc) {
                var g = w.shouldTestNextSiblings
                  , b = g === void 0 ? !1 : g;
                return function(y) {
                    if (!o(y))
                        return !1;
                    v[0] = y;
                    var E = d.getChildren(y)
                      , x = b ? t(t([], E, !0), s(y, d), !0) : E;
                    return d.existsOne(A, x)
                }
            }
            return function(y) {
                return o(y) && d.existsOne(A, d.getChildren(y))
            }
        }
    }
}
)(Vi);
(function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.compilePseudoSelector = e.aliases = e.pseudos = e.filters = void 0;
    var t = $i
      , r = Zh;
    Object.defineProperty(e, "filters", {
        enumerable: !0,
        get: function() {
            return r.filters
        }
    });
    var u = Cn;
    Object.defineProperty(e, "pseudos", {
        enumerable: !0,
        get: function() {
            return u.pseudos
        }
    });
    var n = Ui;
    Object.defineProperty(e, "aliases", {
        enumerable: !0,
        get: function() {
            return n.aliases
        }
    });
    var a = Vi;
    function s(i, c, o, l, f) {
        var p, h = c.name, d = c.data;
        if (Array.isArray(d)) {
            if (!(h in a.subselects))
                throw new Error("Unknown pseudo-class :".concat(h, "(").concat(d, ")"));
            return a.subselects[h](i, d, o, l, f)
        }
        var m = (p = o.pseudos) === null || p === void 0 ? void 0 : p[h]
          , v = typeof m == "string" ? m : n.aliases[h];
        if (typeof v == "string") {
            if (d != null)
                throw new Error("Pseudo ".concat(h, " doesn't have any arguments"));
            var w = (0,
            t.parse)(v);
            return a.subselects.is(i, w, o, l, f)
        }
        if (typeof m == "function")
            return (0,
            u.verifyPseudoArgs)(m, h, d, 1),
            function(g) {
                return m(g, d) && i(g)
            }
            ;
        if (h in r.filters)
            return r.filters[h](i, d, o, l);
        if (h in u.pseudos) {
            var A = u.pseudos[h];
            return (0,
            u.verifyPseudoArgs)(A, h, d, 2),
            function(g) {
                return A(g, o, d) && i(g)
            }
        }
        throw new Error("Unknown pseudo-class :".concat(h))
    }
    e.compilePseudoSelector = s
}
)(Ll);
Object.defineProperty(Mi, "__esModule", {
    value: !0
});
Mi.compileGeneralSelector = void 0;
var LD = qi
  , ND = Ll
  , Vt = $i;
function yo(e, t) {
    var r = t.getParent(e);
    return r && t.isTag(r) ? r : null
}
function RD(e, t, r, u, n) {
    var a = r.adapter
      , s = r.equals;
    switch (t.type) {
    case Vt.SelectorType.PseudoElement:
        throw new Error("Pseudo-elements are not supported by css-select");
    case Vt.SelectorType.ColumnCombinator:
        throw new Error("Column combinators are not yet supported by css-select");
    case Vt.SelectorType.Attribute:
        {
            if (t.namespace != null)
                throw new Error("Namespaced attributes are not yet supported by css-select");
            return (!r.xmlMode || r.lowerCaseAttributeNames) && (t.name = t.name.toLowerCase()),
            LD.attributeRules[t.action](e, t, r)
        }
    case Vt.SelectorType.Pseudo:
        return (0,
        ND.compilePseudoSelector)(e, t, r, u, n);
    case Vt.SelectorType.Tag:
        {
            if (t.namespace != null)
                throw new Error("Namespaced tag names are not yet supported by css-select");
            var i = t.name;
            return (!r.xmlMode || r.lowerCaseTags) && (i = i.toLowerCase()),
            function(l) {
                return a.getName(l) === i && e(l)
            }
        }
    case Vt.SelectorType.Descendant:
        {
            if (r.cacheResults === !1 || typeof WeakSet > "u")
                return function(l) {
                    for (var f = l; f = yo(f, a); )
                        if (e(f))
                            return !0;
                    return !1
                }
                ;
            var c = new WeakSet;
            return function(l) {
                for (var f = l; f = yo(f, a); )
                    if (!c.has(f)) {
                        if (a.isTag(f) && e(f))
                            return !0;
                        c.add(f)
                    }
                return !1
            }
        }
    case "_flexibleDescendant":
        return function(l) {
            var f = l;
            do
                if (e(f))
                    return !0;
            while (f = yo(f, a));
            return !1
        }
        ;
    case Vt.SelectorType.Parent:
        return function(l) {
            return a.getChildren(l).some(function(f) {
                return a.isTag(f) && e(f)
            })
        }
        ;
    case Vt.SelectorType.Child:
        return function(l) {
            var f = a.getParent(l);
            return f != null && a.isTag(f) && e(f)
        }
        ;
    case Vt.SelectorType.Sibling:
        return function(l) {
            for (var f = a.getSiblings(l), p = 0; p < f.length; p++) {
                var h = f[p];
                if (s(l, h))
                    break;
                if (a.isTag(h) && e(h))
                    return !0
            }
            return !1
        }
        ;
    case Vt.SelectorType.Adjacent:
        return a.prevElementSibling ? function(l) {
            var f = a.prevElementSibling(l);
            return f != null && e(f)
        }
        : function(l) {
            for (var f = a.getSiblings(l), p, h = 0; h < f.length; h++) {
                var d = f[h];
                if (s(l, d))
                    break;
                a.isTag(d) && (p = d)
            }
            return !!p && e(p)
        }
        ;
    case Vt.SelectorType.Universal:
        {
            if (t.namespace != null && t.namespace !== "*")
                throw new Error("Namespaced universal selectors are not yet supported by css-select");
            return e
        }
    }
}
Mi.compileGeneralSelector = RD;
var PD = Y && Y.__createBinding || (Object.create ? function(e, t, r, u) {
    u === void 0 && (u = r);
    var n = Object.getOwnPropertyDescriptor(t, r);
    (!n || ("get"in n ? !t.__esModule : n.writable || n.configurable)) && (n = {
        enumerable: !0,
        get: function() {
            return t[r]
        }
    }),
    Object.defineProperty(e, u, n)
}
: function(e, t, r, u) {
    u === void 0 && (u = r),
    e[u] = t[r]
}
)
  , FD = Y && Y.__setModuleDefault || (Object.create ? function(e, t) {
    Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
    })
}
: function(e, t) {
    e.default = t
}
)
  , BD = Y && Y.__importStar || function(e) {
    if (e && e.__esModule)
        return e;
    var t = {};
    if (e != null)
        for (var r in e)
            r !== "default" && Object.prototype.hasOwnProperty.call(e, r) && PD(t, e, r);
    return FD(t, e),
    t
}
  , kD = Y && Y.__importDefault || function(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
;
Object.defineProperty(Xr, "__esModule", {
    value: !0
});
Xr.compileToken = Xr.compileUnsafe = Xr.compile = void 0;
var wr = $i
  , Kr = kD(kn)
  , yc = BD(In)
  , ID = Mi
  , em = Vi;
function $D(e, t, r) {
    var u = tm(e, t, r);
    return (0,
    em.ensureIsTag)(u, t.adapter)
}
Xr.compile = $D;
function tm(e, t, r) {
    var u = typeof e == "string" ? (0,
    wr.parse)(e) : e;
    return Nl(u, t, r)
}
Xr.compileUnsafe = tm;
function rm(e) {
    return e.type === wr.SelectorType.Pseudo && (e.name === "scope" || Array.isArray(e.data) && e.data.some(function(t) {
        return t.some(rm)
    }))
}
var MD = {
    type: wr.SelectorType.Descendant
}
  , qD = {
    type: "_flexibleDescendant"
}
  , jD = {
    type: wr.SelectorType.Pseudo,
    name: "scope",
    data: null
};
function UD(e, t, r) {
    for (var u = t.adapter, n = !!(r != null && r.every(function(c) {
        var o = u.isTag(c) && u.getParent(c);
        return c === em.PLACEHOLDER_ELEMENT || o && u.isTag(o)
    })), a = 0, s = e; a < s.length; a++) {
        var i = s[a];
        if (!(i.length > 0 && (0,
        yc.isTraversal)(i[0]) && i[0].type !== wr.SelectorType.Descendant))
            if (n && !i.some(rm))
                i.unshift(MD);
            else
                continue;
        i.unshift(jD)
    }
}
function Nl(e, t, r) {
    var u;
    e.forEach(yc.default),
    r = (u = t.context) !== null && u !== void 0 ? u : r;
    var n = Array.isArray(r)
      , a = r && (Array.isArray(r) ? r : [r]);
    if (t.relativeSelector !== !1)
        UD(e, t, a);
    else if (e.some(function(c) {
        return c.length > 0 && (0,
        yc.isTraversal)(c[0])
    }))
        throw new Error("Relative selectors are not allowed when the `relativeSelector` option is disabled");
    var s = !1
      , i = e.map(function(c) {
        if (c.length >= 2) {
            var o = c[0]
              , l = c[1];
            o.type !== wr.SelectorType.Pseudo || o.name !== "scope" || (n && l.type === wr.SelectorType.Descendant ? c[1] = qD : (l.type === wr.SelectorType.Adjacent || l.type === wr.SelectorType.Sibling) && (s = !0))
        }
        return VD(c, t, a)
    }).reduce(HD, Kr.default.falseFunc);
    return i.shouldTestNextSiblings = s,
    i
}
Xr.compileToken = Nl;
function VD(e, t, r) {
    var u;
    return e.reduce(function(n, a) {
        return n === Kr.default.falseFunc ? Kr.default.falseFunc : (0,
        ID.compileGeneralSelector)(n, a, t, r, Nl)
    }, (u = t.rootFunc) !== null && u !== void 0 ? u : Kr.default.trueFunc)
}
function HD(e, t) {
    return t === Kr.default.falseFunc || e === Kr.default.trueFunc ? e : e === Kr.default.falseFunc || t === Kr.default.trueFunc ? t : function(u) {
        return e(u) || t(u)
    }
}
(function(e) {
    var t = Y && Y.__createBinding || (Object.create ? function(A, g, b, y) {
        y === void 0 && (y = b);
        var E = Object.getOwnPropertyDescriptor(g, b);
        (!E || ("get"in E ? !g.__esModule : E.writable || E.configurable)) && (E = {
            enumerable: !0,
            get: function() {
                return g[b]
            }
        }),
        Object.defineProperty(A, y, E)
    }
    : function(A, g, b, y) {
        y === void 0 && (y = b),
        A[y] = g[b]
    }
    )
      , r = Y && Y.__setModuleDefault || (Object.create ? function(A, g) {
        Object.defineProperty(A, "default", {
            enumerable: !0,
            value: g
        })
    }
    : function(A, g) {
        A.default = g
    }
    )
      , u = Y && Y.__importStar || function(A) {
        if (A && A.__esModule)
            return A;
        var g = {};
        if (A != null)
            for (var b in A)
                b !== "default" && Object.prototype.hasOwnProperty.call(A, b) && t(g, A, b);
        return r(g, A),
        g
    }
      , n = Y && Y.__importDefault || function(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    ;
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.aliases = e.pseudos = e.filters = e.is = e.selectOne = e.selectAll = e.prepareContext = e._compileToken = e._compileUnsafe = e.compile = void 0;
    var a = u(bh)
      , s = n(kn)
      , i = Xr
      , c = Vi
      , o = function(A, g) {
        return A === g
    }
      , l = {
        adapter: a,
        equals: o
    };
    function f(A) {
        var g, b, y, E, x = A ?? l;
        return (g = x.adapter) !== null && g !== void 0 || (x.adapter = a),
        (b = x.equals) !== null && b !== void 0 || (x.equals = (E = (y = x.adapter) === null || y === void 0 ? void 0 : y.equals) !== null && E !== void 0 ? E : o),
        x
    }
    function p(A) {
        return function(b, y, E) {
            var x = f(y);
            return A(b, x, E)
        }
    }
    e.compile = p(i.compile),
    e._compileUnsafe = p(i.compileUnsafe),
    e._compileToken = p(i.compileToken);
    function h(A) {
        return function(b, y, E) {
            var x = f(E);
            typeof b != "function" && (b = (0,
            i.compileUnsafe)(b, x, y));
            var L = d(y, x.adapter, b.shouldTestNextSiblings);
            return A(b, L, x)
        }
    }
    function d(A, g, b) {
        return b === void 0 && (b = !1),
        b && (A = m(A, g)),
        Array.isArray(A) ? g.removeSubsets(A) : g.getChildren(A)
    }
    e.prepareContext = d;
    function m(A, g) {
        for (var b = Array.isArray(A) ? A.slice(0) : [A], y = b.length, E = 0; E < y; E++) {
            var x = (0,
            c.getNextSiblings)(b[E], g);
            b.push.apply(b, x)
        }
        return b
    }
    e.selectAll = h(function(A, g, b) {
        return A === s.default.falseFunc || !g || g.length === 0 ? [] : b.adapter.findAll(A, g)
    }),
    e.selectOne = h(function(A, g, b) {
        return A === s.default.falseFunc || !g || g.length === 0 ? null : b.adapter.findOne(A, g)
    });
    function v(A, g, b) {
        var y = f(b);
        return (typeof g == "function" ? g : (0,
        i.compile)(g, y))(A)
    }
    e.is = v,
    e.default = e.selectAll;
    var w = Ll;
    Object.defineProperty(e, "filters", {
        enumerable: !0,
        get: function() {
            return w.filters
        }
    }),
    Object.defineProperty(e, "pseudos", {
        enumerable: !0,
        get: function() {
            return w.pseudos
        }
    }),
    Object.defineProperty(e, "aliases", {
        enumerable: !0,
        get: function() {
            return w.aliases
        }
    })
}
)(gh);
var Rl = {};
Object.defineProperty(Rl, "__esModule", {
    value: !0
});
function GD(e) {
    return e[e.length - 1]
}
Rl.default = GD;
var Pl = {}
  , WD = Y && Y.__importDefault || function(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
;
Object.defineProperty(Pl, "__esModule", {
    value: !0
});
var zD = WD(Iu);
function Hi(e) {
    return e && e.nodeType === zD.default.ELEMENT_NODE
}
function um(e, t) {
    return Hi(e) ? e.getAttribute(t) : void 0
}
function KD(e) {
    return (e && e.rawTagName || "").toLowerCase()
}
function Ka(e) {
    return e && e.childNodes
}
function Fl(e) {
    return e ? e.parentNode : null
}
function YD(e) {
    return e.text
}
function JD(e) {
    for (var t = e.length, r, u, n; --t > -1; ) {
        for (r = u = e[t],
        e[t] = null,
        n = !0; u; ) {
            if (e.indexOf(u) > -1) {
                n = !1,
                e.splice(t, 1);
                break
            }
            u = Fl(u)
        }
        n && (e[t] = r)
    }
    return e
}
function nm(e, t) {
    return t.some(function(r) {
        return Hi(r) ? e(r) || nm(e, Ka(r)) : !1
    })
}
function XD(e) {
    var t = Fl(e);
    return t ? Ka(t) : []
}
function ZD(e, t) {
    return um(e, t) !== void 0
}
function am(e, t) {
    for (var r = null, u = 0, n = t == null ? void 0 : t.length; u < n && !r; u++) {
        var a = t[u];
        if (e(a))
            r = a;
        else {
            var s = Ka(a);
            s && s.length > 0 && (r = am(e, s))
        }
    }
    return r
}
function sm(e, t) {
    for (var r = [], u = 0, n = t.length; u < n; u++)
        if (Hi(t[u])) {
            e(t[u]) && r.push(t[u]);
            var a = Ka(t[u]);
            a && (r = r.concat(sm(e, a)))
        }
    return r
}
Pl.default = {
    isTag: Hi,
    getAttributeValue: um,
    getName: KD,
    getChildren: Ka,
    getParent: Fl,
    getText: YD,
    removeSubsets: JD,
    existsOne: nm,
    getSiblings: XD,
    hasAttrib: ZD,
    findOne: am,
    findAll: sm
};
var Bl = {};
Object.defineProperty(Bl, "__esModule", {
    value: !0
});
var QD = function() {
    function e(t, r) {
        t === void 0 && (t = !1),
        this.addClosingSlash = t,
        Array.isArray(r) ? this.voidTags = r.reduce(function(u, n) {
            return u.add(n.toLowerCase()).add(n.toUpperCase()).add(n)
        }, new Set) : this.voidTags = ["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"].reduce(function(u, n) {
            return u.add(n.toLowerCase()).add(n.toUpperCase()).add(n)
        }, new Set)
    }
    return e.prototype.formatNode = function(t, r, u) {
        var n = this.addClosingSlash
          , a = n && r && !r.endsWith(" ") ? " " : ""
          , s = n ? "".concat(a, "/") : "";
        return this.isVoidElement(t.toLowerCase()) ? "<".concat(t).concat(r).concat(s, ">") : "<".concat(t).concat(r, ">").concat(u, "</").concat(t, ">")
    }
    ,
    e.prototype.isVoidElement = function(t) {
        return this.voidTags.has(t)
    }
    ,
    e
}();
Bl.default = QD;
var Gi = {}
  , e9 = Y && Y.__extends || function() {
    var e = function(t, r) {
        return e = Object.setPrototypeOf || {
            __proto__: []
        }instanceof Array && function(u, n) {
            u.__proto__ = n
        }
        || function(u, n) {
            for (var a in n)
                Object.prototype.hasOwnProperty.call(n, a) && (u[a] = n[a])
        }
        ,
        e(t, r)
    };
    return function(t, r) {
        if (typeof r != "function" && r !== null)
            throw new TypeError("Class extends value " + String(r) + " is not a constructor or null");
        e(t, r);
        function u() {
            this.constructor = t
        }
        t.prototype = r === null ? Object.create(r) : (u.prototype = r.prototype,
        new u)
    }
}()
  , im = Y && Y.__importDefault || function(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
;
Object.defineProperty(Gi, "__esModule", {
    value: !0
});
var t9 = Dl
  , r9 = im(Bn)
  , u9 = im(Iu)
  , n9 = function(e) {
    e9(t, e);
    function t(r, u, n) {
        u === void 0 && (u = null);
        var a = e.call(this, u, n) || this;
        return a.nodeType = u9.default.TEXT_NODE,
        a.rawTagName = "",
        a._rawText = r,
        a
    }
    return t.prototype.clone = function() {
        return new t(this._rawText,null)
    }
    ,
    Object.defineProperty(t.prototype, "rawText", {
        get: function() {
            return this._rawText
        },
        set: function(r) {
            this._rawText = r,
            this._trimmedRawText = void 0,
            this._trimmedText = void 0
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "trimmedRawText", {
        get: function() {
            return this._trimmedRawText !== void 0 ? this._trimmedRawText : (this._trimmedRawText = Pd(this.rawText),
            this._trimmedRawText)
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "trimmedText", {
        get: function() {
            return this._trimmedText !== void 0 ? this._trimmedText : (this._trimmedText = Pd(this.text),
            this._trimmedText)
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "text", {
        get: function() {
            return (0,
            t9.decode)(this.rawText)
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "isWhitespace", {
        get: function() {
            return /^(\s|&nbsp;)*$/.test(this.rawText)
        },
        enumerable: !1,
        configurable: !0
    }),
    t.prototype.toString = function() {
        return this.rawText
    }
    ,
    t
}(r9.default);
Gi.default = n9;
function Pd(e) {
    for (var t = 0, r, u; t >= 0 && t < e.length; )
        /\S/.test(e[t]) && (r === void 0 ? (r = t,
        t = e.length) : (u = t,
        t = void 0)),
        r === void 0 ? t++ : t--;
    r === void 0 && (r = 0),
    u === void 0 && (u = e.length - 1);
    var n = r > 0 && /[^\S\r\n]/.test(e[r - 1])
      , a = u < e.length - 1 && /[^\S\r\n]/.test(e[u + 1]);
    return (n ? " " : "") + e.slice(r, u + 1) + (a ? " " : "")
}
var a9 = Y && Y.__extends || function() {
    var e = function(t, r) {
        return e = Object.setPrototypeOf || {
            __proto__: []
        }instanceof Array && function(u, n) {
            u.__proto__ = n
        }
        || function(u, n) {
            for (var a in n)
                Object.prototype.hasOwnProperty.call(n, a) && (u[a] = n[a])
        }
        ,
        e(t, r)
    };
    return function(t, r) {
        if (typeof r != "function" && r !== null)
            throw new TypeError("Class extends value " + String(r) + " is not a constructor or null");
        e(t, r);
        function u() {
            this.constructor = t
        }
        t.prototype = r === null ? Object.create(r) : (u.prototype = r.prototype,
        new u)
    }
}()
  , Zu = Y && Y.__assign || function() {
    return Zu = Object.assign || function(e) {
        for (var t, r = 1, u = arguments.length; r < u; r++) {
            t = arguments[r];
            for (var n in t)
                Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
        }
        return e
    }
    ,
    Zu.apply(this, arguments)
}
  , Gn = Y && Y.__spreadArray || function(e, t, r) {
    if (r || arguments.length === 2)
        for (var u = 0, n = t.length, a; u < n; u++)
            (a || !(u in t)) && (a || (a = Array.prototype.slice.call(t, 0, u)),
            a[u] = t[u]);
    return e.concat(a || Array.prototype.slice.call(t))
}
  , pu = Y && Y.__importDefault || function(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
;
Object.defineProperty(Or, "__esModule", {
    value: !0
});
Or.parse = Or.base_parse = void 0;
var Eo = gh
  , s9 = pu(Dl)
  , Qu = pu(Rl)
  , Ao = pu(Pl)
  , om = pu(Bl)
  , i9 = pu(Ni)
  , Do = pu(Bn)
  , en = pu(Gi)
  , Xt = pu(Iu);
function Wn(e) {
    return JSON.parse(JSON.stringify(s9.default.decode(e)))
}
var o9 = ["h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup"]
  , c9 = ["details", "dialog", "dd", "div", "dt"]
  , l9 = ["fieldset", "figcaption", "figure", "footer", "form"]
  , f9 = ["table", "td", "tr"]
  , d9 = ["address", "article", "aside", "blockquote", "br", "hr", "li", "main", "nav", "ol", "p", "pre", "section", "ul"]
  , Ec = new Set;
function p9() {
    for (var e = [], t = 0; t < arguments.length; t++)
        e[t] = arguments[t];
    for (var r = function(s) {
        for (var i = 0; i < s.length; i++) {
            var c = s[i];
            Ec.add(c),
            Ec.add(c.toUpperCase())
        }
    }, u = 0, n = e; u < n.length; u++) {
        var a = n[u];
        r(a)
    }
}
p9(o9, c9, l9, f9, d9);
var h9 = function() {
    function e(t, r) {
        t === void 0 && (t = []),
        r === void 0 && (r = function() {
            return null
        }
        ),
        this._set = new Set(t),
        this._afterUpdate = r
    }
    return e.prototype._validate = function(t) {
        if (/\s/.test(t))
            throw new Error("DOMException in DOMTokenList.add: The token '".concat(t, "' contains HTML space characters, which are not valid in tokens."))
    }
    ,
    e.prototype.add = function(t) {
        this._validate(t),
        this._set.add(t),
        this._afterUpdate(this)
    }
    ,
    e.prototype.replace = function(t, r) {
        this._validate(r),
        this._set.delete(t),
        this._set.add(r),
        this._afterUpdate(this)
    }
    ,
    e.prototype.remove = function(t) {
        this._set.delete(t) && this._afterUpdate(this)
    }
    ,
    e.prototype.toggle = function(t) {
        this._validate(t),
        this._set.has(t) ? this._set.delete(t) : this._set.add(t),
        this._afterUpdate(this)
    }
    ,
    e.prototype.contains = function(t) {
        return this._set.has(t)
    }
    ,
    Object.defineProperty(e.prototype, "length", {
        get: function() {
            return this._set.size
        },
        enumerable: !1,
        configurable: !0
    }),
    e.prototype.values = function() {
        return this._set.values()
    }
    ,
    Object.defineProperty(e.prototype, "value", {
        get: function() {
            return Array.from(this._set.values())
        },
        enumerable: !1,
        configurable: !0
    }),
    e.prototype.toString = function() {
        return Array.from(this._set.values()).join(" ")
    }
    ,
    e
}()
  , Ac = function(e) {
    a9(t, e);
    function t(r, u, n, a, s, i, c) {
        n === void 0 && (n = ""),
        a === void 0 && (a = null),
        i === void 0 && (i = new om.default),
        c === void 0 && (c = {});
        var o = e.call(this, a, s) || this;
        if (o.rawAttrs = n,
        o.voidTag = i,
        o.nodeType = Xt.default.ELEMENT_NODE,
        o.rawTagName = r,
        o.rawAttrs = n || "",
        o.id = u.id || "",
        o.childNodes = [],
        o._parseOptions = c,
        o.classList = new h9(u.class ? u.class.split(/\s+/) : [],function(f) {
            return o.setAttribute("class", f.toString())
        }
        ),
        u.id && (n || (o.rawAttrs = 'id="'.concat(u.id, '"'))),
        u.class && !n) {
            var l = 'class="'.concat(o.classList.toString(), '"');
            o.rawAttrs ? o.rawAttrs += " ".concat(l) : o.rawAttrs = l
        }
        return o
    }
    return t.prototype.quoteAttribute = function(r) {
        return r == null ? "null" : JSON.stringify(r.replace(/"/g, "&quot;")).replace(/\\t/g, "	").replace(/\\n/g, `
`).replace(/\\r/g, "\r").replace(/\\/g, "")
    }
    ,
    t.prototype.removeChild = function(r) {
        return this.childNodes = this.childNodes.filter(function(u) {
            return u !== r
        }),
        this
    }
    ,
    t.prototype.exchangeChild = function(r, u) {
        var n = this.childNodes;
        return this.childNodes = n.map(function(a) {
            return a === r ? u : a
        }),
        this
    }
    ,
    Object.defineProperty(t.prototype, "tagName", {
        get: function() {
            return this.rawTagName ? this.rawTagName.toUpperCase() : this.rawTagName
        },
        set: function(r) {
            this.rawTagName = r.toLowerCase()
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "localName", {
        get: function() {
            return this.rawTagName.toLowerCase()
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "isVoidElement", {
        get: function() {
            return this.voidTag.isVoidElement(this.localName)
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "rawText", {
        get: function() {
            return /^br$/i.test(this.rawTagName) ? `
` : this.childNodes.reduce(function(r, u) {
                return r += u.rawText
            }, "")
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "textContent", {
        get: function() {
            return Wn(this.rawText)
        },
        set: function(r) {
            var u = [new en.default(r,this)];
            this.childNodes = u
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "text", {
        get: function() {
            return Wn(this.rawText)
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "structuredText", {
        get: function() {
            var r = []
              , u = [r];
            function n(a) {
                if (a.nodeType === Xt.default.ELEMENT_NODE)
                    Ec.has(a.rawTagName) ? (r.length > 0 && u.push(r = []),
                    a.childNodes.forEach(n),
                    r.length > 0 && u.push(r = [])) : a.childNodes.forEach(n);
                else if (a.nodeType === Xt.default.TEXT_NODE)
                    if (a.isWhitespace)
                        r.prependWhitespace = !0;
                    else {
                        var s = a.trimmedText;
                        r.prependWhitespace && (s = " ".concat(s),
                        r.prependWhitespace = !1),
                        r.push(s)
                    }
            }
            return n(this),
            u.map(function(a) {
                return a.join("").replace(/\s{2,}/g, " ")
            }).join(`
`).replace(/\s+$/, "")
        },
        enumerable: !1,
        configurable: !0
    }),
    t.prototype.toString = function() {
        var r = this.rawTagName;
        if (r) {
            var u = this.rawAttrs ? " ".concat(this.rawAttrs) : "";
            return this.voidTag.formatNode(r, u, this.innerHTML)
        }
        return this.innerHTML
    }
    ,
    Object.defineProperty(t.prototype, "innerHTML", {
        get: function() {
            return this.childNodes.map(function(r) {
                return r.toString()
            }).join("")
        },
        set: function(r) {
            var u = Ku(r, this._parseOptions)
              , n = u.childNodes.length ? u.childNodes : [new en.default(r,this)];
            br(n, this),
            br(this.childNodes, null),
            this.childNodes = n
        },
        enumerable: !1,
        configurable: !0
    }),
    t.prototype.set_content = function(r, u) {
        if (u === void 0 && (u = {}),
        r instanceof Do.default)
            r = [r];
        else if (typeof r == "string") {
            u = Zu(Zu({}, this._parseOptions), u);
            var n = Ku(r, u);
            r = n.childNodes.length ? n.childNodes : [new en.default(n.innerHTML,this)]
        }
        return br(this.childNodes, null),
        br(r, this),
        this.childNodes = r,
        this
    }
    ,
    t.prototype.replaceWith = function() {
        for (var r = this, u = [], n = 0; n < arguments.length; n++)
            u[n] = arguments[n];
        var a = this.parentNode
          , s = u.map(function(c) {
            if (c instanceof Do.default)
                return [c];
            if (typeof c == "string") {
                var o = Ku(c, r._parseOptions);
                return o.childNodes.length ? o.childNodes : [new en.default(c,r)]
            }
            return []
        }).flat()
          , i = a.childNodes.findIndex(function(c) {
            return c === r
        });
        return br([this], null),
        a.childNodes = Gn(Gn(Gn([], a.childNodes.slice(0, i), !0), br(s, a), !0), a.childNodes.slice(i + 1), !0),
        this
    }
    ,
    Object.defineProperty(t.prototype, "outerHTML", {
        get: function() {
            return this.toString()
        },
        enumerable: !1,
        configurable: !0
    }),
    t.prototype.trimRight = function(r) {
        for (var u = 0; u < this.childNodes.length; u++) {
            var n = this.childNodes[u];
            if (n.nodeType === Xt.default.ELEMENT_NODE)
                n.trimRight(r);
            else {
                var a = n.rawText.search(r);
                a > -1 && (n.rawText = n.rawText.substr(0, a),
                this.childNodes.length = u + 1)
            }
        }
        return this
    }
    ,
    Object.defineProperty(t.prototype, "structure", {
        get: function() {
            var r = []
              , u = 0;
            function n(s) {
                r.push("  ".repeat(u) + s)
            }
            function a(s) {
                var i = s.id ? "#".concat(s.id) : ""
                  , c = s.classList.length ? ".".concat(s.classList.value.join(".")) : "";
                n("".concat(s.rawTagName).concat(i).concat(c)),
                u++,
                s.childNodes.forEach(function(o) {
                    o.nodeType === Xt.default.ELEMENT_NODE ? a(o) : o.nodeType === Xt.default.TEXT_NODE && (o.isWhitespace || n("#text"))
                }),
                u--
            }
            return a(this),
            r.join(`
`)
        },
        enumerable: !1,
        configurable: !0
    }),
    t.prototype.removeWhitespace = function() {
        var r = this
          , u = 0;
        return this.childNodes.forEach(function(n) {
            if (n.nodeType === Xt.default.TEXT_NODE) {
                if (n.isWhitespace)
                    return;
                n.rawText = n.trimmedRawText
            } else
                n.nodeType === Xt.default.ELEMENT_NODE && n.removeWhitespace();
            r.childNodes[u++] = n
        }),
        this.childNodes.length = u,
        this
    }
    ,
    t.prototype.querySelectorAll = function(r) {
        return (0,
        Eo.selectAll)(r, this, {
            xmlMode: !0,
            adapter: Ao.default
        })
    }
    ,
    t.prototype.querySelector = function(r) {
        return (0,
        Eo.selectOne)(r, this, {
            xmlMode: !0,
            adapter: Ao.default
        })
    }
    ,
    t.prototype.getElementsByTagName = function(r) {
        for (var u = r.toUpperCase(), n = [], a = [], s = this, i = 0; i !== void 0; ) {
            var c = void 0;
            do
                c = s.childNodes[i++];
            while (i < s.childNodes.length && c === void 0);
            if (c === void 0) {
                s = s.parentNode,
                i = a.pop();
                continue
            }
            c.nodeType === Xt.default.ELEMENT_NODE && ((r === "*" || c.tagName === u) && n.push(c),
            c.childNodes.length > 0 && (a.push(i),
            s = c,
            i = 0))
        }
        return n
    }
    ,
    t.prototype.getElementById = function(r) {
        for (var u = [], n = this, a = 0; a !== void 0; ) {
            var s = void 0;
            do
                s = n.childNodes[a++];
            while (a < n.childNodes.length && s === void 0);
            if (s === void 0) {
                n = n.parentNode,
                a = u.pop();
                continue
            }
            if (s.nodeType === Xt.default.ELEMENT_NODE) {
                if (s.id === r)
                    return s;
                s.childNodes.length > 0 && (u.push(a),
                n = s,
                a = 0)
            }
        }
        return null
    }
    ,
    t.prototype.closest = function(r) {
        var u = new Map
          , n = this
          , a = null;
        function s(c, o) {
            for (var l = null, f = 0, p = o.length; f < p && !l; f++) {
                var h = o[f];
                if (c(h))
                    l = h;
                else {
                    var d = u.get(h);
                    d && (l = s(c, [d]))
                }
            }
            return l
        }
        for (; n; )
            u.set(n, a),
            a = n,
            n = n.parentNode;
        for (n = this; n; ) {
            var i = (0,
            Eo.selectOne)(r, n, {
                xmlMode: !0,
                adapter: Zu(Zu({}, Ao.default), {
                    getChildren: function(c) {
                        var o = u.get(c);
                        return o && [o]
                    },
                    getSiblings: function(c) {
                        return [c]
                    },
                    findOne: s,
                    findAll: function() {
                        return []
                    }
                })
            });
            if (i)
                return i;
            n = n.parentNode
        }
        return null
    }
    ,
    t.prototype.appendChild = function(r) {
        return r.remove(),
        this.childNodes.push(r),
        r.parentNode = this,
        r
    }
    ,
    Object.defineProperty(t.prototype, "firstChild", {
        get: function() {
            return this.childNodes[0]
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "lastChild", {
        get: function() {
            return (0,
            Qu.default)(this.childNodes)
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "attrs", {
        get: function() {
            if (this._attrs)
                return this._attrs;
            this._attrs = {};
            var r = this.rawAttributes;
            for (var u in r) {
                var n = r[u] || "";
                this._attrs[u.toLowerCase()] = Wn(n)
            }
            return this._attrs
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "attributes", {
        get: function() {
            var r = {}
              , u = this.rawAttributes;
            for (var n in u) {
                var a = u[n] || "";
                r[n] = Wn(a)
            }
            return r
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "rawAttributes", {
        get: function() {
            if (this._rawAttrs)
                return this._rawAttrs;
            var r = {};
            if (this.rawAttrs)
                for (var u = /([a-zA-Z()[\]#@$.?:][a-zA-Z0-9-_:()[\]#]*)(?:\s*=\s*((?:'[^']*')|(?:"[^"]*")|\S+))?/g, n = void 0; n = u.exec(this.rawAttrs); ) {
                    var a = n[1]
                      , s = n[2] || null;
                    s && (s[0] === "'" || s[0] === '"') && (s = s.slice(1, s.length - 1)),
                    r[a] = r[a] || s
                }
            return this._rawAttrs = r,
            r
        },
        enumerable: !1,
        configurable: !0
    }),
    t.prototype.removeAttribute = function(r) {
        var u = this
          , n = this.rawAttributes;
        return delete n[r],
        this._attrs && delete this._attrs[r],
        this.rawAttrs = Object.keys(n).map(function(a) {
            var s = u.quoteAttribute(n[a]);
            return s === "null" || s === '""' ? a : "".concat(a, "=").concat(s)
        }).join(" "),
        r === "id" && (this.id = ""),
        this
    }
    ,
    t.prototype.hasAttribute = function(r) {
        return r.toLowerCase()in this.attrs
    }
    ,
    t.prototype.getAttribute = function(r) {
        return this.attrs[r.toLowerCase()]
    }
    ,
    t.prototype.setAttribute = function(r, u) {
        var n = this;
        if (arguments.length < 2)
            throw new Error("Failed to execute 'setAttribute' on 'Element'");
        var a = r.toLowerCase()
          , s = this.rawAttributes;
        for (var i in s)
            if (i.toLowerCase() === a) {
                r = i;
                break
            }
        return s[r] = String(u),
        this._attrs && (this._attrs[a] = Wn(s[r])),
        this.rawAttrs = Object.keys(s).map(function(c) {
            var o = n.quoteAttribute(s[c]);
            return o === "null" || o === '""' ? c : "".concat(c, "=").concat(o)
        }).join(" "),
        r === "id" && (this.id = u),
        this
    }
    ,
    t.prototype.setAttributes = function(r) {
        var u = this;
        return this._attrs && delete this._attrs,
        this._rawAttrs && delete this._rawAttrs,
        this.rawAttrs = Object.keys(r).map(function(n) {
            var a = r[n];
            return a === "null" || a === '""' ? n : "".concat(n, "=").concat(u.quoteAttribute(String(a)))
        }).join(" "),
        this
    }
    ,
    t.prototype.insertAdjacentHTML = function(r, u) {
        var n, a, s, i = this;
        if (arguments.length < 2)
            throw new Error("2 arguments required");
        var c = Ku(u, this._parseOptions);
        if (r === "afterend") {
            var o = this.parentNode.childNodes.findIndex(function(l) {
                return l === i
            });
            br(c.childNodes, this.parentNode),
            (n = this.parentNode.childNodes).splice.apply(n, Gn([o + 1, 0], c.childNodes, !1))
        } else if (r === "afterbegin")
            br(c.childNodes, this),
            (a = this.childNodes).unshift.apply(a, c.childNodes);
        else if (r === "beforeend")
            c.childNodes.forEach(function(l) {
                i.appendChild(l)
            });
        else if (r === "beforebegin") {
            var o = this.parentNode.childNodes.findIndex(function(f) {
                return f === i
            });
            br(c.childNodes, this.parentNode),
            (s = this.parentNode.childNodes).splice.apply(s, Gn([o, 0], c.childNodes, !1))
        } else
            throw new Error("The value provided ('".concat(r, "') is not one of 'beforebegin', 'afterbegin', 'beforeend', or 'afterend'"));
        return this
    }
    ,
    Object.defineProperty(t.prototype, "nextSibling", {
        get: function() {
            if (this.parentNode) {
                for (var r = this.parentNode.childNodes, u = 0; u < r.length; ) {
                    var n = r[u++];
                    if (this === n)
                        return r[u] || null
                }
                return null
            }
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "nextElementSibling", {
        get: function() {
            if (this.parentNode) {
                for (var r = this.parentNode.childNodes, u = 0, n = !1; u < r.length; ) {
                    var a = r[u++];
                    if (n) {
                        if (a instanceof t)
                            return a || null
                    } else
                        this === a && (n = !0)
                }
                return null
            }
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "previousSibling", {
        get: function() {
            if (this.parentNode) {
                for (var r = this.parentNode.childNodes, u = r.length; u > 0; ) {
                    var n = r[--u];
                    if (this === n)
                        return r[u - 1] || null
                }
                return null
            }
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "previousElementSibling", {
        get: function() {
            if (this.parentNode) {
                for (var r = this.parentNode.childNodes, u = r.length, n = !1; u > 0; ) {
                    var a = r[--u];
                    if (n) {
                        if (a instanceof t)
                            return a || null
                    } else
                        this === a && (n = !0)
                }
                return null
            }
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(t.prototype, "classNames", {
        get: function() {
            return this.classList.toString()
        },
        enumerable: !1,
        configurable: !0
    }),
    t.prototype.clone = function() {
        return Ku(this.toString(), this._parseOptions).firstChild
    }
    ,
    t
}(Do.default);
Or.default = Ac;
var gr = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][-.:0-9_a-zA-Z]*)((?:\s+[^>]*?(?:(?:'[^']*')|(?:"[^"]*"))?)*)\s*(\/?)>/g
  , m9 = /(?:^|\s)(id|class)\s*=\s*((?:'[^']*')|(?:"[^"]*")|\S+)/gi
  , Fd = {
    li: {
        li: !0,
        LI: !0
    },
    LI: {
        li: !0,
        LI: !0
    },
    p: {
        p: !0,
        div: !0,
        P: !0,
        DIV: !0
    },
    P: {
        p: !0,
        div: !0,
        P: !0,
        DIV: !0
    },
    b: {
        div: !0,
        DIV: !0
    },
    B: {
        div: !0,
        DIV: !0
    },
    td: {
        td: !0,
        th: !0,
        TD: !0,
        TH: !0
    },
    TD: {
        td: !0,
        th: !0,
        TD: !0,
        TH: !0
    },
    th: {
        td: !0,
        th: !0,
        TD: !0,
        TH: !0
    },
    TH: {
        td: !0,
        th: !0,
        TD: !0,
        TH: !0
    },
    h1: {
        h1: !0,
        H1: !0
    },
    H1: {
        h1: !0,
        H1: !0
    },
    h2: {
        h2: !0,
        H2: !0
    },
    H2: {
        h2: !0,
        H2: !0
    },
    h3: {
        h3: !0,
        H3: !0
    },
    H3: {
        h3: !0,
        H3: !0
    },
    h4: {
        h4: !0,
        H4: !0
    },
    H4: {
        h4: !0,
        H4: !0
    },
    h5: {
        h5: !0,
        H5: !0
    },
    H5: {
        h5: !0,
        H5: !0
    },
    h6: {
        h6: !0,
        H6: !0
    },
    H6: {
        h6: !0,
        H6: !0
    }
}
  , Bd = {
    li: {
        ul: !0,
        ol: !0,
        UL: !0,
        OL: !0
    },
    LI: {
        ul: !0,
        ol: !0,
        UL: !0,
        OL: !0
    },
    a: {
        div: !0,
        DIV: !0
    },
    A: {
        div: !0,
        DIV: !0
    },
    b: {
        div: !0,
        DIV: !0
    },
    B: {
        div: !0,
        DIV: !0
    },
    i: {
        div: !0,
        DIV: !0
    },
    I: {
        div: !0,
        DIV: !0
    },
    p: {
        div: !0,
        DIV: !0
    },
    P: {
        div: !0,
        DIV: !0
    },
    td: {
        tr: !0,
        table: !0,
        TR: !0,
        TABLE: !0
    },
    TD: {
        tr: !0,
        table: !0,
        TR: !0,
        TABLE: !0
    },
    th: {
        tr: !0,
        table: !0,
        TR: !0,
        TABLE: !0
    },
    TH: {
        tr: !0,
        table: !0,
        TR: !0,
        TABLE: !0
    }
}
  , zn = "documentfragmentcontainer";
function cm(e, t) {
    var r, u;
    t === void 0 && (t = {});
    var n = new om.default((r = t == null ? void 0 : t.voidTag) === null || r === void 0 ? void 0 : r.closingSlash,(u = t == null ? void 0 : t.voidTag) === null || u === void 0 ? void 0 : u.tags)
      , a = t.blockTextElements || {
        script: !0,
        noscript: !0,
        style: !0,
        pre: !0
    }
      , s = Object.keys(a)
      , i = s.map(function(_e) {
        return new RegExp("^".concat(_e, "$"),"i")
    })
      , c = s.filter(function(_e) {
        return !!a[_e]
    }).map(function(_e) {
        return new RegExp("^".concat(_e, "$"),"i")
    });
    function o(_e) {
        return c.some(function($) {
            return $.test(_e)
        })
    }
    function l(_e) {
        return i.some(function($) {
            return $.test(_e)
        })
    }
    var f = function(_e, $) {
        return [_e - y, $ - y]
    }, p = new Ac(null,{},"",null,[0, e.length],n,t), h = p, d = [p], m = -1, v = void 0, w;
    e = "<".concat(zn, ">").concat(e, "</").concat(zn, ">");
    for (var A = t.lowerCaseTagName, g = t.fixNestedATags, b = e.length - (zn.length + 2), y = zn.length + 2; w = gr.exec(e); ) {
        var E = w[0]
          , x = w[1]
          , L = w[2]
          , R = w[3]
          , q = w[4]
          , O = E.length
          , S = gr.lastIndex - O
          , F = gr.lastIndex;
        if (m > -1 && m + O < F) {
            var W = e.substring(m, S);
            h.appendChild(new en.default(W,h,f(m, S)))
        }
        if (m = gr.lastIndex,
        L !== zn) {
            if (E[1] === "!") {
                if (t.comment) {
                    var W = e.substring(S + 4, F - 3);
                    h.appendChild(new i9.default(W,h,f(S, F)))
                }
                continue
            }
            if (A && (L = L.toLowerCase()),
            !x) {
                for (var z = {}, K = void 0; K = m9.exec(R); ) {
                    var ae = K[1]
                      , X = K[2]
                      , Q = X[0] === "'" || X[0] === '"';
                    z[ae.toLowerCase()] = Q ? X.slice(1, X.length - 1) : X
                }
                var ue = h.rawTagName;
                !q && Fd[ue] && Fd[ue][L] && (d.pop(),
                h = (0,
                Qu.default)(d)),
                g && (L === "a" || L === "A") && (v !== void 0 && (d.splice(v),
                h = (0,
                Qu.default)(d)),
                v = d.length);
                var fe = gr.lastIndex
                  , be = fe - O;
                if (h = h.appendChild(new Ac(L,z,R.slice(1),null,f(be, fe),n,t)),
                d.push(h),
                l(L)) {
                    var Ve = "</".concat(L, ">")
                      , He = A ? e.toLocaleLowerCase().indexOf(Ve, gr.lastIndex) : e.indexOf(Ve, gr.lastIndex)
                      , it = He === -1 ? b : He;
                    if (o(L)) {
                        var W = e.substring(fe, it);
                        W.length > 0 && /\S/.test(W) && h.appendChild(new en.default(W,h,f(fe, it)))
                    }
                    He === -1 ? m = gr.lastIndex = e.length + 1 : (m = gr.lastIndex = He + Ve.length,
                    x = "/")
                }
            }
            if (x || q || n.isVoidElement(L))
                for (; ; )
                    if (v != null && (L === "a" || L === "A") && (v = void 0),
                    h.rawTagName === L) {
                        h.range[1] = f(-1, Math.max(m, F))[1],
                        d.pop(),
                        h = (0,
                        Qu.default)(d);
                        break
                    } else {
                        var ue = h.tagName;
                        if (Bd[ue] && Bd[ue][L]) {
                            d.pop(),
                            h = (0,
                            Qu.default)(d);
                            continue
                        }
                        break
                    }
        }
    }
    return d
}
Or.base_parse = cm;
function Ku(e, t) {
    t === void 0 && (t = {});
    for (var r = cm(e, t), u = r[0], n = function() {
        var a = r.pop()
          , s = (0,
        Qu.default)(r);
        a.parentNode && a.parentNode.parentNode && (a.parentNode === s && a.tagName === s.tagName ? t.parseNoneClosedTags !== !0 && (s.removeChild(a),
        a.childNodes.forEach(function(i) {
            s.parentNode.appendChild(i)
        }),
        r.pop()) : t.parseNoneClosedTags !== !0 && (s.removeChild(a),
        a.childNodes.forEach(function(i) {
            s.appendChild(i)
        })))
    }; r.length > 1; )
        n();
    return u
}
Or.parse = Ku;
function br(e, t) {
    return e.map(function(r) {
        return r.parentNode = t,
        r
    })
}
var lm = {};
(function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.default = void 0;
    var t = Or;
    Object.defineProperty(e, "default", {
        enumerable: !0,
        get: function() {
            return t.parse
        }
    })
}
)(lm);
var kl = {};
Object.defineProperty(kl, "__esModule", {
    value: !0
});
var g9 = Or;
function b9(e, t) {
    t === void 0 && (t = {});
    var r = (0,
    g9.base_parse)(e, t);
    return r.length === 1
}
kl.default = b9;
var Mu = Y && Y.__importDefault || function(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
;
Object.defineProperty(ct, "__esModule", {
    value: !0
});
ct.NodeType = ct.TextNode = ct.Node = ct.valid = ct.CommentNode = ct.HTMLElement = Il = ct.parse = void 0;
var fm = Mu(Ni);
ct.CommentNode = fm.default;
var dm = Mu(Or);
ct.HTMLElement = dm.default;
var pm = Mu(Bn);
ct.Node = pm.default;
var hm = Mu(Gi);
ct.TextNode = hm.default;
var mm = Mu(Iu);
ct.NodeType = mm.default;
var gm = Mu(lm)
  , bm = Mu(kl);
ct.valid = bm.default;
function Rr(e, t) {
    return t === void 0 && (t = {}),
    (0,
    gm.default)(e, t)
}
ct.default = Rr;
var Il = ct.parse = Rr;
Rr.parse = gm.default;
Rr.HTMLElement = dm.default;
Rr.CommentNode = fm.default;
Rr.valid = bm.default;
Rr.Node = pm.default;
Rr.TextNode = hm.default;
Rr.NodeType = mm.default;
function v9(e, t, r) {
    const u = r.value;
    return r.value = function(...n) {
        try {
            const a = u.apply(this, n);
            return a && a instanceof Promise ? a.catch(s => s != null && s.response ? Promise.reject(s.response) : Promise.reject(s)) : a
        } catch (a) {
            throw a
        }
    }
    ,
    r
}
function Wi(e) {
    for (const t of Reflect.ownKeys(e.prototype).filter(r => r !== "constructor")) {
        const r = Object.getOwnPropertyDescriptor(e.prototype, t);
        r.value instanceof Function && Object.defineProperty(e.prototype, t, v9(e, "", r))
    }
}
var _9 = Object.defineProperty
  , y9 = Object.getOwnPropertyDescriptor
  , E9 = (e, t, r, u) => {
    for (var n = u > 1 ? void 0 : u ? y9(t, r) : t, a = e.length - 1, s; a >= 0; a--)
        (s = e[a]) && (n = (u ? s(t, r, n) : s(n)) || n);
    return u && n && _9(t, r, n),
    n
}
;
class vm {
    constructor(t) {
        st(this, "id");
        st(this, "data");
        st(this, "state", Yt({}));
        st(this, "fields", []);
        this.fields = t
    }
    redefineFields() {
        this.fields.forEach(t => {
            this.hasOwnProperty(t) && delete this[t],
            this.state[t] = null,
            Object.defineProperty(this, t, {
                get: () => this.state[t],
                set: r => this.state[t] = r
            })
        }
        )
    }
    getData() {
        return this.state
    }
    apiData(t) {
        const r = t || this.fields;
        return Object.keys(this.state).reduce( (u, n) => r.includes(n) ? {
            ...u,
            [n]: this.state[n]
        } : u, {})
    }
    parseData(t) {
        this.id = t.id,
        this.data = t;
        for (const r in t)
            this.state[r] = t[r];
        return this
    }
    copy() {
        const t = new this.constructor(this.fields);
        t.id = this.id,
        t.data = this.data;
        for (const r in this.state)
            t.state[r] = this.state[r];
        return t
    }
}
let Ta = class {
    constructor(e, t, r) {
        st(this, "_api");
        st(this, "_apiRoute");
        st(this, "_model");
        st(this, "_routes", {
            concreate: (e, t, ...r) => `${e}/${t}/`,
            list: (e, ...t) => `${e}s/`,
            create: (e, t, ...r) => `${e}/`,
            update: (e, t, ...r) => `${e}/${t.id}/`,
            upgrade: (e, t, ...r) => `${e}/${t.id}/`,
            delete: (e, t, ...r) => `${e}/${t.id}/`
        });
        st(this, "_configs", {
            concreate: {},
            list: {},
            create: {},
            update: {},
            upgrade: {},
            delete: {}
        });
        if (this.constructor == Ta)
            throw new Error("Abstract classes can't be instantiated.");
        r ? this._api = r : this._api = R1(),
        this._apiRoute = e,
        this._model = t
    }
    parseData(e) {
        const t = new this._model;
        return t.parseData(e),
        t
    }
    async get(e) {
        if (typeof e == "object" && !e.id)
            throw Error("Please, provide instance id");
        const {data: t} = await this._api.get(this._routes.concreate(this._apiRoute, typeof e == "object" ? e.id : e), this._configs.concreate);
        return typeof e != "object" ? this.parseData(t) : (e.parseData(t),
        e)
    }
    async list(e={}) {
        const {data: t} = await this._api.get(this._routes.list(this._apiRoute), {
            ...this._configs.list,
            params: e
        });
        return {
            count: t.count,
            results: t.results.map(r => this.parseData(r)),
            links: t.links
        }
    }
    async flatList(e={}) {
        const {results: t} = await this.list(e);
        return t
    }
    async create(e) {
        const {data: t} = await this._api.post(this._routes.create(this._apiRoute, e), e.apiData(), this._configs.create);
        return e.parseData(t),
        e
    }
    async update(e) {
        if (!e.id)
            throw Error("Please, provide instance id");
        return await this._api.put(this._routes.update(this._apiRoute, e), e.apiData(), this._configs.update),
        await this.get(e.id)
    }
    async upgrade(e, t) {
        if (!e.id)
            throw Error("Please, provide instance id");
        const {data: r} = await this._api.patch(this._routes.upgrade(this._apiRoute, e), e.apiData(t), this._configs.upgrade);
        return e.parseData(r),
        e
    }
    async delete(e) {
        if (!e.id)
            throw Error("Please, provide instance id");
        await this._api.delete(this._routes.delete(this._apiRoute, e), this._configs.delete)
    }
    get api() {
        return this._api
    }
    get apiRoute() {
        return this._apiRoute
    }
}
;
Ta = E9([Wi], Ta);
const _m = Symbol();
function A9(e) {
    const t = go("refresh_token", "")
      , r = go("access_token", "")
      , u = go("user", {})
      , n = ne( () => !!r.value)
      , a = ne( () => e === "ar" || e === "fa" || e === "ur");
    return Yt({
        refresh_token: t,
        access_token: r,
        user: u,
        isLoggedIn: n,
        isRtl: a,
        locale: e
    })
}
function $l() {
    const e = ze(_m);
    if (!e)
        throw new Error("Session not properly injected in app");
    return e
}
var D9 = Object.defineProperty
  , w9 = Object.getOwnPropertyDescriptor
  , C9 = (e, t, r, u) => {
    for (var n = u > 1 ? void 0 : u ? w9(t, r) : t, a = e.length - 1, s; a >= 0; a--)
        (s = e[a]) && (n = (u ? s(t, r, n) : s(n)) || n);
    return u && n && D9(t, r, n),
    n
}
;
class x9 extends vm {
    constructor() {
        const t = [];
        super(t),
        this.redefineFields()
    }
}
let Dc = class extends Ta {
    constructor(t=null, r=null) {
        super("user", x9);
        st(this, "session");
        this.session = r || $l(),
        this._api = t || R1()
    }
    async generatorsListSearch(t) {
        const {data: r} = await this.api.get("generator/search/", {
            params: {
                name: t
            }
        });
        return r
    }
    async generatorsList() {
        const {data: t} = await this.api.get("category/", {
            noAuth: !0
        });
        return t
    }
    async getGeneratorForm(t) {
        const {data: r} = await this._api.get(`generator/${t}/`, {
            noAuth: !0
        });
        return r
    }
    async setGeneratorTypeParams(t=0, r) {
        return await Jo.patch(`${qa}/api/tools/face-cropper/${r == null ? void 0 : r.id}/`, {
            x: r == null ? void 0 : r.x,
            y: r == null ? void 0 : r.y,
            width: r == null ? void 0 : r.width,
            height: r == null ? void 0 : r.height,
            image_width: r == null ? void 0 : r.image_width,
            image_height: r == null ? void 0 : r.image_height,
            reference_image: r == null ? void 0 : r.reference_image
        })
    }
    async sendFormData(t) {
        const r = new FormData;
        r.append("generator", t.generator);
        for (let a = 1; a <= 5; a++)
            t[`image${a}`] && r.append(`image${a}`, t[`image${a}`]);
        r.append("data", JSON.stringify(t.data)),
        t.g_recaptcha_response && r.append("g_recaptcha_response", t.g_recaptcha_response);
        const u = {
            headers: {
                "X-Recaptcha": t.g_recaptcha_response
            },
            noAuth: !0
        }
          , {data: n} = await this._api.post("generator-item/", r, u);
        return n
    }
    async getResult(t) {
        const {data: r} = await this._api.get(`result-image/${t}/`, {
            noAuth: !0
        });
        return r
    }
}
;
Dc = C9([Wi], Dc);
const b7 = async e => new Promise( (t, r) => {
    const u = document.createElement("canvas")
      , n = u.getContext("2d");
    u.width = e.width,
    u.height = e.height,
    n.drawImage(e, 0, 0);
    const a = n.getImageData(0, 0, e.width, e.height);
    t(a)
}
);
function v7(e) {
    const t = document.createElement("canvas")
      , r = t.getContext("2d");
    if (r) {
        t.width = e.width,
        t.height = e.height,
        r.putImageData(e, 0, 0);
        const u = new Image;
        return u.src = t.toDataURL(),
        u
    } else
        throw new Error("Could not get 2d context from canvas")
}
function T9(e, t="image") {
    try {
        const [r,u] = e.split(",");
        if (!r || !u)
            throw new Error("Invalid dataURL");
        const [n,a] = r.split(":")[1].split(";")[0].split("/");
        if (!n || !a)
            throw new Error("Invalid mime or ext");
        const s = atob(u);
        let i = s.length;
        const c = new Uint8Array(i);
        for (; i--; )
            c[i] = s.charCodeAt(i);
        const o = Date.now()
          , l = `${t}_${o}.${a}`;
        return new File([c],l,{
            type: n
        })
    } catch (r) {
        return console.error("Error in dataURL transfer into file:", r),
        null
    }
}
function _7(e) {
    return new Promise( (t, r) => {
        const u = new FileReader;
        u.onload = () => {
            const n = u.result
              , i = new Uint8Array(n).slice(0, 8).every( (c, o) => c === [137, 80, 78, 71, 13, 10, 26, 10][o]);
            t(i)
        }
        ,
        u.readAsArrayBuffer(e)
    }
    )
}
const ym = Si("generator", () => {
    const e = Ua()
      , t = new Dc
      , r = le([])
      , u = le([])
      , n = le()
      , a = le({})
      , s = le({})
      , i = (h, d) => {
        !h || !d || (s.value[h] = T9(d))
    }
      , c = h => {
        var d, m, v, w;
        ((d = h.child) != null && d.length || (m = h.generator) != null && m.length) && (h.active = !1,
        (v = h.child) == null || v.forEach(A => {
            c(A)
        }
        ),
        (w = h.generator) == null || w.forEach(A => {
            c(A)
        }
        ))
    }
    ;
    return {
        service: t,
        generators: r,
        fetchGenerators: async () => {
            r.value = await t.generatorsList(),
            r.value.forEach(h => {
                c(h)
            }
            )
        }
        ,
        generatorForm: n,
        fetchGeneratorForm: async h => {
            try {
                if (n.value = await t.getGeneratorForm(h),
                n.value.description) {
                    let d = Il(n.value.description);
                    d.querySelectorAll("figure img").forEach(m => {
                        m.setAttribute("src", `${qa}${m.getAttribute("src")}`)
                    }
                    ),
                    n.value.description = d.toString()
                }
                n.value.steps.forEach(d => {
                    var m;
                    (m = d.fields) == null || m.forEach(v => {
                        v.regular_expression && !v.regular_expression.startsWith("^") && !v.regular_expression.endsWith("$") && (v.regular_expression = `^${v.regular_expression}$`)
                    }
                    )
                }
                )
            } catch (d) {
                console.error(d),
                e.push({
                    name: "index"
                })
            }
        }
        ,
        searchGeneratorsResult: u,
        searchGenerators: async h => {
            try {
                u.value = await t.generatorsListSearch(h)
            } catch (d) {
                console.error(d)
            }
        }
        ,
        updateGeneratorType: async h => {
            var d;
            try {
                await t.setGeneratorTypeParams((d = n.value) == null ? void 0 : d.id, h)
            } catch (m) {
                console.error(m)
            }
        }
        ,
        generatorsToUpdate: a,
        setCroppedImages: i,
        croppedImages: s
    }
}
);
var Em = Object.defineProperty
  , O9 = Object.getOwnPropertyDescriptor
  , S9 = (e, t, r) => t in e ? Em(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: r
}) : e[t] = r
  , L9 = (e, t, r, u) => {
    for (var n = u > 1 ? void 0 : u ? O9(t, r) : t, a = e.length - 1, s; a >= 0; a--)
        (s = e[a]) && (n = (u ? s(t, r, n) : s(n)) || n);
    return u && n && Em(t, r, n),
    n
}
  , N9 = (e, t, r) => (S9(e, typeof t != "symbol" ? t + "" : t, r),
r);
class R9 extends vm {
    constructor() {
        super(["id", "username", "languages", "role", "first_name", "last_name", "email", "password", "date_joined", "pocketaffiliate", "pocket", "total_referrals", "referral_link"]);
        st(this, "email");
        st(this, "password");
        this.redefineFields()
    }
}
let fr = class extends Ta {
    constructor(t, r) {
        super("user", R9, t);
        st(this, "session");
        this.session = r
    }
    static get Instance() {
        return this._instance
    }
    static set Instance(t) {
        this._instance = t
    }
    async login(t) {
        const {data: r} = await this._api.post("token/", t, {
            noAuth: !0
        });
        return this.session.access_token = r.access,
        this.session.refresh_token = r.refresh,
        this.get(),
        this.parseData(r)
    }
    async signup(t) {
        const {data: r} = await this._api.post("user/", t, {
            noAuth: !0
        });
        this.session.user = r,
        this.session.access_token = r.tokens.access,
        this.session.refresh_token = r.tokens.refresh
    }
    async getCart(t=1) {
        const {data: r} = await this._api.get("cart/", {
            params: {
                page: t,
                page_size: 5,
                ordering: "generator_item__created"
            }
        });
        return {
            results: r.results,
            count: r.count,
            next: !!r.links.next
        }
    }
    async addToCart(t) {
        await this._api.post("cart/", t)
    }
    async getHistory(t=1) {
        const {data: r} = await this._api.get("order/", {
            params: {
                page: t,
                page_size: 5
            }
        });
        return {
            next: !!r.links.next,
            results: r.results,
            count: r.count
        }
    }
    async deleteHistoryItem(t) {
        await this._api.delete(`order/${t.generator_item.id}/`)
    }
    async getReferrals(t=1, r=10) {
        const {data: u} = await this._api.get("affiliate-link-to-item/", {
            params: {
                page: t,
                page_size: r
            }
        });
        return {
            results: u.results,
            next: !!u.links.next,
            count: u.count
        }
    }
    async getReferralStats() {
        const {data: t} = await this._api.get("referral-stats/stats/");
        return t
    }
    async buyCartItem(t) {
        await this._api.post("order/", {
            generator_item: t.generator_item.id
        })
    }
    async deleteCartItem(t) {
        await this._api.delete(`cart/${t}/`)
    }
    async withdraw(t) {
        var u, n;
        const {data: r} = await this._api.post("withdraw/", t);
        (u = this.session.user) != null && u.pocket && (this.session.user.pocket.balance = r.pocket.balance),
        (n = this.session.user) != null && n.pocketaffiliate && (this.session.user.pocketaffiliate.balance = r.pocketaffiliate.balance)
    }
    async payment(t) {
        const {data: r} = await this._api.post("payment/", t);
        return r
    }
    async get() {
        const {data: t} = await this._api.get("user/me/");
        return this.session.user = t,
        this.session.access_token = t.tokens.access,
        this.session.refresh_token = t.tokens.refresh,
        this.parseData(t)
    }
    async logout() {
        this.session.access_token = "",
        this.session.refresh_token = "",
        this.session.user = void 0
    }
}
;
N9(fr, "_instance");
fr = L9([Wi], fr);
const Ya = Si("user", () => {
    const e = fr.Instance
      , t = ne( () => e.session.isRtl)
      , r = le(e.session.locale)
      , u = async () => {
        await e.get()
    }
      , n = async () => {
        e.session.refresh_token && await u()
    }
      , a = s => {
        r.value = s
    }
    ;
    return {
        initUserSession: n,
        fetchUser: u,
        userSession: B5(e.session),
        changeLocale: a,
        isRtl: t
    }
}
)
  , P9 = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 330.002 330.002",
    style: {
        "enable-background": "new 0 0 330.002 330.002"
    },
    "xml:space": "preserve"
}
  , F9 = k("path", {
    d: "M329.155 100.036a15 15 0 0 0-14.154-10.035h-300a14.999 14.999 0 0 0-9.37 26.713l150.004 120a14.976 14.976 0 0 0 9.37 3.287c3.316 0 6.631-1.096 9.371-3.287l149.996-120a15 15 0 0 0 4.783-16.678z"
}, null, -1)
  , B9 = [F9];
function k9(e, t) {
    return de(),
    Ae("svg", P9, [...B9])
}
const I9 = {
    class: "generator-menu",
    itemtype: "https://schema.org/SiteNavigationElement",
    itemscope: ""
}
  , $9 = {
    class: "generator-menu__header",
    itemprop: "name"
}
  , M9 = {
    itemscope: "",
    itemtype: "https://schema.org/ItemList",
    itemprop: "about"
}
  , q9 = ["onClick"]
  , j9 = {
    key: 0,
    class: "generator-menu__type-icon"
}
  , U9 = {
    class: "generator-menu__type-content"
}
  , V9 = {
    itemprop: "name"
}
  , H9 = Me({
    __name: "GeneratorSelectMenu",
    setup(e) {
        const t = "https://api.veriftools.com"
          , r = "/"
          , u = ym()
          , n = Ya()
          , a = le(!0)
          , s = le("")
          , i = le(!1)
          , c = le(!0)
          , o = async () => {
            c.value = !0,
            await u.fetchGenerators(),
            c.value = !1
        }
        ;
        at( () => ps.value, f => {
            i.value = f,
            f || (a.value = !0)
        }
        );
        const l = async () => {
            await u.searchGenerators(s.value),
            a.value || (a.value = !0)
        }
        ;
        return Wc(async () => {
            await o()
        }
        ),
        jt(async () => {
            i.value = ps.value,
            ps.value || (a.value = !0)
        }
        ),
        p5( () => {
            a.value = !1
        }
        ),
        h5( () => {
            a.value = !1
        }
        ),
        (f, p) => {
            const h = Va
              , d = uA;
            return de(),
            Ae("nav", I9, [k("h2", $9, ve(f.$t("components.layout.generators-menu.all")), 1), k("div", {
                itemscope: "",
                itemtype: "https://schema.org/SearchAction",
                class: We(["generator-menu__input", I(n).isRtl && "rtl"])
            }, [k("div", {
                class: "generator-menu__icon loupe",
                style: or({
                    backgroundImage: `url(${I(r)}img/svg/search.svg)`
                })
            }, null, 4), wu(k("input", {
                "aria-label": "Search",
                id: "query-input",
                itemprop: "query-input",
                type: "text",
                "onUpdate:modelValue": p[0] || (p[0] = m => Be(s) ? s.value = m : null),
                onInput: l
            }, null, 544), [[ar, I(s)]])], 2), I(i) ? (de(),
            Xe(h, {
                key: 0,
                variant: "green",
                class: "generator-menu__show",
                onClick: p[1] || (p[1] = m => a.value = !I(a))
            }, {
                default: ke( () => [ut(ve(I(a) ? f.$t("components.layout.generators-menu.hide") : f.$t("components.layout.generators-menu.show")), 1)]),
                _: 1
            })) : Nt("", !0), k("div", {
                class: We(["generator-menu__wrapper", {
                    collapsed: I(ps) && !I(a)
                }])
            }, [k("ul", M9, [I(s) ? (de(!0),
            Ae(Re, {
                key: 1
            }, Dr(I(u).searchGeneratorsResult, m => (de(),
            Xe(d, {
                children: m
            }, null, 8, ["children"]))), 256)) : (de(!0),
            Ae(Re, {
                key: 0
            }, Dr(I(u).generators, m => {
                var v, w;
                return de(),
                Ae("li", {
                    class: We(["generator-menu__type", m.active && "active"]),
                    itemprop: "itemListElement",
                    itemscope: "",
                    itemtype: "https://schema.org/ItemList"
                }, [k("div", {
                    class: We(["generator-menu__type-button", m.active && "active"]),
                    onClick: A => m.active = !m.active
                }, [m.icon ? (de(),
                Ae("div", j9, [k("div", {
                    class: "generator-menu__icon",
                    style: or({
                        backgroundImage: `url('${encodeURI(I(t) + "/media/" + m.icon)}')`
                    })
                }, null, 4)])) : Nt("", !0), k("div", U9, [k("h3", V9, ve(m.title ? m.title : m.name), 1), (v = m.child) != null && v.length || (w = m.generator) != null && w.length ? (de(),
                Xe(Ra(I(k9)), {
                    key: 0,
                    class: "arrow"
                })) : Nt("", !0)])], 10, q9), k("ul", {
                    class: We(["generator-menu__type-wrapper", m.active && "active"]),
                    itemscope: "",
                    itemtype: "https://schema.org/ItemList",
                    itemprop: "itemListElement"
                }, [(de(!0),
                Ae(Re, null, Dr(m.child, A => (de(),
                Ae("li", {
                    key: A.id,
                    itemtype: "https://schema.org/ItemList",
                    itemprop: "itemListElement",
                    itemscope: ""
                }, [oe(d, {
                    children: A
                }, null, 8, ["children"])]))), 128)), (de(!0),
                Ae(Re, null, Dr(m.generator, A => (de(),
                Ae("li", {
                    key: A.id,
                    itemtype: "https://schema.org/ItemList",
                    itemprop: "itemListElement",
                    itemscope: ""
                }, [oe(d, {
                    children: A
                }, null, 8, ["children"])]))), 128))], 2)], 2)
            }
            ), 256))])], 2)])
        }
    }
});
const G9 = Me({
    __name: "LeftSideMenu",
    setup(e) {
        return (t, r) => {
            const u = H9;
            return de(),
            Xe(u, {
                class: "left-menu-content content_block"
            })
        }
    }
});
const Ml = e => (qc("data-v-adbe60c8"),
e = e(),
jc(),
e)
  , W9 = {
    class: "content_block logo_block",
    itemprop: "name"
}
  , z9 = {
    version: "1.1",
    id: "verif.tools",
    xmlns: "http://www.w3.org/2000/svg",
    "xmlns:xlink": "http://www.w3.org/1999/xlink",
    x: "0px",
    y: "0px",
    viewBox: "0 0 599 387",
    width: "124",
    height: "80",
    style: {
        "enable-background": "new 0 0 599 387"
    },
    "xml:space": "preserve"
}
  , K9 = Ml( () => k("path", {
    id: "logo",
    d: `M483.04,209.96l6.65-1.27c2.11-0.4,3.67-2.19,3.8-4.33c0.25-4.03,0.39-8.1,0.39-12.2c0-4.1-0.13-8.17-0.39-12.2
                    c-0.13-2.14-1.69-3.93-3.8-4.33l-6.65-1.27c-17.28-3.31-21.78-25.94-7.08-35.61l5.7-3.75c1.79-1.18,2.55-3.43,1.85-5.46
                    c-2.65-7.74-5.77-15.27-9.33-22.53c-0.95-1.93-3.07-2.98-5.17-2.55l-6.68,1.38c-17.23,3.56-30.05-15.63-20.17-30.19l3.8-5.6
                    c1.21-1.78,1.04-4.14-0.38-5.75c-5.38-6.11-11.15-11.87-17.25-17.25c-1.61-1.42-3.98-1.58-5.75-0.38l-5.6,3.8
                    c-14.55,9.88-33.74-2.94-30.19-20.17l1.38-6.68c0.43-2.1-0.62-4.22-2.55-5.17c-7.26-3.57-14.79-6.69-22.53-9.33
                    c-2.03-0.69-4.28,0.06-5.46,1.85l-3.75,5.7c-9.67,14.7-32.3,10.19-35.61-7.08l-1.27-6.65c-0.4-2.11-2.19-3.67-4.33-3.8
                    c-4.03-0.25-8.1-0.39-12.2-0.39c-4.1,0-8.17,0.13-12.2,0.39c-2.14,0.13-3.93,1.69-4.33,3.8l-1.27,6.65
                    c-3.31,17.28-25.94,21.78-35.61,7.08l-3.75-5.7c-1.18-1.79-3.43-2.55-5.46-1.85c-7.74,2.65-15.27,5.77-22.53,9.33
                    c-1.93,0.95-2.98,3.07-2.55,5.17l1.38,6.68c3.56,17.23-15.63,30.05-30.19,20.17l-5.6-3.8c-1.78-1.21-4.14-1.04-5.75,0.38
                    c-6.11,5.38-11.87,11.15-17.25,17.25c-1.42,1.61-1.58,3.98-0.38,5.75l3.8,5.6c9.88,14.55-2.94,33.74-20.17,30.19l-6.68-1.38
                    c-2.1-0.43-4.22,0.62-5.17,2.55c-3.57,7.26-6.69,14.79-9.33,22.53c-0.69,2.03,0.06,4.28,1.85,5.46l5.7,3.75
                    c14.7,9.67,10.19,32.3-7.08,35.61l-6.65,1.27c-2.11,0.4-3.67,2.19-3.8,4.33c-0.25,4.03-0.39,8.1-0.39,12.2
                    c0,4.1,0.13,8.17,0.39,12.2c0.13,2.14,1.69,3.93,3.8,4.33l6.65,1.27c17.28,3.31,21.78,25.94,7.08,35.61l-5.7,3.75
                    c-1.79,1.18-2.55,3.43-1.85,5.46c2.65,7.74,5.77,15.27,9.33,22.53c0.95,1.93,3.07,2.98,5.17,2.55l6.68-1.38
                    c17.23-3.56,30.05,15.63,20.17,30.19l-3.8,5.6c-1.21,1.78-1.04,4.14,0.38,5.75c5.38,6.11,11.15,11.87,17.25,17.25
                    c1.61,1.42,3.98,1.58,5.75,0.38l5.6-3.8c14.55-9.88,33.74,2.94,30.19,20.17l-1.38,6.68c-0.43,2.1,0.62,4.22,2.55,5.17
                    c7.26,3.57,14.79,6.69,22.53,9.33c2.03,0.69,4.28-0.06,5.46-1.85l3.75-5.7c9.67-14.7,32.3-10.19,35.61,7.08l1.27,6.65
                    c0.4,2.11,2.19,3.67,4.33,3.8c4.03,0.25,8.1,0.39,12.2,0.39c4.1,0,8.17-0.13,12.2-0.39c2.14-0.13,3.93-1.69,4.33-3.8l1.27-6.65
                    c3.31-17.28,25.94-21.78,35.61-7.08l3.75,5.7c1.18,1.79,3.43,2.55,5.46,1.85c7.74-2.65,15.27-5.77,22.53-9.33
                    c1.93-0.95,2.98-3.07,2.55-5.17l-1.38-6.68c-3.56-17.23,15.63-30.05,30.19-20.17l5.6,3.8c1.78,1.21,4.14,1.04,5.75-0.38
                    c6.11-5.38,11.87-11.15,17.25-17.25c1.42-1.61,1.58-3.98,0.38-5.75l-3.8-5.6c-9.88-14.55,2.94-33.74,20.17-30.19l6.68,1.38
                    c2.1,0.43,4.22-0.62,5.17-2.55c3.57-7.26,6.69-14.79,9.33-22.53c0.69-2.03-0.06-4.28-1.85-5.46l-5.7-3.75
                    C461.26,235.9,465.76,213.26,483.04,209.96z M300.46,350.43c-87.41,0-158.28-70.86-158.28-158.28S213.04,33.87,300.46,33.87
                    s158.28,70.86,158.28,158.28S387.87,350.43,300.46,350.43z M300.46,63.37c-71.12,0-128.78,57.66-128.78,128.78
                    s57.66,128.78,128.78,128.78s128.78-57.66,128.78-128.78S371.58,63.37,300.46,63.37z M300.46,291.78
                    c-55.02,0-99.63-44.6-99.63-99.63s44.6-99.63,99.63-99.63s99.63,44.6,99.63,99.63S355.48,291.78,300.46,291.78z M300.46,46.4
                    c-80.5,0-145.75,65.26-145.75,145.75S219.96,337.9,300.46,337.9s145.75-65.26,145.75-145.75S380.95,46.4,300.46,46.4z
                    M300.46,332.13c-77.31,0-139.98-62.67-139.98-139.98S223.15,52.17,300.46,52.17s139.98,62.67,139.98,139.98
                    S377.77,332.13,300.46,332.13z M300.46,103.11c49.17,0,89.04,39.86,89.04,89.04s-39.86,89.04-89.04,89.04s-89.04-39.86-89.04-89.04
                    S251.28,103.11,300.46,103.11z`
}, null, -1))
  , Y9 = Ml( () => k("rect", {
    x: "0",
    y: "109",
    id: "whitelist_logo",
    width: "599",
    height: "166.54"
}, null, -1))
  , J9 = Ml( () => k("path", {
    id: "wsname_logo",
    d: `M45.75,210.05l15.12-50.18h15.31l-23.23,66.72H38.61l-23.14-66.73h15.26L45.75,210.05z M122.61,197.68h-26.4
                    v17.87h30.98v11.04H82.46v-66.72h44.64v11.14H96.21v15.9h26.4C122.61,186.91,122.61,197.68,122.61,197.68z M159.96,202.17H149v24.43
                    h-13.75v-66.72h24.79c7.88,0,13.96,1.76,18.24,5.27c4.28,3.51,6.42,8.48,6.42,14.89c0,4.55-0.99,8.35-2.96,11.39
                    c-1.97,3.04-4.96,5.46-8.96,7.26l14.44,27.27v0.64h-14.76L159.96,202.17z M149,191.03h11.09c3.45,0,6.13-0.88,8.02-2.63
                    c1.89-1.76,2.84-4.18,2.84-7.26c0-3.15-0.89-5.62-2.68-7.42c-1.79-1.8-4.53-2.7-8.23-2.7H149V191.03z M209.77,226.59h-13.75v-66.72
                    h13.75V226.59z M262.66,199.33h-26.4v27.27h-13.75v-66.72h43.45v11.14h-29.7v17.23h26.4V199.33z M345.79,171h-20.44v55.59H311.6V171
                    h-20.16v-11.14h54.35V171z M406.42,194.74c0,6.57-1.16,12.33-3.48,17.28c-2.32,4.95-5.65,8.77-9.97,11.46
                    c-4.32,2.69-9.28,4.03-14.87,4.03c-5.53,0-10.46-1.33-14.8-3.99c-4.34-2.66-7.7-6.45-10.08-11.39c-2.38-4.93-3.59-10.61-3.62-17.02
                    v-3.3c0-6.57,1.18-12.35,3.55-17.35c2.37-5,5.71-8.83,10.04-11.5c4.32-2.67,9.27-4.01,14.83-4.01s10.5,1.34,14.83,4.01
                    c4.32,2.67,7.67,6.51,10.04,11.5c2.37,4.99,3.55,10.76,3.55,17.3L406.42,194.74L406.42,194.74z M392.49,191.72
                    c0-7-1.25-12.31-3.76-15.95c-2.51-3.63-6.08-5.45-10.72-5.45c-4.61,0-8.17,1.79-10.68,5.38c-2.51,3.59-3.77,8.85-3.8,15.79v3.25
                    c0,6.81,1.25,12.1,3.76,15.86c2.51,3.76,6.11,5.64,10.82,5.64c4.61,0,8.16-1.81,10.63-5.43c2.48-3.62,3.73-8.9,3.76-15.83
                    L392.49,191.72L392.49,191.72z M471.22,194.74c0,6.57-1.16,12.33-3.48,17.28c-2.32,4.95-5.65,8.77-9.97,11.46
                    c-4.32,2.69-9.28,4.03-14.87,4.03c-5.53,0-10.46-1.33-14.8-3.99c-4.34-2.66-7.7-6.45-10.08-11.39c-2.38-4.93-3.59-10.61-3.62-17.02
                    v-3.3c0-6.57,1.18-12.35,3.55-17.35c2.37-5,5.71-8.83,10.04-11.5c4.32-2.67,9.27-4.01,14.83-4.01s10.5,1.34,14.83,4.01
                    c4.32,2.67,7.67,6.51,10.04,11.5c2.37,4.99,3.55,10.76,3.55,17.3L471.22,194.74L471.22,194.74z M457.29,191.72
                    c0-7-1.25-12.31-3.76-15.95c-2.51-3.63-6.08-5.45-10.72-5.45c-4.61,0-8.17,1.79-10.68,5.38c-2.51,3.59-3.77,8.85-3.8,15.79v3.25
                    c0,6.81,1.25,12.1,3.76,15.86c2.51,3.76,6.11,5.64,10.82,5.64c4.61,0,8.16-1.81,10.63-5.43c2.48-3.62,3.73-8.9,3.76-15.83
                    L457.29,191.72L457.29,191.72z M494.96,215.55h29.19v11.04h-42.94v-66.72h13.75V215.55z M566.63,209.09c0-2.6-0.92-4.59-2.75-5.98
                    s-5.13-2.86-9.9-4.4c-4.77-1.54-8.54-3.06-11.32-4.56c-7.58-4.09-11.36-9.61-11.36-16.54c0-3.6,1.02-6.82,3.05-9.65
                    s4.95-5.03,8.75-6.62c3.8-1.59,8.07-2.38,12.81-2.38c4.77,0,9.01,0.86,12.74,2.59c3.73,1.73,6.62,4.16,8.68,7.31
                    c2.06,3.15,3.09,6.72,3.09,10.72h-13.75c0-3.05-0.96-5.43-2.89-7.13c-1.92-1.7-4.63-2.54-8.11-2.54c-3.36,0-5.97,0.71-7.84,2.13
                    c-1.86,1.42-2.8,3.29-2.8,5.61c0,2.17,1.09,3.99,3.28,5.45c2.18,1.47,5.4,2.84,9.65,4.13c7.82,2.35,13.52,5.27,17.09,8.75
                    c3.57,3.48,5.36,7.82,5.36,13.02c0,5.77-2.18,10.3-6.55,13.59c-4.37,3.28-10.25,4.93-17.65,4.93c-5.13,0-9.81-0.94-14.02-2.82
                    c-4.22-1.88-7.43-4.45-9.65-7.72c-2.22-3.27-3.32-7.06-3.32-11.37h13.79c0,7.36,4.4,11.04,13.2,11.04c3.27,0,5.82-0.66,7.65-1.99
                    S566.63,211.47,566.63,209.09z M594.37,262.11H4.55c-2.33,0-4.21-1.89-4.21-4.21l0,0c0-2.33,1.89-4.21,4.21-4.21h589.82
                    c2.33,0,4.21,1.89,4.21,4.21l0,0C598.58,260.22,596.69,262.11,594.37,262.11z M594.37,130.62H4.55c-2.33,0-4.21-1.89-4.21-4.21l0,0
                    c0-2.33,1.89-4.21,4.21-4.21h589.82c2.33,0,4.21,1.89,4.21,4.21l0,0C598.58,128.73,596.69,130.62,594.37,130.62z`
}, null, -1))
  , X9 = [K9, Y9, J9]
  , Z9 = {
    __name: "HomeLink",
    setup(e) {
        return (t, r) => {
            const u = Qr("RouterLink");
            return de(),
            Xe(u, {
                to: {
                    name: "index"
                },
                itemprop: "url",
                "aria-label": "Go to home Page"
            }, {
                default: ke( () => [k("div", W9, [(de(),
                Ae("svg", z9, X9))])]),
                _: 1
            })
        }
    }
}
  , Q9 = fu(Z9, [["__scopeId", "data-v-adbe60c8"]])
  , ew = {
    class: "modal-content"
}
  , tw = {
    class: "modal-card"
}
  , rw = Me({
    __name: "FormModal",
    setup(e, {expose: t}) {
        const r = le(!1)
          , u = () => {
            r.value = !0
        }
          , n = () => {
            r.value = !1
        }
        ;
        return t({
            isOpen: r,
            open: u,
            close: n
        }),
        (a, s) => (de(),
        Xe(tl, {
            to: "body"
        }, [oe(Nn, {
            name: "fade-slow"
        }, {
            default: ke( () => [I(r) ? (de(),
            Ae("div", Ba({
                key: 0,
                class: "modal"
            }, a.$attrs, {
                onClick: s[1] || (s[1] = vi(i => n(), ["self"]))
            }), [k("div", ew, [k("div", tw, [hi(a.$slots, "default", {}, void 0, !0)]), k("span", {
                class: "modal-close",
                onClick: s[0] || (s[0] = i => n())
            })])], 16)) : Nt("", !0)]),
            _: 3
        })]))
    }
});
const Am = fu(rw, [["__scopeId", "data-v-66a5ce46"]])
  , uw = ["innerHTML"]
  , Dm = Me({
    __name: "GError",
    props: {
        errors: {
            default: () => []
        }
    },
    setup(e) {
        return (t, r) => (de(!0),
        Ae(Re, null, Dr(t.errors, u => (de(),
        Ae("small", {
            class: "text-danger",
            innerHTML: u.$message,
            key: u.$uid
        }, null, 8, uw))), 128))
    }
});
function kd(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var u = Object.getOwnPropertySymbols(e);
        t && (u = u.filter(function(n) {
            return Object.getOwnPropertyDescriptor(e, n).enumerable
        })),
        r.push.apply(r, u)
    }
    return r
}
function Gr(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? kd(Object(r), !0).forEach(function(u) {
            nw(e, u, r[u])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : kd(Object(r)).forEach(function(u) {
            Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(r, u))
        })
    }
    return e
}
function nw(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r,
    e
}
function Id(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
    return Object.keys(e).reduce( (r, u) => (t.includes(u) || (r[u] = I(e[u])),
    r), {})
}
function Zs(e) {
    return typeof e == "function"
}
function aw(e) {
    return nr(e) || Lu(e)
}
function wm(e, t, r) {
    let u = e;
    const n = t.split(".");
    for (let a = 0; a < n.length; a++) {
        if (!u[n[a]])
            return r;
        u = u[n[a]]
    }
    return u
}
function wo(e, t, r) {
    return ne( () => e.some(u => wm(t, u, {
        [r]: !1
    })[r]))
}
function $d(e, t, r) {
    return ne( () => e.reduce( (u, n) => {
        const a = wm(t, n, {
            [r]: !1
        })[r] || [];
        return u.concat(a)
    }
    , []))
}
function Cm(e, t, r, u) {
    return e.call(u, I(t), I(r), u)
}
function xm(e) {
    return e.$valid !== void 0 ? !e.$valid : !e
}
function sw(e, t, r, u, n, a, s) {
    let {$lazy: i, $rewardEarly: c} = n
      , o = arguments.length > 7 && arguments[7] !== void 0 ? arguments[7] : []
      , l = arguments.length > 8 ? arguments[8] : void 0
      , f = arguments.length > 9 ? arguments[9] : void 0
      , p = arguments.length > 10 ? arguments[10] : void 0;
    const h = le(!!u.value)
      , d = le(0);
    r.value = !1;
    const m = at([t, u].concat(o, p), () => {
        if (i && !u.value || c && !f.value && !r.value)
            return;
        let v;
        try {
            v = Cm(e, t, l, s)
        } catch (w) {
            v = Promise.reject(w)
        }
        d.value++,
        r.value = !!d.value,
        h.value = !1,
        Promise.resolve(v).then(w => {
            d.value--,
            r.value = !!d.value,
            a.value = w,
            h.value = xm(w)
        }
        ).catch(w => {
            d.value--,
            r.value = !!d.value,
            a.value = w,
            h.value = !0
        }
        )
    }
    , {
        immediate: !0,
        deep: typeof t == "object"
    });
    return {
        $invalid: h,
        $unwatch: m
    }
}
function iw(e, t, r, u, n, a, s, i) {
    let {$lazy: c, $rewardEarly: o} = u;
    const l = () => ({})
      , f = ne( () => {
        if (c && !r.value || o && !i.value)
            return !1;
        let p = !0;
        try {
            const h = Cm(e, t, s, a);
            n.value = h,
            p = xm(h)
        } catch (h) {
            n.value = h
        }
        return p
    }
    );
    return {
        $unwatch: l,
        $invalid: f
    }
}
function ow(e, t, r, u, n, a, s, i, c, o, l) {
    const f = le(!1)
      , p = e.$params || {}
      , h = le(null);
    let d, m;
    e.$async ? {$invalid: d, $unwatch: m} = sw(e.$validator, t, f, r, u, h, n, e.$watchTargets, c, o, l) : {$invalid: d, $unwatch: m} = iw(e.$validator, t, r, u, h, n, c, o);
    const v = e.$message;
    return {
        $message: Zs(v) ? ne( () => v(Id({
            $pending: f,
            $invalid: d,
            $params: Id(p),
            $model: t,
            $response: h,
            $validator: a,
            $propertyPath: i,
            $property: s
        }))) : v || "",
        $params: p,
        $pending: f,
        $invalid: d,
        $response: h,
        $unwatch: m
    }
}
function cw() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    const t = I(e)
      , r = Object.keys(t)
      , u = {}
      , n = {}
      , a = {};
    let s = null;
    return r.forEach(i => {
        const c = t[i];
        switch (!0) {
        case Zs(c.$validator):
            u[i] = c;
            break;
        case Zs(c):
            u[i] = {
                $validator: c
            };
            break;
        case i === "$validationGroups":
            s = c;
            break;
        case i.startsWith("$"):
            a[i] = c;
            break;
        default:
            n[i] = c
        }
    }
    ),
    {
        rules: u,
        nestedValidators: n,
        config: a,
        validationGroups: s
    }
}
const lw = "__root";
function fw(e, t, r, u, n, a, s, i, c) {
    const o = Object.keys(e)
      , l = u.get(n, e)
      , f = le(!1)
      , p = le(!1)
      , h = le(0);
    if (l) {
        if (!l.$partial)
            return l;
        l.$unwatch(),
        f.value = l.$dirty.value
    }
    const d = {
        $dirty: f,
        $path: n,
        $touch: () => {
            f.value || (f.value = !0)
        }
        ,
        $reset: () => {
            f.value && (f.value = !1)
        }
        ,
        $commit: () => {}
    };
    return o.length ? (o.forEach(m => {
        d[m] = ow(e[m], t, d.$dirty, a, s, m, r, n, c, p, h)
    }
    ),
    d.$externalResults = ne( () => i.value ? [].concat(i.value).map( (m, v) => ({
        $propertyPath: n,
        $property: r,
        $validator: "$externalResults",
        $uid: `${n}-externalResult-${v}`,
        $message: m,
        $params: {},
        $response: null,
        $pending: !1
    })) : []),
    d.$invalid = ne( () => {
        const m = o.some(v => I(d[v].$invalid));
        return p.value = m,
        !!d.$externalResults.value.length || m
    }
    ),
    d.$pending = ne( () => o.some(m => I(d[m].$pending))),
    d.$error = ne( () => d.$dirty.value ? d.$pending.value || d.$invalid.value : !1),
    d.$silentErrors = ne( () => o.filter(m => I(d[m].$invalid)).map(m => {
        const v = d[m];
        return Yt({
            $propertyPath: n,
            $property: r,
            $validator: m,
            $uid: `${n}-${m}`,
            $message: v.$message,
            $params: v.$params,
            $response: v.$response,
            $pending: v.$pending
        })
    }
    ).concat(d.$externalResults.value)),
    d.$errors = ne( () => d.$dirty.value ? d.$silentErrors.value : []),
    d.$unwatch = () => o.forEach(m => {
        d[m].$unwatch()
    }
    ),
    d.$commit = () => {
        p.value = !0,
        h.value = Date.now()
    }
    ,
    u.set(n, e, d),
    d) : (l && u.set(n, e, d),
    d)
}
function dw(e, t, r, u, n, a, s) {
    const i = Object.keys(e);
    return i.length ? i.reduce( (c, o) => (c[o] = wc({
        validations: e[o],
        state: t,
        key: o,
        parentKey: r,
        resultsCache: u,
        globalConfig: n,
        instance: a,
        externalResults: s
    }),
    c), {}) : {}
}
function pw(e, t, r) {
    const u = ne( () => [t, r].filter(d => d).reduce( (d, m) => d.concat(Object.values(I(m))), []))
      , n = ne({
        get() {
            return e.$dirty.value || (u.value.length ? u.value.every(d => d.$dirty) : !1)
        },
        set(d) {
            e.$dirty.value = d
        }
    })
      , a = ne( () => {
        const d = I(e.$silentErrors) || []
          , m = u.value.filter(v => (I(v).$silentErrors || []).length).reduce( (v, w) => v.concat(...w.$silentErrors), []);
        return d.concat(m)
    }
    )
      , s = ne( () => {
        const d = I(e.$errors) || []
          , m = u.value.filter(v => (I(v).$errors || []).length).reduce( (v, w) => v.concat(...w.$errors), []);
        return d.concat(m)
    }
    )
      , i = ne( () => u.value.some(d => d.$invalid) || I(e.$invalid) || !1)
      , c = ne( () => u.value.some(d => I(d.$pending)) || I(e.$pending) || !1)
      , o = ne( () => u.value.some(d => d.$dirty) || u.value.some(d => d.$anyDirty) || n.value)
      , l = ne( () => n.value ? c.value || i.value : !1)
      , f = () => {
        e.$touch(),
        u.value.forEach(d => {
            d.$touch()
        }
        )
    }
      , p = () => {
        e.$commit(),
        u.value.forEach(d => {
            d.$commit()
        }
        )
    }
      , h = () => {
        e.$reset(),
        u.value.forEach(d => {
            d.$reset()
        }
        )
    }
    ;
    return u.value.length && u.value.every(d => d.$dirty) && f(),
    {
        $dirty: n,
        $errors: s,
        $invalid: i,
        $anyDirty: o,
        $error: l,
        $pending: c,
        $touch: f,
        $reset: h,
        $silentErrors: a,
        $commit: p
    }
}
function wc(e) {
    let {validations: t, state: r, key: u, parentKey: n, childResults: a, resultsCache: s, globalConfig: i={}, instance: c, externalResults: o} = e;
    const l = n ? `${n}.${u}` : u
      , {rules: f, nestedValidators: p, config: h, validationGroups: d} = cw(t)
      , m = Gr(Gr({}, i), h)
      , v = u ? ne( () => {
        const ue = I(r);
        return ue ? I(ue[u]) : void 0
    }
    ) : r
      , w = Gr({}, I(o) || {})
      , A = ne( () => {
        const ue = I(o);
        return u ? ue ? I(ue[u]) : void 0 : ue
    }
    )
      , g = fw(f, v, u, s, l, m, c, A, r)
      , b = dw(p, v, l, s, m, c, A)
      , y = {};
    d && Object.entries(d).forEach(ue => {
        let[fe,be] = ue;
        y[fe] = {
            $invalid: wo(be, b, "$invalid"),
            $error: wo(be, b, "$error"),
            $pending: wo(be, b, "$pending"),
            $errors: $d(be, b, "$errors"),
            $silentErrors: $d(be, b, "$silentErrors")
        }
    }
    );
    const {$dirty: E, $errors: x, $invalid: L, $anyDirty: R, $error: q, $pending: O, $touch: S, $reset: F, $silentErrors: W, $commit: z} = pw(g, b, a)
      , K = u ? ne({
        get: () => I(v),
        set: ue => {
            E.value = !0;
            const fe = I(r)
              , be = I(o);
            be && (be[u] = w[u]),
            Be(fe[u]) ? fe[u].value = ue : fe[u] = ue
        }
    }) : null;
    u && m.$autoDirty && at(v, () => {
        E.value || S();
        const ue = I(o);
        ue && (ue[u] = w[u])
    }
    , {
        flush: "sync"
    });
    async function ae() {
        return S(),
        m.$rewardEarly && (z(),
        await cr()),
        await cr(),
        new Promise(ue => {
            if (!O.value)
                return ue(!L.value);
            const fe = at(O, () => {
                ue(!L.value),
                fe()
            }
            )
        }
        )
    }
    function X(ue) {
        return (a.value || {})[ue]
    }
    function Q() {
        Be(o) ? o.value = w : Object.keys(w).length === 0 ? Object.keys(o).forEach(ue => {
            delete o[ue]
        }
        ) : Object.assign(o, w)
    }
    return Yt(Gr(Gr(Gr({}, g), {}, {
        $model: K,
        $dirty: E,
        $error: q,
        $errors: x,
        $invalid: L,
        $anyDirty: R,
        $pending: O,
        $touch: S,
        $reset: F,
        $path: l || lw,
        $silentErrors: W,
        $validate: ae,
        $commit: z
    }, a && {
        $getResultsForChild: X,
        $clearExternalResults: Q,
        $validationGroups: y
    }), b))
}
class hw {
    constructor() {
        this.storage = new Map
    }
    set(t, r, u) {
        this.storage.set(t, {
            rules: r,
            result: u
        })
    }
    checkRulesValidity(t, r, u) {
        const n = Object.keys(u)
          , a = Object.keys(r);
        return a.length !== n.length || !a.every(i => n.includes(i)) ? !1 : a.every(i => r[i].$params ? Object.keys(r[i].$params).every(c => I(u[i].$params[c]) === I(r[i].$params[c])) : !0)
    }
    get(t, r) {
        const u = this.storage.get(t);
        if (!u)
            return;
        const {rules: n, result: a} = u
          , s = this.checkRulesValidity(t, r, n)
          , i = a.$unwatch ? a.$unwatch : () => ({});
        return s ? a : {
            $dirty: a.$dirty,
            $partial: !0,
            $unwatch: i
        }
    }
}
const Cs = {
    COLLECT_ALL: !0,
    COLLECT_NONE: !1
}
  , Md = Symbol("vuelidate#injectChildResults")
  , qd = Symbol("vuelidate#removeChildResults");
function mw(e) {
    let {$scope: t, instance: r} = e;
    const u = {}
      , n = le([])
      , a = ne( () => n.value.reduce( (l, f) => (l[f] = I(u[f]),
    l), {}));
    function s(l, f) {
        let {$registerAs: p, $scope: h, $stopPropagation: d} = f;
        d || t === Cs.COLLECT_NONE || h === Cs.COLLECT_NONE || t !== Cs.COLLECT_ALL && t !== h || (u[p] = l,
        n.value.push(p))
    }
    r.__vuelidateInjectInstances = [].concat(r.__vuelidateInjectInstances || [], s);
    function i(l) {
        n.value = n.value.filter(f => f !== l),
        delete u[l]
    }
    r.__vuelidateRemoveInstances = [].concat(r.__vuelidateRemoveInstances || [], i);
    const c = ze(Md, []);
    xu(Md, r.__vuelidateInjectInstances);
    const o = ze(qd, []);
    return xu(qd, r.__vuelidateRemoveInstances),
    {
        childResults: a,
        sendValidationResultsToParent: c,
        removeValidationResultsFromParent: o
    }
}
function Tm(e) {
    return new Proxy(e,{
        get(t, r) {
            return typeof t[r] == "object" ? Tm(t[r]) : ne( () => t[r])
        }
    })
}
let jd = 0;
function Om(e, t) {
    var r;
    let u = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    arguments.length === 1 && (u = e,
    e = void 0,
    t = void 0);
    let {$registerAs: n, $scope: a=Cs.COLLECT_ALL, $stopPropagation: s, $externalResults: i, currentVueInstance: c} = u;
    const o = c || ((r = dt()) === null || r === void 0 ? void 0 : r.proxy)
      , l = o ? o.$options : {};
    n || (jd += 1,
    n = `_vuelidate_${jd}`);
    const f = le({})
      , p = new hw
      , {childResults: h, sendValidationResultsToParent: d, removeValidationResultsFromParent: m} = o ? mw({
        $scope: a,
        instance: o
    }) : {
        childResults: le({})
    };
    if (!e && l.validations) {
        const v = l.validations;
        t = le({}),
        Gc( () => {
            t.value = o,
            at( () => Zs(v) ? v.call(t.value, new Tm(t.value)) : v, w => {
                f.value = wc({
                    validations: w,
                    state: t,
                    childResults: h,
                    resultsCache: p,
                    globalConfig: u,
                    instance: o,
                    externalResults: i || o.vuelidateExternalResults
                })
            }
            , {
                immediate: !0
            })
        }
        ),
        u = l.validationsConfig || u
    } else {
        const v = Be(e) || aw(e) ? e : Yt(e || {});
        at(v, w => {
            f.value = wc({
                validations: w,
                state: t,
                childResults: h,
                resultsCache: p,
                globalConfig: u,
                instance: o ?? {},
                externalResults: i
            })
        }
        , {
            immediate: !0
        })
    }
    return o && (d.forEach(v => v(f, {
        $registerAs: n,
        $scope: a,
        $stopPropagation: s
    })),
    ou( () => m.forEach(v => v(n)))),
    ne( () => Gr(Gr({}, I(f.value)), h.value))
}
function Ud(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var u = Object.getOwnPropertySymbols(e);
        t && (u = u.filter(function(n) {
            return Object.getOwnPropertyDescriptor(e, n).enumerable
        })),
        r.push.apply(r, u)
    }
    return r
}
function xn(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Ud(Object(r), !0).forEach(function(u) {
            gw(e, u, r[u])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ud(Object(r)).forEach(function(u) {
            Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(r, u))
        })
    }
    return e
}
function gw(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r,
    e
}
function Oa(e) {
    return typeof e == "function"
}
function Qs(e) {
    return e !== null && typeof e == "object" && !Array.isArray(e)
}
function zi(e) {
    return Oa(e.$validator) ? xn({}, e) : {
        $validator: e
    }
}
function bw(e) {
    return Qs(e) && Oa(e.then)
}
function au(e) {
    return typeof e == "object" ? e.$valid : e
}
function qu(e) {
    return e.$validator || e
}
function ql(e, t) {
    if (!Qs(e))
        throw new Error(`[@vuelidate/validators]: First parameter to "withParams" should be an object, provided ${typeof e}`);
    if (!Qs(t) && !Oa(t))
        throw new Error("[@vuelidate/validators]: Validator must be a function or object with $validator parameter");
    const r = zi(t);
    return r.$params = xn(xn({}, r.$params || {}), e),
    r
}
function Sa(e, t) {
    if (!Oa(e) && typeof I(e) != "string")
        throw new Error(`[@vuelidate/validators]: First parameter to "withMessage" should be string or a function returning a string, provided ${typeof e}`);
    if (!Qs(t) && !Oa(t))
        throw new Error("[@vuelidate/validators]: Validator must be a function or object with $validator parameter");
    const r = zi(t);
    return r.$message = e,
    r
}
function vw(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
    const r = zi(e);
    return xn(xn({}, r), {}, {
        $async: !0,
        $watchTargets: t
    })
}
function _w(e) {
    return {
        $validator(t) {
            for (var r = arguments.length, u = new Array(r > 1 ? r - 1 : 0), n = 1; n < r; n++)
                u[n - 1] = arguments[n];
            return I(t).reduce( (a, s, i) => {
                const c = Object.entries(s).reduce( (o, l) => {
                    let[f,p] = l;
                    const h = e[f] || {}
                      , d = Object.entries(h).reduce( (m, v) => {
                        let[w,A] = v;
                        const b = qu(A).call(this, p, s, i, ...u)
                          , y = au(b);
                        if (m.$data[w] = b,
                        m.$data.$invalid = !y || !!m.$data.$invalid,
                        m.$data.$error = m.$data.$invalid,
                        !y) {
                            let E = A.$message || "";
                            const x = A.$params || {};
                            typeof E == "function" && (E = E({
                                $pending: !1,
                                $invalid: !y,
                                $params: x,
                                $model: p,
                                $response: b
                            })),
                            m.$errors.push({
                                $property: f,
                                $message: E,
                                $params: x,
                                $response: b,
                                $model: p,
                                $pending: !1,
                                $validator: w
                            })
                        }
                        return {
                            $valid: m.$valid && y,
                            $data: m.$data,
                            $errors: m.$errors
                        }
                    }
                    , {
                        $valid: !0,
                        $data: {},
                        $errors: []
                    });
                    return o.$data[f] = d.$data,
                    o.$errors[f] = d.$errors,
                    {
                        $valid: o.$valid && d.$valid,
                        $data: o.$data,
                        $errors: o.$errors
                    }
                }
                , {
                    $valid: !0,
                    $data: {},
                    $errors: {}
                });
                return {
                    $valid: a.$valid && c.$valid,
                    $data: a.$data.concat(c.$data),
                    $errors: a.$errors.concat(c.$errors)
                }
            }
            , {
                $valid: !0,
                $data: [],
                $errors: []
            })
        },
        $message: t => {
            let {$response: r} = t;
            return r ? r.$errors.map(u => Object.values(u).map(n => n.map(a => a.$message)).reduce( (n, a) => n.concat(a), [])) : []
        }
    }
}
const Bt = e => {
    if (e = I(e),
    Array.isArray(e))
        return !!e.length;
    if (e == null)
        return !1;
    if (e === !1)
        return !0;
    if (e instanceof Date)
        return !isNaN(e.getTime());
    if (typeof e == "object") {
        for (let t in e)
            return !0;
        return !1
    }
    return !!String(e).length
}
  , jl = e => (e = I(e),
Array.isArray(e) ? e.length : typeof e == "object" ? Object.keys(e).length : String(e).length);
function hu() {
    for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
        t[r] = arguments[r];
    return u => (u = I(u),
    !Bt(u) || t.every(n => (n.lastIndex = 0,
    n.test(u))))
}
var Sm = Object.freeze({
    __proto__: null,
    forEach: _w,
    len: jl,
    normalizeValidatorObject: zi,
    regex: hu,
    req: Bt,
    unwrap: I,
    unwrapNormalizedValidator: qu,
    unwrapValidatorResponse: au,
    withAsync: vw,
    withMessage: Sa,
    withParams: ql
})
  , yw = hu(/^[a-zA-Z]*$/)
  , Ew = {
    $validator: yw,
    $message: "The value is not alphabetical",
    $params: {
        type: "alpha"
    }
}
  , Aw = hu(/^[a-zA-Z0-9]*$/)
  , Dw = {
    $validator: Aw,
    $message: "The value must be alpha-numeric",
    $params: {
        type: "alphaNum"
    }
}
  , ww = hu(/^\d*(\.\d+)?$/)
  , Cw = {
    $validator: ww,
    $message: "Value must be numeric",
    $params: {
        type: "numeric"
    }
};
function xw(e, t) {
    return r => !Bt(r) || (!/\s/.test(r) || r instanceof Date) && +I(e) <= +r && +I(t) >= +r
}
function Tw(e, t) {
    return {
        $validator: xw(e, t),
        $message: r => {
            let {$params: u} = r;
            return `The value must be between ${u.min} and ${u.max}`
        }
        ,
        $params: {
            min: e,
            max: t,
            type: "between"
        }
    }
}
const Ow = /^(?:[A-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9]{2,}(?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/i;
var Sw = hu(Ow)
  , Lm = {
    $validator: Sw,
    $message: "Value is not a valid email address",
    $params: {
        type: "email"
    }
};
function Lw(e) {
    if (!Bt(e))
        return !0;
    if (typeof e != "string")
        return !1;
    const t = e.split(".");
    return t.length === 4 && t.every(Nw)
}
const Nw = e => {
    if (e.length > 3 || e.length === 0 || e[0] === "0" && e !== "0" || !e.match(/^\d+$/))
        return !1;
    const t = +e | 0;
    return t >= 0 && t <= 255
}
;
var Rw = {
    $validator: Lw,
    $message: "The value is not a valid IP address",
    $params: {
        type: "ipAddress"
    }
};
function Pw() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : ":";
    return t => {
        if (e = I(e),
        !Bt(t))
            return !0;
        if (typeof t != "string")
            return !1;
        const r = typeof e == "string" && e !== "" ? t.split(e) : t.length === 12 || t.length === 16 ? t.match(/.{2}/g) : null;
        return r !== null && (r.length === 6 || r.length === 8) && r.every(Fw)
    }
}
const Fw = e => e.toLowerCase().match(/^[0-9a-f]{2}$/);
function Bw(e) {
    return {
        $validator: Pw(e),
        $message: "The value is not a valid MAC Address",
        $params: {
            type: "macAddress"
        }
    }
}
function kw(e) {
    return t => !Bt(t) || jl(t) <= I(e)
}
function Nm(e) {
    return {
        $validator: kw(e),
        $message: t => {
            let {$params: r} = t;
            return `The maximum length allowed is ${r.max}`
        }
        ,
        $params: {
            max: e,
            type: "maxLength"
        }
    }
}
function Iw(e) {
    return t => !Bt(t) || jl(t) >= I(e)
}
function Rm(e) {
    return {
        $validator: Iw(e),
        $message: t => {
            let {$params: r} = t;
            return `This field should be at least ${r.min} characters long`
        }
        ,
        $params: {
            min: e,
            type: "minLength"
        }
    }
}
function $w(e) {
    return typeof e == "string" && (e = e.trim()),
    Bt(e)
}
var Pm = {
    $validator: $w,
    $message: "Value is required",
    $params: {
        type: "required"
    }
};
const Vd = (e, t) => e ? Bt(typeof t == "string" ? t.trim() : t) : !0;
function Mw(e) {
    return function(t, r) {
        if (typeof e != "function")
            return Vd(I(e), t);
        const u = e.call(this, t, r);
        return Vd(u, t)
    }
}
function Fm(e) {
    return {
        $validator: Mw(e),
        $message: "The value is required",
        $params: {
            type: "requiredIf",
            prop: e
        }
    }
}
const Hd = (e, t) => e ? !0 : Bt(typeof t == "string" ? t.trim() : t);
function qw(e) {
    return function(t, r) {
        if (typeof e != "function")
            return Hd(I(e), t);
        const u = e.call(this, t, r);
        return Hd(u, t)
    }
}
function jw(e) {
    return {
        $validator: qw(e),
        $message: "The value is required",
        $params: {
            type: "requiredUnless",
            prop: e
        }
    }
}
function Uw(e) {
    return t => I(t) === I(e)
}
function Bm(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "other";
    return {
        $validator: Uw(e),
        $message: r => `The value must be equal to the ${t} value`,
        $params: {
            equalTo: e,
            otherName: t,
            type: "sameAs"
        }
    }
}
const Vw = /^(?:(?:(?:https?|ftp):)?\/\/)(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u00a1-\uffff][a-z0-9\u00a1-\uffff_-]{0,62})?[a-z0-9\u00a1-\uffff]\.)+(?:[a-z\u00a1-\uffff]{2,}\.?))(?::\d{2,5})?(?:[/?#]\S*)?$/i;
var Hw = hu(Vw)
  , Gw = {
    $validator: Hw,
    $message: "The value is not a valid URL address",
    $params: {
        type: "url"
    }
};
function Ww(e) {
    return function() {
        for (var t = arguments.length, r = new Array(t), u = 0; u < t; u++)
            r[u] = arguments[u];
        return e.reduce( (n, a) => au(n) ? n : qu(a).apply(this, r), !1)
    }
}
function zw(e) {
    return function() {
        for (var t = arguments.length, r = new Array(t), u = 0; u < t; u++)
            r[u] = arguments[u];
        return e.reduce(async (n, a) => {
            const s = await n;
            return au(s) ? s : qu(a).apply(this, r)
        }
        , Promise.resolve(!1))
    }
}
function Kw() {
    for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
        t[r] = arguments[r];
    const u = t.some(s => s.$async)
      , n = t.reduce( (s, i) => i.$watchTargets ? s.concat(i.$watchTargets) : s, []);
    let a = () => !1;
    return t.length && (a = u ? zw(t) : Ww(t)),
    {
        $async: u,
        $validator: a,
        $watchTargets: n
    }
}
function Yw() {
    return ql({
        type: "or"
    }, Sa("The value does not match any of the provided validators", Kw(...arguments)))
}
function Jw(e) {
    return function() {
        for (var t = arguments.length, r = new Array(t), u = 0; u < t; u++)
            r[u] = arguments[u];
        return e.reduce( (n, a) => au(n) ? qu(a).apply(this, r) : n, !0)
    }
}
function Xw(e) {
    return function() {
        for (var t = arguments.length, r = new Array(t), u = 0; u < t; u++)
            r[u] = arguments[u];
        return e.reduce(async (n, a) => {
            const s = await n;
            return au(s) ? qu(a).apply(this, r) : s
        }
        , Promise.resolve(!0))
    }
}
function Zw() {
    for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
        t[r] = arguments[r];
    const u = t.some(s => s.$async)
      , n = t.reduce( (s, i) => i.$watchTargets ? s.concat(i.$watchTargets) : s, []);
    let a = () => !1;
    return t.length && (a = u ? Xw(t) : Jw(t)),
    {
        $async: u,
        $validator: a,
        $watchTargets: n
    }
}
function Qw() {
    return ql({
        type: "and"
    }, Sa("The value does not match all of the provided validators", Zw(...arguments)))
}
function eC(e) {
    return function(t, r) {
        if (!Bt(t))
            return !0;
        const u = qu(e).call(this, t, r);
        return bw(u) ? u.then(n => !au(n)) : !au(u)
    }
}
function tC(e) {
    return {
        $validator: eC(e),
        $message: "The value does not match the provided validator",
        $params: {
            type: "not"
        }
    }
}
function rC(e) {
    return t => !Bt(t) || (!/\s/.test(t) || t instanceof Date) && +t >= +I(e)
}
function km(e) {
    return {
        $validator: rC(e),
        $message: t => {
            let {$params: r} = t;
            return `The minimum value allowed is ${r.min}`
        }
        ,
        $params: {
            min: e,
            type: "minValue"
        }
    }
}
function uC(e) {
    return t => !Bt(t) || (!/\s/.test(t) || t instanceof Date) && +t <= +I(e)
}
var nC = e => ({
    $validator: uC(e),
    $message: t => {
        let {$params: r} = t;
        return `The maximum value allowed is ${r.max}`
    }
    ,
    $params: {
        max: e,
        type: "maxValue"
    }
})
  , aC = hu(/(^[0-9]*$)|(^-[0-9]+$)/)
  , Im = {
    $validator: aC,
    $message: "Value is not an integer",
    $params: {
        type: "integer"
    }
}
  , sC = hu(/^[-]?\d*(\.\d+)?$/)
  , iC = {
    $validator: sC,
    $message: "Value must be decimal",
    $params: {
        type: "decimal"
    }
};
function oC(e) {
    let {t, messagePath: r=n => {
        let {$validator: a} = n;
        return `validations.${a}`
    }
    , messageParams: u=n => n} = e;
    return function(a) {
        let {withArguments: s=!1, messagePath: i=r, messageParams: c=u} = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        function o(l) {
            return t(i(l), c(xn({
                model: l.$model,
                property: l.$property,
                pending: l.$pending,
                invalid: l.$invalid,
                response: l.$response,
                validator: l.$validator,
                propertyPath: l.$propertyPath
            }, l.$params)))
        }
        return s && typeof a == "function" ? function() {
            return Sa(o, a(...arguments))
        }
        : Sa(o, a)
    }
}
const cC = Object.freeze(Object.defineProperty({
    __proto__: null,
    alpha: Ew,
    alphaNum: Dw,
    and: Qw,
    between: Tw,
    createI18nMessage: oC,
    decimal: iC,
    email: Lm,
    helpers: Sm,
    integer: Im,
    ipAddress: Rw,
    macAddress: Bw,
    maxLength: Nm,
    maxValue: nC,
    minLength: Rm,
    minValue: km,
    not: tC,
    numeric: Cw,
    or: Yw,
    required: Pm,
    requiredIf: Fm,
    requiredUnless: jw,
    sameAs: Bm,
    url: Gw
}, Symbol.toStringTag, {
    value: "Module"
}));
function $m() {
    const {t: e} = Nr()
      , {createI18nMessage: t} = cC
      , r = t({
        t: e
    })
      , u = r(Pm)
      , n = r(Lm)
      , a = r(Rm, {
        withArguments: !0
    })
      , s = r(Nm, {
        withArguments: !0
    })
      , i = r(km, {
        withArguments: !0
    })
      , c = r(Fm, {
        withArguments: !0
    })
      , o = r(Bm, {
        withArguments: !0
    })
      , l = r(Sm.regex(/^[0-9\-\+]{9,15}$/), {
        messagePath: () => "validations.phone"
    })
      , f = r(Im);
    return {
        required: u,
        email: n,
        minLength: a,
        maxLength: s,
        minValue: i,
        requiredIf: c,
        sameAs: o,
        phone: l,
        integer: f
    }
}
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var It = function() {
    return It = Object.assign || function(t) {
        for (var r, u = 1, n = arguments.length; u < n; u++) {
            r = arguments[u];
            for (var a in r)
                Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a])
        }
        return t
    }
    ,
    It.apply(this, arguments)
}, lC = function() {
    function e(t) {
        this.options = t,
        this.listeners = {}
    }
    return e.prototype.on = function(t, r) {
        var u = this.listeners[t] || [];
        this.listeners[t] = u.concat([r])
    }
    ,
    e.prototype.triggerEvent = function(t, r) {
        var u = this
          , n = this.listeners[t] || [];
        n.forEach(function(a) {
            return a({
                target: u,
                event: r
            })
        })
    }
    ,
    e
}(), Tn;
(function(e) {
    e[e.Add = 0] = "Add",
    e[e.Remove = 1] = "Remove"
}
)(Tn || (Tn = {}));
var fC = function() {
    function e() {
        this.notifications = []
    }
    return e.prototype.push = function(t) {
        this.notifications.push(t),
        this.updateFn(t, Tn.Add, this.notifications)
    }
    ,
    e.prototype.splice = function(t, r) {
        var u = this.notifications.splice(t, r)[0];
        return this.updateFn(u, Tn.Remove, this.notifications),
        u
    }
    ,
    e.prototype.indexOf = function(t) {
        return this.notifications.indexOf(t)
    }
    ,
    e.prototype.onUpdate = function(t) {
        this.updateFn = t
    }
    ,
    e
}(), Yr;
(function(e) {
    e.Dismiss = "dismiss",
    e.Click = "click"
}
)(Yr || (Yr = {}));
var Gd = {
    types: [{
        type: "success",
        className: "notyf__toast--success",
        backgroundColor: "#3dc763",
        icon: {
            className: "notyf__icon--success",
            tagName: "i"
        }
    }, {
        type: "error",
        className: "notyf__toast--error",
        backgroundColor: "#ed3d3d",
        icon: {
            className: "notyf__icon--error",
            tagName: "i"
        }
    }],
    duration: 2e3,
    ripple: !0,
    position: {
        x: "right",
        y: "bottom"
    },
    dismissible: !1
}
  , dC = function() {
    function e() {
        this.notifications = [],
        this.events = {},
        this.X_POSITION_FLEX_MAP = {
            left: "flex-start",
            center: "center",
            right: "flex-end"
        },
        this.Y_POSITION_FLEX_MAP = {
            top: "flex-start",
            center: "center",
            bottom: "flex-end"
        };
        var t = document.createDocumentFragment()
          , r = this._createHTMLElement({
            tagName: "div",
            className: "notyf"
        });
        t.appendChild(r),
        document.body.appendChild(t),
        this.container = r,
        this.animationEndEventName = this._getAnimationEndEventName(),
        this._createA11yContainer()
    }
    return e.prototype.on = function(t, r) {
        var u;
        this.events = It(It({}, this.events), (u = {},
        u[t] = r,
        u))
    }
    ,
    e.prototype.update = function(t, r) {
        r === Tn.Add ? this.addNotification(t) : r === Tn.Remove && this.removeNotification(t)
    }
    ,
    e.prototype.removeNotification = function(t) {
        var r = this, u = this._popRenderedNotification(t), n;
        if (u) {
            n = u.node,
            n.classList.add("notyf__toast--disappear");
            var a;
            n.addEventListener(this.animationEndEventName, a = function(s) {
                s.target === n && (n.removeEventListener(r.animationEndEventName, a),
                r.container.removeChild(n))
            }
            )
        }
    }
    ,
    e.prototype.addNotification = function(t) {
        var r = this._renderNotification(t);
        this.notifications.push({
            notification: t,
            node: r
        }),
        this._announce(t.options.message || "Notification")
    }
    ,
    e.prototype._renderNotification = function(t) {
        var r, u = this._buildNotificationCard(t), n = t.options.className;
        return n && (r = u.classList).add.apply(r, n.split(" ")),
        this.container.appendChild(u),
        u
    }
    ,
    e.prototype._popRenderedNotification = function(t) {
        for (var r = -1, u = 0; u < this.notifications.length && r < 0; u++)
            this.notifications[u].notification === t && (r = u);
        if (r !== -1)
            return this.notifications.splice(r, 1)[0]
    }
    ,
    e.prototype.getXPosition = function(t) {
        var r;
        return ((r = t == null ? void 0 : t.position) === null || r === void 0 ? void 0 : r.x) || "right"
    }
    ,
    e.prototype.getYPosition = function(t) {
        var r;
        return ((r = t == null ? void 0 : t.position) === null || r === void 0 ? void 0 : r.y) || "bottom"
    }
    ,
    e.prototype.adjustContainerAlignment = function(t) {
        var r = this.X_POSITION_FLEX_MAP[this.getXPosition(t)]
          , u = this.Y_POSITION_FLEX_MAP[this.getYPosition(t)]
          , n = this.container.style;
        n.setProperty("justify-content", u),
        n.setProperty("align-items", r)
    }
    ,
    e.prototype._buildNotificationCard = function(t) {
        var r = this
          , u = t.options
          , n = u.icon;
        this.adjustContainerAlignment(u);
        var a = this._createHTMLElement({
            tagName: "div",
            className: "notyf__toast"
        })
          , s = this._createHTMLElement({
            tagName: "div",
            className: "notyf__ripple"
        })
          , i = this._createHTMLElement({
            tagName: "div",
            className: "notyf__wrapper"
        })
          , c = this._createHTMLElement({
            tagName: "div",
            className: "notyf__message"
        });
        c.innerHTML = u.message || "";
        var o = u.background || u.backgroundColor;
        if (n) {
            var l = this._createHTMLElement({
                tagName: "div",
                className: "notyf__icon"
            });
            if ((typeof n == "string" || n instanceof String) && (l.innerHTML = new String(n).valueOf()),
            typeof n == "object") {
                var f = n.tagName
                  , p = f === void 0 ? "i" : f
                  , h = n.className
                  , d = n.text
                  , m = n.color
                  , v = m === void 0 ? o : m
                  , w = this._createHTMLElement({
                    tagName: p,
                    className: h,
                    text: d
                });
                v && (w.style.color = v),
                l.appendChild(w)
            }
            i.appendChild(l)
        }
        if (i.appendChild(c),
        a.appendChild(i),
        o && (u.ripple ? (s.style.background = o,
        a.appendChild(s)) : a.style.background = o),
        u.dismissible) {
            var A = this._createHTMLElement({
                tagName: "div",
                className: "notyf__dismiss"
            })
              , g = this._createHTMLElement({
                tagName: "button",
                className: "notyf__dismiss-btn"
            });
            A.appendChild(g),
            i.appendChild(A),
            a.classList.add("notyf__toast--dismissible"),
            g.addEventListener("click", function(y) {
                var E, x;
                (x = (E = r.events)[Yr.Dismiss]) === null || x === void 0 || x.call(E, {
                    target: t,
                    event: y
                }),
                y.stopPropagation()
            })
        }
        a.addEventListener("click", function(y) {
            var E, x;
            return (x = (E = r.events)[Yr.Click]) === null || x === void 0 ? void 0 : x.call(E, {
                target: t,
                event: y
            })
        });
        var b = this.getYPosition(u) === "top" ? "upper" : "lower";
        return a.classList.add("notyf__toast--" + b),
        a
    }
    ,
    e.prototype._createHTMLElement = function(t) {
        var r = t.tagName
          , u = t.className
          , n = t.text
          , a = document.createElement(r);
        return u && (a.className = u),
        a.textContent = n || null,
        a
    }
    ,
    e.prototype._createA11yContainer = function() {
        var t = this._createHTMLElement({
            tagName: "div",
            className: "notyf-announcer"
        });
        t.setAttribute("aria-atomic", "true"),
        t.setAttribute("aria-live", "polite"),
        t.style.border = "0",
        t.style.clip = "rect(0 0 0 0)",
        t.style.height = "1px",
        t.style.margin = "-1px",
        t.style.overflow = "hidden",
        t.style.padding = "0",
        t.style.position = "absolute",
        t.style.width = "1px",
        t.style.outline = "0",
        document.body.appendChild(t),
        this.a11yContainer = t
    }
    ,
    e.prototype._announce = function(t) {
        var r = this;
        this.a11yContainer.textContent = "",
        setTimeout(function() {
            r.a11yContainer.textContent = t
        }, 100)
    }
    ,
    e.prototype._getAnimationEndEventName = function() {
        var t = document.createElement("_fake"), r = {
            MozTransition: "animationend",
            OTransition: "oAnimationEnd",
            WebkitTransition: "webkitAnimationEnd",
            transition: "animationend"
        }, u;
        for (u in r)
            if (t.style[u] !== void 0)
                return r[u];
        return "animationend"
    }
    ,
    e
}()
  , pC = function() {
    function e(t) {
        var r = this;
        this.dismiss = this._removeNotification,
        this.notifications = new fC,
        this.view = new dC;
        var u = this.registerTypes(t);
        this.options = It(It({}, Gd), t),
        this.options.types = u,
        this.notifications.onUpdate(function(n, a) {
            return r.view.update(n, a)
        }),
        this.view.on(Yr.Dismiss, function(n) {
            var a = n.target
              , s = n.event;
            r._removeNotification(a),
            a.triggerEvent(Yr.Dismiss, s)
        }),
        this.view.on(Yr.Click, function(n) {
            var a = n.target
              , s = n.event;
            return a.triggerEvent(Yr.Click, s)
        })
    }
    return e.prototype.error = function(t) {
        var r = this.normalizeOptions("error", t);
        return this.open(r)
    }
    ,
    e.prototype.success = function(t) {
        var r = this.normalizeOptions("success", t);
        return this.open(r)
    }
    ,
    e.prototype.open = function(t) {
        var r = this.options.types.find(function(a) {
            var s = a.type;
            return s === t.type
        }) || {}
          , u = It(It({}, r), t);
        this.assignProps(["ripple", "position", "dismissible"], u);
        var n = new lC(u);
        return this._pushNotification(n),
        n
    }
    ,
    e.prototype.dismissAll = function() {
        for (; this.notifications.splice(0, 1); )
            ;
    }
    ,
    e.prototype.assignProps = function(t, r) {
        var u = this;
        t.forEach(function(n) {
            r[n] = r[n] == null ? u.options[n] : r[n]
        })
    }
    ,
    e.prototype._pushNotification = function(t) {
        var r = this;
        this.notifications.push(t);
        var u = t.options.duration !== void 0 ? t.options.duration : this.options.duration;
        u && setTimeout(function() {
            return r._removeNotification(t)
        }, u)
    }
    ,
    e.prototype._removeNotification = function(t) {
        var r = this.notifications.indexOf(t);
        r !== -1 && this.notifications.splice(r, 1)
    }
    ,
    e.prototype.normalizeOptions = function(t, r) {
        var u = {
            type: t
        };
        return typeof r == "string" ? u.message = r : typeof r == "object" && (u = It(It({}, u), r)),
        u
    }
    ,
    e.prototype.registerTypes = function(t) {
        var r = (t && t.types || []).slice()
          , u = Gd.types.map(function(n) {
            var a = -1;
            r.forEach(function(i, c) {
                i.type === n.type && (a = c)
            });
            var s = a !== -1 ? r.splice(a, 1)[0] : {};
            return It(It({}, n), s)
        });
        return u.concat(r)
    }
    ,
    e
}();
const $r = {
    primary: "var(--primary)",
    primaryMedium: "#b4e4ce",
    primaryLight: "#f7fcfa",
    secondary: "#ff227d",
    accent: "#797bf2",
    accentMedium: "#d4b3ff",
    accentLight: "#b8ccff",
    success: "var(--success)",
    info: "var(--info)",
    warning: "var(--warning)",
    danger: "var(--danger)",
    purple: "#8269B2",
    blue: "#37C3FF",
    green: "#93E088",
    yellow: "#FFD66E",
    orange: "#FFA981",
    lightText: "#a2a5b9",
    fadeGrey: "#ededed"
}
  , Zt = 2e3;
function Ul() {
    if (Al) {
        const e = new pC({
            duration: Zt,
            position: {
                x: "right",
                y: "bottom"
            },
            types: [{
                type: "warning",
                background: $r.warning
            }, {
                type: "info",
                background: $r.info
            }, {
                type: "primary",
                background: $r.primary
            }, {
                type: "accent",
                background: $r.accent
            }, {
                type: "purple",
                background: $r.purple
            }, {
                type: "blue",
                background: $r.blue
            }, {
                type: "green",
                background: $r.green
            }, {
                type: "orange",
                background: $r.orange
            }]
        });
        return {
            success: (t, r) => {
                e == null || e.success({
                    message: t,
                    duration: r || Zt
                })
            }
            ,
            error: (t, r) => {
                e == null || e.error({
                    message: t,
                    duration: r || Zt
                })
            }
            ,
            info: (t, r) => {
                e == null || e.open({
                    type: "info",
                    message: t,
                    duration: r || Zt
                })
            }
            ,
            warning: (t, r) => {
                e == null || e.open({
                    type: "warning",
                    message: t,
                    duration: r || Zt
                })
            }
            ,
            primary: (t, r) => {
                e == null || e.open({
                    type: "primary",
                    message: t,
                    duration: r || Zt
                })
            }
            ,
            purple: (t, r) => {
                e == null || e.open({
                    type: "purple",
                    message: t,
                    duration: r || Zt
                })
            }
            ,
            blue: (t, r) => {
                e == null || e.open({
                    type: "blue",
                    message: t,
                    duration: r || Zt
                })
            }
            ,
            green: (t, r) => {
                e == null || e.open({
                    type: "green",
                    message: t,
                    duration: r || Zt
                })
            }
            ,
            orange: (t, r) => {
                e == null || e.open({
                    type: "orange",
                    message: t,
                    duration: r || Zt
                })
            }
        }
    } else
        return
}
const la = (e, t, r) => {
    e[r].$touch(),
    delete t[r]
}
  , hC = {
    class: "login"
}
  , mC = {
    class: "login-form__field"
}
  , gC = {
    for: "email"
}
  , bC = ["placeholder"]
  , vC = {
    class: "login-form__field"
}
  , _C = {
    for: "password"
}
  , yC = ["placeholder"]
  , EC = Me({
    __name: "LoginModal",
    props: {
        openSignupModal: Function
    },
    setup(e, {expose: t}) {
        const {t: r} = Nr()
          , u = Ul()
          , n = $m()
          , a = fr.Instance
          , s = le()
          , i = le(!1)
          , c = le({})
          , o = le({
            username: "",
            password: "",
            g_recaptcha_response: ""
        })
          , l = {
            username: {
                required: n.required
            },
            password: {
                required: n.required,
                minLength: n.minLength(8)
            }
        }
          , f = Om(l, o.value, {
            $externalResults: c
        })
          , p = bl()
          , h = async () => {
            var d, m, v;
            if (!i.value && await f.value.$validate()) {
                i.value = !0;
                try {
                    await (p == null ? void 0 : p.recaptchaLoaded());
                    const w = await (p == null ? void 0 : p.executeRecaptcha("login")) ?? "";
                    o.value.g_recaptcha_response = w,
                    await a.login(o.value),
                    u == null || u.success(r("notyf.success")),
                    (d = s.value) == null || d.close()
                } catch (w) {
                    console.error(w),
                    w.status === 400 ? c.value = w.data : (m = w.data) != null && m.detail ? u == null || u.error((v = w.data) == null ? void 0 : v.detail) : u == null || u.error(w.data)
                } finally {
                    i.value = !1
                }
            }
        }
        ;
        return t({
            modal: s
        }),
        (d, m) => {
            const v = Dm
              , w = Va
              , A = Am;
            return de(),
            Xe(A, {
                ref_key: "modal",
                ref: s
            }, {
                default: ke( () => [k("div", hC, [k("form", {
                    class: "login-form",
                    onSubmit: vi(h, ["prevent"])
                }, [k("div", mC, [k("label", gC, ve(d.$t("components.partials.auth.email-or-login")), 1), wu(k("input", {
                    class: We(["input", I(f).username.$error && "error"]),
                    type: "text",
                    id: "email",
                    placeholder: d.$t("components.partials.auth.email-or-login-placeholder"),
                    "onUpdate:modelValue": m[0] || (m[0] = g => o.value.username = g),
                    onBlur: m[1] || (m[1] = g => I(la)(I(f), c.value, "username"))
                }, null, 42, bC), [[ar, o.value.username]]), oe(v, {
                    errors: I(f).username.$errors
                }, null, 8, ["errors"])]), k("div", vC, [k("label", _C, ve(d.$t("components.partials.auth.password")), 1), wu(k("input", {
                    class: We(["input", I(f).password.$error && "error"]),
                    type: "password",
                    id: "password",
                    placeholder: d.$t("components.partials.auth.password-placeholder"),
                    "onUpdate:modelValue": m[2] || (m[2] = g => o.value.password = g),
                    onBlur: m[3] || (m[3] = g => I(la)(I(f), c.value, "password"))
                }, null, 42, yC), [[ar, o.value.password]]), oe(v, {
                    errors: I(f).password.$errors
                }, null, 8, ["errors"])]), oe(w, {
                    variant: "green",
                    type: "submit"
                }, {
                    default: ke( () => [ut(ve(d.$t("components.layout.header.login")), 1)]),
                    _: 1
                }), oe(w, {
                    onClick: e.openSignupModal
                }, {
                    default: ke( () => [ut(ve(d.$t("components.layout.header.signup")), 1)]),
                    _: 1
                }, 8, ["onClick"])], 32)])]),
                _: 1
            }, 512)
        }
    }
})
  , AC = {
    class: "login"
}
  , DC = {
    class: "login-form__field"
}
  , wC = {
    for: "email"
}
  , CC = ["placeholder"]
  , xC = {
    class: "login-form__field"
}
  , TC = {
    for: "password"
}
  , OC = ["placeholder"]
  , SC = {
    class: "rules"
}
  , LC = {
    class: "login-form__field"
}
  , NC = {
    for: "password_again"
}
  , RC = ["placeholder"]
  , PC = Me({
    __name: "SignupModal",
    props: {
        openLoginModal: Function
    },
    setup(e, {expose: t}) {
        const {t: r} = Nr()
          , u = El()
          , n = Ul()
          , a = $m()
          , s = fr.Instance
          , i = le()
          , c = le(!1)
          , o = le({})
          , l = bl()
          , f = le({
            username: "",
            password_1: "",
            password_2: "",
            referral: u.query.gn ? String(u.query.gn) : void 0,
            g_recaptcha_response: ""
        })
          , p = {
            username: {
                required: a.required,
                email: a.email
            },
            password_1: {
                required: a.required,
                minLength: a.minLength(8)
            },
            password_2: {
                required: a.required,
                minLength: a.minLength(8),
                sameAs: a.sameAs(ne( () => f.value.password_1), "password")
            }
        }
          , h = Om(p, f.value, {
            $externalResults: o
        })
          , d = async () => {
            var m;
            if (!c.value && await h.value.$validate()) {
                c.value = !0;
                try {
                    await (l == null ? void 0 : l.recaptchaLoaded());
                    const v = await (l == null ? void 0 : l.executeRecaptcha("signup"));
                    f.value.g_recaptcha_response = v ?? "",
                    await s.signup(f.value),
                    n == null || n.success(r("notyf.success")),
                    (m = i.value) == null || m.close()
                } catch (v) {
                    console.error(v),
                    v.status === 400 ? o.value = v.data : v.data.detail ? n == null || n.error(v.data.detail) : n == null || n.error(v.data)
                } finally {
                    c.value = !1
                }
            }
        }
        ;
        return t({
            modal: i
        }),
        (m, v) => {
            const w = Dm
              , A = Va
              , g = Am;
            return de(),
            Xe(g, {
                ref_key: "modal",
                ref: i
            }, {
                default: ke( () => [k("div", AC, [k("form", {
                    class: "login-form",
                    onSubmit: vi(d, ["prevent"])
                }, [k("div", DC, [k("label", wC, ve(m.$t("components.partials.auth.email")), 1), wu(k("input", {
                    class: We(["input", I(h).username.$error && "error"]),
                    type: "text",
                    id: "email",
                    placeholder: m.$t("components.partials.auth.email-placeholder"),
                    "onUpdate:modelValue": v[0] || (v[0] = b => f.value.username = b),
                    onBlur: v[1] || (v[1] = b => I(la)(I(h), o.value, "username"))
                }, null, 42, CC), [[ar, f.value.username]]), oe(w, {
                    errors: I(h).username.$errors
                }, null, 8, ["errors"])]), k("div", xC, [k("label", TC, ve(m.$t("components.partials.auth.password")), 1), wu(k("input", {
                    class: We(["input", I(h).password_1.$error && "error"]),
                    type: "password",
                    id: "password",
                    placeholder: m.$t("components.partials.auth.password-placeholder"),
                    "onUpdate:modelValue": v[2] || (v[2] = b => f.value.password_1 = b),
                    onBlur: v[3] || (v[3] = b => I(la)(I(h), o.value, "password_1"))
                }, null, 42, OC), [[ar, f.value.password_1]]), oe(w, {
                    errors: I(h).password_1.$errors
                }, null, 8, ["errors"]), k("p", SC, ve(m.$t("components.partials.auth.password-rules")), 1)]), k("div", LC, [k("label", NC, ve(m.$t("components.partials.auth.password-confirmation")), 1), wu(k("input", {
                    class: We(["input", I(h).password_2.$error && "error"]),
                    type: "password",
                    id: "password_again",
                    placeholder: m.$t("components.partials.auth.password-confirmation-placeholder"),
                    "onUpdate:modelValue": v[4] || (v[4] = b => f.value.password_2 = b),
                    onBlur: v[5] || (v[5] = b => I(la)(I(h), o.value, "password_2"))
                }, null, 42, RC), [[ar, f.value.password_2]]), oe(w, {
                    errors: I(h).password_2.$errors
                }, null, 8, ["errors"])]), oe(A, {
                    variant: "green",
                    type: "submit"
                }, {
                    default: ke( () => [ut(ve(m.$t("components.layout.header.signup")), 1)]),
                    _: 1
                }), oe(A, {
                    onClick: e.openLoginModal
                }, {
                    default: ke( () => [ut(ve(m.$t("components.layout.header.login")), 1)]),
                    _: 1
                }, 8, ["onClick"])], 32)])]),
                _: 1
            }, 512)
        }
    }
});
const FC = fu(PC, [["__scopeId", "data-v-f7cae08c"]])
  , BC = {
    class: "language-dropdown__dropdown"
}
  , kC = ["onClick"]
  , IC = Me({
    __name: "GLanguageDropdown",
    setup(e) {
        const t = "/"
          , r = le()
          , u = le(!1)
          , n = El();
        Ua();
        const {locale: a} = Nr()
          , s = Ya()
          , i = c => {
            c !== a.value && (window.location.pathname = `/${c}${n.fullPath}`,
            s.changeLocale(c)),
            u.value = !1
        }
        ;
        return D8(r, () => u.value = !1),
        (c, o) => (de(),
        Ae("div", {
            class: We(["language-dropdown", u.value && "active"]),
            ref_key: "dropdown",
            ref: r
        }, [k("div", {
            class: "language-dropdown__preview",
            onClick: o[0] || (o[0] = l => u.value = !u.value)
        }, [k("span", null, ve(I(a).toUpperCase()), 1), k("div", {
            class: We(["arrow-container", I(s).isRtl && "rtl"])
        }, [k("div", {
            class: "generator-menu__icon arrow",
            style: or({
                backgroundImage: `url(${I(t)}img/svg/arrow.svg)`
            })
        }, null, 4)], 2)]), k("div", BC, [(de(!0),
        Ae(Re, null, Dr(I(Su), l => (de(),
        Ae("div", {
            class: We(["language-dropdown__dropdown-item", l == I(a) && "active"]),
            key: l,
            onClick: f => i(l)
        }, ve(c.$t(`components.base.languages.${l}`)), 11, kC))), 128))])], 2))
    }
});
const $C = fu(IC, [["__scopeId", "data-v-f9ac09ec"]])
  , MC = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 32 32"
}
  , qC = k("path", {
    d: "M10 20h13.438a3 3 0 0 0 2.911-2.272l2.311-9.244A2 2 0 0 0 26.719 6h-19L7.4 5.051A3 3 0 0 0 4.559 3H3a1 1 0 0 0 0 2h1.559a1 1 0 0 1 .949.684l.534 1.6a.68.68 0 0 0 .019.054l3.565 10.7a2.984 2.984 0 0 0-.657 5.768A3 3 0 1 0 13.22 24h7.56a3 3 0 1 0 4.44 0h.48a1 1 0 0 0 0-2H10a1 1 0 0 1 0-2Zm9.58-8-.166 2H16.18l-.333-2Zm-4.066-2-.334-2h4.734l-.167 2Zm9.706 4h-3.8l.166-2h4.134Zm-8.373 4-.333-2h2.733l-.167 2Zm-2.694-4h-3.765l-.667-2h4.1Zm.333 2 .334 2h-3.1l-.667-2Zm8.952 2h-2.352l.167-2h3.467l-.311 1.242a1 1 0 0 1-.971.758ZM26.72 8l-.5 2h-4.467l.167-2ZM13.153 8l.333 2H9.054l-.666-2ZM23 27a1 1 0 1 1 1-1 1 1 0 0 1-1 1Zm-12 0a1 1 0 1 1 1-1 1 1 0 0 1-1 1Z",
    "data-name": "Mall/Shop"
}, null, -1)
  , jC = [qC];
function UC(e, t) {
    return de(),
    Ae("svg", MC, [...jC])
}
const VC = Si("orders", () => {
    const e = fr.Instance
      , t = le([])
      , r = le([])
      , u = le([]);
    let n = 1
      , a = 1
      , s = 1
      , i = !0
      , c = !0
      , o = !0;
    const l = async (b=1) => {
        n = b;
        const {results: y, next: E} = await e.getCart(n);
        t.value = y,
        i = E
    }
      , f = async () => {
        if (!i)
            return;
        const {results: b, next: y} = await e.getCart(++n);
        t.value = [...t.value, ...b],
        i = y
    }
      , p = async b => {
        try {
            await e.deleteCartItem(b),
            l()
        } catch (y) {
            console.error(y)
        }
    }
      , h = async b => {
        await e.addToCart(b),
        l()
    }
      , d = async b => {
        await e.buyCartItem(b),
        await l(),
        m(),
        e.get()
    }
      , m = async (b=1) => {
        a = b;
        const {results: y, next: E} = await e.getHistory(a);
        r.value = y,
        c = E
    }
    ;
    return {
        cart: t,
        history: r,
        fetchCart: l,
        nextCartPage: f,
        isNextCartPage: i,
        fetchHistory: m,
        nextHistoryPage: async () => {
            if (!c)
                return;
            const {results: b, next: y} = await e.getHistory(++a);
            r.value = [...r.value, ...b],
            c = y
        }
        ,
        isNextHistoryPage: c,
        addItemToCart: h,
        buyItemfromCart: d,
        removeCartItem: p,
        removeHistoryItem: async b => {
            try {
                await e.deleteHistoryItem(b),
                m()
            } catch (y) {
                console.error(y)
            }
        }
        ,
        referrals: u,
        fetchReferrals: async (b=1, y) => {
            s = b;
            const {results: E, next: x} = await e.getReferrals(b, y);
            u.value = E,
            o = x
        }
        ,
        nextReferralsPage: async () => {
            if (!o)
                return;
            const {results: b, next: y} = await e.getReferrals(++s);
            u.value = [...u.value, ...b],
            o = y
        }
        ,
        isNextReferralsPage: o
    }
}
)
  , HC = {
    class: "header"
}
  , GC = {
    key: 0,
    class: "header-content"
}
  , WC = {
    class: "header-content__cart-icon"
}
  , zC = {
    class: "header-content__cart-items"
}
  , KC = {
    key: 1,
    class: "header-content"
}
  , YC = Me({
    __name: "HeaderU",
    setup(e) {
        const t = fr.Instance
          , {t: r} = Nr()
          , u = Ua()
          , n = Ul()
          , a = $l()
          , s = VC()
          , i = le(!1)
          , c = async () => {
            if (!i.value) {
                i.value = !0;
                try {
                    await t.logout(),
                    u.push({
                        name: "index"
                    }),
                    n == null || n.success(r("notyf.success"))
                } catch (f) {
                    f.data.detail ? n == null || n.error(f.data.detail) : n == null || n.error(f.data)
                } finally {
                    i.value = !1
                }
            }
        }
        ;
        jt( () => {
            try {
                s.fetchCart()
            } catch (f) {
                console.error(f)
            }
        }
        );
        const o = () => {
            fs.value.modal.open(),
            ds.value.modal.close()
        }
          , l = () => {
            ds.value.modal.open(),
            fs.value.modal.close()
        }
        ;
        return (f, p) => {
            const h = Qr("RouterLink")
              , d = Va
              , m = $C
              , v = FC
              , w = EC
              , A = Qr("clientOnly");
            return de(),
            Ae("div", HC, [oe(A, null, {
                default: ke( () => [I(a).isLoggedIn && I(a).user ? (de(),
                Ae("div", GC, [oe(h, {
                    to: {
                        name: "cart"
                    },
                    class: "header-content__cart"
                }, {
                    default: ke( () => [k("div", WC, [(de(),
                    Xe(Ra(I(UC))))]), k("div", zC, ve(I(s).cart.length), 1)]),
                    _: 1
                }), oe(h, {
                    to: {
                        name: "cart"
                    },
                    class: "header-content__email"
                }, {
                    default: ke( () => {
                        var g;
                        return [ut(ve((g = I(a).user) == null ? void 0 : g.username), 1)]
                    }
                    ),
                    _: 1
                }), oe(d, {
                    onClick: c
                }, {
                    default: ke( () => [ut(ve(f.$t("components.layout.header.logout")), 1)]),
                    _: 1
                }), oe(m)])) : (de(),
                Ae("div", KC, [oe(d, {
                    onClick: p[0] || (p[0] = g => I(ds).modal.open())
                }, {
                    default: ke( () => [ut(ve(f.$t("components.layout.header.signup")), 1)]),
                    _: 1
                }), oe(d, {
                    variant: "green",
                    onClick: p[1] || (p[1] = g => I(fs).modal.open())
                }, {
                    default: ke( () => [ut(ve(f.$t("components.layout.header.login")), 1)]),
                    _: 1
                }), oe(v, {
                    ref_key: "signupModal",
                    ref: ds,
                    openLoginModal: o
                }, null, 512), oe(w, {
                    ref_key: "loginModal",
                    ref: fs,
                    openSignupModal: l
                }, null, 512), oe(m)]))]),
                _: 1
            })])
        }
    }
});
const Mm = typeof window < "u"
  , fn = e => e.endsWith("/") ? e : e + "/"
  , qm = (e, t=!0) => {
    let r = e.toString();
    return t && r.endsWith("/") && (r = r.slice(0, -1)),
    r
}
  , Co = e => {
    if ("fullPath"in e)
        if (Mm) {
            const t = window.location.origin;
            return fn(t + e.fullPath)
        } else {
            const r = [{}.VITE_APP_HOST || "https://veriftools.net", e.fullPath].join("");
            return fn(r)
        }
    return fn(qm(e, !1))
}
  , Qe = (e, t) => {
    if ("fullPath"in e)
        if (Mm) {
            const r = window.location.origin
              , u = e.fullPath;
            return fn(r + "/" + t + u)
        } else {
            const r = {}.VITE_APP_HOST || "https://veriftools.net"
              , u = e.fullPath
              , n = [r, "/", t, u].join("");
            return fn(n)
        }
    return fn(qm(e, !1))
}
  , JC = ["dir"]
  , XC = {
    itemscope: "",
    itemtype: "https://schema.org/WebApplication",
    class: "web-app main-content"
}
  , ZC = Me({
    __name: "default",
    setup(e) {
        const t = El();
        $l();
        const r = Ya()
          , {locale: u} = Nr();
        return le(!1),
        ne( () => {
            var n;
            return (n = Fn.find(a => a.locale === u.value)) == null ? void 0 : n.lcid
        }
        ),
        H1({
            link: [{
                rel: "canonical",
                href: ne( () => Co(t))
            }, {
                rel: "alternate",
                href: ne( () => Co(t)),
                hreflang: "x-default"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "en")),
                hreflang: "en"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "ru")),
                hreflang: "ru"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "ar")),
                hreflang: "ar"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "bn")),
                hreflang: "bn"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "de")),
                hreflang: "de"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "es")),
                hreflang: "es"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "fo")),
                hreflang: "fo"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "fr")),
                hreflang: "fr"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "hi")),
                hreflang: "hi"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "it")),
                hreflang: "it"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "ja")),
                hreflang: "ja"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "ko")),
                hreflang: "ko"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "ms")),
                hreflang: "ms"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "pt")),
                hreflang: "pt"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "tr")),
                hreflang: "tr"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "ur")),
                hreflang: "ur"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "vi")),
                hreflang: "vi"
            }, {
                rel: "alternate",
                href: ne( () => Qe(t, "zh_hans")),
                hreflang: "zh-Hans"
            }],
            meta: [{
                property: "og:url",
                content: ne( () => Co(t))
            }]
        }),
        (n, a) => {
            const s = YC
              , i = Q9
              , c = G9
              , o = Qr("RouterView")
              , l = JE
              , f = Y8;
            return de(),
            Ae("div", {
                class: "default",
                dir: I(r).isRtl ? "rtl" : "ltr"
            }, [oe(s), k("div", XC, [k("header", {
                class: We(["left-menu", I(r).isRtl ? "rtl" : "ltr"])
            }, [oe(i), a[0] || (va(-1),
            a[0] = oe(c),
            va(1),
            a[0])], 2), k("main", null, [oe(o, null, {
                default: ke( ({Component: p}) => [(de(),
                Xe(x2, null, {
                    default: ke( () => [oe(Nn, {
                        name: "fade-fast",
                        mode: "out-in"
                    }, {
                        default: ke( () => [(de(),
                        Xe(Ra(p)))]),
                        _: 2
                    }, 1024)]),
                    _: 2
                }, 1024))]),
                _: 1
            })])]), I(t).name === "slug" ? (de(),
            Xe(l, {
                key: 0
            })) : Nt("", !0), oe(f)], 8, JC)
        }
    }
});
const QC = {
    default: ZC
};
function e7(e) {
    return e.map(t => {
        var r;
        return {
            path: t.path,
            meta: t.meta,
            component: QC[((r = t.meta) == null ? void 0 : r.layout) || "default"],
            children: t.path === "/" ? [t] : [{
                ...t,
                path: ""
            }]
        }
    }
    )
}
function t7(e={}) {
    const {immediate: t=!1, onNeedRefresh: r, onOfflineReady: u, onRegistered: n, onRegisteredSW: a, onRegisterError: s} = e;
    let i, c, o;
    const l = async (p=!0) => {
        await c,
        await (o == null ? void 0 : o())
    }
    ;
    async function f() {
        if ("serviceWorker"in navigator) {
            const {Workbox: p} = await Ie( () => import("./workbox-window.prod.es5-42ea5fe7.js"), []);
            i = new p("/sw.js",{
                scope: "/",
                type: "classic"
            }),
            o = async () => {
                await (i == null ? void 0 : i.messageSkipWaiting())
            }
            ;
            {
                let h = !1;
                const d = () => {
                    h = !0,
                    i == null || i.addEventListener("controlling", m => {
                        m.isUpdate && window.location.reload()
                    }
                    ),
                    r == null || r()
                }
                ;
                i.addEventListener("installed", m => {
                    typeof m.isUpdate > "u" ? typeof m.isExternal < "u" ? m.isExternal ? d() : !h && (u == null || u()) : m.isExternal ? window.location.reload() : !h && (u == null || u()) : m.isUpdate || u == null || u()
                }
                ),
                i.addEventListener("waiting", d),
                i.addEventListener("externalwaiting", d)
            }
            i.register({
                immediate: t
            }).then(h => {
                a ? a("/sw.js", h) : n == null || n(h)
            }
            ).catch(h => {
                s == null || s(h)
            }
            )
        }
    }
    return c = f(),
    l
}
var jm = Object.defineProperty
  , r7 = Object.getOwnPropertyDescriptor
  , u7 = (e, t, r) => t in e ? jm(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: r
}) : e[t] = r
  , n7 = (e, t, r, u) => {
    for (var n = u > 1 ? void 0 : u ? r7(t, r) : t, a = e.length - 1, s; a >= 0; a--)
        (s = e[a]) && (n = (u ? s(t, r, n) : s(n)) || n);
    return u && n && jm(t, r, n),
    n
}
  , a7 = (e, t, r) => (u7(e, typeof t != "symbol" ? t + "" : t, r),
r);
const s7 = e => {
    var t = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/
      , r = e.match(t);
    return r && r[7].length == 11 ? r[7] : !1
}
;
let On = class {
    constructor(e, t) {
        st(this, "session");
        st(this, "_api");
        st(this, "_apiRoute");
        this._api = e,
        this.session = t,
        this._apiRoute = "post"
    }
    static get Instance() {
        return this._instance
    }
    static set Instance(e) {
        this._instance = e
    }
    async get(e) {
        var s;
        const t = Ya().userSession.locale
          , r = (s = Fn.find(i => i.locale === t)) == null ? void 0 : s.code
          , u = await this._api.get(`/post/${e}/`, {
            noAuth: !0,
            headers: {
                "Accept-Language": r
            }
        })
          , {data: n} = u
          , a = Il(n.text);
        return a.querySelectorAll("img").forEach(i => {
            i.setAttribute("src", `${qa}${i.getAttribute("src")}`)
        }
        ),
        a.querySelectorAll("figure oembed").forEach(i => {
            const c = i.getAttribute("url")
              , o = s7(c);
            i.setAttribute("src", `https://www.youtube.com/embed/${o}`),
            i.removeAttribute("url");
            const l = i.toString().replace(/oembed/g, "iframe");
            i.replaceWith(l)
        }
        ),
        n.text = a.toString(),
        n
    }
    async getAll() {
        const {data: e} = await this._api.get("/post/");
        return e
    }
}
;
a7(On, "_instance");
On = n7([Wi], On);
const i7 = (e, t, r) => r || {
    top: 0,
    left: 0
};
const o7 = Si("news", () => {
    const e = On.Instance
      , t = le([])
      , r = le();
    return {
        articles: t,
        fetchArticles: async () => {
            t.value = await e.getAll()
        }
        ,
        article: r,
        fetchArticle: async s => {
            r.value = await e.get(s)
        }
        ,
        getArticle: () => r.value
    }
}
)
  , c7 = "news-slug"
  , l7 = "slug"
  , f7 = e7(G5);
R5(v4, {
    routes: f7,
    routerOptions: {
        scrollBehavior: i7
    },
    base: e => `/${Tf(e.url.pathname, e.request)}/`
}, async e => {
    Object.values(Object.assign({
        "./modules/images.ts": I6,
        "./modules/maska.ts": W6,
        "./modules/nprogress.ts": J6,
        "./modules/recaptcha.ts": s4
    })).map(h => {
        var d;
        return (d = h.install) == null ? void 0 : d.call(h, e)
    }
    );
    const {app: t, router: r, initialState: u, initialRoute: n, writeResponse: a, isClient: s} = e
      , i = Tf(n.href, e.request)
      , c = await P6(t, i);
    if (s && t.config.globalProperties.$recaptchaLoaded)
        try {
            await t.config.globalProperties.$recaptchaLoaded()
        } catch {}
    const o = g4()
      , l = F5()
      , f = A9(i)
      , p = B6(f, c.global.locale, t.config.globalProperties.$recaptcha);
    fr.Instance = new fr(p,f),
    On.Instance = new On(p,f),
    t.provide(N1, p),
    t.provide(_m, f),
    t.use(o),
    t.use(l),
    t.component(id.name, id);
    {
        const h = window.__INITIAL_STATE__ && JSON.parse(String(window.__INITIAL_STATE__));
        h != null && h.pinia && (l.state.value = h.pinia);
        try {
            await Ya().initUserSession()
        } catch {
            console.info("User session not initialized - token expired.")
        }
        t7({
            onNeedRefresh() {},
            onOfflineReady() {}
        })
    }
    return r.beforeEach(async (h, d) => {
        var v;
        const m = (v = Fn.find(w => w.locale === c.global.locale.value)) == null ? void 0 : v.code;
        if (p.defaults.headers.common["Accept-Language"] = m,
        h.meta.requiresAuth && !f.isLoggedIn)
            return {
                name: "index"
            };
        if (!(h.name && r.hasRoute(h.name)))
            return {
                name: "index"
            };
        if (h.name === l7) {
            const w = h.params.slug
              , A = ym(l);
            try {
                await A.service.getGeneratorForm(w)
            } catch {
                if (!s)
                    return a({
                        status: 404
                    }),
                    {
                        name: "index"
                    }
            }
        }
        if (h.name === c7) {
            const w = h.params.slug
              , A = o7(l);
            if (!A.article || A.article.slug !== w)
                try {
                    await A.fetchArticle(w)
                } catch {
                    if (!s)
                        return a({
                            status: 404
                        }),
                        {
                            name: "index"
                        }
                }
        }
    }
    ),
    {
        head: o
    }
}
);
export {at as $, Al as A, Ab as B, Ul as C, $m as D, le as E, Re as F, Om as G, vi as H, wu as I, ar as J, la as K, Dm as L, Va as M, c7 as N, Am as O, Qg as P, Ra as Q, qa as R, Fn as S, Ba as T, fr as U, hi as V, Nt as W, Nn as X, z6 as Y, $l as Z, fu as _, Ae as a, ib as a0, Ie as a1, b2 as a2, VC as a3, I8 as a4, g7 as a5, Gc as a6, cd as a7, U3 as a8, p5 as a9, Yt as aA, UC as aB, ds as aC, Sm as aD, D8 as aE, h7 as aF, t4 as aG, bb as aH, v2 as aI, sb as aJ, rg as aK, op as aL, Z3 as aM, or as aN, Lc as aO, e2 as aP, Y5 as aa, ym as ab, De as ac, ku as ad, T9 as ae, x2 as af, cr as ag, M8 as ah, b7 as ai, Be as aj, tl as ak, m7 as al, v7 as am, _7 as an, Ep as ao, pi as ap, xu as aq, ou as ar, Ln as as, S2 as at, ps as au, nl as av, Sp as aw, Dc as ax, Ua as ay, bl as az, k as b, ne as c, Me as d, oe as e, ut as f, Nr as g, Ya as h, p7 as i, o7 as j, H1 as k, Wc as l, jt as m, We as n, de as o, Dr as p, Xe as q, Qr as r, qc as s, ve as t, I as u, jc as v, ke as w, Co as x, Qe as y, El as z};
