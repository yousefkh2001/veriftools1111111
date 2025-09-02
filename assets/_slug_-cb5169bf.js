var fs = Object.defineProperty;
var ms = (t, e, i) => e in t ? fs(t, e, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: i
}) : t[e] = i;
var Gt = (t, e, i) => (ms(t, typeof e != "symbol" ? e + "" : e, i),
i);
import {g as jt, f as gs, r as un, l as hn, a as vs, _ as ws} from "./TopUpModal-8b8db944.js";
import {d as he, E as z, P as ot, o as T, q as H, w as Z, b as x, t as ae, I as Se, aa as bs, _ as ze, n as se, M as Pe, g as wi, c as oe, m as Ae, a as B, V as De, T as Ge, u as y, K as Ye, ab as bi, $ as pe, ac as de, l as pn, a6 as yi, ad as fn, ae as mn, r as Me, e as O, af as gn, W as X, F as be, a0 as ys, a1 as _s, ag as Pt, R as Ue, ah as Ss, ai as vn, s as kt, v as Bt, J as Fi, f as lt, p as je, aj as Qe, H as at, X as oi, ak as xs, al as wn, am as Nt, an as Ts, Q as Je, ao as _i, ap as bn, aq as yn, ar as _n, as as Te, at as Es, a5 as Ms, au as Sn, av as Cs, aw as zs, L as As, ax as $s, C as Ps, z as Rs, ay as Is, Z as Ls, D as Os, h as Ds, a3 as ks, az as Bs, i as Vs, aA as Wi, k as Fs, B as Ws, aB as Hs, G as Hi, aC as Gs, S as js, aD as Gi} from "./index-fd8d0c4e.js";
import Ns from "./vue-datepicker-748359e3.js";
import {b as ji} from "./route-block-83d24a4e.js";
const Us = {
    class: "status"
}
  , Zs = {
    class: "status-title"
}
  , qs = {
    class: "status-description"
}
  , Xs = {
    alt: "loading"
}
  , Ys = he({
    __name: "StatusModal",
    props: {
        status: {},
        description: {}
    },
    setup(t, {expose: e}) {
        const i = z();
        return e({
            modal: i
        }),
        (n, a) => {
            const s = bs
              , o = ot("lazy");
            return T(),
            H(s, {
                ref_key: "modal",
                ref: i,
                noclose: !0
            }, {
                default: Z( () => [x("div", Us, [x("h2", Zs, ae(n.status), 1), x("p", qs, ae(n.description), 1), Se(x("img", Xs, null, 512), [[o, "/gif/loading.gif"]])])]),
                _: 1
            }, 512)
        }
    }
});
const Ks = ze(Ys, [["__scopeId", "data-v-b000ee2d"]])
  , Qs = {
    class: "text"
}
  , Js = he({
    __name: "GeneratorButton",
    props: {
        status: {},
        disabled: {
            type: Boolean,
            default: !1
        }
    },
    setup(t) {
        return (e, i) => {
            const n = Pe;
            return T(),
            H(n, {
                class: se(["generator-button", e.status == "regex-invalid" && "regex-invalid"]),
                type: "submit",
                variant: "green",
                disabled: e.status === "invalid" || e.status === "regex-invalid"
            }, {
                default: Z( () => [x("div", Qs, [x("span", null, ae(e.$t("pages.generator.generate")), 1), x("small", null, ae(e.$t("pages.generator.generate-message")), 1)])]),
                _: 1
            }, 8, ["class", "disabled"])
        }
    }
});
const ea = ze(Js, [["__scopeId", "data-v-ed147cf4"]]);
class xn {
    constructor() {
        Gt(this, "_status", {});
        Gt(this, "worker")
    }
    _dispatch(e) {
        const {msg: i} = e;
        return this._status[i] = ["loading"],
        this.worker.postMessage(e),
        new Promise( (n, a) => {
            let s = setInterval( () => {
                const o = this._status[i];
                o[0] === "done" && n(o[1]),
                o[0] === "error" && a(o[1]),
                o[0] !== "loading" && (delete this._status[i],
                clearInterval(s))
            }
            , 50)
        }
        )
    }
    load() {
        return this.worker = new Worker(new URL("/assets/cv.worker-c3ef5ed8.js",self.location),{
            type: "classic"
        }),
        this.worker.onmessage = e => {
            if (e.data.type === "error") {
                this._status[e.data.msg] = ["error", e];
                return
            }
            this._status[e.data.msg] = ["done", e]
        }
        ,
        this.worker.onerror = e => this._status[e.message] = ["error", e],
        this._dispatch({
            msg: "load"
        })
    }
    imageProcessing(e) {
        return this._dispatch({
            msg: "predict",
            payload: e
        })
    }
    signatureProcessing(e, i) {
        return this._dispatch({
            msg: "signature",
            payload: {
                image: e,
                filters: i
            }
        })
    }
    settingsUpdate(e, i) {
        return this._dispatch({
            msg: "settings",
            payload: {
                image: e,
                filters: i
            }
        })
    }
}
const ta = ["id", "accept"]
  , ia = he({
    __name: "GFileInput",
    props: {
        defaultFile: {},
        accept: {
            default: ".jpg, .jpeg, .png, .gif, .bpm"
        },
        error: {
            type: Boolean
        },
        modelValue: {},
        formValidation: {},
        name: {},
        externalResults: {},
        hiddenInput: {
            type: Boolean
        }
    },
    emits: ["clear", "update:modelValue"],
    setup(t, {expose: e, emit: i}) {
        const n = t
          , a = i
          , {t: s} = wi()
          , o = oe( () => s("components.base.file-input.default-label"))
          , l = z()
          , r = z(!1)
          , d = oe( () => l.value ? typeof l.value == "string" ? l.value : l.value[0] ? l.value[0].name : (l.value = void 0,
        o.value) : o.value)
          , c = b => {
            b.preventDefault(),
            r.value = !0
        }
          , u = () => {
            r.value = !1
        }
          , p = z()
          , m = b => {
            if (b.preventDefault(),
            !b.dataTransfer)
                return;
            r.value = !1;
            const h = b.dataTransfer.files[0];
            l.value = b.dataTransfer.files,
            a("update:modelValue", h)
        }
          , g = () => {
            var h, v, f;
            l.value = ((h = p.value) == null ? void 0 : h.files) || void 0;
            const b = (f = (v = p.value) == null ? void 0 : v.files) == null ? void 0 : f[0];
            b && a("update:modelValue", b)
        }
          , w = () => {
            p.value && (p.value.value = ""),
            l.value = void 0
        }
        ;
        return Ae(async () => {
            setTimeout( () => {
                if (n.defaultFile instanceof File) {
                    const b = new DataTransfer;
                    b.items.add(n.defaultFile),
                    l.value = b.files
                }
            }
            , 100),
            setTimeout( () => {
                document.querySelectorAll("[detectface]").forEach(v => v.removeAttribute("detectface")),
                document.querySelectorAll("div[disabled]").forEach(v => v.removeAttribute("disabled"))
            }
            , 200)
        }
        ),
        e({
            currentValue: l,
            input: p,
            clear: w
        }),
        (b, h) => (T(),
        B("div", {
            class: se(["file-input__container", r.value && "is-dragging"])
        }, [x("div", {
            class: "wrapper",
            onDragover: c,
            onDragleave: u,
            onDrop: m,
            onClick: h[0] || (h[0] = v => {
                var f;
                return (f = p.value) == null ? void 0 : f.click()
            }
            )
        }, [De(b.$slots, "#dropLabel", {}, () => [x("span", null, ae(b.$t("components.base.file-input.drop")), 1)], !0)], 32), De(b.$slots, "default", {}, void 0, !0), x("div", {
            class: se(["file-input", {
                "hidden-input": b.hiddenInput
            }])
        }, [x("input", Ge({
            type: "file",
            class: "input file-input"
        }, b.$attrs, {
            ref_key: "input",
            ref: p,
            id: n.name,
            accept: b.accept,
            class: {
                uploaded: b.modelValue
            },
            onChange: h[1] || (h[1] = v => g()),
            onBlur: h[2] || (h[2] = v => y(Ye)(b.formValidation, b.externalResults, b.name))
        }), null, 16, ta), x("span", null, ae(d.value), 1)], 2)], 2))
    }
});
const Tn = ze(ia, [["__scopeId", "data-v-834d0ce8"]])
  , En = ["jpeg", "png", "jpg"]
  , na = {
    width: "24",
    height: "24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , sa = x("path", {
    d: "M17.25 22.75v-4H7.058c-.505 0-.933-.175-1.283-.525a1.745 1.745 0 0 1-.525-1.283V6.75h-4v-1.5h4v-4h1.5v15.692c0 .077.032.148.096.212a.294.294 0 0 0 .212.096H22.75v1.5h-4v4h-1.5Zm0-7V7.058a.294.294 0 0 0-.096-.212.294.294 0 0 0-.212-.096H8.25v-1.5h8.692c.505 0 .933.175 1.283.525.35.35.525.778.525 1.283v8.692h-1.5Z",
    fill: "currentColor"
}, null, -1)
  , aa = [sa];
function Mn(t, e) {
    return T(),
    B("svg", na, [...aa])
}
function ra(t, e) {
    return e.width / t.width
}
function oa(t, e) {
    return {
        width: e.width * t,
        height: e.height * t
    }
}
function la(t, e, i) {
    return {
        dx: i.x - e.x * t,
        dy: i.y - e.y * t
    }
}
function da(t, e, i) {
    const n = i.width / t
      , a = i.height / t
      , s = e.x - (n - e.width) / 2
      , o = e.y - (a - e.height) / 2;
    return {
        x: s,
        y: o,
        width: n,
        height: a
    }
}
function ca(t, e, i, n) {
    const a = document.createElement("canvas")
      , s = a.getContext("2d")
      , o = ra(e, i)
      , l = oa(o, t)
      , {dx: r, dy: d} = la(o, e, i);
    a.width = n.width,
    a.height = n.height;
    const c = da(o, e, n);
    return s == null || s.drawImage(t, 0, 0, t.width, t.height, r, d, l.width, l.height),
    {
        canvas: a,
        dimensions: c
    }
}
function Cn(t) {
    return t == null ? !0 : Object.keys(t).length === 0
}
function ua(t) {
    for (let e in t)
        if (t[e] === null || t[e] === void 0)
            return !0;
    return !1
}
const ha = {
    class: "preview"
}
  , pa = ["alt"]
  , fa = {
    key: 1,
    ref: "{{props.name}}",
    class: "image",
    alt: "loading"
}
  , ma = 4 * 1024 * 1024
  , ga = 2 * 1024 * 1024
  , va = he({
    __name: "GUpload",
    props: {
        defaultFile: {},
        error: {
            type: Boolean
        },
        modelValue: {},
        formValidation: {},
        name: {},
        externalResults: {},
        hiddenInput: {
            type: Boolean
        },
        detectFace: {
            type: Boolean
        }
    },
    emits: ["update:modelValue"],
    setup(t, {emit: e}) {
        const i = ys( () => _s( () => import("./GeneratorImageCropper-5a469981.js"), ["assets/GeneratorImageCropper-5a469981.js", "assets/index-fd8d0c4e.js", "assets/index-eab8e80e.css", "assets/TopUpModal-8b8db944.js", "assets/TopUpModal-dc1f33b7.css", "assets/vue-datepicker-748359e3.js", "assets/route-block-83d24a4e.js", "assets/GeneratorImageCropper-c52fb585.css"]))
          , n = {
            width: 930,
            height: 1200
        }
          , a = {
            x: 155,
            y: 317,
            width: 607,
            height: 607
        }
          , s = {
            eastNorth: !0,
            westNorth: !0,
            westSouth: !0,
            eastSouth: !0
        }
          , o = n.width / n.height
          , l = (A, U=n, K=a) => {
            A && (U.width = (A == null ? void 0 : A.image_width) || n.width,
            U.height = (A == null ? void 0 : A.image_height) || n.height,
            K.width = (A == null ? void 0 : A.width) || a.width,
            K.height = (A == null ? void 0 : A.height) || a.height,
            K.x = (A == null ? void 0 : A.x) || a.x,
            K.y = (A == null ? void 0 : A.y) || a.y)
        }
          , r = t
          , d = z(null)
          , c = z(null)
          , u = z(null)
          , p = z(jt(String(r.defaultFile)))
          , m = z()
          , g = z(o)
          , w = z()
          , b = z()
          , h = z(!1)
          , v = z(!1)
          , f = z(!1)
          , _ = z(!1)
          , S = z()
          , I = z()
          , j = e
          , P = bi()
          , C = (A=P) => A.generatorForm ? de(A.generatorForm)[r.name + "_face_cropper_type"] : {}
          , M = A => {
            A && P.setCroppedImages(r.name, A)
        }
          , D = A => /^image\/(png|jpg|jpeg)$/i.test(A.type)
          , L = En.map(A => `image/${A}`).join(",")
          , E = async () => {
            var A;
            await Pt(),
            (A = S.value) == null || A.call(S)
        }
        ;
        let R;
        const V = async A => {
            A || (A = new xn,
            await A.load().then( () => {
                console.info("OpenCV loaded")
            }
            ).catch(U => {
                console.error("Failed to load OpenCV:", U)
            }
            ),
            R = A)
        }
          , $ = async A => {
            let U, K;
            if (Object.keys(A).includes(r.name)) {
                f.value = !0;
                const {reference_image: G, id: ie} = A[r.name]
                  , ve = Ue + "/media/" + G;
                try {
                    await V(R),
                    U = await gs(ve);
                    const {data: {result: ye}} = await R.imageProcessing(U) || {};
                    K = ye
                } catch (ye) {
                    console.warn(ye)
                }
                return P.generatorsToUpdate.value = {},
                f.value = !1,
                {
                    id: ie,
                    image_width: U == null ? void 0 : U.width,
                    image_height: U == null ? void 0 : U.height,
                    width: K == null ? void 0 : K.width,
                    height: K == null ? void 0 : K.height,
                    x: K == null ? void 0 : K.x,
                    y: K == null ? void 0 : K.y
                }
            }
        }
          , F = async A => {
            var ve, ye;
            const U = await un(A);
            if (!U) {
                console.error("Failed to read image"),
                f.value = !1;
                return
            }
            if (p.value = U,
            m.value = U,
            !r.detectFace) {
                f.value = !1;
                return
            }
            const K = Ss()
              , G = A.size > ma
              , ie = K && A.size > ga;
            if (!window.Worker || G || K && ie) {
                Q(A),
                f.value = !1;
                return
            }
            try {
                await V(R);
                const Ke = await hn(A)
                  , bt = await vn(Ke)
                  , {data: {result: yt}} = await R.imageProcessing(bt) || {};
                if (f.value = !1,
                !yt) {
                    if ((ve = w.value) != null && ve.image_width && ((ye = w.value) != null && ye.image_height)) {
                        const {image_width: ft, image_height: Ht} = w.value;
                        g.value = ft / Ht
                    }
                    h.value = !1,
                    Q(A);
                    return
                }
                const {canvas: _t, dimensions: pt} = ca(Ke, yt, a, n);
                b.value = pt,
                m.value = _t.toDataURL(),
                M(m.value),
                h.value = !0
            } catch (Ke) {
                console.warn(Ke),
                Q(A)
            } finally {
                f.value = !1
            }
        }
          , N = async A => {
            if (!D(A)) {
                v.value = !0,
                setTimeout( () => v.value = !1, 3e3);
                return
            }
            f.value = !0,
            b.value = void 0,
            m.value = void 0,
            F(A)
        }
          , Q = A => {
            var U;
            _.value = !0,
            S.value = () => {
                var K;
                return (K = I.value) == null ? void 0 : K.init(A ?? p.value, b.value ? {
                    ...b.value,
                    top: b.value.y,
                    left: b.value.x
                } : b.value)
            }
            ,
            (U = S.value) == null || U.call(S)
        }
          , ce = ({coordinates: A, canvas: U}) => {
            m.value = U == null ? void 0 : U.toDataURL(),
            M(m.value),
            b.value = {
                ...A,
                x: A.left,
                y: A.top
            }
        }
        ;
        pe( () => P.generatorsToUpdate.value, async (A, U) => {
            if (Cn(de(P.generatorsToUpdate.value)))
                return;
            const K = await $(A);
            if (!K) {
                w.value = C(P);
                return
            }
            w.value = K,
            l(de(w.value));
            const G = K;
            if (G)
                try {
                    await P.updateGeneratorType(G)
                } catch (ie) {
                    console.error(ie)
                }
        }
        , {
            immediate: !0
        }),
        pe( () => C(P), A => {
            w.value = C(P),
            l(A)
        }
        );
        let ge = null;
        return pn( () => {
            r.defaultFile && (p.value = jt(String(r.defaultFile)))
        }
        ),
        yi( () => {
            r.defaultFile && (p.value = jt(String(r.defaultFile)))
        }
        ),
        Ae(async () => {
            await new Promise(U => {
                ge = window.setTimeout(U, 100)
            }
            ),
            typeof r.defaultFile == "string" && (p.value = r.defaultFile);
            const A = C(P);
            A && (w.value = A,
            l(A))
        }
        ),
        fn( () => {
            ge && (clearTimeout(ge),
            ge = null)
        }
        ),
        pe(c, () => {
            !c.value || p.value || (c.value.onload = () => {
                if (!u.value)
                    return;
                const {width: A, height: U} = u.value.getBoundingClientRect();
                g.value = A / U
            }
            )
        }
        ),
        pe(m, A => {
            A && j("update:modelValue", mn(A, r.name))
        }
        ),
        (A, U) => {
            const K = Me("ClientOnly")
              , G = Pe
              , ie = ot("img")
              , ve = ot("lazy");
            return T(),
            B(be, null, [O(K, null, {
                default: Z( () => [(T(),
                H(gn, {
                    onResolve: E
                }, {
                    default: Z( () => [y(_) ? (T(),
                    H(y(i), {
                        key: 0,
                        ref_key: "imageCropper",
                        ref: I,
                        onCrop: ce,
                        warn: A.detectFace && !y(b),
                        stencilProps: {
                            aspectRatio: A.detectFace && y(h) ? o : y(g) || o,
                            handlers: s
                        }
                    }, null, 8, ["warn", "stencilProps"])) : X("", !0)]),
                    _: 1
                }))]),
                _: 1
            }), x("div", ha, [O(Tn, Ge({
                ...A.$attrs,
                ...r
            }, {
                ref_key: "input",
                ref: d,
                class: ["file-input", {
                    shake: y(v),
                    "file-input--disabled": y(f),
                    "file-input--error": y(v)
                }],
                accept: y(L),
                "onUpdate:modelValue": N
            }), {
                default: Z( () => {
                    var ye;
                    return [x("div", {
                        class: "preview-wrapper",
                        ref_key: "imageRef",
                        ref: u
                    }, [((ye = y(d)) != null && ye.currentValue || A.defaultFile) && !y(f) ? Se((T(),
                    B("img", {
                        key: 0,
                        ref_key: "imageElement",
                        ref: c,
                        alt: r.name
                    }, null, 8, pa)), [[ie, y(m) ?? y(p)]]) : X("", !0), y(f) ? Se((T(),
                    B("img", fa, null, 512)), [[ve, "/gif/loader.gif"]]) : X("", !0), y(p) && y(p) !== A.defaultFile && A.detectFace ? (T(),
                    H(G, {
                        key: 2,
                        ref: "{{props.name}}",
                        class: "crop-button",
                        variant: "green",
                        onClick: U[0] || (U[0] = Ke => Q()),
                        disabled: y(f) || !y(p),
                        size: "small"
                    }, {
                        default: Z( () => [O(y(Mn))]),
                        _: 1
                    }, 8, ["disabled"])) : X("", !0)], 512)]
                }
                ),
                _: 1
            }, 16, ["accept", "class"])])], 64)
        }
    }
});
const wa = ze(va, [["__scopeId", "data-v-2dba6860"]])
  , zn = t => (kt("data-v-67f29df5"),
t = t(),
Bt(),
t)
  , ba = {
    class: "height-input"
}
  , ya = {
    class: "height-input__wrapper"
}
  , _a = {
    class: "height-input__wrapper-input"
}
  , Sa = zn( () => x("span", {
    class: "symbol"
}, "'", -1))
  , xa = {
    class: "height-input__wrapper-input"
}
  , Ta = zn( () => x("span", {
    class: "symbol"
}, "''", -1))
  , Ea = he({
    __name: "GHeightInput",
    props: {
        name: {},
        modelValue: {
            default: void 0
        },
        error: {
            type: Boolean
        },
        formValidation: {},
        externalResults: {}
    },
    emits: ["update:modelValue"],
    setup(t, {emit: e}) {
        const i = e
          , n = z()
          , a = z()
          , s = oe( () => {
            if (n.value && a.value)
                return n.value * 12 + a.value;
            if (n.value && !a.value)
                return n.value * 12;
            if (!n.value && a.value)
                return a.value;
            !n.value && a.value
        }
        )
          , o = () => {
            i("update:modelValue", s.value ? s.value : void 0)
        }
        ;
        return (l, r) => (T(),
        B("div", ba, [x("div", ya, [x("div", _a, [Se(x("input", {
            type: "number",
            class: se(["number-input", l.error && "error"]),
            step: "1",
            id: "feet",
            min: "0",
            "onUpdate:modelValue": r[0] || (r[0] = d => n.value = d),
            onBlur: r[1] || (r[1] = d => y(Ye)(l.formValidation, l.externalResults, l.name)),
            onChange: o
        }, null, 34), [[Fi, n.value, void 0, {
            number: !0
        }]]), Sa]), x("div", xa, [Se(x("input", {
            type: "number",
            class: se(["number-input", l.error && "error"]),
            step: "1",
            id: "inch",
            min: "0",
            "onUpdate:modelValue": r[2] || (r[2] = d => a.value = d),
            onBlur: r[3] || (r[3] = d => y(Ye)(l.formValidation, l.externalResults, l.name)),
            onChange: o
        }, null, 34), [[Fi, a.value, void 0, {
            number: !0
        }]]), Ta])])]))
    }
});
const Ma = ze(Ea, [["__scopeId", "data-v-67f29df5"]])
  , Ca = t => (kt("data-v-75021e21"),
t = t(),
Bt(),
t)
  , za = ["checked", "value", "name"]
  , Aa = Ca( () => x("span", null, null, -1))
  , $a = he({
    __name: "GRadioInput",
    props: {
        value: {},
        modelValue: {
            default: void 0
        },
        name: {},
        label: {
            default: void 0
        },
        color: {
            default: void 0
        },
        square: {
            type: Boolean
        },
        solid: {
            type: Boolean
        },
        error: {
            type: Boolean
        },
        formValidation: {},
        externalResults: {}
    },
    emits: ["update:modelValue"],
    setup(t, {emit: e}) {
        const i = e
          , n = t
          , a = oe( () => n.value === n.modelValue);
        function s() {
            i("update:modelValue", n.value)
        }
        return (o, l) => (T(),
        B("label", {
            class: se(["radio", [n.solid ? "is-solid" : "is-outlined", n.square && "is-square", n.color && `is-${n.color}`]])
        }, [x("input", Ge({
            type: "radio",
            checked: a.value,
            value: n.value,
            name: n.name
        }, o.$attrs, {
            onChange: l[0] || (l[0] = () => {
                s(),
                y(Ye)(o.formValidation, o.externalResults, o.name)
            }
            )
        }), null, 16, za), Aa, lt(" " + ae(n.label || n.value), 1)], 2))
    }
});
const Pa = ze($a, [["__scopeId", "data-v-75021e21"]])
  , Ra = t => (kt("data-v-d7660884"),
t = t(),
Bt(),
t)
  , Ia = ["checked", "value", "name", "onChange"]
  , La = Ra( () => x("span", null, null, -1))
  , Oa = he({
    __name: "GRadioSelect",
    props: {
        select: {},
        modelValue: {
            default: void 0
        },
        name: {},
        color: {
            default: void 0
        },
        square: {
            type: Boolean
        },
        solid: {
            type: Boolean
        },
        error: {
            type: Boolean
        },
        required: {
            type: Boolean
        },
        formValidation: {},
        externalResults: {}
    },
    emits: ["update:modelValue"],
    setup(t, {emit: e}) {
        const i = e
          , n = t
          , a = o => {
            i("update:modelValue", o),
            n.formValidation && n.externalResults && Ye(n.formValidation, n.externalResults, n.name)
        }
          , s = o => n.modelValue === o;
        return Ae( () => {
            setTimeout( () => a(n.select[0].value), 100)
        }
        ),
        (o, l) => (T(),
        B("div", null, [(T(!0),
        B(be, null, je(n.select, (r, d) => (T(),
        B("label", {
            key: d,
            class: se(["radio", [n.solid ? "is-solid" : "is-outlined", n.square && "is-square", n.color && `is-${n.color}`]])
        }, [x("input", Ge({
            type: "radio",
            checked: s(r.value),
            value: r.value,
            name: n.name,
            ref_for: !0
        }, o.$attrs, {
            onChange: () => a(r.value)
        }), null, 16, Ia), La, lt(" " + ae(r.label), 1)], 2))), 128))]))
    }
});
const Da = ze(Oa, [["__scopeId", "data-v-d7660884"]])
  , ka = {
    width: "80",
    height: "28",
    viewBox: "0 0 80 29",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , Ba = x("g", {
    fill: "#000"
}, [x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M66.066 11.437a2.803 2.803 0 0 0-.29 2.066l.728 2.958-1.535.285-.165.029-.006.001a14.67 14.67 0 0 0-.42.078l-.018.004c-3.947.742-12.115 2.277-13.704-1.713a2.64 2.64 0 0 1-.089-.273c1.447-.893 3.272-2.2 3.628-3.68.1-.425.045-.817-.156-1.122a1.28 1.28 0 0 0-.857-.545c-.49-.087-1.046.077-1.613.469-1.124.795-2.037 2.254-2.248 3.637a6.144 6.144 0 0 0-.036.239l-.036.307-.006.053c-3.306 1.916-4.708 1.982-5.253 1.851a.232.232 0 0 1-.05-.019c-.012-.005-.017-.008-.017-.003a.305.305 0 0 1 0-.174c.055-.196.278-.544.5-.882l.005-.005c.51-.793 1.041-1.619.708-2.238a.759.759 0 0 0-.5-.37c-.925-.218-2.45.62-4.842 2.025-1.069.632-2.181 1.274-3.06 1.655-.891.381-1.225.349-1.347.294.01-.298.288-.743.53-1.13l.015-.024c.423-.664.89-1.416.445-2.026l-.056-.076-.089-.043c-.5-.229-1.09-.022-1.368.087a1.23 1.23 0 0 1-.08.029l-.01.003-.089.033c.056-.305.056-.62-.066-.936-.156-.393-.479-.708-.913-.893-.668-.284-2.026-.338-3.728-.392-.074 0-.145-.003-.214-.005l-.02-.001a5.237 5.237 0 0 0-.2-.005c1.88-2.244 3.873-4.933 3.74-6.12a.822.822 0 0 0-.346-.61c-.256-.185-.534-.174-.734-.163h-.078l-.067.032c-1.443.647-3.367 3.397-4.788 5.428l-.374.534c-.21.298-.4.566-.57.79a36.01 36.01 0 0 0-1.081-.032 61.55 61.55 0 0 0-3.537.064c-7.223.338-12.32 2.026-16.038 5.315-1.691 1.503-3.728 3.844-3.85 6.49 0 .033-.003.066-.005.098l-.002.024a1.512 1.512 0 0 0-.005.107v.228c0 .04.003.08.006.118.003.035.006.069.006.1.005.036.007.072.01.107.003.04.006.076.012.111v.006c.011.074.022.148.033.212.006.04.015.077.024.114v.003c.008.033.015.065.02.1.012.04.02.076.029.112.008.034.016.07.027.106l.034.11.033.108.041.11a2.461 2.461 0 0 1 .063.166c.019.046.041.095.063.138l.1.196c.01.02.02.039.032.058l.022.036c.02.034.04.068.057.102.015.022.029.043.042.065l.006.01.003.004a.82.82 0 0 0 .072.106.8.8 0 0 0 .04.056l.028.037.065.092c.045.065.09.12.145.174.024.03.05.058.079.089l.077.086c.98 1.045 2.404 1.655 4.018 1.71h.256c5.386 0 12.698-6.513 13.533-7.264 2.627-2.396 5.175-5.107 7.78-8.287h.244c3.428.033 4.385.261 4.563.435a.324.324 0 0 1 .056.24c-.067.566-.634 1.176-1.09 1.666-.502.534-.891.958-.757 1.405l.066.218.223.054a.797.797 0 0 0 .439-.016c.136-.042.253-.11.35-.166l.023-.014.023-.01c.166-.099.422-.284.734-.523l.08-.058.059-.043c.369-.266.98-.707 1.42-.956a2.773 2.773 0 0 0-.067.104l-.067.103c-.423.643-.946 1.438-.702 2.156.1.316.357.577.668.719.69.305 1.536.022 2.26-.261.7-.272 1.88-.937 3.127-1.645 1.19-.675 2.76-1.557 3.561-1.862 0 .006-.002.008-.005.011-.003.003-.006.005-.006.011l-.011.01a8.488 8.488 0 0 1-.29.447c-.422.621-.934 1.383-.723 2.135.09.316.323.577.668.762.657.338 1.636.294 2.983-.141.756-.251 1.446-.6 2.103-.948a65.859 65.859 0 0 0 .376-.197c.193-.101.391-.201.592-.293.423 1.1 1.18 1.96 2.26 2.548 3.216 1.753 8.38.85 11.797.25l3.912-.719v-.002a.735.735 0 0 0 .102-.02l3.48-.948a2.793 2.793 0 0 0 1.7-1.316l3.967-6.936.004.002.716-1.252-.004-.002.392-.685c.4-.699.504-1.511.292-2.29a2.99 2.99 0 0 0-1.413-1.826l-1.438-.823a3.022 3.022 0 0 0-4.115 1.12l-5.051 8.832Zm8.496-8.779L76 3.481c.389.222.662.575.78 1.007v.001c.117.433.06.876-.161 1.263l-.393.686-4.328-2.476.391-.685a1.67 1.67 0 0 1 2.273-.619Zm.948 5.032-3.966 6.936c-.195.34-.505.58-.884.683l-2.857.778-.714-2.907a1.451 1.451 0 0 1 .15-1.073l3.942-6.892 4.33 2.475Zm-24.876 5.603a.522.522 0 0 0-.045.12c2.026-1.426 2.45-2.243 2.538-2.624v-.022a.395.395 0 0 0-.267-.087c-1.024.523-1.815 1.448-2.226 2.613Zm-24.53-.012.01-.012c.327-.384.654-.768.959-1.152h-.167c-.221.334-.45.66-.673.978l-.02.027-.11.16Zm1.726-2.373.2.011.044-.043.06-.072c.82-.997 2.82-3.429 3.602-4.937-1.024.936-2.103 2.482-3.005 3.778-.15.208-.295.414-.436.612-.161.228-.316.448-.465.651ZM5.493 18.183c-1.135 1.22-2.482 3.07-2.393 4.987.034.839.4 1.59 1.058 2.178.523.469 1.246.806 2.036.948 2.983.479 6.266-1.296 8.492-2.875 3.116-2.2 6.01-5.086 9.093-9.06.276-.351.536-.717.794-1.079l.163-.228c.222-.316.456-.643.69-.958a50.34 50.34 0 0 0-2.571.043c-6.021.25-12.788 1.165-17.362 6.044Z"
}), x("path", {
    d: "M27.098 24.04c0-.388.315-.704.704-.704h43.75a.704.704 0 0 1 0 1.41h-43.75a.704.704 0 0 1-.704-.705Z"
})], -1)
  , Va = [Ba];
function Fa(t, e) {
    return T(),
    B("svg", ka, [...Va])
}
const Wa = {
    width: "22",
    height: "22",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , Ha = x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M20.956 5.106c.33-.575.416-1.244.241-1.884a2.46 2.46 0 0 0-1.162-1.504L18.85 1.04a2.487 2.487 0 0 0-3.387.921L11.305 9.23a2.307 2.307 0 0 0-.238 1.7l.714 2.908a.592.592 0 0 0 .734.432l2.863-.78a2.3 2.3 0 0 0 1.4-1.082l4.178-7.302Zm-7.869 7.353 1.872-.51a.703.703 0 0 0 .434-.335l2.93-5.12-2.721-1.558-2.91 5.085a.711.711 0 0 0-.074.528l.469 1.91Zm3.308-8.908 2.72 1.556.456-.796a.866.866 0 0 0 .086-.67v-.002a.864.864 0 0 0-.414-.535l-1.184-.677a.89.89 0 0 0-1.21.33l-.454.794ZM11 4.02a.735.735 0 0 0-.735-.735H5.06A4.35 4.35 0 0 0 .714 7.63v9.311a4.35 4.35 0 0 0 4.345 4.345H16.95a4.34 4.34 0 0 0 4.335-4.335v-5.216a.735.735 0 0 0-1.47 0v5.216a2.87 2.87 0 0 1-2.865 2.865H5.059a2.878 2.878 0 0 1-2.875-2.875v-8.22c.874-1.08 1.986-1.412 2.795-1.27.575.1 1.042.432 1.295.965.257.54.338 1.383-.079 2.557-.063.178-.126.355-.19.53-.428 1.195-.841 2.347-.983 3.34-.083.585-.083 1.175.092 1.732.18.572.53 1.06 1.065 1.445 1.15.831 2.357.55 3.258.031.883-.509 1.606-1.308 2.018-1.838a.733.733 0 1 0-1.157-.9c-.364.469-.95 1.097-1.593 1.469-.627.36-1.166.413-1.667.05-.291-.21-.445-.44-.526-.698-.086-.273-.104-.624-.039-1.085.12-.833.474-1.824.91-3.045v-.001c.064-.175.128-.355.193-.54.508-1.43.49-2.693.021-3.677-.472-.992-1.358-1.602-2.365-1.779-.942-.165-1.953.043-2.865.612a2.88 2.88 0 0 1 2.692-1.864h5.206A.735.735 0 0 0 11 4.02Z",
    fill: "#000"
}, null, -1)
  , Ga = [Ha];
function Ni(t, e) {
    return T(),
    B("svg", Wa, [...Ga])
}
const ja = {
    width: "24",
    height: "24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , Na = x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.49 2.378a.8.8 0 0 1 1.106 0l4.8 4.585a.8.8 0 0 1-1.105 1.157l-3.448-3.293v10.13a.8.8 0 1 1-1.6 0V4.827L7.796 8.12a.8.8 0 1 1-1.105-1.157l4.8-4.585ZM3.6 14.42a.8.8 0 0 1 .8.8v3.706c0 .351.139.687.383.934.244.246.574.384.917.384h12.6c.343 0 .673-.138.917-.384.245-.247.383-.583.383-.934V15.22a.8.8 0 0 1 1.6 0v3.706c0 .772-.304 1.513-.847 2.06a2.891 2.891 0 0 1-2.053.857H5.7a2.89 2.89 0 0 1-2.053-.857 2.926 2.926 0 0 1-.847-2.06V15.22a.8.8 0 0 1 .8-.8Z",
    fill: "#000"
}, null, -1)
  , Ua = [Na];
function Ui(t, e) {
    return T(),
    B("svg", ja, [...Ua])
}
/*!
 * Signature Pad v5.0.3 | https://github.com/szimek/signature_pad
 * (c) 2024 Szymon Nowak | Released under the MIT license
 */
class Rt {
    constructor(e, i, n, a) {
        if (isNaN(e) || isNaN(i))
            throw new Error(`Point is invalid: (${e}, ${i})`);
        this.x = +e,
        this.y = +i,
        this.pressure = n || 0,
        this.time = a || Date.now()
    }
    distanceTo(e) {
        return Math.sqrt(Math.pow(this.x - e.x, 2) + Math.pow(this.y - e.y, 2))
    }
    equals(e) {
        return this.x === e.x && this.y === e.y && this.pressure === e.pressure && this.time === e.time
    }
    velocityFrom(e) {
        return this.time !== e.time ? this.distanceTo(e) / (this.time - e.time) : 0
    }
}
class Si {
    static fromPoints(e, i) {
        const n = this.calculateControlPoints(e[0], e[1], e[2]).c2
          , a = this.calculateControlPoints(e[1], e[2], e[3]).c1;
        return new Si(e[1],n,a,e[2],i.start,i.end)
    }
    static calculateControlPoints(e, i, n) {
        const a = e.x - i.x
          , s = e.y - i.y
          , o = i.x - n.x
          , l = i.y - n.y
          , r = {
            x: (e.x + i.x) / 2,
            y: (e.y + i.y) / 2
        }
          , d = {
            x: (i.x + n.x) / 2,
            y: (i.y + n.y) / 2
        }
          , c = Math.sqrt(a * a + s * s)
          , u = Math.sqrt(o * o + l * l)
          , p = r.x - d.x
          , m = r.y - d.y
          , g = c + u == 0 ? 0 : u / (c + u)
          , w = {
            x: d.x + p * g,
            y: d.y + m * g
        }
          , b = i.x - w.x
          , h = i.y - w.y;
        return {
            c1: new Rt(r.x + b,r.y + h),
            c2: new Rt(d.x + b,d.y + h)
        }
    }
    constructor(e, i, n, a, s, o) {
        this.startPoint = e,
        this.control2 = i,
        this.control1 = n,
        this.endPoint = a,
        this.startWidth = s,
        this.endWidth = o
    }
    length() {
        let i = 0, n, a;
        for (let s = 0; s <= 10; s += 1) {
            const o = s / 10
              , l = this.point(o, this.startPoint.x, this.control1.x, this.control2.x, this.endPoint.x)
              , r = this.point(o, this.startPoint.y, this.control1.y, this.control2.y, this.endPoint.y);
            if (s > 0) {
                const d = l - n
                  , c = r - a;
                i += Math.sqrt(d * d + c * c)
            }
            n = l,
            a = r
        }
        return i
    }
    point(e, i, n, a, s) {
        return i * (1 - e) * (1 - e) * (1 - e) + 3 * n * (1 - e) * (1 - e) * e + 3 * a * (1 - e) * e * e + s * e * e * e
    }
}
class Za {
    constructor() {
        try {
            this._et = new EventTarget
        } catch {
            this._et = document
        }
    }
    addEventListener(e, i, n) {
        this._et.addEventListener(e, i, n)
    }
    dispatchEvent(e) {
        return this._et.dispatchEvent(e)
    }
    removeEventListener(e, i, n) {
        this._et.removeEventListener(e, i, n)
    }
}
function qa(t, e=250) {
    let i = 0, n = null, a, s, o;
    const l = () => {
        i = Date.now(),
        n = null,
        a = t.apply(s, o),
        n || (s = null,
        o = [])
    }
    ;
    return function(...d) {
        const c = Date.now()
          , u = e - (c - i);
        return s = this,
        o = d,
        u <= 0 || u > e ? (n && (clearTimeout(n),
        n = null),
        i = c,
        a = t.apply(s, o),
        n || (s = null,
        o = [])) : n || (n = window.setTimeout(l, u)),
        a
    }
}
class It extends Za {
    constructor(e, i={}) {
        var n, a, s;
        super(),
        this.canvas = e,
        this._drawingStroke = !1,
        this._isEmpty = !0,
        this._lastPoints = [],
        this._data = [],
        this._lastVelocity = 0,
        this._lastWidth = 0,
        this._handleMouseDown = o => {
            !this._isLeftButtonPressed(o, !0) || this._drawingStroke || this._strokeBegin(this._pointerEventToSignatureEvent(o))
        }
        ,
        this._handleMouseMove = o => {
            if (!this._isLeftButtonPressed(o, !0) || !this._drawingStroke) {
                this._strokeEnd(this._pointerEventToSignatureEvent(o), !1);
                return
            }
            this._strokeMoveUpdate(this._pointerEventToSignatureEvent(o))
        }
        ,
        this._handleMouseUp = o => {
            this._isLeftButtonPressed(o) || this._strokeEnd(this._pointerEventToSignatureEvent(o))
        }
        ,
        this._handleTouchStart = o => {
            o.targetTouches.length !== 1 || this._drawingStroke || (o.cancelable && o.preventDefault(),
            this._strokeBegin(this._touchEventToSignatureEvent(o)))
        }
        ,
        this._handleTouchMove = o => {
            if (o.targetTouches.length === 1) {
                if (o.cancelable && o.preventDefault(),
                !this._drawingStroke) {
                    this._strokeEnd(this._touchEventToSignatureEvent(o), !1);
                    return
                }
                this._strokeMoveUpdate(this._touchEventToSignatureEvent(o))
            }
        }
        ,
        this._handleTouchEnd = o => {
            o.targetTouches.length === 0 && (o.cancelable && o.preventDefault(),
            this.canvas.removeEventListener("touchmove", this._handleTouchMove),
            this._strokeEnd(this._touchEventToSignatureEvent(o)))
        }
        ,
        this._handlePointerDown = o => {
            !this._isLeftButtonPressed(o) || this._drawingStroke || (o.preventDefault(),
            this._strokeBegin(this._pointerEventToSignatureEvent(o)))
        }
        ,
        this._handlePointerMove = o => {
            if (!this._isLeftButtonPressed(o, !0) || !this._drawingStroke) {
                this._strokeEnd(this._pointerEventToSignatureEvent(o), !1);
                return
            }
            o.preventDefault(),
            this._strokeMoveUpdate(this._pointerEventToSignatureEvent(o))
        }
        ,
        this._handlePointerUp = o => {
            this._isLeftButtonPressed(o) || (o.preventDefault(),
            this._strokeEnd(this._pointerEventToSignatureEvent(o)))
        }
        ,
        this.velocityFilterWeight = i.velocityFilterWeight || .7,
        this.minWidth = i.minWidth || .5,
        this.maxWidth = i.maxWidth || 2.5,
        this.throttle = (n = i.throttle) !== null && n !== void 0 ? n : 16,
        this.minDistance = (a = i.minDistance) !== null && a !== void 0 ? a : 5,
        this.dotSize = i.dotSize || 0,
        this.penColor = i.penColor || "black",
        this.backgroundColor = i.backgroundColor || "rgba(0,0,0,0)",
        this.compositeOperation = i.compositeOperation || "source-over",
        this.canvasContextOptions = (s = i.canvasContextOptions) !== null && s !== void 0 ? s : {},
        this._strokeMoveUpdate = this.throttle ? qa(It.prototype._strokeUpdate, this.throttle) : It.prototype._strokeUpdate,
        this._ctx = e.getContext("2d", this.canvasContextOptions),
        this.clear(),
        this.on()
    }
    clear() {
        const {_ctx: e, canvas: i} = this;
        e.fillStyle = this.backgroundColor,
        e.clearRect(0, 0, i.width, i.height),
        e.fillRect(0, 0, i.width, i.height),
        this._data = [],
        this._reset(this._getPointGroupOptions()),
        this._isEmpty = !0
    }
    fromDataURL(e, i={}) {
        return new Promise( (n, a) => {
            const s = new Image
              , o = i.ratio || window.devicePixelRatio || 1
              , l = i.width || this.canvas.width / o
              , r = i.height || this.canvas.height / o
              , d = i.xOffset || 0
              , c = i.yOffset || 0;
            this._reset(this._getPointGroupOptions()),
            s.onload = () => {
                this._ctx.drawImage(s, d, c, l, r),
                n()
            }
            ,
            s.onerror = u => {
                a(u)
            }
            ,
            s.crossOrigin = "anonymous",
            s.src = e,
            this._isEmpty = !1
        }
        )
    }
    toDataURL(e="image/png", i) {
        switch (e) {
        case "image/svg+xml":
            return typeof i != "object" && (i = void 0),
            `data:image/svg+xml;base64,${btoa(this.toSVG(i))}`;
        default:
            return typeof i != "number" && (i = void 0),
            this.canvas.toDataURL(e, i)
        }
    }
    on() {
        this.canvas.style.touchAction = "none",
        this.canvas.style.msTouchAction = "none",
        this.canvas.style.userSelect = "none";
        const e = /Macintosh/.test(navigator.userAgent) && "ontouchstart"in document;
        window.PointerEvent && !e ? this._handlePointerEvents() : (this._handleMouseEvents(),
        "ontouchstart"in window && this._handleTouchEvents())
    }
    off() {
        this.canvas.style.touchAction = "auto",
        this.canvas.style.msTouchAction = "auto",
        this.canvas.style.userSelect = "auto",
        this.canvas.removeEventListener("pointerdown", this._handlePointerDown),
        this.canvas.removeEventListener("mousedown", this._handleMouseDown),
        this.canvas.removeEventListener("touchstart", this._handleTouchStart),
        this._removeMoveUpEventListeners()
    }
    _getListenerFunctions() {
        var e;
        const i = window.document === this.canvas.ownerDocument ? window : (e = this.canvas.ownerDocument.defaultView) !== null && e !== void 0 ? e : this.canvas.ownerDocument;
        return {
            addEventListener: i.addEventListener.bind(i),
            removeEventListener: i.removeEventListener.bind(i)
        }
    }
    _removeMoveUpEventListeners() {
        const {removeEventListener: e} = this._getListenerFunctions();
        e("pointermove", this._handlePointerMove),
        e("pointerup", this._handlePointerUp),
        e("mousemove", this._handleMouseMove),
        e("mouseup", this._handleMouseUp),
        e("touchmove", this._handleTouchMove),
        e("touchend", this._handleTouchEnd)
    }
    isEmpty() {
        return this._isEmpty
    }
    fromData(e, {clear: i=!0}={}) {
        i && this.clear(),
        this._fromData(e, this._drawCurve.bind(this), this._drawDot.bind(this)),
        this._data = this._data.concat(e)
    }
    toData() {
        return this._data
    }
    _isLeftButtonPressed(e, i) {
        return i ? e.buttons === 1 : (e.buttons & 1) === 1
    }
    _pointerEventToSignatureEvent(e) {
        return {
            event: e,
            type: e.type,
            x: e.clientX,
            y: e.clientY,
            pressure: "pressure"in e ? e.pressure : 0
        }
    }
    _touchEventToSignatureEvent(e) {
        const i = e.changedTouches[0];
        return {
            event: e,
            type: e.type,
            x: i.clientX,
            y: i.clientY,
            pressure: i.force
        }
    }
    _getPointGroupOptions(e) {
        return {
            penColor: e && "penColor"in e ? e.penColor : this.penColor,
            dotSize: e && "dotSize"in e ? e.dotSize : this.dotSize,
            minWidth: e && "minWidth"in e ? e.minWidth : this.minWidth,
            maxWidth: e && "maxWidth"in e ? e.maxWidth : this.maxWidth,
            velocityFilterWeight: e && "velocityFilterWeight"in e ? e.velocityFilterWeight : this.velocityFilterWeight,
            compositeOperation: e && "compositeOperation"in e ? e.compositeOperation : this.compositeOperation
        }
    }
    _strokeBegin(e) {
        if (!this.dispatchEvent(new CustomEvent("beginStroke",{
            detail: e,
            cancelable: !0
        })))
            return;
        const {addEventListener: n} = this._getListenerFunctions();
        switch (e.event.type) {
        case "mousedown":
            n("mousemove", this._handleMouseMove),
            n("mouseup", this._handleMouseUp);
            break;
        case "touchstart":
            n("touchmove", this._handleTouchMove),
            n("touchend", this._handleTouchEnd);
            break;
        case "pointerdown":
            n("pointermove", this._handlePointerMove),
            n("pointerup", this._handlePointerUp);
            break
        }
        this._drawingStroke = !0;
        const a = this._getPointGroupOptions()
          , s = Object.assign(Object.assign({}, a), {
            points: []
        });
        this._data.push(s),
        this._reset(a),
        this._strokeUpdate(e)
    }
    _strokeUpdate(e) {
        if (!this._drawingStroke)
            return;
        if (this._data.length === 0) {
            this._strokeBegin(e);
            return
        }
        this.dispatchEvent(new CustomEvent("beforeUpdateStroke",{
            detail: e
        }));
        const i = this._createPoint(e.x, e.y, e.pressure)
          , n = this._data[this._data.length - 1]
          , a = n.points
          , s = a.length > 0 && a[a.length - 1]
          , o = s ? i.distanceTo(s) <= this.minDistance : !1
          , l = this._getPointGroupOptions(n);
        if (!s || !(s && o)) {
            const r = this._addPoint(i, l);
            s ? r && this._drawCurve(r, l) : this._drawDot(i, l),
            a.push({
                time: i.time,
                x: i.x,
                y: i.y,
                pressure: i.pressure
            })
        }
        this.dispatchEvent(new CustomEvent("afterUpdateStroke",{
            detail: e
        }))
    }
    _strokeEnd(e, i=!0) {
        this._removeMoveUpEventListeners(),
        this._drawingStroke && (i && this._strokeUpdate(e),
        this._drawingStroke = !1,
        this.dispatchEvent(new CustomEvent("endStroke",{
            detail: e
        })))
    }
    _handlePointerEvents() {
        this._drawingStroke = !1,
        this.canvas.addEventListener("pointerdown", this._handlePointerDown)
    }
    _handleMouseEvents() {
        this._drawingStroke = !1,
        this.canvas.addEventListener("mousedown", this._handleMouseDown)
    }
    _handleTouchEvents() {
        this.canvas.addEventListener("touchstart", this._handleTouchStart)
    }
    _reset(e) {
        this._lastPoints = [],
        this._lastVelocity = 0,
        this._lastWidth = (e.minWidth + e.maxWidth) / 2,
        this._ctx.fillStyle = e.penColor,
        this._ctx.globalCompositeOperation = e.compositeOperation
    }
    _createPoint(e, i, n) {
        const a = this.canvas.getBoundingClientRect();
        return new Rt(e - a.left,i - a.top,n,new Date().getTime())
    }
    _addPoint(e, i) {
        const {_lastPoints: n} = this;
        if (n.push(e),
        n.length > 2) {
            n.length === 3 && n.unshift(n[0]);
            const a = this._calculateCurveWidths(n[1], n[2], i)
              , s = Si.fromPoints(n, a);
            return n.shift(),
            s
        }
        return null
    }
    _calculateCurveWidths(e, i, n) {
        const a = n.velocityFilterWeight * i.velocityFrom(e) + (1 - n.velocityFilterWeight) * this._lastVelocity
          , s = this._strokeWidth(a, n)
          , o = {
            end: s,
            start: this._lastWidth
        };
        return this._lastVelocity = a,
        this._lastWidth = s,
        o
    }
    _strokeWidth(e, i) {
        return Math.max(i.maxWidth / (e + 1), i.minWidth)
    }
    _drawCurveSegment(e, i, n) {
        const a = this._ctx;
        a.moveTo(e, i),
        a.arc(e, i, n, 0, 2 * Math.PI, !1),
        this._isEmpty = !1
    }
    _drawCurve(e, i) {
        const n = this._ctx
          , a = e.endWidth - e.startWidth
          , s = Math.ceil(e.length()) * 2;
        n.beginPath(),
        n.fillStyle = i.penColor;
        for (let o = 0; o < s; o += 1) {
            const l = o / s
              , r = l * l
              , d = r * l
              , c = 1 - l
              , u = c * c
              , p = u * c;
            let m = p * e.startPoint.x;
            m += 3 * u * l * e.control1.x,
            m += 3 * c * r * e.control2.x,
            m += d * e.endPoint.x;
            let g = p * e.startPoint.y;
            g += 3 * u * l * e.control1.y,
            g += 3 * c * r * e.control2.y,
            g += d * e.endPoint.y;
            const w = Math.min(e.startWidth + d * a, i.maxWidth);
            this._drawCurveSegment(m, g, w)
        }
        n.closePath(),
        n.fill()
    }
    _drawDot(e, i) {
        const n = this._ctx
          , a = i.dotSize > 0 ? i.dotSize : (i.minWidth + i.maxWidth) / 2;
        n.beginPath(),
        this._drawCurveSegment(e.x, e.y, a),
        n.closePath(),
        n.fillStyle = i.penColor,
        n.fill()
    }
    _fromData(e, i, n) {
        for (const a of e) {
            const {points: s} = a
              , o = this._getPointGroupOptions(a);
            if (s.length > 1)
                for (let l = 0; l < s.length; l += 1) {
                    const r = s[l]
                      , d = new Rt(r.x,r.y,r.pressure,r.time);
                    l === 0 && this._reset(o);
                    const c = this._addPoint(d, o);
                    c && i(c, o)
                }
            else
                this._reset(o),
                n(s[0], o)
        }
    }
    toSVG({includeBackgroundColor: e=!1}={}) {
        const i = this._data
          , n = Math.max(window.devicePixelRatio || 1, 1)
          , a = 0
          , s = 0
          , o = this.canvas.width / n
          , l = this.canvas.height / n
          , r = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        if (r.setAttribute("xmlns", "http://www.w3.org/2000/svg"),
        r.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink"),
        r.setAttribute("viewBox", `${a} ${s} ${o} ${l}`),
        r.setAttribute("width", o.toString()),
        r.setAttribute("height", l.toString()),
        e && this.backgroundColor) {
            const d = document.createElement("rect");
            d.setAttribute("width", "100%"),
            d.setAttribute("height", "100%"),
            d.setAttribute("fill", this.backgroundColor),
            r.appendChild(d)
        }
        return this._fromData(i, (d, {penColor: c}) => {
            const u = document.createElement("path");
            if (!isNaN(d.control1.x) && !isNaN(d.control1.y) && !isNaN(d.control2.x) && !isNaN(d.control2.y)) {
                const p = `M ${d.startPoint.x.toFixed(3)},${d.startPoint.y.toFixed(3)} C ${d.control1.x.toFixed(3)},${d.control1.y.toFixed(3)} ${d.control2.x.toFixed(3)},${d.control2.y.toFixed(3)} ${d.endPoint.x.toFixed(3)},${d.endPoint.y.toFixed(3)}`;
                u.setAttribute("d", p),
                u.setAttribute("stroke-width", (d.endWidth * 2.25).toFixed(3)),
                u.setAttribute("stroke", c),
                u.setAttribute("fill", "none"),
                u.setAttribute("stroke-linecap", "round"),
                r.appendChild(u)
            }
        }
        , (d, {penColor: c, dotSize: u, minWidth: p, maxWidth: m}) => {
            const g = document.createElement("circle")
              , w = u > 0 ? u : (p + m) / 2;
            g.setAttribute("r", w.toString()),
            g.setAttribute("cx", d.x.toString()),
            g.setAttribute("cy", d.y.toString()),
            g.setAttribute("fill", c),
            r.appendChild(g)
        }
        ),
        r.outerHTML
    }
}
const Xa = {
    width: "64",
    height: "64",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , Ya = x("g", {
    fill: "#C4C4C4"
}, [x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M58.55 16.281a6.566 6.566 0 0 0 .643-5.024 6.561 6.561 0 0 0-3.1-4.01l-3.157-1.805A6.633 6.633 0 0 0 43.904 7.9l-11.09 19.379a6.15 6.15 0 0 0-.635 4.534l1.905 7.755a1.584 1.584 0 0 0 1.955 1.151l7.636-2.078a6.132 6.132 0 0 0 3.735-2.888l11.14-19.472Zm-20.985 19.61 4.992-1.358c.5-.136.9-.447 1.157-.895l7.814-13.656-7.256-4.152-7.76 13.56a1.896 1.896 0 0 0-.198 1.407l1.251 5.094Zm8.822-23.756 7.255 4.151 1.215-2.122a2.31 2.31 0 0 0 .228-1.789l-.002-.005a2.304 2.304 0 0 0-1.102-1.425l-3.156-1.806a2.376 2.376 0 0 0-3.226.877l-1.212 2.119Z"
}), x("path", {
    d: "M32 13.388a1.96 1.96 0 0 0-1.96-1.96H16.158c-6.387 0-11.585 5.197-11.585 11.586v24.83c0 6.389 5.198 11.585 11.585 11.585H47.87c6.37 0 11.559-5.186 11.559-11.56V33.96a1.96 1.96 0 0 0-3.919 0v13.91c0 4.212-3.43 7.641-7.64 7.641H16.157a7.673 7.673 0 0 1-7.667-7.667v-24.83c0-4.23 3.438-7.667 7.667-7.667H30.04a1.96 1.96 0 0 0 1.96-1.96Z"
}), x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M22.87 33.236c1.355-3.816 1.305-7.184.056-9.808-1.259-2.645-3.62-4.272-6.307-4.743-4.2-.735-8.909 1.305-12.047 5.99v7.162a1.954 1.954 0 0 0 1.46-1.292c2.207-6.558 6.866-8.544 9.913-8.01 1.532.268 2.777 1.154 3.452 2.573.686 1.441.901 3.69-.21 6.82l-.505 1.413v.002c-1.143 3.184-2.245 6.256-2.622 8.903-.222 1.56-.223 3.136.244 4.62.48 1.526 1.416 2.825 2.84 3.854 3.067 2.216 6.286 1.467 8.687.083 2.355-1.357 4.284-3.489 5.382-4.901a1.954 1.954 0 0 0-3.085-2.4c-.971 1.249-2.532 2.925-4.249 3.915-1.672.964-3.108 1.102-4.445.135-.776-.56-1.186-1.175-1.402-1.86-.23-.73-.278-1.666-.103-2.894.317-2.222 1.262-4.864 2.428-8.123l.513-1.44Z"
})], -1)
  , Ka = [Ya];
function Qa(t, e) {
    return T(),
    B("svg", Xa, [...Ka])
}
const Ja = {
    width: "24",
    height: "24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , er = x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M12 3.2a8.8 8.8 0 1 0 2.334 17.288c.63-.173 1.09-.828 1.09-1.663v-.189c0-.2-.046-.396-.135-.574a2.884 2.884 0 0 1 2.58-4.174h.626c1.33 0 2.305-.858 2.305-1.888A8.8 8.8 0 0 0 12 3.2ZM1.6 12C1.6 6.256 6.256 1.6 12 1.6c5.744 0 10.4 4.656 10.4 10.4 0 2.198-2.007 3.488-3.905 3.488h-.627a1.285 1.285 0 0 0-1.148 1.858c.2.4.304.842.304 1.29v.19c0 1.365-.775 2.795-2.267 3.205-.88.24-1.804.37-2.757.37-5.744 0-10.4-4.657-10.4-10.4ZM12 5.2a.8.8 0 0 1 .8.8v.033a.8.8 0 0 1-1.6 0V6a.8.8 0 0 1 .8-.8ZM7.192 7.192a.8.8 0 0 1 1.131 0l.024.023a.8.8 0 1 1-1.131 1.131l-.024-.023a.8.8 0 0 1 0-1.131Zm9.617 0a.8.8 0 0 1 0 1.131l-.024.024a.8.8 0 0 1-1.131-1.132l.023-.023a.8.8 0 0 1 1.132 0ZM5.2 12a.8.8 0 0 1 .8-.8h.033a.8.8 0 1 1 0 1.6H6a.8.8 0 0 1-.8-.8Zm3.147 3.654a.8.8 0 0 1 0 1.131l-.024.024a.8.8 0 0 1-1.13-1.132l.023-.023a.8.8 0 0 1 1.131 0Z",
    fill: "#000"
}, null, -1)
  , tr = [er];
function ir(t, e) {
    return T(),
    B("svg", Ja, [...tr])
}
const nr = {
    width: "12",
    height: "12",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , sr = x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.607.777c.244.163.31.492.148.736l-6.376 9.563a.531.531 0 0 1-.817.08l-4.25-4.25a.531.531 0 1 1 .751-.75l3.792 3.791L10.87.924a.531.531 0 0 1 .737-.147Z",
    fill: "#fff"
}, null, -1)
  , ar = [sr];
function rr(t, e) {
    return T(),
    B("svg", nr, [...ar])
}
const or = ["checked"]
  , lr = {
    key: 0,
    class: "checkmark"
}
  , dr = he({
    __name: "CustomCheckbox",
    props: {
        modelValue: {
            type: String,
            validator: t => ["blue", "black", "purple"].includes(t)
        },
        color: {
            type: String,
            required: !0
        }
    },
    emits: ["update:modelValue"],
    setup(t, {emit: e}) {
        const i = t
          , n = e
          , a = z(i.modelValue === i.color);
        pe( () => i.modelValue, o => {
            a.value = o === i.color
        }
        );
        const s = () => {
            i.color && n("update:modelValue", i.color)
        }
        ;
        return (o, l) => (T(),
        B("label", {
            class: se(["checkbox-container", i.color])
        }, [x("input", {
            type: "checkbox",
            checked: a.value,
            onChange: s
        }, null, 40, or), a.value ? (T(),
        B("span", lr, [O(y(rr))])) : X("", !0)], 2))
    }
});
const Ut = ze(dr, [["__scopeId", "data-v-cf68d56b"]])
  , cr = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "20",
    height: "21",
    fill: "none"
}
  , ur = x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M5.313 3.667c-1.186 0-2.146.96-2.146 2.146v9.375c0 1.185.96 2.146 2.146 2.146h9.375a2.145 2.145 0 0 0 2.145-2.146V10.03a.667.667 0 1 1 1.334 0v5.157a3.48 3.48 0 0 1-3.48 3.479H5.313a3.48 3.48 0 0 1-3.48-3.48V5.814a3.48 3.48 0 0 1 3.48-3.48h6.562a.667.667 0 1 1 0 1.334H5.313Zm11.72 1.205a.666.666 0 0 1 0 .943l-6.562 6.563a.667.667 0 0 1-.942 0l-1.875-1.875a.667.667 0 0 1 .942-.943L10 10.964l6.091-6.092c.26-.26.683-.26.943 0Z",
    fill: "#fff"
}, null, -1)
  , hr = [ur];
function xi(t, e) {
    return T(),
    B("svg", cr, [...hr])
}
const pr = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "20",
    height: "21",
    fill: "none"
}
  , fr = x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M5.313 3.667c-1.186 0-2.146.96-2.146 2.146v9.375c0 1.185.96 2.146 2.146 2.146h9.375a2.145 2.145 0 0 0 2.145-2.146V5.813c0-1.185-.96-2.146-2.145-2.146H5.313Zm-3.48 2.146a3.48 3.48 0 0 1 3.48-3.48h9.375a3.48 3.48 0 0 1 3.479 3.48v9.375a3.48 3.48 0 0 1-3.48 3.479H5.313a3.48 3.48 0 0 1-3.48-3.48V5.814Zm5.044 1.564c.26-.26.682-.26.943 0L10 9.557l2.18-2.18a.667.667 0 1 1 .943.943l-2.18 2.18 2.18 2.18a.667.667 0 0 1-.943.943L10 11.443l-2.18 2.18a.667.667 0 0 1-.943-.943l2.18-2.18-2.18-2.18a.667.667 0 0 1 0-.943Z",
    fill: "#D50909"
}, null, -1)
  , mr = [fr];
function Ti(t, e) {
    return T(),
    B("svg", pr, [...mr])
}
const gr = {
    width: "20",
    height: "20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , vr = x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M5.276 6.834h1.29a.667.667 0 0 1 0 1.333H3.333a.667.667 0 0 1-.666-.667V4.167a.667.667 0 1 1 1.333 0v2.214a.673.673 0 0 1 .02-.04c1.228-2.188 3.531-3.674 6.182-3.674 3.958 0 7.131 3.303 7.131 7.333s-3.173 7.334-7.131 7.334c-3.175 0-5.848-2.129-6.778-5.048a.667.667 0 1 1 1.27-.405c.767 2.405 2.953 4.12 5.508 4.12C13.385 16 16 13.332 16 10c0-3.334-2.615-6-5.798-6-2.071 0-3.898 1.124-4.926 2.833Z",
    fill: "#171717"
}, null, -1)
  , wr = [vr];
function Ei(t, e) {
    return T(),
    B("svg", gr, [...wr])
}
var st = (t => (t.black = "black",
t.blue = "blue",
t.purple = "purple",
t))(st || {});
const An = async (t, e) => {
    if (!t)
        return;
    let i = new Image;
    i.src = t,
    await new Promise(u => i.onload = u);
    let n = document.createElement("canvas"), a = n.getContext("2d"), s = i.width, o = i.height, l, r;
    s / o > e ? (l = o * e,
    r = o) : (r = s / e,
    l = s);
    let d = (s - l) / 2
      , c = (o - r) / 2;
    return n.width = l,
    n.height = r,
    a == null || a.drawImage(i, d, c, l, r, 0, 0, l, r),
    n.toDataURL()
}
  , br = {
    key: 0,
    class: "pencil-icon"
}
  , yr = {
    key: 1,
    class: "line"
}
  , _r = {
    class: "palette"
}
  , Sr = {
    class: "manage"
}
  , xr = {
    class: "buttons"
}
  , Tr = he({
    __name: "GHandWriteSignature",
    props: {
        close: {},
        modelValue: {},
        aspectRatio: {},
        imageDetails: {}
    },
    emits: ["update:modelValue", "update:croppedImg"],
    setup(t, {expose: e, emit: i}) {
        const n = {
            black: "#000000",
            blue: "#2658B2",
            purple: "#6100C2"
        }
          , a = z(st.black)
          , s = t
          , o = z(null)
          , l = z(null)
          , r = z(!1)
          , d = i
          , c = () => {
            r.value = !0
        }
          , u = () => {
            r.value = !1
        }
          , p = () => {
            a.value = st.black,
            o.value && (o.value.clear(),
            u())
        }
          , m = async (w=!0) => {
            if (!l.value)
                return;
            const b = l.value.toDataURL()
              , h = await An(b, s.aspectRatio);
            d("update:modelValue", b),
            d("update:croppedImg", {
                handwrittenSignature: b,
                newCroppedImg: h
            }, w)
        }
          , g = () => {
            l.value !== null && (l.value.width = l.value.offsetWidth,
            l.value.height = l.value.offsetHeight,
            o.value && o.value.clear())
        }
        ;
        return pe( () => a.value, w => {
            o.value && (o.value.penColor = n[w])
        }
        ),
        Ae( () => {
            l.value !== null && (o.value = new It(l.value,{
                penColor: a.value,
                minWidth: 1,
                maxWidth: 2,
                minDistance: 1
            }),
            o.value.addEventListener("beginStroke", c),
            window.addEventListener("resize", g),
            g(),
            s.imageDetails.handwrittenSignature && o.value.fromDataURL(s.imageDetails.handwrittenSignature, {
                ratio: 1
            }))
        }
        ),
        fn( () => {
            var w;
            l.value !== null && ((w = o.value) == null || w.removeEventListener("beginStroke", c),
            window.removeEventListener("resize", g))
        }
        ),
        e({
            saveSignature: m
        }),
        (w, b) => (T(),
        B(be, null, [x("div", {
            class: se({
                main: !0,
                "background-empty": s.imageDetails.handwrittenSignature || y(r)
            })
        }, [!s.imageDetails.handwrittenSignature && !y(r) ? (T(),
        B("div", br, [O(y(Qa))])) : X("", !0), !s.imageDetails.handwrittenSignature && !y(r) ? (T(),
        B("div", yr)) : X("", !0), x("canvas", {
            class: "signature-pad",
            ref_key: "canvasRef",
            ref: l,
            style: {
                width: "100%",
                height: "100%"
            }
        }, null, 512)], 2), x("div", _r, [O(y(ir)), O(Ut, {
            modelValue: y(a),
            "onUpdate:modelValue": b[0] || (b[0] = h => Qe(a) ? a.value = h : null),
            color: y(st).black
        }, null, 8, ["modelValue", "color"]), O(Ut, {
            modelValue: y(a),
            "onUpdate:modelValue": b[1] || (b[1] = h => Qe(a) ? a.value = h : null),
            color: y(st).blue
        }, null, 8, ["modelValue", "color"]), O(Ut, {
            modelValue: y(a),
            "onUpdate:modelValue": b[2] || (b[2] = h => Qe(a) ? a.value = h : null),
            color: y(st).purple
        }, null, 8, ["modelValue", "color"])]), x("div", Sr, [x("button", {
            type: "button",
            onClick: p
        }, [O(y(Ei))]), x("div", xr, [O(Pe, {
            size: "md",
            variant: "outlined",
            onClick: s.close
        }, {
            default: Z( () => [O(y(Ti))]),
            _: 1
        }, 8, ["onClick"]), O(Pe, {
            onClick: m,
            size: "md",
            variant: "green"
        }, {
            default: Z( () => [O(y(xi))]),
            _: 1
        })])])], 64))
    }
});
const Er = ze(Tr, [["__scopeId", "data-v-c403e32b"]])
  , Mr = he({
    __name: "VModalWrapper",
    setup(t, {expose: e}) {
        const i = z(!1)
          , n = () => {
            i.value = !0
        }
          , a = () => {
            i.value = !1
        }
        ;
        return e({
            isOpen: i,
            open: n,
            close: a
        }),
        (s, o) => (T(),
        H(xs, {
            to: "body"
        }, [O(oi, {
            name: "fade-slow"
        }, {
            default: Z( () => [y(i) ? (T(),
            B("div", Ge({
                key: 0,
                id: "modal",
                class: "modal"
            }, s.$attrs, {
                onClick: o[0] || (o[0] = at(l => a(), ["self"]))
            }), [y(i) ? (T(),
            B("div", Ge({
                key: 0,
                id: "modal",
                class: "modal-body"
            }, s.$attrs), [De(s.$slots, "default", {}, void 0, !0)], 16)) : X("", !0)], 16)) : X("", !0)]),
            _: 3
        })]))
    }
});
const Cr = ze(Mr, [["__scopeId", "data-v-44883511"]])
  , zr = {
    width: "24",
    height: "24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , Ar = x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M12 .177a.8.8 0 0 1 .8.8v.76a.8.8 0 0 1-1.6 0v-.76a.8.8 0 0 1 .8-.8ZM3.64 3.64a.8.8 0 0 1 1.13 0l.538.537A.8.8 0 1 1 4.177 5.31l-.538-.538a.8.8 0 0 1 0-1.131Zm16.721 0a.8.8 0 0 1 0 1.131l-.538.538a.8.8 0 1 1-1.13-1.132l.537-.537a.8.8 0 0 1 1.131 0Zm-8.376 3.037a5.282 5.282 0 1 0 0 10.563 5.282 5.282 0 0 0 0-10.563Zm-6.881 5.281a6.882 6.882 0 1 1 13.763 0 6.882 6.882 0 0 1-13.763 0ZM.177 12a.8.8 0 0 1 .8-.8h.76a.8.8 0 0 1 0 1.6h-.76a.8.8 0 0 1-.8-.8Zm21.286 0a.8.8 0 0 1 .8-.8h.76a.8.8 0 1 1 0 1.6h-.76a.8.8 0 0 1-.8-.8Zm-2.77 6.69a.8.8 0 0 1 1.13 0l.538.538a.8.8 0 0 1-1.131 1.132l-.538-.538a.8.8 0 0 1 0-1.131Zm-13.385.001a.8.8 0 0 1 0 1.131l-.537.538a.8.8 0 0 1-1.132-1.131l.538-.538a.8.8 0 0 1 1.131 0ZM12 21.463a.8.8 0 0 1 .8.8v.76a.8.8 0 0 1-1.6 0v-.76a.8.8 0 0 1 .8-.8Z",
    fill: "#000"
}, null, -1)
  , $r = [Ar];
function Zi(t, e) {
    return T(),
    B("svg", zr, [...$r])
}
const Pr = {
    width: "7",
    height: "14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , Rr = x("path", {
    d: "M7 .877h-.015a6.082 6.082 0 1 0 0 12.163H7V.877Z",
    fill: "#000"
}, null, -1)
  , Ir = [Rr];
function Lr(t, e) {
    return T(),
    B("svg", Pr, [...Ir])
}
const Or = {
    class: "slider-wrapper"
}
  , Dr = {
    class: "slider-icon"
}
  , kr = {
    key: 1,
    class: "composed-icon"
}
  , Br = ["value", "disabled"]
  , Vr = 100
  , Fr = he({
    __name: "CustomSlider",
    props: {
        type: {},
        reset: {},
        disabled: {},
        settings: {}
    },
    emits: ["update:settings"],
    setup(t, {emit: e}) {
        const i = e
          , n = t
          , a = z(null)
          , s = z(n.settings[n.type] || Math.min(Math.max(50, 0), 100))
          , o = wn( (...c) => {
            i("update:settings", c[0])
        }
        , 200)
          , l = c => {
            s.value = parseInt(c.value)
        }
          , r = c => {
            const u = de(s.value) / Vr * 100;
            c.style.background = `
    linear-gradient(to right, #FF8200 ${u}%, #ccc ${u}%)
  `
        }
        ;
        function d(c) {
            const u = c.target;
            u instanceof HTMLInputElement && (l(u),
            r(u),
            o({
                ...de(n.settings),
                [n.type]: s.value
            }))
        }
        return pe( () => n.reset, c => {
            a.value && (s.value = 50,
            r(a.value),
            n.reset && o({
                ...de(n.settings),
                [n.type]: s.value
            }))
        }
        ),
        yi( () => {
            n.settings[n.type] && (s.value = n.settings[n.type])
        }
        ),
        Ae( () => {
            a.value && r(a.value)
        }
        ),
        (c, u) => (T(),
        B("div", Or, [x("div", Dr, [n.type === "brightness" ? (T(),
        H(y(Zi), {
            key: 0
        })) : X("", !0), n.type === "contrast" ? (T(),
        B("div", kr, [O(y(Zi), {
            class: "brightness-icon"
        }), O(y(Lr), {
            class: "contrast-icon"
        })])) : X("", !0)]), x("input", {
            type: "range",
            ref_key: "slider",
            ref: a,
            value: y(s),
            style: {
                width: "222px"
            },
            disabled: !!n.disabled,
            onInput: d
        }, null, 40, Br)]))
    }
});
const Wr = {
    width: "18",
    height: "20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , Hr = x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M5.2 2.059C5.2 1.076 5.963.2 7 .2h4c1.037 0 1.8.876 1.8 1.859v1.059a1.9 1.9 0 0 1-.018.259H17a.8.8 0 0 1 0 1.6h-1.218a1.9 1.9 0 0 1 .018.258v11.648c0 1.567-1.211 2.917-2.8 2.917H5c-1.589 0-2.8-1.35-2.8-2.918V5.236a1.9 1.9 0 0 1 .018-.258H1a.8.8 0 0 1 0-1.6h4.218a1.9 1.9 0 0 1-.018-.26V2.06ZM4 4.977c-.068 0-.2.072-.2.258v11.648c0 .771.58 1.317 1.2 1.317h8c.62 0 1.2-.546 1.2-1.317V5.235c0-.186-.132-.258-.2-.258H4ZM7 1.8c-.068 0-.2.072-.2.259v1.059c0 .186.132.259.2.259h4c.068 0 .2-.073.2-.26V2.06c0-.187-.132-.259-.2-.259H7Zm0 5.812a.8.8 0 0 1 .8.8v6.353a.8.8 0 0 1-1.6 0V8.412a.8.8 0 0 1 .8-.8Zm4 0a.8.8 0 0 1 .8.8v6.353a.8.8 0 0 1-1.6 0V8.412a.8.8 0 0 1 .8-.8Z",
    fill: "#D50909"
}, null, -1)
  , Gr = [Hr];
function jr(t, e) {
    return T(),
    B("svg", Wr, [...Gr])
}
const Nr = ["src"]
  , Ur = {
    key: 2,
    class: "loader"
}
  , Zr = {
    alt: "loading"
}
  , qr = {
    class: "settings"
}
  , Xr = {
    class: "manage"
}
  , Yr = ["disabled"]
  , Kr = {
    class: "buttons"
}
  , Qr = he({
    __name: "GUploadSignature",
    props: {
        defaultFile: {},
        error: {
            type: Boolean
        },
        modelValue: {},
        formValidation: {},
        name: {},
        externalResults: {},
        hiddenInput: {
            type: Boolean
        },
        close: {
            type: Function
        },
        aspectRatio: {},
        imageDetails: {}
    },
    emits: ["update:modelValue", "update:croppedImg"],
    setup(t, {expose: e, emit: i}) {
        const n = t
          , a = {
            brightness: 50,
            contrast: 50
        }
          , s = z()
          , o = z(null)
          , l = z(!1)
          , r = z(!1)
          , d = z(null);
        let c = n.imageDetails.initImage;
        const u = z(n.imageDetails.settings || a)
          , p = z(!1)
          , m = E => /^image\/(png|jpg|jpeg)$/i.test(E.type)
          , g = En.map(E => `image/${E}`).join(",")
          , w = i;
        let b;
        const h = async (E=b) => {
            E || (E = new xn,
            await E.load().then( () => {
                console.info("OpenCV loaded")
            }
            ).catch(R => {
                console.warn("Failed to load OpenCV:", R)
            }
            ),
            b = E)
        }
          , v = [{
            name: "Hue",
            enabled: !0,
            min: 0,
            max: 180
        }, {
            name: "Saturation",
            enabled: !0,
            min: 0,
            max: 255
        }, {
            name: "Value",
            enabled: !0,
            min: 0,
            max: 255
        }]
          , f = async E => {
            const R = await un(E);
            s.value = R;
            const V = await hn(E)
              , $ = await vn(V);
            if (d.value = $,
            c = new ImageData(new Uint8ClampedArray($.data),$.width,$.height),
            await Ts(E)) {
                r.value = !1;
                return
            }
            await h(b);
            try {
                const {data: {result: N}} = await b.signatureProcessing($, v);
                if (!N)
                    return;
                d.value = N,
                c = new ImageData(new Uint8ClampedArray(N.data),N.width,N.height);
                let Q = Nt(N).src;
                s.value = Q
            } catch (N) {
                console.warn(N)
            } finally {
                r.value = !1
            }
        }
          , _ = async E => {
            r.value = !0,
            u.value && (u.value = E)
        }
          , S = async E => {
            if (!m(E)) {
                l.value = !0,
                setTimeout( () => l.value = !1, 3e3);
                return
            }
            r.value = !0,
            await f(E),
            await C(!1)
        }
          , I = z(null)
          , j = () => {
            if (!p || !s.value)
                return;
            p.value = !0,
            _(a);
            let R = Nt(c).src;
            s.value = R
        }
          , P = E => {
            E.preventDefault(),
            w("update:modelValue", null),
            s.value = void 0,
            c = null,
            d.value = null,
            p.value = !0
        }
          , C = async (E=!0) => {
            if (!s.value)
                return;
            const R = await An(s.value, n.aspectRatio);
            w("update:modelValue", s.value),
            w("update:croppedImg", {
                newImage: s.value,
                newCroppedImg: R,
                settings: de(u.value),
                initImage: c
            }, E)
        }
          , M = () => {
            r.value = !1,
            setTimeout( () => p.value = !1, 100)
        }
          , D = async (E, R) => {
            try {
                const V = document.createElement("canvas")
                  , $ = V.getContext("2d");
                if (!$)
                    return null;
                V.width = E.width,
                V.height = E.height,
                $.putImageData(E, 0, 0);
                const F = R.brightness * .01
                  , N = R.contrast * .01;
                $.filter = `brightness(${F}) saturate(0) contrast(${N})`,
                $.drawImage(V, 0, 0);
                const Q = $.getImageData(0, 0, V.width, V.height);
                return Nt(Q).src
            } catch (V) {
                return console.warn("Error applying filters:", V),
                null
            }
        }
        ;
        return pe( () => u.value, async () => {
            if (!u.value || !c || p.value) {
                M();
                return
            }
            r.value = !0;
            const E = de(u.value);
            try {
                const R = await D(c, E);
                R && (s.value = R,
                await C(!1))
            } finally {
                setTimeout( () => r.value = !1, 100)
            }
        }
        ),
        yi(async () => {
            const E = de(n.imageDetails);
            typeof E.newImage == "string" && (s.value = E.newImage)
        }
        ),
        e({
            handleImageUpload: S
        }),
        (E, R) => {
            const V = ot("lazy");
            return T(),
            B(be, null, [x("div", {
                class: se({
                    "main-content": !0,
                    "empty-background": !!y(s)
                })
            }, [y(s) && !y(r) ? (T(),
            B("button", {
                key: 0,
                onClick: P,
                class: "delete"
            }, [O(y(jr))])) : X("", !0), y(s) && !y(r) ? (T(),
            B("img", {
                key: 1,
                src: y(s),
                ref_key: "imageRef",
                ref: o,
                alt: "Signature",
                class: "empty-background"
            }, null, 8, Nr)) : X("", !0), y(r) ? (T(),
            B("div", Ur, [Se(x("img", Zr, null, 512), [[V, "/gif/loader.gif"]])])) : X("", !0), !y(s) && !y(r) ? (T(),
            H(Tn, Ge({
                key: 3
            }, {
                ...E.$attrs,
                ...n
            }, {
                ref_key: "input",
                ref: I,
                class: ["file-input", {
                    "file-input--error": y(l),
                    shake: y(l),
                    "file-input--disabled": y(r)
                }],
                "onUpdate:modelValue": S,
                accept: y(g),
                hiddenInput: !0
            }), {
                default: Z( () => [y(s) ? X("", !0) : (T(),
                H(Pe, {
                    key: 0,
                    class: "upload-btn",
                    variant: "outlined",
                    color: "green",
                    size: "xs"
                }, {
                    default: Z( () => [lt(ae(E.$t("components.base.file-input.default-label")), 1)]),
                    _: 1
                }))]),
                _: 1
            }, 16, ["class", "accept"])) : X("", !0)], 2), x("div", qr, [(T(),
            B(be, null, je(["brightness", "contrast"], ($, F) => O(Fr, {
                type: $,
                reset: y(p),
                settings: y(u),
                disabled: !y(s) || y(r),
                "onUpdate:settings": _
            }, null, 8, ["type", "reset", "settings", "disabled"])), 64))]), x("div", Xr, [x("button", {
                type: "button",
                onClick: j,
                disabled: y(r)
            }, [O(y(Ei))], 8, Yr), x("div", Kr, [O(Pe, {
                size: "md",
                variant: "outlined",
                onClick: n.close,
                disabled: y(r)
            }, {
                default: Z( () => [O(y(Ti))]),
                _: 1
            }, 8, ["onClick", "disabled"]), O(Pe, {
                onClick: C,
                size: "md",
                variant: "green",
                disabled: y(r)
            }, {
                default: Z( () => [O(y(xi))]),
                _: 1
            }, 8, ["disabled"])])])], 64)
        }
    }
});
const Jr = ze(Qr, [["__scopeId", "data-v-e0c6730a"]]);
function qi(t, e) {
    var i = Object.keys(t);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(t);
        e && (n = n.filter(function(a) {
            return Object.getOwnPropertyDescriptor(t, a).enumerable
        })),
        i.push.apply(i, n)
    }
    return i
}
function ee(t) {
    for (var e = 1; e < arguments.length; e++) {
        var i = arguments[e] != null ? arguments[e] : {};
        e % 2 ? qi(Object(i), !0).forEach(function(n) {
            Ee(t, n, i[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(i)) : qi(Object(i)).forEach(function(n) {
            Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(i, n))
        })
    }
    return t
}
function Ee(t, e, i) {
    return e in t ? Object.defineProperty(t, e, {
        value: i,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : t[e] = i,
    t
}
function eo(t, e) {
    if (t == null)
        return {};
    var i, n, a = function(o, l) {
        if (o == null)
            return {};
        var r, d, c = {}, u = Object.keys(o);
        for (d = 0; d < u.length; d++)
            r = u[d],
            l.indexOf(r) >= 0 || (c[r] = o[r]);
        return c
    }(t, e);
    if (Object.getOwnPropertySymbols) {
        var s = Object.getOwnPropertySymbols(t);
        for (n = 0; n < s.length; n++)
            i = s[n],
            e.indexOf(i) >= 0 || Object.prototype.propertyIsEnumerable.call(t, i) && (a[i] = t[i])
    }
    return a
}
function et(t) {
    return function(e) {
        if (Array.isArray(e))
            return Zt(e)
    }(t) || function(e) {
        if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null)
            return Array.from(e)
    }(t) || function(e, i) {
        if (e) {
            if (typeof e == "string")
                return Zt(e, i);
            var n = Object.prototype.toString.call(e).slice(8, -1);
            if (n === "Object" && e.constructor && (n = e.constructor.name),
            n === "Map" || n === "Set")
                return Array.from(e);
            if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
                return Zt(e, i)
        }
    }(t) || function() {
        throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
    }()
}
function Zt(t, e) {
    (e == null || e > t.length) && (e = t.length);
    for (var i = 0, n = new Array(e); i < e; i++)
        n[i] = t[i];
    return n
}
var Xi, to, St, le = (Xi = function(t) {
    /*!
  Copyright (c) 2018 Jed Watson.
  Licensed under the MIT License (MIT), see
  http://jedwatson.github.io/classnames
*/
    (function() {
        var e = {}.hasOwnProperty;
        function i() {
            for (var n = [], a = 0; a < arguments.length; a++) {
                var s = arguments[a];
                if (s) {
                    var o = typeof s;
                    if (o === "string" || o === "number")
                        n.push(s);
                    else if (Array.isArray(s)) {
                        if (s.length) {
                            var l = i.apply(null, s);
                            l && n.push(l)
                        }
                    } else if (o === "object")
                        if (s.toString === Object.prototype.toString)
                            for (var r in s)
                                e.call(s, r) && s[r] && n.push(r);
                        else
                            n.push(s.toString())
                }
            }
            return n.join(" ")
        }
        t.exports ? (i.default = i,
        t.exports = i) : window.classNames = i
    }
    )()
}
,
Xi(St = {
    path: to,
    exports: {},
    require: function(t, e) {
        return function() {
            throw new Error("Dynamic requires are not currently supported by @rollup/plugin-commonjs")
        }(e == null && St.path)
    }
}, St.exports),
St.exports), Re = function(t) {
    return function(e, i) {
        if (!e)
            return t;
        var n;
        typeof e == "string" ? n = e : i = e;
        var a = t;
        return n && (a += "__" + n),
        a + (i ? Object.keys(i).reduce(function(s, o) {
            var l = i[o];
            return l && (s += " " + (typeof l == "boolean" ? a + "--" + o : a + "--" + o + "_" + l)),
            s
        }, "") : "")
    }
};
function li(t, e, i) {
    var n, a, s, o, l;
    function r() {
        var c = Date.now() - o;
        c < e && c >= 0 ? n = setTimeout(r, e - c) : (n = null,
        i || (l = t.apply(s, a),
        s = a = null))
    }
    e == null && (e = 100);
    var d = function() {
        s = this,
        a = arguments,
        o = Date.now();
        var c = i && !n;
        return n || (n = setTimeout(r, e)),
        c && (l = t.apply(s, a),
        s = a = null),
        l
    };
    return d.clear = function() {
        n && (clearTimeout(n),
        n = null)
    }
    ,
    d.flush = function() {
        n && (l = t.apply(s, a),
        s = a = null,
        clearTimeout(n),
        n = null)
    }
    ,
    d
}
li.debounce = li;
var di = li
  , W = function() {
    return W = Object.assign || function(t) {
        for (var e, i = 1, n = arguments.length; i < n; i++)
            for (var a in e = arguments[i])
                Object.prototype.hasOwnProperty.call(e, a) && (t[a] = e[a]);
        return t
    }
    ,
    W.apply(this, arguments)
};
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
function $n(t, e) {
    var i, n;
    return t && e ? (i = "" + t + e[0].toUpperCase() + e.slice(1),
    n = t + "-" + e) : (i = t || e,
    n = t || e),
    {
        name: i,
        classname: n
    }
}
function Pn(t) {
    return /^blob:/.test(t)
}
function Yi(t) {
    return Pn(t) || function(e) {
        return /^data:/.test(e)
    }(t)
}
function nt(t) {
    return !!(t && t.constructor && t.call && t.apply)
}
function ue(t) {
    return t === void 0
}
function At(t) {
    return typeof t == "object" && t !== null
}
function ci(t, e, i) {
    var n = {};
    return At(t) ? (Object.keys(e).forEach(function(a) {
        ue(t[a]) ? n[a] = e[a] : At(e[a]) ? At(t[a]) ? n[a] = ci(t[a], e[a], i[a]) : n[a] = t[a] ? e[a] : i[a] : e[a] === !0 || e[a] === !1 ? n[a] = !!t[a] : n[a] = t[a]
    }),
    n) : t ? e : i
}
function xt(t) {
    var e = Number(t);
    return Number.isNaN(e) ? t : e
}
function Ki(t) {
    return typeof (t == "number" || function(e) {
        return typeof e == "object" && e !== null
    }(t) && toString.call(t) == "[object Number]") && !Rn(t)
}
function Rn(t) {
    return t != t
}
function In(t, e) {
    return Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2))
}
var vt = function(t, e) {
    t === void 0 && (t = {}),
    e === void 0 && (e = {}),
    this.type = "manipulateImage",
    this.move = t,
    this.scale = e
}
  , io = function(t, e) {
    e === void 0 && (e = {}),
    this.type = "resize",
    this.directions = t,
    this.params = e
}
  , Mi = function(t) {
    this.type = "move",
    this.directions = t
}
  , no = function() {
    function t(e, i, n, a, s) {
        this.type = "drag",
        this.nativeEvent = e,
        this.position = n,
        this.previousPosition = a,
        this.element = i,
        this.anchor = s
    }
    return t.prototype.shift = function() {
        var e = this
          , i = e.element
          , n = e.anchor
          , a = e.position;
        if (i) {
            var s = i.getBoundingClientRect()
              , o = s.left
              , l = s.top;
            return {
                left: a.left - o - n.left,
                top: a.top - l - n.top
            }
        }
        return {
            left: 0,
            top: 0
        }
    }
    ,
    t
}()
  , Ci = {
    name: "DraggableElement",
    props: {
        classname: {
            type: String
        }
    },
    beforeMount: function() {
        window.addEventListener("mouseup", this.onMouseUp, {
            passive: !1
        }),
        window.addEventListener("mousemove", this.onMouseMove, {
            passive: !1
        }),
        window.addEventListener("touchmove", this.onTouchMove, {
            passive: !1
        }),
        window.addEventListener("touchend", this.onTouchEnd, {
            passive: !1
        })
    },
    beforeUnmount: function() {
        window.removeEventListener("mouseup", this.onMouseUp),
        window.removeEventListener("mousemove", this.onMouseMove),
        window.removeEventListener("touchmove", this.onTouchMove),
        window.removeEventListener("touchend", this.onTouchEnd)
    },
    mounted: function() {
        if (!this.$refs.draggable)
            throw new Error('You should add ref "draggable" to your root element to use draggable mixin');
        this.touches = [],
        this.hovered = !1
    },
    methods: {
        onMouseOver: function() {
            this.hovered || (this.hovered = !0,
            this.$emit("enter"))
        },
        onMouseLeave: function() {
            this.hovered && !this.touches.length && (this.hovered = !1,
            this.$emit("leave"))
        },
        onTouchStart: function(t) {
            t.cancelable && !this.disabled && t.touches.length === 1 && (this.touches = et(t.touches),
            this.hovered || (this.$emit("enter"),
            this.hovered = !0),
            t.touches.length && this.initAnchor(this.touches.reduce(function(e, i) {
                return {
                    clientX: e.clientX + i.clientX / t.touches.length,
                    clientY: e.clientY + i.clientY / t.touches.length
                }
            }, {
                clientX: 0,
                clientY: 0
            })),
            t.preventDefault && t.preventDefault(),
            t.stopPropagation())
        },
        onTouchEnd: function() {
            this.processEnd()
        },
        onTouchMove: function(t) {
            this.touches.length && (this.processMove(t, t.touches),
            t.preventDefault && t.preventDefault(),
            t.stopPropagation && t.stopPropagation())
        },
        onMouseDown: function(t) {
            if (!this.disabled) {
                var e = {
                    fake: !0,
                    clientX: t.clientX,
                    clientY: t.clientY
                };
                this.touches = [e],
                this.initAnchor(e),
                t.stopPropagation()
            }
        },
        onMouseMove: function(t) {
            this.touches.length && (this.processMove(t, [{
                fake: !0,
                clientX: t.clientX,
                clientY: t.clientY
            }]),
            t.preventDefault && t.preventDefault())
        },
        onMouseUp: function() {
            this.processEnd()
        },
        initAnchor: function(t) {
            var e = this.$refs.draggable.getBoundingClientRect()
              , i = e.left
              , n = e.right
              , a = e.bottom
              , s = e.top;
            this.anchor = {
                left: t.clientX - i,
                top: t.clientY - s,
                bottom: a - t.clientY,
                right: n - t.clientX
            }
        },
        processMove: function(t, e) {
            var i = et(e);
            if (this.touches.length) {
                if (this.touches.length === 1 && i.length === 1) {
                    var n = this.$refs.draggable;
                    this.$emit("drag", new no(t,n,{
                        left: i[0].clientX,
                        top: i[0].clientY
                    },{
                        left: this.touches[0].clientX,
                        top: this.touches[0].clientY
                    },this.anchor))
                }
                this.touches = i
            }
        },
        processEnd: function() {
            this.touches.length && this.$emit("drag-end"),
            this.hovered && (this.$emit("leave"),
            this.hovered = !1),
            this.touches = []
        }
    },
    emits: ["drag", "drag-end", "leave", "enter"]
};
Ci.render = function(t, e, i, n, a, s) {
    return T(),
    H("div", {
        ref: "draggable",
        class: i.classname,
        onTouchstart: e[1] || (e[1] = function() {
            return s.onTouchStart && s.onTouchStart.apply(s, arguments)
        }
        ),
        onMousedown: e[2] || (e[2] = function() {
            return s.onMouseDown && s.onMouseDown.apply(s, arguments)
        }
        ),
        onMouseover: e[3] || (e[3] = function() {
            return s.onMouseOver && s.onMouseOver.apply(s, arguments)
        }
        ),
        onMouseleave: e[4] || (e[4] = function() {
            return s.onMouseLeave && s.onMouseLeave.apply(s, arguments)
        }
        )
    }, [De(t.$slots, "default")], 34)
}
;
var qt = Re("vue-handler-wrapper")
  , Ln = {
    name: "HandlerWrapper",
    components: {
        DraggableElement: Ci
    },
    props: {
        horizontalPosition: {
            type: String
        },
        verticalPosition: {
            type: String
        },
        disabled: {
            type: Boolean,
            default: !1
        }
    },
    computed: {
        classes: function() {
            var t;
            if (this.horizontalPosition || this.verticalPosition) {
                var e, i = $n(this.horizontalPosition, this.verticalPosition);
                t = qt((Ee(e = {}, i.classname, !0),
                Ee(e, "disabled", this.disabled),
                e))
            } else
                t = qt({
                    disabled: this.disabled
                });
            return {
                root: t,
                draggable: qt("draggable")
            }
        }
    },
    emits: ["leave", "enter", "drag", "drag-end"]
};
Ln.render = function(t, e, i, n, a, s) {
    var o = Me("DraggableElement");
    return T(),
    H("div", {
        class: s.classes.root
    }, [O(o, {
        class: s.classes.draggable,
        onDrag: e[1] || (e[1] = function(l) {
            return t.$emit("drag", l)
        }
        ),
        onDragEnd: e[2] || (e[2] = function(l) {
            return t.$emit("drag-end")
        }
        ),
        onLeave: e[3] || (e[3] = function(l) {
            return t.$emit("leave")
        }
        ),
        onEnter: e[4] || (e[4] = function(l) {
            return t.$emit("enter")
        }
        )
    }, {
        default: Z(function() {
            return [De(t.$slots, "default")]
        }),
        _: 3
    }, 8, ["class"])], 2)
}
;
var so = Re("vue-line-wrapper")
  , On = {
    name: "LineWrapper",
    components: {
        DraggableElement: Ci
    },
    props: {
        position: {
            type: String,
            required: !0
        },
        disabled: {
            type: Boolean,
            default: !1
        }
    },
    computed: {
        classname: function() {
            var t;
            return so((Ee(t = {}, this.position, !0),
            Ee(t, "disabled", this.disabled),
            t))
        }
    },
    emits: ["leave", "enter", "drag", "drag-end"]
};
On.render = function(t, e, i, n, a, s) {
    var o = Me("DraggableElement");
    return T(),
    H(o, {
        class: s.classname,
        onDrag: e[1] || (e[1] = function(l) {
            return t.$emit("drag", l)
        }
        ),
        onDragEnd: e[2] || (e[2] = function(l) {
            return t.$emit("drag-end")
        }
        ),
        onLeave: e[3] || (e[3] = function(l) {
            return t.$emit("leave")
        }
        ),
        onEnter: e[4] || (e[4] = function(l) {
            return t.$emit("enter")
        }
        )
    }, {
        default: Z(function() {
            return [De(t.$slots, "default")]
        }),
        _: 3
    }, 8, ["class"])
}
;
var Oe = ["left", "right", "top", "bottom"]
  , ao = ["left", "right"]
  , ro = ["top", "bottom"]
  , oo = ["left", "top"]
  , lo = ["fill-area", "fit-area", "stencil", "none"]
  , Qi = {
    left: 0,
    top: 0,
    width: 0,
    height: 0
};
function Ji(t, e, i) {
    return !(i = i || ["width", "height", "left", "top"]).some(function(n) {
        return t[n] !== e[n]
    })
}
function ke(t) {
    return {
        left: t.left,
        top: t.top,
        right: t.left + t.width,
        bottom: t.top + t.height
    }
}
function dt(t, e) {
    return {
        left: t.left - e.left,
        top: t.top - e.top
    }
}
function fe(t) {
    return {
        left: t.left + t.width / 2,
        top: t.top + t.height / 2
    }
}
function wt(t, e) {
    var i = {
        left: 0,
        top: 0,
        right: 0,
        bottom: 0
    };
    return Oe.forEach(function(n) {
        var a = e[n]
          , s = ke(t)[n];
        i[n] = a !== void 0 && s !== void 0 ? n === "left" || n === "top" ? Math.max(0, a - s) : Math.max(0, s - a) : 0
    }),
    i
}
function Le(t, e) {
    return {
        left: t.left - e.left,
        top: t.top - e.top,
        width: t.width + e.left + e.right,
        height: t.height + e.top + e.bottom
    }
}
function Vt(t) {
    return {
        left: -t.left,
        top: -t.top
    }
}
function we(t, e) {
    return W(W({}, t), {
        left: t.left + e.left,
        top: t.top + e.top
    })
}
function Ce(t, e, i, n) {
    if (e !== 1) {
        if (i) {
            var a = fe(t);
            return {
                width: t.width * e,
                height: t.height * e,
                left: t.left + t.width * (1 - e) / 2 + (i.left - a.left) * (n || 1 - e),
                top: t.top + t.height * (1 - e) / 2 + (i.top - a.top) * (n || 1 - e)
            }
        }
        return {
            width: t.width * e,
            height: t.height * e,
            left: t.left + t.width * (1 - e) / 2,
            top: t.top + t.height * (1 - e) / 2
        }
    }
    return t
}
function te(t) {
    return t.width / t.height
}
function ct(t, e) {
    return Math.min(e.right !== void 0 && e.left !== void 0 ? (e.right - e.left) / t.width : 1 / 0, e.bottom !== void 0 && e.top !== void 0 ? (e.bottom - e.top) / t.height : 1 / 0)
}
function ut(t, e) {
    var i = {
        left: 0,
        top: 0
    }
      , n = wt(t, e);
    return n.left && n.left > 0 ? i.left = n.left : n.right && n.right > 0 && (i.left = -n.right),
    n.top && n.top > 0 ? i.top = n.top : n.bottom && n.bottom > 0 && (i.top = -n.bottom),
    i
}
function Xt(t, e) {
    var i;
    return e.minimum && t < e.minimum ? i = e.minimum : e.maximum && t > e.maximum && (i = e.maximum),
    i
}
function Dn(t, e) {
    var i = te(t)
      , n = te(e);
    return e.width < 1 / 0 && e.height < 1 / 0 ? i > n ? {
        width: e.width,
        height: e.width / i
    } : {
        width: e.height * i,
        height: e.height
    } : e.width < 1 / 0 ? {
        width: e.width,
        height: e.width / i
    } : e.height < 1 / 0 ? {
        width: e.height * i,
        height: e.height
    } : t
}
function kn(t, e) {
    var i = e * Math.PI / 180;
    return {
        width: Math.abs(t.width * Math.cos(i)) + Math.abs(t.height * Math.sin(i)),
        height: Math.abs(t.width * Math.sin(i)) + Math.abs(t.height * Math.cos(i))
    }
}
function Ze(t, e) {
    var i = e * Math.PI / 180;
    return {
        left: t.left * Math.cos(i) - t.top * Math.sin(i),
        top: t.left * Math.sin(i) + t.top * Math.cos(i)
    }
}
function Ft(t, e) {
    var i = wt(me(t, e), e);
    return i.left + i.right + i.top + i.bottom ? i.left + i.right > i.top + i.bottom ? Math.min((t.width + i.left + i.right) / t.width, ct(t, e)) : Math.min((t.height + i.top + i.bottom) / t.height, ct(t, e)) : 1
}
function me(t, e, i) {
    i === void 0 && (i = !1);
    var n = ut(t, e);
    return we(t, i ? Vt(n) : n)
}
function ui(t) {
    return {
        width: t.right !== void 0 && t.left !== void 0 ? t.right - t.left : 1 / 0,
        height: t.bottom !== void 0 && t.top !== void 0 ? t.bottom - t.top : 1 / 0
    }
}
function co(t, e) {
    return W(W({}, t), {
        minWidth: Math.min(e.width, t.minWidth),
        minHeight: Math.min(e.height, t.minHeight),
        maxWidth: Math.min(e.width, t.maxWidth),
        maxHeight: Math.min(e.height, t.maxHeight)
    })
}
function Bn(t, e, i) {
    i === void 0 && (i = !0);
    var n = {};
    return Oe.forEach(function(a) {
        var s = t[a]
          , o = e[a];
        s !== void 0 && o !== void 0 ? n[a] = a === "left" || a === "top" ? i ? Math.max(s, o) : Math.min(s, o) : i ? Math.min(s, o) : Math.max(s, o) : o !== void 0 ? n[a] = o : s !== void 0 && (n[a] = s)
    }),
    n
}
function Wt(t, e) {
    return Bn(t, e, !0)
}
function en(t) {
    var e = t.size
      , i = t.aspectRatio
      , n = t.ignoreMinimum
      , a = t.sizeRestrictions;
    return !!((e.correctRatio || te(e) >= i.minimum && te(e) <= i.maximum) && e.height <= a.maxHeight && e.width <= a.maxWidth && e.width && e.height && (n || e.height >= a.minHeight && e.width >= a.minWidth))
}
function tn(t, e) {
    return Math.pow(t.width - e.width, 2) + Math.pow(t.height - e.height, 2)
}
function He(t) {
    var e = t.width
      , i = t.height
      , n = t.sizeRestrictions
      , a = {
        minimum: t.aspectRatio && t.aspectRatio.minimum || 0,
        maximum: t.aspectRatio && t.aspectRatio.maximum || 1 / 0
    }
      , s = {
        width: Math.max(n.minWidth, Math.min(n.maxWidth, e)),
        height: Math.max(n.minHeight, Math.min(n.maxHeight, i))
    };
    function o(d, c) {
        return c === void 0 && (c = !1),
        d.reduce(function(u, p) {
            return en({
                size: p,
                aspectRatio: a,
                sizeRestrictions: n,
                ignoreMinimum: c
            }) && (!u || tn(p, {
                width: e,
                height: i
            }) < tn(u, {
                width: e,
                height: i
            })) ? p : u
        }, null)
    }
    var l = [];
    a && [a.minimum, a.maximum].forEach(function(d) {
        d && l.push({
            width: s.width,
            height: s.width / d,
            correctRatio: !0
        }, {
            width: s.height * d,
            height: s.height,
            correctRatio: !0
        })
    }),
    en({
        size: s,
        aspectRatio: a,
        sizeRestrictions: n
    }) && l.push(s);
    var r = o(l) || o(l, !0);
    return r && {
        width: r.width,
        height: r.height
    }
}
function hi(t) {
    var e = t.event
      , i = t.coordinates
      , n = t.positionRestrictions
      , a = n === void 0 ? {} : n
      , s = we(i, e.directions);
    return we(s, ut(s, a))
}
function uo(t) {
    var e = t.coordinates
      , i = t.transform
      , n = t.imageSize
      , a = t.sizeRestrictions
      , s = t.positionRestrictions
      , o = t.aspectRatio
      , l = t.visibleArea
      , r = function(c, u) {
        return hi({
            coordinates: c,
            positionRestrictions: s,
            event: new Mi({
                left: u.left - c.left,
                top: u.top - c.top
            })
        })
    }
      , d = W({}, e);
    return (Array.isArray(i) ? i : [i]).forEach(function(c) {
        var u = {};
        ue((u = typeof c == "function" ? c({
            coordinates: d,
            imageSize: n,
            visibleArea: l
        }) : c).width) && ue(u.height) || (d = function(p, m) {
            var g = W(W(W({}, p), He({
                width: m.width,
                height: m.height,
                sizeRestrictions: a,
                aspectRatio: o
            })), {
                left: 0,
                top: 0
            });
            return r(g, {
                left: p.left,
                top: p.top
            })
        }(d, W(W({}, d), u))),
        ue(u.left) && ue(u.top) || (d = r(d, W(W({}, d), u)))
    }),
    d
}
function ho(t) {
    t.event;
    var e = t.getAreaRestrictions
      , i = t.boundaries
      , n = t.coordinates
      , a = t.visibleArea;
    t.aspectRatio;
    var s = t.stencilSize
      , o = t.sizeRestrictions
      , l = t.positionRestrictions;
    t.stencilReference;
    var r, d, c, u = W({}, n), p = W({}, a), m = W({}, s);
    r = te(m),
    d = te(u),
    c === void 0 && (c = .001),
    (r === 0 || d === 0 ? Math.abs(d - r) < c : Math.abs(d / r) < 1 + c && Math.abs(d / r) > 1 - c) || (u = W(W({}, u), He({
        sizeRestrictions: o,
        width: u.width,
        height: u.height,
        aspectRatio: {
            minimum: te(m),
            maximum: te(m)
        }
    })));
    var g = Ft(p = Ce(p, u.width * i.width / (p.width * m.width)), e({
        visibleArea: p,
        type: "resize"
    }));
    return g !== 1 && (p = Ce(p, g),
    u = Ce(u, g)),
    p = me(p = we(p, dt(fe(u), fe(p))), e({
        visibleArea: p,
        type: "move"
    })),
    {
        coordinates: u = me(u, Wt(ke(p), l)),
        visibleArea: p
    }
}
function po(t) {
    var e = t.event
      , i = t.getAreaRestrictions
      , n = t.boundaries
      , a = t.coordinates
      , s = t.visibleArea;
    t.aspectRatio,
    t.stencilSize,
    t.sizeRestrictions;
    var o = t.positionRestrictions;
    t.stencilReference;
    var l = W({}, a)
      , r = W({}, s);
    if (a && s && e.type !== "manipulateImage") {
        var d = {
            width: 0,
            height: 0
        };
        r.width,
        n.width,
        te(n) > te(l) ? (d.height = .8 * n.height,
        d.width = d.height * te(l)) : (d.width = .8 * n.width,
        d.height = d.width * te(l));
        var c = Ft(r = Ce(r, l.width * n.width / (r.width * d.width)), i({
            visibleArea: r,
            type: "resize"
        }));
        r = Ce(r, c),
        c !== 1 && (d.height /= c,
        d.width /= c),
        r = me(r = we(r, dt(fe(l), fe(r))), i({
            visibleArea: r,
            type: "move"
        })),
        l = me(l, Wt(ke(r), o))
    }
    return {
        coordinates: l,
        visibleArea: r
    }
}
function fo(t) {
    var e = t.event
      , i = t.coordinates
      , n = t.visibleArea
      , a = t.getAreaRestrictions
      , s = W({}, n)
      , o = W({}, i);
    if (e.type === "setCoordinates") {
        var l = Math.max(0, o.width - s.width)
          , r = Math.max(0, o.height - s.height);
        l > r ? s = Ce(s, Math.min(o.width / s.width, ct(s, a({
            visibleArea: s,
            type: "resize"
        })))) : r > l && (s = Ce(s, Math.min(o.height / s.height, ct(s, a({
            visibleArea: s,
            type: "resize"
        }))))),
        s = me(s = we(s, Vt(ut(o, ke(s)))), a({
            visibleArea: s,
            type: "move"
        }))
    }
    return {
        visibleArea: s,
        coordinates: o
    }
}
function mo(t) {
    var e = t.imageSize
      , i = t.visibleArea
      , n = t.coordinates
      , a = i || e;
    return {
        left: (i ? i.left : 0) + a.width / 2 - n.width / 2,
        top: (i ? i.top : 0) + a.height / 2 - n.height / 2
    }
}
function go(t) {
    var e = t.imageSize
      , i = t.visibleArea
      , n = t.aspectRatio
      , a = t.sizeRestrictions
      , s = i || e
      , o = Math.min(n.maximum || 1 / 0, Math.max(n.minimum || 0, te(s)))
      , l = s.width < s.height ? {
        width: .8 * s.width,
        height: .8 * s.width / o
    } : {
        height: .8 * s.height,
        width: .8 * s.height * o
    };
    return He(W(W({}, l), {
        aspectRatio: n,
        sizeRestrictions: a
    }))
}
function vo(t) {
    var e, i, n = t.imageSize, a = t.visibleArea, s = t.boundaries, o = t.aspectRatio, l = t.sizeRestrictions, r = t.stencilSize, d = a || n;
    return te(d) > te(s) ? i = (e = r.height * d.height / s.height) * te(r) : e = (i = r.width * d.width / s.width) / te(r),
    He({
        width: i,
        height: e,
        aspectRatio: o,
        sizeRestrictions: l
    })
}
function wo(t) {
    var e = t.getAreaRestrictions
      , i = t.coordinates
      , n = t.imageSize
      , a = te(t.boundaries);
    if (i) {
        var s = {
            height: Math.max(i.height, n.height),
            width: Math.max(i.width, n.width)
        }
          , o = Dn({
            width: te(s) > a ? s.width : s.height * a,
            height: te(s) > a ? s.width / a : s.height
        }, ui(e()))
          , l = {
            left: i.left + i.width / 2 - o.width / 2,
            top: i.top + i.height / 2 - o.height / 2,
            width: o.width,
            height: o.height
        }
          , r = wt(i, ke(W({
            left: 0,
            top: 0
        }, n)))
          , d = {};
        return !r.left && !r.right && l.width <= n.width && (d.left = 0,
        d.right = n.width),
        !r.top && !r.bottom && l.height <= n.height && (d.top = 0,
        d.bottom = n.height),
        me(l, d)
    }
    var c = te(n);
    return o = {
        height: c > a ? n.height : n.width / a,
        width: c > a ? n.height * a : n.width
    },
    {
        left: n.width / 2 - o.width / 2,
        top: n.height / 2 - o.height / 2,
        width: o.width,
        height: o.height
    }
}
function Tt(t, e) {
    return Bn(t, ke(e))
}
function bo(t) {
    var e = t.event
      , i = t.coordinates
      , n = t.visibleArea
      , a = t.sizeRestrictions
      , s = t.getAreaRestrictions
      , o = t.positionRestrictions
      , l = t.adjustStencil
      , r = e.scale
      , d = e.move
      , c = W({}, n)
      , u = W({}, i)
      , p = 1
      , m = 1
      , g = r.factor && Math.abs(r.factor - 1) > .001;
    c = we(c, {
        left: d.left || 0,
        top: d.top || 0
    });
    var w = {
        stencil: {
            minimum: Math.max(a.minWidth ? a.minWidth / u.width : 0, a.minHeight ? a.minHeight / u.height : 0),
            maximum: Math.min(a.maxWidth ? a.maxWidth / u.width : 1 / 0, a.maxHeight ? a.maxHeight / u.height : 1 / 0, ct(u, o))
        },
        area: {
            maximum: ct(c, s({
                visibleArea: c,
                type: "resize"
            }))
        }
    };
    r.factor && g && (r.factor < 1 ? (m = Math.max(r.factor, w.stencil.minimum)) > 1 && (m = 1) : r.factor > 1 && (m = Math.min(r.factor, Math.min(w.area.maximum, w.stencil.maximum))) < 1 && (m = 1)),
    m && (c = Ce(c, m, r.center));
    var b = i.left - n.left
      , h = n.width + n.left - (i.width + i.left)
      , v = i.top - n.top
      , f = n.height + n.top - (i.height + i.top);
    return c = me(c = we(c, ut(c, {
        left: o.left !== void 0 ? o.left - b * m : void 0,
        top: o.top !== void 0 ? o.top - v * m : void 0,
        bottom: o.bottom !== void 0 ? o.bottom + f * m : void 0,
        right: o.right !== void 0 ? o.right + h * m : void 0
    })), s({
        visibleArea: c,
        type: "move"
    })),
    u.width = u.width * m,
    u.height = u.height * m,
    u.left = c.left + b * m,
    u.top = c.top + v * m,
    u = me(u, Wt(ke(c), o)),
    r.factor && g && l && (r.factor > 1 ? p = Math.min(w.area.maximum, r.factor) / m : r.factor < 1 && (p = Math.max(u.height / c.height, u.width / c.width, r.factor / m)),
    p !== 1 && (c = we(c = me(c = Ce(c, p, r.factor > 1 ? r.center : fe(u)), s({
        visibleArea: c,
        type: "move"
    })), Vt(ut(u, ke(c)))))),
    {
        coordinates: u,
        visibleArea: c
    }
}
function yo(t) {
    var e = t.aspectRatio
      , i = t.getAreaRestrictions
      , n = t.coordinates
      , a = t.visibleArea
      , s = t.sizeRestrictions
      , o = t.positionRestrictions
      , l = t.imageSize
      , r = t.previousImageSize
      , d = t.angle
      , c = W({}, n)
      , u = W({}, a)
      , p = Ze(fe(W({
        left: 0,
        top: 0
    }, r)), d);
    return (c = W(W({}, He({
        sizeRestrictions: s,
        aspectRatio: e,
        width: c.width,
        height: c.height
    })), Ze(fe(c), d))).left -= p.left - l.width / 2 + c.width / 2,
    c.top -= p.top - l.height / 2 + c.height / 2,
    u = Ce(u, Ft(u, i({
        visibleArea: u,
        type: "resize"
    }))),
    {
        coordinates: c = me(c, o),
        visibleArea: u = me(u = we(u, dt(fe(c), fe(n))), i({
            visibleArea: u,
            type: "move"
        }))
    }
}
function _o(t) {
    var e = t.flip
      , i = t.previousFlip
      , n = t.rotate;
    t.aspectRatio;
    var a = t.getAreaRestrictions
      , s = t.coordinates
      , o = t.visibleArea
      , l = t.imageSize
      , r = W({}, s)
      , d = W({}, o)
      , c = i.horizontal !== e.horizontal
      , u = i.vertical !== e.vertical;
    if (c || u) {
        var p = Ze({
            left: l.width / 2,
            top: l.height / 2
        }, -n)
          , m = Ze(fe(r), -n)
          , g = Ze({
            left: c ? p.left - (m.left - p.left) : m.left,
            top: u ? p.top - (m.top - p.top) : m.top
        }, n);
        r = we(r, dt(g, fe(r))),
        m = Ze(fe(d), -n),
        d = me(d = we(d, dt(g = Ze({
            left: c ? p.left - (m.left - p.left) : m.left,
            top: u ? p.top - (m.top - p.top) : m.top
        }, n), fe(d))), a({
            visibleArea: d,
            type: "move"
        }))
    }
    return {
        coordinates: r,
        visibleArea: d
    }
}
function nn(t) {
    var e = t.directions
      , i = t.coordinates
      , n = t.positionRestrictions
      , a = n === void 0 ? {} : n
      , s = t.sizeRestrictions
      , o = t.preserveRatio
      , l = t.compensate
      , r = W({}, e)
      , d = Le(i, r).width
      , c = Le(i, r).height;
    d < 0 && (r.left < 0 && r.right < 0 ? (r.left = -(i.width - s.minWidth) / (r.left / r.right),
    r.right = -(i.width - s.minWidth) / (r.right / r.left)) : r.left < 0 ? r.left = -(i.width - s.minWidth) : r.right < 0 && (r.right = -(i.width - s.minWidth))),
    c < 0 && (r.top < 0 && r.bottom < 0 ? (r.top = -(i.height - s.minHeight) / (r.top / r.bottom),
    r.bottom = -(i.height - s.minHeight) / (r.bottom / r.top)) : r.top < 0 ? r.top = -(i.height - s.minHeight) : r.bottom < 0 && (r.bottom = -(i.height - s.minHeight)));
    var u = wt(Le(i, r), a);
    l && (u.left && u.left > 0 && u.right === 0 ? (r.right += u.left,
    r.left -= u.left) : u.right && u.right > 0 && u.left === 0 && (r.left += u.right,
    r.right -= u.right),
    u.top && u.top > 0 && u.bottom === 0 ? (r.bottom += u.top,
    r.top -= u.top) : u.bottom && u.bottom > 0 && u.top === 0 && (r.top += u.bottom,
    r.bottom -= u.bottom),
    u = wt(Le(i, r), a));
    var p = {
        width: 1 / 0,
        height: 1 / 0,
        left: 1 / 0,
        right: 1 / 0,
        top: 1 / 0,
        bottom: 1 / 0
    };
    if (Oe.forEach(function(w) {
        var b = u[w];
        b && r[w] && (p[w] = Math.max(0, 1 - b / r[w]))
    }),
    o) {
        var m = Math.min.apply(null, Oe.map(function(w) {
            return p[w]
        }));
        m !== 1 / 0 && Oe.forEach(function(w) {
            r[w] *= m
        })
    } else
        Oe.forEach(function(w) {
            p[w] !== 1 / 0 && (r[w] *= p[w])
        });
    if (d = Le(i, r).width,
    c = Le(i, r).height,
    r.right + r.left && (d > s.maxWidth ? p.width = (s.maxWidth - i.width) / (r.right + r.left) : d < s.minWidth && (p.width = (s.minWidth - i.width) / (r.right + r.left))),
    r.bottom + r.top && (c > s.maxHeight ? p.height = (s.maxHeight - i.height) / (r.bottom + r.top) : c < s.minHeight && (p.height = (s.minHeight - i.height) / (r.bottom + r.top))),
    o) {
        var g = Math.min(p.width, p.height);
        g !== 1 / 0 && Oe.forEach(function(w) {
            r[w] *= g
        })
    } else
        p.width !== 1 / 0 && ao.forEach(function(w) {
            r[w] *= p.width
        }),
        p.height !== 1 / 0 && ro.forEach(function(w) {
            r[w] *= p.height
        });
    return r
}
function Et(t, e, i) {
    return e == 0 && i == 0 ? t / 2 : e == 0 ? 0 : i == 0 ? t : t * Math.abs(e / (e + i))
}
var So = Re("vue-simple-handler")
  , xo = Re("vue-simple-handler-wrapper")
  , zi = {
    name: "SimpleHandler",
    components: {
        HandlerWrapper: Ln
    },
    props: {
        defaultClass: {
            type: String
        },
        hoverClass: {
            type: String
        },
        wrapperClass: {
            type: String
        },
        horizontalPosition: {
            type: String
        },
        verticalPosition: {
            type: String
        },
        disabled: {
            type: Boolean,
            default: !1
        }
    },
    data: function() {
        return {
            hover: !1
        }
    },
    computed: {
        classes: function() {
            var t, e = (Ee(t = {}, this.horizontalPosition, !!this.horizontalPosition),
            Ee(t, this.verticalPosition, !!this.verticalPosition),
            Ee(t, "".concat(this.horizontalPosition, "-").concat(this.verticalPosition), !!(this.verticalPosition && this.horizontalPosition)),
            Ee(t, "hover", this.hover),
            t);
            return {
                default: le(So(e), this.defaultClass, this.hover && this.hoverClass),
                wrapper: le(xo(e), this.wrapperClass)
            }
        }
    },
    methods: {
        onDrag: function(t) {
            this.$emit("drag", t)
        },
        onEnter: function() {
            this.hover = !0
        },
        onLeave: function() {
            this.hover = !1
        },
        onDragEnd: function() {
            this.$emit("drag-end")
        }
    },
    emits: ["drag", "drag-end"]
};
zi.render = function(t, e, i, n, a, s) {
    var o = Me("HandlerWrapper");
    return T(),
    H(o, {
        class: s.classes.wrapper,
        "vertical-position": i.verticalPosition,
        "horizontal-position": i.horizontalPosition,
        disabled: i.disabled,
        onDrag: s.onDrag,
        onDragEnd: s.onDragEnd,
        onEnter: s.onEnter,
        onLeave: s.onLeave
    }, {
        default: Z(function() {
            return [O("div", {
                class: s.classes.default
            }, null, 2)]
        }),
        _: 1
    }, 8, ["class", "vertical-position", "horizontal-position", "disabled", "onDrag", "onDragEnd", "onEnter", "onLeave"])
}
;
var To = Re("vue-simple-line")
  , Eo = Re("vue-simple-line-wrapper")
  , Ai = {
    name: "SimpleLine",
    components: {
        LineWrapper: On
    },
    props: {
        defaultClass: {
            type: String
        },
        hoverClass: {
            type: String
        },
        wrapperClass: {
            type: String
        },
        position: {
            type: String
        },
        disabled: {
            type: Boolean,
            default: !1
        }
    },
    data: function() {
        return {
            hover: !1
        }
    },
    computed: {
        classes: function() {
            return {
                root: le(To(Ee({}, this.position, !0)), this.defaultClass, this.hover && this.hoverClass),
                wrapper: le(Eo(Ee({}, this.position, !0)), this.wrapperClass)
            }
        }
    },
    methods: {
        onDrag: function(t) {
            this.$emit("drag", t)
        },
        onEnter: function() {
            this.hover = !0
        },
        onLeave: function() {
            this.hover = !1
        },
        onDragEnd: function() {
            this.$emit("drag-end")
        }
    },
    emits: ["drag", "drag-end"]
};
Ai.render = function(t, e, i, n, a, s) {
    var o = Me("LineWrapper");
    return T(),
    H(o, {
        class: s.classes.wrapper,
        position: i.position,
        disabled: i.disabled,
        onDrag: s.onDrag,
        onDragEnd: s.onDragEnd,
        onEnter: s.onEnter,
        onLeave: s.onLeave
    }, {
        default: Z(function() {
            return [O("div", {
                class: s.classes.root
            }, null, 2)]
        }),
        _: 1
    }, 8, ["class", "position", "disabled", "onDrag", "onDragEnd", "onEnter", "onLeave"])
}
;
var Yt = Re("vue-bounding-box")
  , Mo = ["east", "west", null]
  , Co = ["south", "north", null]
  , Vn = {
    name: "BoundingBox",
    props: {
        width: {
            type: Number
        },
        height: {
            type: Number
        },
        transitions: {
            type: Object
        },
        handlers: {
            type: Object,
            default: function() {
                return {
                    eastNorth: !0,
                    north: !0,
                    westNorth: !0,
                    west: !0,
                    westSouth: !0,
                    south: !0,
                    eastSouth: !0,
                    east: !0
                }
            }
        },
        handlersComponent: {
            type: [Object, String],
            default: function() {
                return zi
            }
        },
        handlersClasses: {
            type: Object,
            default: function() {
                return {}
            }
        },
        handlersWrappersClasses: {
            type: Object,
            default: function() {
                return {}
            }
        },
        lines: {
            type: Object,
            default: function() {
                return {
                    west: !0,
                    north: !0,
                    east: !0,
                    south: !0
                }
            }
        },
        linesComponent: {
            type: [Object, String],
            default: function() {
                return Ai
            }
        },
        linesClasses: {
            type: Object,
            default: function() {
                return {}
            }
        },
        linesWrappersClasses: {
            type: Object,
            default: function() {
                return {}
            }
        },
        resizable: {
            type: Boolean,
            default: !0
        }
    },
    data: function() {
        var t = [];
        return Mo.forEach(function(e) {
            Co.forEach(function(i) {
                if (e !== i) {
                    var n = $n(e, i)
                      , a = n.name
                      , s = n.classname;
                    t.push({
                        name: a,
                        classname: s,
                        verticalDirection: i,
                        horizontalDirection: e
                    })
                }
            })
        }),
        {
            points: t
        }
    },
    computed: {
        style: function() {
            var t = {};
            return this.width && this.height && (t.width = "".concat(this.width, "px"),
            t.height = "".concat(this.height, "px"),
            this.transitions && this.transitions.enabled && (t.transition = "".concat(this.transitions.time, "ms ").concat(this.transitions.timingFunction))),
            t
        },
        classes: function() {
            var t = this.handlersClasses
              , e = this.handlersWrappersClasses
              , i = this.linesClasses
              , n = this.linesWrappersClasses;
            return {
                root: Yt(),
                handlers: t,
                handlersWrappers: e,
                lines: i,
                linesWrappers: n
            }
        },
        lineNodes: function() {
            var t = this
              , e = [];
            return this.points.forEach(function(i) {
                i.horizontalDirection && i.verticalDirection || !t.lines[i.name] || e.push({
                    name: i.name,
                    component: t.linesComponent,
                    class: le(t.classes.lines.default, t.classes.lines[i.name], !t.resizable && t.classes.lines.disabled),
                    wrapperClass: le(t.classes.linesWrappers.default, t.classes.linesWrappers[i.name], !t.resizable && t.classes.linesWrappers.disabled),
                    hoverClass: t.classes.lines.hover,
                    verticalDirection: i.verticalDirection,
                    horizontalDirection: i.horizontalDirection,
                    disabled: !t.resizable
                })
            }),
            e
        },
        handlerNodes: function() {
            var t = this
              , e = []
              , i = this.width
              , n = this.height;
            return this.points.forEach(function(a) {
                if (t.handlers[a.name]) {
                    var s = {
                        name: a.name,
                        component: t.handlersComponent,
                        class: le(t.classes.handlers.default, t.classes.handlers[a.name]),
                        wrapperClass: le(t.classes.handlersWrappers.default, t.classes.handlersWrappers[a.name]),
                        hoverClass: t.classes.handlers.hover,
                        verticalDirection: a.verticalDirection,
                        horizontalDirection: a.horizontalDirection,
                        disabled: !t.resizable
                    };
                    if (i && n) {
                        var o = a.horizontalDirection
                          , l = a.verticalDirection
                          , r = o === "east" ? i : o === "west" ? 0 : i / 2
                          , d = l === "south" ? n : l === "north" ? 0 : n / 2;
                        s.wrapperClass = Yt("handler"),
                        s.wrapperStyle = {
                            transform: "translate(".concat(r, "px, ").concat(d, "px)")
                        },
                        t.transitions && t.transitions.enabled && (s.wrapperStyle.transition = "".concat(t.transitions.time, "ms ").concat(t.transitions.timingFunction))
                    } else
                        s.wrapperClass = Yt("handler", Ee({}, a.classname, !0));
                    e.push(s)
                }
            }),
            e
        }
    },
    beforeMount: function() {
        window.addEventListener("mouseup", this.onMouseUp, {
            passive: !1
        }),
        window.addEventListener("mousemove", this.onMouseMove, {
            passive: !1
        }),
        window.addEventListener("touchmove", this.onTouchMove, {
            passive: !1
        }),
        window.addEventListener("touchend", this.onTouchEnd, {
            passive: !1
        })
    },
    beforeUnmount: function() {
        window.removeEventListener("mouseup", this.onMouseUp),
        window.removeEventListener("mousemove", this.onMouseMove),
        window.removeEventListener("touchmove", this.onTouchMove),
        window.removeEventListener("touchend", this.onTouchEnd)
    },
    mounted: function() {
        this.touches = []
    },
    methods: {
        onEnd: function() {
            this.$emit("resize-end")
        },
        onHandlerDrag: function(t, e, i) {
            var n, a = t.shift(), s = a.left, o = a.top, l = {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            };
            e === "west" ? l.left -= s : e === "east" && (l.right += s),
            i === "north" ? l.top -= o : i === "south" && (l.bottom += o),
            !i && e ? n = "width" : i && !e && (n = "height"),
            this.resizable && this.$emit("resize", new io(l,{
                allowedDirections: {
                    left: e === "west" || !e,
                    right: e === "east" || !e,
                    bottom: i === "south" || !i,
                    top: i === "north" || !i
                },
                preserveAspectRatio: t.nativeEvent && t.nativeEvent.shiftKey,
                respectDirection: n
            }))
        }
    },
    emits: ["resize", "resize-end"]
};
Vn.render = function(t, e, i, n, a, s) {
    return T(),
    H("div", {
        ref: "box",
        class: s.classes.root,
        style: s.style
    }, [De(t.$slots, "default"), O("div", null, [(T(!0),
    H(be, null, je(s.lineNodes, function(o) {
        return T(),
        H(Je(o.component), {
            key: o.name,
            "default-class": o.class,
            "hover-class": o.hoverClass,
            "wrapper-class": o.wrapperClass,
            position: o.name,
            disabled: o.disabled,
            onDrag: function(l) {
                return s.onHandlerDrag(l, o.horizontalDirection, o.verticalDirection)
            },
            onDragEnd: e[1] || (e[1] = function(l) {
                return s.onEnd()
            }
            )
        }, null, 8, ["default-class", "hover-class", "wrapper-class", "position", "disabled", "onDrag"])
    }), 128))]), (T(!0),
    H(be, null, je(s.handlerNodes, function(o) {
        return T(),
        H("div", {
            key: o.name,
            style: o.wrapperStyle,
            class: o.wrapperClass
        }, [(T(),
        H(Je(o.component), {
            "default-class": o.class,
            "hover-class": o.hoverClass,
            "wrapper-class": o.wrapperClass,
            "horizontal-position": o.horizontalDirection,
            "vertical-position": o.verticalDirection,
            disabled: o.disabled,
            onDrag: function(l) {
                return s.onHandlerDrag(l, o.horizontalDirection, o.verticalDirection)
            },
            onDragEnd: e[2] || (e[2] = function(l) {
                return s.onEnd()
            }
            )
        }, null, 8, ["default-class", "hover-class", "wrapper-class", "horizontal-position", "vertical-position", "disabled", "onDrag"]))], 6)
    }), 128))], 6)
}
;
var zo = Re("vue-draggable-area")
  , Fn = {
    name: "DraggableArea",
    props: {
        movable: {
            type: Boolean,
            default: !0
        },
        activationDistance: {
            type: Number,
            default: 20
        }
    },
    computed: {
        classnames: function() {
            return {
                default: zo()
            }
        }
    },
    beforeMount: function() {
        window.addEventListener("mouseup", this.onMouseUp, {
            passive: !1
        }),
        window.addEventListener("mousemove", this.onMouseMove, {
            passive: !1
        }),
        window.addEventListener("touchmove", this.onTouchMove, {
            passive: !1
        }),
        window.addEventListener("touchend", this.onTouchEnd, {
            passive: !1
        })
    },
    beforeUnmount: function() {
        window.removeEventListener("mouseup", this.onMouseUp),
        window.removeEventListener("mousemove", this.onMouseMove),
        window.removeEventListener("touchmove", this.onTouchMove),
        window.removeEventListener("touchend", this.onTouchEnd)
    },
    mounted: function() {
        this.touches = [],
        this.touchStarted = !1
    },
    methods: {
        onTouchStart: function(t) {
            if (t.cancelable) {
                var e = this.movable && t.touches.length === 1;
                e && (this.touches = et(t.touches)),
                (this.touchStarted || e) && (t.preventDefault(),
                t.stopPropagation())
            }
        },
        onTouchEnd: function() {
            this.touchStarted = !1,
            this.processEnd()
        },
        onTouchMove: function(t) {
            this.touches.length >= 1 && (this.touchStarted ? (this.processMove(t, t.touches),
            t.preventDefault(),
            t.stopPropagation()) : In({
                x: this.touches[0].clientX,
                y: this.touches[0].clientY
            }, {
                x: t.touches[0].clientX,
                y: t.touches[0].clientY
            }) > this.activationDistance && (this.initAnchor({
                clientX: t.touches[0].clientX,
                clientY: t.touches[0].clientY
            }),
            this.touchStarted = !0))
        },
        onMouseDown: function(t) {
            if (this.movable && t.button === 0) {
                var e = {
                    fake: !0,
                    clientX: t.clientX,
                    clientY: t.clientY
                };
                this.touches = [e],
                this.initAnchor(e),
                t.stopPropagation()
            }
        },
        onMouseMove: function(t) {
            this.touches.length && (this.processMove(t, [{
                fake: !0,
                clientX: t.clientX,
                clientY: t.clientY
            }]),
            t.preventDefault && t.cancelable && t.preventDefault(),
            t.stopPropagation())
        },
        onMouseUp: function() {
            this.processEnd()
        },
        initAnchor: function(t) {
            var e = this.$refs.container.getBoundingClientRect()
              , i = e.left
              , n = e.top;
            this.anchor = {
                x: t.clientX - i,
                y: t.clientY - n
            }
        },
        processMove: function(t, e) {
            var i = et(e);
            if (this.touches.length) {
                var n = this.$refs.container.getBoundingClientRect()
                  , a = n.left
                  , s = n.top;
                this.touches.length === 1 && i.length === 1 && this.$emit("move", new Mi({
                    left: i[0].clientX - (a + this.anchor.x),
                    top: i[0].clientY - (s + this.anchor.y)
                }))
            }
        },
        processEnd: function() {
            this.touches.length && this.$emit("move-end"),
            this.touches = []
        }
    },
    emits: ["move", "move-end"]
};
Fn.render = function(t, e, i, n, a, s) {
    return T(),
    H("div", {
        ref: "container",
        onTouchstart: e[1] || (e[1] = function() {
            return s.onTouchStart && s.onTouchStart.apply(s, arguments)
        }
        ),
        onMousedown: e[2] || (e[2] = function() {
            return s.onMouseDown && s.onMouseDown.apply(s, arguments)
        }
        )
    }, [De(t.$slots, "default")], 544)
}
;
function Kt(t) {
    var e, i;
    return {
        rotate: t.rotate || 0,
        flip: {
            horizontal: ((e = t == null ? void 0 : t.flip) === null || e === void 0 ? void 0 : e.horizontal) || !1,
            vertical: ((i = t == null ? void 0 : t.flip) === null || i === void 0 ? void 0 : i.vertical) || !1
        }
    }
}
function Ao(t) {
    return new Promise(function(e, i) {
        try {
            if (t)
                if (/^data:/i.test(t))
                    e(function(r) {
                        r = r.replace(/^data:([^;]+);base64,/gim, "");
                        for (var d = atob(r), c = d.length, u = new ArrayBuffer(c), p = new Uint8Array(u), m = 0; m < c; m++)
                            p[m] = d.charCodeAt(m);
                        return u
                    }(t));
                else if (/^blob:/i.test(t)) {
                    var n = new FileReader;
                    n.onload = function(r) {
                        e(r.target.result)
                    }
                    ,
                    s = t,
                    o = function(r) {
                        n.readAsArrayBuffer(r)
                    }
                    ,
                    (l = new XMLHttpRequest).open("GET", s, !0),
                    l.responseType = "blob",
                    l.onload = function() {
                        this.status != 200 && this.status !== 0 || o(this.response)
                    }
                    ,
                    l.send()
                } else {
                    var a = new XMLHttpRequest;
                    a.onreadystatechange = function() {
                        a.readyState === 4 && (a.status === 200 || a.status === 0 ? e(a.response) : i("Warning: could not load an image to parse its orientation"),
                        a = null)
                    }
                    ,
                    a.onprogress = function() {
                        a.getResponseHeader("content-type") !== "image/jpeg" && a.abort()
                    }
                    ,
                    a.withCredentials = !1,
                    a.open("GET", t, !0),
                    a.responseType = "arraybuffer",
                    a.send(null)
                }
            else
                i("Error: the image is empty")
        } catch (r) {
            i(r)
        }
        var s, o, l
    }
    )
}
function Wn(t) {
    var e = t.rotate
      , i = t.flip
      , n = t.scaleX
      , a = t.scaleY
      , s = "";
    return s += " rotate(" + e + "deg) ",
    s += " scaleX(" + n * (i.horizontal ? -1 : 1) + ") ",
    s += " scaleY(" + a * (i.vertical ? -1 : 1) + ") "
}
function $o(t) {
    try {
        var e, i = new DataView(t), n = void 0, a = void 0, s = void 0, o = void 0;
        if (i.getUint8(0) === 255 && i.getUint8(1) === 216)
            for (var l = i.byteLength, r = 2; r + 1 < l; ) {
                if (i.getUint8(r) === 255 && i.getUint8(r + 1) === 225) {
                    s = r;
                    break
                }
                r++
            }
        if (s && (n = s + 10,
        function(m, g, w) {
            var b, h = "";
            for (b = g,
            w += g; b < w; b++)
                h += String.fromCharCode(m.getUint8(b));
            return h
        }(i, s + 4, 4) === "Exif")) {
            var d = i.getUint16(n);
            if (((a = d === 18761) || d === 19789) && i.getUint16(n + 2, a) === 42) {
                var c = i.getUint32(n + 4, a);
                c >= 8 && (o = n + c)
            }
        }
        if (o) {
            for (var u = i.getUint16(o, a), p = 0; p < u; p++)
                if (r = o + 12 * p + 2,
                i.getUint16(r, a) === 274) {
                    r += 8,
                    e = i.getUint16(r, a),
                    i.setUint16(r, 1, a);
                    break
                }
        }
        return e
    } catch {
        return null
    }
}
function sn(t, e) {
    var i = e.getBoundingClientRect()
      , n = i.left
      , a = i.top
      , s = {
        left: 0,
        top: 0
    }
      , o = 0;
    return t.forEach(function(l) {
        s.left += (l.clientX - n) / t.length,
        s.top += (l.clientY - a) / t.length
    }),
    t.forEach(function(l) {
        o += In({
            x: s.left,
            y: s.top
        }, {
            x: l.clientX - n,
            y: l.clientY - a
        })
    }),
    {
        centerMass: s,
        spread: o,
        count: t.length
    }
}
var Hn = {
    props: {
        touchMove: {
            type: Boolean,
            required: !0
        },
        mouseMove: {
            type: Boolean,
            required: !0
        },
        touchResize: {
            type: Boolean,
            required: !0
        },
        wheelResize: {
            type: [Boolean, Object],
            required: !0
        },
        eventsFilter: {
            type: Function,
            required: !1
        }
    },
    beforeMount: function() {
        window.addEventListener("mouseup", this.onMouseUp, {
            passive: !1
        }),
        window.addEventListener("mousemove", this.onMouseMove, {
            passive: !1
        }),
        window.addEventListener("touchmove", this.onTouchMove, {
            passive: !1
        }),
        window.addEventListener("touchend", this.onTouchEnd, {
            passive: !1
        })
    },
    beforeUnmount: function() {
        window.removeEventListener("mouseup", this.onMouseUp),
        window.removeEventListener("mousemove", this.onMouseMove),
        window.removeEventListener("touchmove", this.onTouchMove),
        window.removeEventListener("touchend", this.onTouchEnd)
    },
    created: function() {
        this.transforming = !1,
        this.debouncedProcessEnd = di(this.processEnd),
        this.touches = []
    },
    methods: {
        processMove: function(t, e) {
            if (this.touches.length) {
                if (this.touches.length === 1 && e.length === 1)
                    this.$emit("move", new vt({
                        left: this.touches[0].clientX - e[0].clientX,
                        top: this.touches[0].clientY - e[0].clientY
                    }));
                else if (this.touches.length > 1 && this.touchResize) {
                    var i = sn(e, this.$refs.container)
                      , n = this.oldGeometricProperties;
                    n.count === i.count && n.count > 1 && this.$emit("resize", new vt({
                        left: n.centerMass.left - i.centerMass.left,
                        top: n.centerMass.top - i.centerMass.top
                    },{
                        factor: n.spread / i.spread,
                        center: i.centerMass
                    })),
                    this.oldGeometricProperties = i
                }
                this.touches = e
            }
        },
        processEnd: function() {
            this.transforming && (this.transforming = !1,
            this.$emit("transform-end"))
        },
        processStart: function() {
            this.transforming = !0,
            this.debouncedProcessEnd.clear()
        },
        processEvent: function(t) {
            return this.eventsFilter ? this.eventsFilter(t, this.transforming) !== !1 : (t.preventDefault(),
            t.stopPropagation(),
            !0)
        },
        onTouchStart: function(t) {
            if (t.cancelable && (this.touchMove || this.touchResize && t.touches.length > 1) && this.processEvent(t)) {
                var e = this.$refs.container
                  , i = e.getBoundingClientRect()
                  , n = i.left
                  , a = i.top
                  , s = i.bottom
                  , o = i.right;
                this.touches = et(t.touches).filter(function(l) {
                    return l.clientX > n && l.clientX < o && l.clientY > a && l.clientY < s
                }),
                this.oldGeometricProperties = sn(this.touches, e)
            }
        },
        onTouchEnd: function(t) {
            t.touches.length === 0 && (this.touches = [],
            this.processEnd())
        },
        onTouchMove: function(t) {
            var e = this;
            if (this.touches.length) {
                var i = et(t.touches).filter(function(n) {
                    return !n.identifier || e.touches.find(function(a) {
                        return a.identifier === n.identifier
                    })
                });
                this.processEvent(t) && (this.processMove(t, i),
                this.processStart())
            }
        },
        onMouseDown: function(t) {
            if (this.mouseMove && "buttons"in t && t.buttons === 1 && this.processEvent(t)) {
                var e = {
                    fake: !0,
                    clientX: t.clientX,
                    clientY: t.clientY
                };
                this.touches = [e],
                this.processStart()
            }
        },
        onMouseMove: function(t) {
            this.touches.length && this.processEvent(t) && this.processMove(t, [{
                clientX: t.clientX,
                clientY: t.clientY
            }])
        },
        onMouseUp: function() {
            this.touches = [],
            this.processEnd()
        },
        onWheel: function(t) {
            if (this.wheelResize && this.processEvent(t)) {
                var e = this.$refs.container.getBoundingClientRect()
                  , i = e.left
                  , n = e.top
                  , a = 1 + this.wheelResize.ratio * (o = t.deltaY || t.detail || t.wheelDelta,
                (l = +o) == 0 || Rn(l) ? l : l > 0 ? 1 : -1)
                  , s = {
                    left: t.clientX - i,
                    top: t.clientY - n
                };
                this.$emit("resize", new vt({},{
                    factor: a,
                    center: s
                })),
                this.touches.length || this.debouncedProcessEnd()
            }
            var o, l
        }
    },
    emits: ["resize", "move", "transform-end"]
};
Hn.render = function(t, e, i, n, a, s) {
    return T(),
    H("div", {
        ref: "container",
        onTouchstart: e[1] || (e[1] = function() {
            return s.onTouchStart && s.onTouchStart.apply(s, arguments)
        }
        ),
        onMousedown: e[2] || (e[2] = function() {
            return s.onMouseDown && s.onMouseDown.apply(s, arguments)
        }
        ),
        onWheel: e[3] || (e[3] = function() {
            return s.onWheel && s.onWheel.apply(s, arguments)
        }
        )
    }, [De(t.$slots, "default")], 544)
}
;
var pi = {
    components: {
        TransformableImage: Hn
    },
    props: {
        touchMove: {
            type: Boolean,
            required: !0
        },
        mouseMove: {
            type: Boolean,
            required: !0
        },
        touchResize: {
            type: Boolean,
            required: !0
        },
        wheelResize: {
            type: [Boolean, Object],
            required: !0
        }
    },
    emits: ["resize", "move"]
};
pi.render = function(t, e, i, n, a, s) {
    var o = Me("transformable-image");
    return T(),
    H(o, {
        "touch-move": i.touchMove,
        "touch-resize": i.touchResize,
        "mouse-move": i.mouseMove,
        "wheel-resize": i.wheelResize,
        onMove: e[1] || (e[1] = function(l) {
            return t.$emit("move", l)
        }
        ),
        onResize: e[2] || (e[2] = function(l) {
            return t.$emit("resize", l)
        }
        )
    }, {
        default: Z(function() {
            return [De(t.$slots, "default")]
        }),
        _: 3
    }, 8, ["touch-move", "touch-resize", "mouse-move", "wheel-resize"])
}
;
var Mt = Re("vue-preview")
  , Gn = {
    props: {
        coordinates: {
            type: Object
        },
        transitions: {
            type: Object
        },
        image: {
            type: Object,
            default: function() {
                return {}
            }
        },
        imageClass: {
            type: String
        },
        width: {
            type: Number
        },
        height: {
            type: Number
        },
        fill: {
            type: Boolean
        }
    },
    data: function() {
        return {
            calculatedImageSize: {
                width: 0,
                height: 0
            },
            calculatedSize: {
                width: 0,
                height: 0
            }
        }
    },
    computed: {
        classes: function() {
            return {
                root: Mt({
                    fill: this.fill
                }),
                wrapper: Mt("wrapper"),
                imageWrapper: Mt("image-wrapper"),
                image: le(Mt("image"), this.imageClass)
            }
        },
        style: function() {
            if (this.fill)
                return {};
            var t = {};
            return this.width && (t.width = "".concat(this.size.width, "px")),
            this.height && (t.height = "".concat(this.size.height, "px")),
            this.transitions && this.transitions.enabled && (t.transition = "".concat(this.transitions.time, "ms ").concat(this.transitions.timingFunction)),
            t
        },
        wrapperStyle: function() {
            var t = {
                width: "".concat(this.size.width, "px"),
                height: "".concat(this.size.height, "px"),
                left: "calc(50% - ".concat(this.size.width / 2, "px)"),
                top: "calc(50% - ".concat(this.size.height / 2, "px)")
            };
            return this.transitions && this.transitions.enabled && (t.transition = "".concat(this.transitions.time, "ms ").concat(this.transitions.timingFunction)),
            t
        },
        imageStyle: function() {
            if (this.coordinates && this.image) {
                var t = this.coordinates.width / this.size.width
                  , e = ee(ee({
                    rotate: 0,
                    flip: {
                        horizontal: !1,
                        vertical: !1
                    }
                }, this.image.transforms), {}, {
                    scaleX: 1 / t,
                    scaleY: 1 / t
                })
                  , i = this.imageSize.width
                  , n = this.imageSize.height
                  , a = kn({
                    width: i,
                    height: n
                }, e.rotate)
                  , s = {
                    width: "".concat(i, "px"),
                    height: "".concat(n, "px"),
                    left: "0px",
                    top: "0px"
                }
                  , o = {
                    rotate: {
                        left: (i - a.width) * e.scaleX / 2,
                        top: (n - a.height) * e.scaleY / 2
                    },
                    scale: {
                        left: (1 - e.scaleX) * i / 2,
                        top: (1 - e.scaleY) * n / 2
                    }
                };
                return s.transform = `translate(
				`.concat(-this.coordinates.left / t - o.rotate.left - o.scale.left, "px,").concat(-this.coordinates.top / t - o.rotate.top - o.scale.top, "px) ") + Wn(e),
                this.transitions && this.transitions.enabled && (s.transition = "".concat(this.transitions.time, "ms ").concat(this.transitions.timingFunction)),
                s
            }
            return {}
        },
        size: function() {
            return {
                width: this.width || this.calculatedSize.width,
                height: this.height || this.calculatedSize.height
            }
        },
        imageSize: function() {
            return {
                width: this.image.width || this.calculatedImageSize.width,
                height: this.image.height || this.calculatedImageSize.height
            }
        }
    },
    watch: {
        image: function(t) {
            (t.width || t.height) && this.onChangeImage()
        }
    },
    mounted: function() {
        var t = this;
        this.onChangeImage(),
        this.$refs.image.addEventListener("load", function() {
            t.refreshImage()
        }),
        window.addEventListener("resize", this.refresh),
        window.addEventListener("orientationchange", this.refresh)
    },
    unmounted: function() {
        window.removeEventListener("resize", this.refresh),
        window.removeEventListener("orientationchange", this.refresh)
    },
    methods: {
        refreshImage: function() {
            var t = this.$refs.image;
            this.calculatedImageSize.height = t.naturalHeight,
            this.calculatedImageSize.width = t.naturalWidth
        },
        refresh: function() {
            var t = this.$refs.root;
            this.width || (this.calculatedSize.width = t.clientWidth),
            this.height || (this.calculatedSize.height = t.clientHeight)
        },
        onChangeImage: function() {
            var t = this.$refs.image;
            t && t.complete && this.refreshImage(),
            this.refresh()
        }
    }
};
Gn.render = function(t, e, i, n, a, s) {
    return T(),
    H("div", {
        ref: "root",
        class: s.classes.root,
        style: s.style
    }, [O("div", {
        ref: "wrapper",
        class: s.classes.wrapper,
        style: s.wrapperStyle
    }, [Se(O("img", {
        ref: "image",
        src: i.image && i.image.src,
        class: s.classes.image,
        style: s.imageStyle
    }, null, 14, ["src"]), [[_i, i.image && i.image.src]])], 6)], 6)
}
;
var jn = {
    components: {
        Preview: Gn
    },
    inheritAttrs: !1
};
jn.render = function(t, e, i, n, a, s) {
    var o = Me("preview");
    return T(),
    H(o, Ge(t.$attrs, {
        fill: !0
    }), null, 16)
}
;
var Qt = Re("vue-rectangle-stencil")
  , Nn = {
    name: "RectangleStencil",
    components: {
        StencilPreview: jn,
        BoundingBox: Vn,
        DraggableArea: Fn
    },
    props: {
        image: {
            type: Object
        },
        coordinates: {
            type: Object
        },
        stencilCoordinates: {
            type: Object
        },
        handlers: {
            type: Object
        },
        handlersComponent: {
            type: [Object, String],
            default: function() {
                return zi
            }
        },
        lines: {
            type: Object
        },
        linesComponent: {
            type: [Object, String],
            default: function() {
                return Ai
            }
        },
        aspectRatio: {
            type: [Number, String]
        },
        minAspectRatio: {
            type: [Number, String]
        },
        maxAspectRatio: {
            type: [Number, String]
        },
        movable: {
            type: Boolean,
            default: !0
        },
        resizable: {
            type: Boolean,
            default: !0
        },
        transitions: {
            type: Object
        },
        movingClass: {
            type: String
        },
        resizingClass: {
            type: String
        },
        previewClass: {
            type: String
        },
        boundingBoxClass: {
            type: String
        },
        linesClasses: {
            type: Object,
            default: function() {
                return {}
            }
        },
        linesWrappersClasses: {
            type: Object,
            default: function() {
                return {}
            }
        },
        handlersClasses: {
            type: Object,
            default: function() {
                return {}
            }
        },
        handlersWrappersClasses: {
            type: Object,
            default: function() {
                return {}
            }
        }
    },
    data: function() {
        return {
            moving: !1,
            resizing: !1
        }
    },
    computed: {
        classes: function() {
            return {
                stencil: le(Qt({
                    movable: this.movable,
                    moving: this.moving,
                    resizing: this.resizing
                }), this.moving && this.movingClass, this.resizing && this.resizingClass),
                preview: le(Qt("preview"), this.previewClass),
                boundingBox: le(Qt("bounding-box"), this.boundingBoxClass)
            }
        },
        style: function() {
            var t = this.stencilCoordinates
              , e = t.height
              , i = t.width
              , n = t.left
              , a = t.top
              , s = {
                width: "".concat(i, "px"),
                height: "".concat(e, "px"),
                transform: "translate(".concat(n, "px, ").concat(a, "px)")
            };
            return this.transitions && this.transitions.enabled && (s.transition = "".concat(this.transitions.time, "ms ").concat(this.transitions.timingFunction)),
            s
        }
    },
    methods: {
        onMove: function(t) {
            this.$emit("move", t),
            this.moving = !0
        },
        onMoveEnd: function() {
            this.$emit("move-end"),
            this.moving = !1
        },
        onResize: function(t) {
            this.$emit("resize", t),
            this.resizing = !0
        },
        onResizeEnd: function() {
            this.$emit("resize-end"),
            this.resizing = !1
        },
        aspectRatios: function() {
            return {
                minimum: this.aspectRatio || this.minAspectRatio,
                maximum: this.aspectRatio || this.maxAspectRatio
            }
        }
    },
    emits: ["resize", "resize-end", "move", "move-end"]
};
Nn.render = function(t, e, i, n, a, s) {
    var o = Me("stencil-preview")
      , l = Me("draggable-area")
      , r = Me("bounding-box");
    return T(),
    H("div", {
        class: s.classes.stencil,
        style: s.style
    }, [O(r, {
        width: i.stencilCoordinates.width,
        height: i.stencilCoordinates.height,
        transitions: i.transitions,
        class: s.classes.boundingBox,
        handlers: i.handlers,
        "handlers-component": i.handlersComponent,
        "handlers-classes": i.handlersClasses,
        "handlers-wrappers-classes": i.handlersWrappersClasses,
        lines: i.lines,
        "lines-component": i.linesComponent,
        "lines-classes": i.linesClasses,
        "lines-wrappers-classes": i.linesWrappersClasses,
        resizable: i.resizable,
        onResize: s.onResize,
        onResizeEnd: s.onResizeEnd
    }, {
        default: Z(function() {
            return [O(l, {
                movable: i.movable,
                onMove: s.onMove,
                onMoveEnd: s.onMoveEnd
            }, {
                default: Z(function() {
                    return [O(o, {
                        image: i.image,
                        coordinates: i.coordinates,
                        width: i.stencilCoordinates.width,
                        height: i.stencilCoordinates.height,
                        class: s.classes.preview,
                        transitions: i.transitions
                    }, null, 8, ["image", "coordinates", "width", "height", "class", "transitions"])]
                }),
                _: 1
            }, 8, ["movable", "onMove", "onMoveEnd"])]
        }),
        _: 1
    }, 8, ["width", "height", "transitions", "class", "handlers", "handlers-component", "handlers-classes", "handlers-wrappers-classes", "lines", "lines-component", "lines-classes", "lines-wrappers-classes", "resizable", "onResize", "onResizeEnd"])], 6)
}
;
var Po = ["transitions"]
  , Ve = Re("vue-advanced-cropper")
  , Un = {
    name: "Cropper",
    components: {
        BackgroundWrapper: pi
    },
    props: {
        src: {
            type: String,
            default: null
        },
        stencilComponent: {
            type: [Object, String],
            default: function() {
                return Nn
            }
        },
        backgroundWrapperComponent: {
            type: [Object, String],
            default: function() {
                return pi
            }
        },
        stencilProps: {
            type: Object,
            default: function() {
                return {}
            }
        },
        autoZoom: {
            type: Boolean,
            default: !1
        },
        imageClass: {
            type: String
        },
        boundariesClass: {
            type: String
        },
        backgroundClass: {
            type: String
        },
        foregroundClass: {
            type: String
        },
        minWidth: {
            type: [Number, String]
        },
        minHeight: {
            type: [Number, String]
        },
        maxWidth: {
            type: [Number, String]
        },
        maxHeight: {
            type: [Number, String]
        },
        debounce: {
            type: [Boolean, Number],
            default: 500
        },
        transitions: {
            type: Boolean,
            default: !0
        },
        checkOrientation: {
            type: Boolean,
            default: !0
        },
        canvas: {
            type: [Object, Boolean],
            default: !0
        },
        crossOrigin: {
            type: [Boolean, String],
            default: void 0
        },
        transitionTime: {
            type: Number,
            default: 300
        },
        imageRestriction: {
            type: String,
            default: "fit-area",
            validator: function(t) {
                return lo.indexOf(t) !== -1
            }
        },
        roundResult: {
            type: Boolean,
            default: !0
        },
        defaultSize: {
            type: [Function, Object]
        },
        defaultPosition: {
            type: [Function, Object]
        },
        defaultVisibleArea: {
            type: [Function, Object]
        },
        defaultTransforms: {
            type: [Function, Object]
        },
        defaultBoundaries: {
            type: [Function, String],
            validator: function(t) {
                return !(typeof t == "string" && t !== "fill" && t !== "fit")
            }
        },
        priority: {
            type: String,
            default: "coordinates"
        },
        stencilSize: {
            type: [Object, Function]
        },
        resizeImage: {
            type: [Boolean, Object],
            default: !0
        },
        moveImage: {
            type: [Boolean, Object],
            default: !0
        },
        autoZoomAlgorithm: {
            type: Function
        },
        resizeAlgorithm: {
            type: Function,
            default: function(t) {
                var e = t.event
                  , i = t.coordinates
                  , n = t.aspectRatio
                  , a = t.positionRestrictions
                  , s = t.sizeRestrictions
                  , o = W(W({}, i), {
                    right: i.left + i.width,
                    bottom: i.top + i.height
                })
                  , l = e.params || {}
                  , r = W({}, e.directions)
                  , d = l.allowedDirections || {
                    left: !0,
                    right: !0,
                    bottom: !0,
                    top: !0
                };
                s.widthFrozen && (r.left = 0,
                r.right = 0),
                s.heightFrozen && (r.top = 0,
                r.bottom = 0),
                Oe.forEach(function(_) {
                    d[_] || (r[_] = 0)
                });
                var c = Le(o, r = nn({
                    coordinates: o,
                    directions: r,
                    sizeRestrictions: s,
                    positionRestrictions: a
                })).width
                  , u = Le(o, r).height
                  , p = l.preserveRatio ? te(o) : Xt(c / u, n);
                if (p) {
                    var m = l.respectDirection;
                    if (m || (m = o.width >= o.height || p === 1 ? "width" : "height"),
                    m === "width") {
                        var g = c / p - o.height;
                        if (d.top && d.bottom) {
                            var w = r.top
                              , b = r.bottom;
                            r.bottom = Et(g, b, w),
                            r.top = Et(g, w, b)
                        } else
                            d.bottom ? r.bottom = g : d.top ? r.top = g : d.right ? r.right = 0 : d.left && (r.left = 0)
                    } else if (m === "height") {
                        var h = o.width - u * p;
                        if (d.left && d.right) {
                            var v = r.left
                              , f = r.right;
                            r.left = -Et(h, v, f),
                            r.right = -Et(h, f, v)
                        } else
                            d.left ? r.left = -h : d.right ? r.right = -h : d.top ? r.top = 0 : d.bottom && (r.bottom = 0)
                    }
                    r = nn({
                        directions: r,
                        coordinates: o,
                        sizeRestrictions: s,
                        positionRestrictions: a,
                        preserveRatio: !0,
                        compensate: l.compensate
                    })
                }
                return c = Le(o, r).width,
                u = Le(o, r).height,
                (p = l.preserveRatio ? te(o) : Xt(c / u, n)) && Math.abs(p - c / u) > .001 && Oe.forEach(function(_) {
                    d[_] || (r[_] = 0)
                }),
                hi({
                    event: new Mi({
                        left: -r.left,
                        top: -r.top
                    }),
                    coordinates: {
                        width: i.width + r.right + r.left,
                        height: i.height + r.top + r.bottom,
                        left: i.left,
                        top: i.top
                    },
                    positionRestrictions: a
                })
            }
        },
        moveAlgorithm: {
            type: Function,
            default: hi
        },
        initStretcher: {
            type: Function,
            default: function(t) {
                var e = t.stretcher
                  , i = t.imageSize
                  , n = te(i);
                e.style.width = i.width + "px",
                e.style.height = e.clientWidth / n + "px",
                e.style.width = e.clientWidth + "px"
            }
        },
        fitCoordinates: {
            type: Function,
            default: function(t) {
                var e = t.visibleArea
                  , i = t.coordinates
                  , n = t.aspectRatio
                  , a = t.sizeRestrictions
                  , s = t.positionRestrictions
                  , o = W(W({}, i), He({
                    width: i.width,
                    height: i.height,
                    aspectRatio: n,
                    sizeRestrictions: {
                        maxWidth: e.width,
                        maxHeight: e.height,
                        minHeight: Math.min(e.height, a.minHeight),
                        minWidth: Math.min(e.width, a.minWidth)
                    }
                }));
                return o = me(o = we(o, dt(fe(i), fe(o))), Wt(ke(e), s))
            }
        },
        fitVisibleArea: {
            type: Function,
            default: function(t) {
                var e = t.visibleArea
                  , i = t.boundaries
                  , n = t.getAreaRestrictions
                  , a = t.coordinates
                  , s = W({}, e);
                s.height = s.width / te(i),
                s.top += (e.height - s.height) / 2,
                (a.height - s.height > 0 || a.width - s.width > 0) && (s = Ce(s, Math.max(a.height / s.height, a.width / s.width)));
                var o = Vt(ut(a, ke(s = Ce(s, Ft(s, n({
                    visibleArea: s,
                    type: "resize"
                }))))));
                return s.width < a.width && (o.left = 0),
                s.height < a.height && (o.top = 0),
                s = me(s = we(s, o), n({
                    visibleArea: s,
                    type: "move"
                }))
            }
        },
        areaRestrictionsAlgorithm: {
            type: Function,
            default: function(t) {
                var e = t.visibleArea
                  , i = t.boundaries
                  , n = t.imageSize
                  , a = t.imageRestriction
                  , s = t.type
                  , o = {};
                return a === "fill-area" ? o = {
                    left: 0,
                    top: 0,
                    right: n.width,
                    bottom: n.height
                } : a === "fit-area" && (te(i) > te(n) ? (o = {
                    top: 0,
                    bottom: n.height
                },
                e && s === "move" && (e.width > n.width ? (o.left = -(e.width - n.width) / 2,
                o.right = n.width - o.left) : (o.left = 0,
                o.right = n.width))) : (o = {
                    left: 0,
                    right: n.width
                },
                e && s === "move" && (e.height > n.height ? (o.top = -(e.height - n.height) / 2,
                o.bottom = n.height - o.top) : (o.top = 0,
                o.bottom = n.height)))),
                o
            }
        },
        sizeRestrictionsAlgorithm: {
            type: Function,
            default: function(t) {
                return {
                    minWidth: t.minWidth,
                    minHeight: t.minHeight,
                    maxWidth: t.maxWidth,
                    maxHeight: t.maxHeight
                }
            }
        },
        positionRestrictionsAlgorithm: {
            type: Function,
            default: function(t) {
                var e = t.imageSize
                  , i = {};
                return t.imageRestriction !== "none" && (i = {
                    left: 0,
                    top: 0,
                    right: e.width,
                    bottom: e.height
                }),
                i
            }
        }
    },
    data: function() {
        return {
            transitionsActive: !1,
            imageLoaded: !1,
            imageAttributes: {
                width: null,
                height: null,
                crossOrigin: null,
                src: null
            },
            defaultImageTransforms: {
                rotate: 0,
                flip: {
                    horizontal: !1,
                    vertical: !1
                }
            },
            appliedImageTransforms: {
                rotate: 0,
                flip: {
                    horizontal: !1,
                    vertical: !1
                }
            },
            boundaries: {
                width: 0,
                height: 0
            },
            visibleArea: null,
            coordinates: ee({}, Qi)
        }
    },
    computed: {
        image: function() {
            return {
                src: this.imageAttributes.src,
                width: this.imageAttributes.width,
                height: this.imageAttributes.height,
                transforms: this.imageTransforms
            }
        },
        imageTransforms: function() {
            return {
                rotate: this.appliedImageTransforms.rotate,
                flip: {
                    horizontal: this.appliedImageTransforms.flip.horizontal,
                    vertical: this.appliedImageTransforms.flip.vertical
                },
                translateX: this.visibleArea ? this.visibleArea.left / this.coefficient : 0,
                translateY: this.visibleArea ? this.visibleArea.top / this.coefficient : 0,
                scaleX: 1 / this.coefficient,
                scaleY: 1 / this.coefficient
            }
        },
        imageSize: function() {
            var t = function(e) {
                return e * Math.PI / 180
            }(this.imageTransforms.rotate);
            return {
                width: Math.abs(this.imageAttributes.width * Math.cos(t)) + Math.abs(this.imageAttributes.height * Math.sin(t)),
                height: Math.abs(this.imageAttributes.width * Math.sin(t)) + Math.abs(this.imageAttributes.height * Math.cos(t))
            }
        },
        initialized: function() {
            return !!(this.visibleArea && this.imageLoaded)
        },
        settings: function() {
            var t = ci(this.resizeImage, {
                touch: !0,
                wheel: {
                    ratio: .1
                },
                adjustStencil: !0
            }, {
                touch: !1,
                wheel: !1,
                adjustStencil: !1
            });
            return {
                moveImage: ci(this.moveImage, {
                    touch: !0,
                    mouse: !0
                }, {
                    touch: !1,
                    mouse: !1
                }),
                resizeImage: t
            }
        },
        coefficient: function() {
            return this.visibleArea ? this.visibleArea.width / this.boundaries.width : 0
        },
        areaRestrictions: function() {
            return this.imageLoaded ? this.areaRestrictionsAlgorithm({
                imageSize: this.imageSize,
                imageRestriction: this.imageRestriction,
                boundaries: this.boundaries
            }) : {}
        },
        transitionsOptions: function() {
            return {
                enabled: this.transitionsActive,
                timingFunction: "ease-in-out",
                time: 350
            }
        },
        sizeRestrictions: function() {
            if (this.boundaries.width && this.boundaries.height && this.imageSize.width && this.imageSize.height) {
                var t = this.sizeRestrictionsAlgorithm({
                    imageSize: this.imageSize,
                    minWidth: ue(this.minWidth) ? 0 : xt(this.minWidth),
                    minHeight: ue(this.minHeight) ? 0 : xt(this.minHeight),
                    maxWidth: ue(this.maxWidth) ? 1 / 0 : xt(this.maxWidth),
                    maxHeight: ue(this.maxHeight) ? 1 / 0 : xt(this.maxHeight)
                });
                if (t = function(n) {
                    var a = n.areaRestrictions
                      , s = n.sizeRestrictions;
                    n.imageSize;
                    var o = n.boundaries
                      , l = n.positionRestrictions;
                    n.imageRestriction;
                    var r = W(W({}, s), {
                        minWidth: s.minWidth !== void 0 ? s.minWidth : 0,
                        minHeight: s.minHeight !== void 0 ? s.minHeight : 0,
                        maxWidth: s.maxWidth !== void 0 ? s.maxWidth : 1 / 0,
                        maxHeight: s.maxHeight !== void 0 ? s.maxHeight : 1 / 0
                    });
                    l.left !== void 0 && l.right !== void 0 && (r.maxWidth = Math.min(r.maxWidth, l.right - l.left)),
                    l.bottom !== void 0 && l.top !== void 0 && (r.maxHeight = Math.min(r.maxHeight, l.bottom - l.top));
                    var d = ui(a)
                      , c = Dn(o, d);
                    return d.width < 1 / 0 && (!r.maxWidth || r.maxWidth > c.width) && (r.maxWidth = Math.min(r.maxWidth, c.width)),
                    d.height < 1 / 0 && (!r.maxHeight || r.maxHeight > c.height) && (r.maxHeight = Math.min(r.maxHeight, c.height)),
                    r.minWidth > r.maxWidth && (r.minWidth = r.maxWidth,
                    r.widthFrozen = !0),
                    r.minHeight > r.maxHeight && (r.minHeight = r.maxHeight,
                    r.heightFrozen = !0),
                    r
                }({
                    sizeRestrictions: t,
                    areaRestrictions: this.getAreaRestrictions({
                        visibleArea: this.visibleArea,
                        type: "resize"
                    }),
                    imageSize: this.imageSize,
                    boundaries: this.boundaries,
                    positionRestrictions: this.positionRestrictions,
                    imageRestriction: this.imageRestriction,
                    visibleArea: this.visibleArea,
                    stencilSize: this.getStencilSize()
                }),
                this.visibleArea && this.stencilSize) {
                    var e = this.getStencilSize()
                      , i = ui(this.getAreaRestrictions({
                        visibleArea: this.visibleArea,
                        type: "resize"
                    }));
                    t.maxWidth = Math.min(t.maxWidth, i.width * e.width / this.boundaries.width),
                    t.maxHeight = Math.min(t.maxHeight, i.height * e.height / this.boundaries.height),
                    t.maxWidth < t.minWidth && (t.minWidth = t.maxWidth),
                    t.maxHeight < t.minHeight && (t.minHeight = t.maxHeight)
                }
                return t
            }
            return {
                minWidth: 0,
                minHeight: 0,
                maxWidth: 0,
                maxHeight: 0
            }
        },
        positionRestrictions: function() {
            return this.positionRestrictionsAlgorithm({
                imageSize: this.imageSize,
                imageRestriction: this.imageRestriction
            })
        },
        classes: function() {
            return {
                cropper: Ve(),
                image: le(Ve("image"), this.imageClass),
                stencil: Ve("stencil"),
                boundaries: le(Ve("boundaries"), this.boundariesClass),
                stretcher: le(Ve("stretcher")),
                background: le(Ve("background"), this.backgroundClass),
                foreground: le(Ve("foreground"), this.foregroundClass),
                imageWrapper: le(Ve("image-wrapper")),
                cropperWrapper: le(Ve("cropper-wrapper"))
            }
        },
        stencilCoordinates: function() {
            if (this.initialized) {
                var t = this.coordinates
                  , e = t.width
                  , i = t.height
                  , n = t.left
                  , a = t.top;
                return {
                    width: e / this.coefficient,
                    height: i / this.coefficient,
                    left: (n - this.visibleArea.left) / this.coefficient,
                    top: (a - this.visibleArea.top) / this.coefficient
                }
            }
            return this.defaultCoordinates()
        },
        boundariesStyle: function() {
            var t = {
                width: this.boundaries.width ? "".concat(Math.round(this.boundaries.width), "px") : "auto",
                height: this.boundaries.height ? "".concat(Math.round(this.boundaries.height), "px") : "auto",
                transition: "opacity ".concat(this.transitionTime, "ms"),
                pointerEvents: this.imageLoaded ? "all" : "none"
            };
            return this.imageLoaded || (t.opacity = "0"),
            t
        },
        imageStyle: function() {
            var t = this.imageAttributes.width > this.imageAttributes.height ? {
                width: Math.min(1024, this.imageAttributes.width),
                height: Math.min(1024, this.imageAttributes.width) / (this.imageAttributes.width / this.imageAttributes.height)
            } : {
                height: Math.min(1024, this.imageAttributes.height),
                width: Math.min(1024, this.imageAttributes.height) * (this.imageAttributes.width / this.imageAttributes.height)
            }
              , e = {
                left: (t.width - this.imageSize.width) / (2 * this.coefficient),
                top: (t.height - this.imageSize.height) / (2 * this.coefficient)
            }
              , i = {
                left: (1 - 1 / this.coefficient) * t.width / 2,
                top: (1 - 1 / this.coefficient) * t.height / 2
            }
              , n = ee(ee({}, this.imageTransforms), {}, {
                scaleX: this.imageTransforms.scaleX * (this.imageAttributes.width / t.width),
                scaleY: this.imageTransforms.scaleY * (this.imageAttributes.height / t.height)
            })
              , a = {
                width: "".concat(t.width, "px"),
                height: "".concat(t.height, "px"),
                left: "0px",
                top: "0px",
                transform: "translate(".concat(-e.left - i.left - this.imageTransforms.translateX, "px, ").concat(-e.top - i.top - this.imageTransforms.translateY, "px)") + Wn(n)
            };
            return this.transitionsOptions.enabled && (a.transition = "".concat(this.transitionsOptions.time, "ms ").concat(this.transitionsOptions.timingFunction)),
            a
        }
    },
    watch: {
        src: function() {
            this.onChangeImage()
        },
        stencilComponent: function() {
            var t = this;
            this.$nextTick(function() {
                t.resetCoordinates(),
                t.runAutoZoom("setCoordinates"),
                t.onChange()
            })
        },
        minWidth: function() {
            this.onPropsChange()
        },
        maxWidth: function() {
            this.onPropsChange()
        },
        minHeight: function() {
            this.onPropsChange()
        },
        maxHeight: function() {
            this.onPropsChange()
        },
        imageRestriction: function() {
            this.reset()
        },
        stencilProps: function(t, e) {
            ["aspectRatio", "minAspectRatio", "maxAspectRatio"].find(function(i) {
                return t[i] !== e[i]
            }) && this.$nextTick(this.onPropsChange)
        }
    },
    created: function() {
        this.debouncedUpdate = di(this.update, this.debounce),
        this.debouncedDisableTransitions = di(this.disableTransitions, this.transitionsOptions.time),
        this.awaiting = !1
    },
    mounted: function() {
        this.$refs.image.addEventListener("load", this.onSuccessLoadImage),
        this.$refs.image.addEventListener("error", this.onFailLoadImage),
        this.onChangeImage(),
        window.addEventListener("resize", this.refresh),
        window.addEventListener("orientationchange", this.refresh)
    },
    unmounted: function() {
        window.removeEventListener("resize", this.refresh),
        window.removeEventListener("orientationchange", this.refresh),
        this.imageAttributes.revoke && this.imageAttributes.src && URL.revokeObjectURL(this.imageAttributes.src),
        this.debouncedUpdate.clear(),
        this.debouncedDisableTransitions.clear()
    },
    methods: {
        getResult: function() {
            var t = this.initialized ? this.prepareResult(ee({}, this.coordinates)) : this.defaultCoordinates()
              , e = {
                rotate: this.imageTransforms.rotate % 360,
                flip: ee({}, this.imageTransforms.flip)
            };
            if (this.src && this.imageLoaded) {
                var i = this;
                return {
                    image: this.image,
                    coordinates: t,
                    visibleArea: this.visibleArea ? ee({}, this.visibleArea) : null,
                    imageTransforms: e,
                    get canvas() {
                        return i.canvas ? i.getCanvas() : void 0
                    }
                }
            }
            return {
                image: this.image,
                coordinates: t,
                visibleArea: this.visibleArea ? ee({}, this.visibleArea) : null,
                canvas: void 0,
                imageTransforms: e
            }
        },
        zoom: function(t, e) {
            var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}
              , n = i.transitions
              , a = n === void 0 || n;
            this.onManipulateImage(new vt({},{
                factor: 1 / t,
                center: e
            }), {
                normalize: !1,
                transitions: a
            })
        },
        move: function(t, e) {
            var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}
              , n = i.transitions
              , a = n === void 0 || n;
            this.onManipulateImage(new vt({
                left: t || 0,
                top: e || 0
            }), {
                normalize: !1,
                transitions: a
            })
        },
        setCoordinates: function(t) {
            var e = this
              , i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}
              , n = i.autoZoom
              , a = n === void 0 || n
              , s = i.transitions
              , o = s === void 0 || s;
            this.$nextTick(function() {
                e.imageLoaded ? (e.transitionsActive || (o && e.enableTransitions(),
                e.coordinates = e.applyTransform(t),
                a && e.runAutoZoom("setCoordinates"),
                o && e.debouncedDisableTransitions()),
                e.onChange()) : e.delayedTransforms = t
            })
        },
        refresh: function() {
            var t = this
              , e = this.$refs.image;
            if (this.src && e)
                return this.initialized ? this.updateVisibleArea().then(function() {
                    t.onChange()
                }) : this.resetVisibleArea().then(function() {
                    t.onChange()
                })
        },
        reset: function() {
            var t = this;
            return this.resetVisibleArea().then(function() {
                t.onChange(!1)
            })
        },
        awaitRender: function(t) {
            var e = this;
            this.awaiting || (this.awaiting = !0,
            this.$nextTick(function() {
                t(),
                e.awaiting = !1
            }))
        },
        prepareResult: function(t) {
            return this.roundResult ? function(e) {
                var i = e.coordinates
                  , n = e.sizeRestrictions
                  , a = e.positionRestrictions
                  , s = {
                    width: Math.round(i.width),
                    height: Math.round(i.height),
                    left: Math.round(i.left),
                    top: Math.round(i.top)
                };
                return s.width > n.maxWidth ? s.width = Math.floor(i.width) : s.width < n.minWidth && (s.width = Math.ceil(i.width)),
                s.height > n.maxHeight ? s.height = Math.floor(i.height) : s.height < n.minHeight && (s.height = Math.ceil(i.height)),
                me(s, a)
            }(ee(ee({}, this.getPublicProperties()), {}, {
                positionRestrictions: Tt(this.positionRestrictions, this.visibleArea),
                coordinates: t
            })) : t
        },
        processAutoZoom: function(t, e, i, n) {
            var a = this.autoZoomAlgorithm;
            a || (a = this.stencilSize ? ho : this.autoZoom ? po : fo);
            var s = a({
                event: {
                    type: t,
                    params: n
                },
                visibleArea: e,
                coordinates: i,
                boundaries: this.boundaries,
                aspectRatio: this.getAspectRatio(),
                positionRestrictions: this.positionRestrictions,
                getAreaRestrictions: this.getAreaRestrictions,
                sizeRestrictions: this.sizeRestrictions,
                stencilSize: this.getStencilSize()
            });
            return ee(ee({}, s), {}, {
                changed: !Ji(s.visibleArea, e) || !Ji(s.coordinates, i)
            })
        },
        runAutoZoom: function(t) {
            var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}
              , i = e.transitions
              , n = i !== void 0 && i
              , a = eo(e, Po)
              , s = this.processAutoZoom(t, this.visibleArea, this.coordinates, a)
              , o = s.visibleArea
              , l = s.coordinates
              , r = s.changed;
            n && r && this.enableTransitions(),
            this.visibleArea = o,
            this.coordinates = l,
            n && r && this.debouncedDisableTransitions()
        },
        normalizeEvent: function(t) {
            return function(e) {
                var i = e.event
                  , n = e.visibleArea
                  , a = e.coefficient;
                if (i.type === "manipulateImage")
                    return W(W({}, i), {
                        move: {
                            left: i.move && i.move.left ? a * i.move.left : 0,
                            top: i.move && i.move.top ? a * i.move.top : 0
                        },
                        scale: {
                            factor: i.scale && i.scale.factor ? i.scale.factor : 1,
                            center: i.scale && i.scale.center ? {
                                left: i.scale.center.left * a + n.left,
                                top: i.scale.center.top * a + n.top
                            } : null
                        }
                    });
                if (i.type === "resize") {
                    var s = W(W({}, i), {
                        directions: W({}, i.directions)
                    });
                    return Oe.forEach(function(l) {
                        s.directions[l] *= a
                    }),
                    s
                }
                if (i.type === "move") {
                    var o = W(W({}, i), {
                        directions: W({}, i.directions)
                    });
                    return oo.forEach(function(l) {
                        o.directions[l] *= a
                    }),
                    o
                }
                return i
            }(ee(ee({}, this.getPublicProperties()), {}, {
                event: t
            }))
        },
        getCanvas: function() {
            if (this.$refs.canvas) {
                var t = this.$refs.canvas
                  , e = this.$refs.image
                  , i = this.imageTransforms.rotate !== 0 || this.imageTransforms.flip.horizontal || this.imageTransforms.flip.vertical ? function(l, r, d) {
                    var c = d.rotate
                      , u = d.flip
                      , p = {
                        width: r.naturalWidth,
                        height: r.naturalHeight
                    }
                      , m = kn(p, c)
                      , g = l.getContext("2d");
                    l.height = m.height,
                    l.width = m.width,
                    g.save();
                    var w = Ze(fe(W({
                        left: 0,
                        top: 0
                    }, p)), c);
                    return g.translate(-(w.left - m.width / 2), -(w.top - m.height / 2)),
                    g.rotate(c * Math.PI / 180),
                    g.translate(u.horizontal ? p.width : 0, u.vertical ? p.height : 0),
                    g.scale(u.horizontal ? -1 : 1, u.vertical ? -1 : 1),
                    g.drawImage(r, 0, 0, p.width, p.height),
                    g.restore(),
                    l
                }(this.$refs.sourceCanvas, e, this.imageTransforms) : e
                  , n = ee({
                    minWidth: 0,
                    minHeight: 0,
                    maxWidth: 1 / 0,
                    maxHeight: 1 / 0,
                    maxArea: this.maxCanvasSize,
                    imageSmoothingEnabled: !0,
                    imageSmoothingQuality: "high",
                    fillColor: "transparent"
                }, this.canvas)
                  , a = function(l) {
                    return l.find(function(r) {
                        return d = r,
                        !Number.isNaN(parseFloat(d)) && isFinite(d);
                        var d
                    })
                }
                  , s = He({
                    sizeRestrictions: {
                        minWidth: a([n.width, n.minWidth]) || 0,
                        minHeight: a([n.height, n.minHeight]) || 0,
                        maxWidth: a([n.width, n.maxWidth]) || 1 / 0,
                        maxHeight: a([n.height, n.maxHeight]) || 1 / 0
                    },
                    width: this.coordinates.width,
                    height: this.coordinates.height,
                    aspectRatio: {
                        minimum: this.coordinates.width / this.coordinates.height,
                        maximum: this.coordinates.width / this.coordinates.height
                    }
                });
                if (n.maxArea && s.width * s.height > n.maxArea) {
                    var o = Math.sqrt(n.maxArea / (s.width * s.height));
                    s = {
                        width: Math.round(o * s.width),
                        height: Math.round(o * s.height)
                    }
                }
                return function(l, r, d, c, u) {
                    l.width = c ? c.width : d.width,
                    l.height = c ? c.height : d.height;
                    var p = l.getContext("2d");
                    p.clearRect(0, 0, l.width, l.height),
                    u && (u.imageSmoothingEnabled && (p.imageSmoothingEnabled = u.imageSmoothingEnabled),
                    u.imageSmoothingQuality && (p.imageSmoothingQuality = u.imageSmoothingQuality),
                    u.fillColor && (p.fillStyle = u.fillColor,
                    p.fillRect(0, 0, l.width, l.height),
                    p.save()));
                    var m = d.left < 0 ? -d.left : 0
                      , g = d.top < 0 ? -d.top : 0;
                    p.drawImage(r, d.left + m, d.top + g, d.width, d.height, m * (l.width / d.width), g * (l.height / d.height), l.width, l.height)
                }(t, i, this.coordinates, s, n),
                t
            }
        },
        update: function() {
            this.$emit("change", this.getResult())
        },
        applyTransform: function(t) {
            var e = arguments.length > 1 && arguments[1] !== void 0 && arguments[1]
              , i = this.visibleArea && e ? co(this.sizeRestrictions, this.visibleArea) : this.sizeRestrictions
              , n = this.visibleArea && e ? Tt(this.positionRestrictions, this.visibleArea) : this.positionRestrictions;
            return uo({
                transform: t,
                coordinates: this.coordinates,
                imageSize: this.imageSize,
                sizeRestrictions: i,
                positionRestrictions: n,
                aspectRatio: this.getAspectRatio(),
                visibleArea: this.visibleArea
            })
        },
        resetCoordinates: function() {
            var t = this;
            if (this.$refs.image) {
                this.$refs.cropper,
                this.$refs.image;
                var e = this.defaultSize;
                e || (e = this.stencilSize ? vo : go);
                var i = this.sizeRestrictions;
                i.minWidth,
                i.minHeight,
                i.maxWidth,
                i.maxHeight;
                var n = nt(e) ? e({
                    boundaries: this.boundaries,
                    imageSize: this.imageSize,
                    aspectRatio: this.getAspectRatio(),
                    sizeRestrictions: this.sizeRestrictions,
                    stencilSize: this.getStencilSize(),
                    visibleArea: this.visibleArea
                }) : e
                  , a = this.defaultPosition || mo
                  , s = [n, function(o) {
                    var l = o.coordinates;
                    return ee({}, nt(a) ? a({
                        coordinates: l,
                        imageSize: t.imageSize,
                        visibleArea: t.visibleArea
                    }) : t.defaultPosition)
                }
                ];
                this.delayedTransforms && s.push.apply(s, et(Array.isArray(this.delayedTransforms) ? this.delayedTransforms : [this.delayedTransforms])),
                this.coordinates = this.applyTransform(s, !0),
                this.delayedTransforms = null
            }
        },
        clearImage: function() {
            var t = this;
            this.imageLoaded = !1,
            setTimeout(function() {
                var e = t.$refs.stretcher;
                e && (e.style.height = "auto",
                e.style.width = "auto"),
                t.coordinates = t.defaultCoordinates(),
                t.boundaries = {
                    width: 0,
                    height: 0
                }
            }, this.transitionTime)
        },
        enableTransitions: function() {
            this.transitions && (this.transitionsActive = !0)
        },
        disableTransitions: function() {
            this.transitionsActive = !1
        },
        updateBoundaries: function() {
            var t = this
              , e = this.$refs.stretcher
              , i = this.$refs.cropper;
            return this.initStretcher({
                cropper: i,
                stretcher: e,
                imageSize: this.imageSize
            }),
            this.$nextTick().then(function() {
                var n = {
                    cropper: i,
                    imageSize: t.imageSize
                };
                if (nt(t.defaultBoundaries) ? t.boundaries = t.defaultBoundaries(n) : t.defaultBoundaries === "fit" ? t.boundaries = function(a) {
                    var s = a.cropper
                      , o = a.imageSize
                      , l = s.clientHeight
                      , r = s.clientWidth
                      , d = l
                      , c = o.width * l / o.height;
                    return c > r && (c = r,
                    d = o.height * r / o.width),
                    {
                        width: c,
                        height: d
                    }
                }(n) : t.boundaries = function(a) {
                    var s = a.cropper;
                    return {
                        width: s.clientWidth,
                        height: s.clientHeight
                    }
                }(n),
                !t.boundaries.width || !t.boundaries.height)
                    throw new Error("It's impossible to fit the cropper in the current container")
            })
        },
        resetVisibleArea: function() {
            var t = this;
            return this.appliedImageTransforms = ee(ee({}, this.defaultImageTransforms), {}, {
                flip: ee({}, this.defaultImageTransforms.flip)
            }),
            this.updateBoundaries().then(function() {
                t.priority !== "visible-area" && (t.visibleArea = null,
                t.resetCoordinates());
                var e, i, n, a, s, o, l = t.defaultVisibleArea || wo;
                t.visibleArea = nt(l) ? l({
                    imageSize: t.imageSize,
                    boundaries: t.boundaries,
                    coordinates: t.priority !== "visible-area" ? t.coordinates : null,
                    getAreaRestrictions: t.getAreaRestrictions,
                    stencilSize: t.getStencilSize()
                }) : t.defaultVisibleArea,
                t.visibleArea = (e = {
                    visibleArea: t.visibleArea,
                    boundaries: t.boundaries,
                    getAreaRestrictions: t.getAreaRestrictions
                },
                i = e.visibleArea,
                n = e.boundaries,
                a = e.getAreaRestrictions,
                s = W({}, i),
                o = te(n),
                s.width / s.height !== o && (s.height = s.width / o),
                me(s, a({
                    visibleArea: s,
                    type: "move"
                }))),
                t.priority === "visible-area" ? t.resetCoordinates() : t.coordinates = t.fitCoordinates({
                    visibleArea: t.visibleArea,
                    coordinates: t.coordinates,
                    aspectRatio: t.getAspectRatio(),
                    positionRestrictions: t.positionRestrictions,
                    sizeRestrictions: t.sizeRestrictions
                }),
                t.runAutoZoom("resetVisibleArea")
            }).catch(function() {
                t.visibleArea = null
            })
        },
        updateVisibleArea: function() {
            var t = this;
            return this.updateBoundaries().then(function() {
                t.visibleArea = t.fitVisibleArea({
                    imageSize: t.imageSize,
                    boundaries: t.boundaries,
                    visibleArea: t.visibleArea,
                    coordinates: t.coordinates,
                    getAreaRestrictions: t.getAreaRestrictions
                }),
                t.coordinates = t.fitCoordinates({
                    visibleArea: t.visibleArea,
                    coordinates: t.coordinates,
                    aspectRatio: t.getAspectRatio(),
                    positionRestrictions: t.positionRestrictions,
                    sizeRestrictions: t.sizeRestrictions
                }),
                t.runAutoZoom("updateVisibleArea")
            }).catch(function() {
                t.visibleArea = null
            })
        },
        onChange: function() {
            var t = !(arguments.length > 0 && arguments[0] !== void 0) || arguments[0];
            t && this.debounce ? this.debouncedUpdate() : this.update()
        },
        onChangeImage: function() {
            var t, e = this;
            if (this.imageLoaded = !1,
            this.delayedTransforms = null,
            this.src) {
                if (function(a) {
                    if (Yi(a))
                        return !1;
                    var s = window.location
                      , o = /(\w+:)?(?:\/\/)([\w.-]+)?(?::(\d+))?\/?/.exec(a) || []
                      , l = {
                        protocol: o[1] || "",
                        host: o[2] || "",
                        port: o[3] || ""
                    }
                      , r = function(d) {
                        return d.port || ((d.protocol || s.protocol) === "http" ? 80 : 433)
                    };
                    return !(!l.protocol && !l.host && !l.port || l.protocol && l.protocol == s.protocol && l.host && l.host == s.host && l.host && r(l) == r(s))
                }(this.src)) {
                    var i = ue(this.crossOrigin) ? this.canvas : this.crossOrigin;
                    i === !0 && (i = "anonymous"),
                    this.imageAttributes.crossOrigin = i || null
                }
                if (this.checkOrientation) {
                    var n = (t = this.src,
                    new Promise(function(a) {
                        Ao(t).then(function(s) {
                            var o = $o(s);
                            a(s ? {
                                source: t,
                                arrayBuffer: s,
                                orientation: o
                            } : {
                                source: t,
                                arrayBuffer: null,
                                orientation: null
                            })
                        }).catch(function(s) {
                            console.warn(s),
                            a({
                                source: t,
                                arrayBuffer: null,
                                orientation: null
                            })
                        })
                    }
                    ));
                    setTimeout(function() {
                        n.then(e.onParseImage)
                    }, this.transitionTime)
                } else
                    setTimeout(function() {
                        e.onParseImage({
                            source: e.src
                        })
                    }, this.transitionTime)
            } else
                this.clearImage()
        },
        onFailLoadImage: function() {
            this.imageAttributes.src && (this.clearImage(),
            this.$emit("error"))
        },
        onSuccessLoadImage: function() {
            var t = this
              , e = this.$refs.image;
            e && !this.imageLoaded && (this.imageAttributes.height = e.naturalHeight,
            this.imageAttributes.width = e.naturalWidth,
            this.imageLoaded = !0,
            this.resetVisibleArea().then(function() {
                t.$emit("ready"),
                t.onChange(!1)
            }))
        },
        onParseImage: function(t) {
            var e = this
              , i = t.source
              , n = t.arrayBuffer
              , a = t.orientation;
            this.imageAttributes.revoke && this.imageAttributes.src && URL.revokeObjectURL(this.imageAttributes.src),
            this.imageAttributes.revoke = !1,
            n && a && a > 1 ? Pn(i) || !Yi(i) ? (this.imageAttributes.src = URL.createObjectURL(new Blob([n])),
            this.imageAttributes.revoke = !0) : this.imageAttributes.src = function(s) {
                for (var o = [], l = new Uint8Array(s); l.length > 0; ) {
                    var r = l.subarray(0, 8192);
                    o.push(String.fromCharCode.apply(null, Array.from ? Array.from(r) : r.slice())),
                    l = l.subarray(8192)
                }
                return "data:image/jpeg;base64," + btoa(o.join(""))
            }(n) : this.imageAttributes.src = i,
            nt(this.defaultTransforms) ? this.appliedImageTransforms = Kt(this.defaultTransforms()) : At(this.defaultTransforms) ? this.appliedImageTransforms = Kt(this.defaultTransforms) : this.appliedImageTransforms = function(s) {
                var o = Kt({});
                if (s)
                    switch (s) {
                    case 2:
                        o.flip.horizontal = !0;
                        break;
                    case 3:
                        o.rotate = -180;
                        break;
                    case 4:
                        o.flip.vertical = !0;
                        break;
                    case 5:
                        o.rotate = 90,
                        o.flip.vertical = !0;
                        break;
                    case 6:
                        o.rotate = 90;
                        break;
                    case 7:
                        o.rotate = 90,
                        o.flip.horizontal = !0;
                        break;
                    case 8:
                        o.rotate = -90
                    }
                return o
            }(a),
            this.defaultImageTransforms = ee(ee({}, this.appliedImageTransforms), {}, {
                flip: ee({}, this.appliedImageTransforms.flip)
            }),
            this.$nextTick(function() {
                var s = e.$refs.image;
                s && s.complete && (function(o) {
                    return !!o.naturalWidth
                }(s) ? e.onSuccessLoadImage() : e.onFailLoadImage())
            })
        },
        onResizeEnd: function() {
            this.runAutoZoom("resize", {
                transitions: !0
            })
        },
        onMoveEnd: function() {
            this.runAutoZoom("move", {
                transitions: !0
            })
        },
        onMove: function(t) {
            var e = this;
            this.transitionsOptions.enabled || this.awaitRender(function() {
                e.coordinates = e.moveAlgorithm(ee(ee({}, e.getPublicProperties()), {}, {
                    positionRestrictions: Tt(e.positionRestrictions, e.visibleArea),
                    coordinates: e.coordinates,
                    event: e.normalizeEvent(t)
                })),
                e.onChange()
            })
        },
        onResize: function(t) {
            var e = this;
            this.transitionsOptions.enabled || this.stencilSize && !this.autoZoom || this.awaitRender(function() {
                var i = e.sizeRestrictions
                  , n = Math.min(e.coordinates.width, e.coordinates.height, 20 * e.coefficient);
                e.coordinates = e.resizeAlgorithm(ee(ee({}, e.getPublicProperties()), {}, {
                    positionRestrictions: Tt(e.positionRestrictions, e.visibleArea),
                    sizeRestrictions: {
                        maxWidth: Math.min(i.maxWidth, e.visibleArea.width),
                        maxHeight: Math.min(i.maxHeight, e.visibleArea.height),
                        minWidth: Math.max(i.minWidth, n),
                        minHeight: Math.max(i.minHeight, n)
                    },
                    event: e.normalizeEvent(t)
                })),
                e.onChange(),
                e.ticking = !1
            })
        },
        onManipulateImage: function(t) {
            var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            if (!this.transitionsOptions.enabled) {
                var i = e.transitions
                  , n = i !== void 0 && i
                  , a = e.normalize
                  , s = a === void 0 || a;
                n && this.enableTransitions();
                var o = bo(ee(ee({}, this.getPublicProperties()), {}, {
                    event: s ? this.normalizeEvent(t) : t,
                    getAreaRestrictions: this.getAreaRestrictions,
                    imageRestriction: this.imageRestriction,
                    adjustStencil: !this.stencilSize && this.settings.resizeImage.adjustStencil
                }))
                  , l = o.visibleArea
                  , r = o.coordinates;
                this.visibleArea = l,
                this.coordinates = r,
                this.runAutoZoom("manipulateImage"),
                this.onChange(),
                n && this.debouncedDisableTransitions()
            }
        },
        onPropsChange: function() {
            this.coordinates = this.applyTransform(this.coordinates, !0),
            this.onChange(!1)
        },
        getAreaRestrictions: function() {
            var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}
              , e = t.visibleArea
              , i = t.type
              , n = i === void 0 ? "move" : i;
            return this.areaRestrictionsAlgorithm({
                boundaries: this.boundaries,
                imageSize: this.imageSize,
                imageRestriction: this.imageRestriction,
                visibleArea: e,
                type: n
            })
        },
        getAspectRatio: function(t) {
            var e, i, n = this.stencilProps, a = n.aspectRatio, s = n.minAspectRatio, o = n.maxAspectRatio;
            if (this.$refs.stencil && this.$refs.stencil.aspectRatios) {
                var l = this.$refs.stencil.aspectRatios();
                e = l.minimum,
                i = l.maximum
            }
            if (ue(e) && (e = ue(a) ? s : a),
            ue(i) && (i = ue(a) ? o : a),
            !t && (ue(e) || ue(i))) {
                var r = this.getStencilSize()
                  , d = r ? te(r) : null;
                ue(e) && (e = Ki(d) ? d : void 0),
                ue(i) && (i = Ki(d) ? d : void 0)
            }
            return {
                minimum: e,
                maximum: i
            }
        },
        getStencilSize: function() {
            if (this.stencilSize)
                return t = {
                    currentStencilSize: {
                        width: this.stencilCoordinates.width,
                        height: this.stencilCoordinates.height
                    },
                    stencilSize: this.stencilSize,
                    boundaries: this.boundaries,
                    coefficient: this.coefficient,
                    coordinates: this.coordinates,
                    aspectRatio: this.getAspectRatio(!0)
                },
                e = t.boundaries,
                i = t.stencilSize,
                n = t.aspectRatio,
                Xt(te(a = nt(i) ? i({
                    boundaries: e,
                    aspectRatio: n
                }) : i), n) && (a = He({
                    sizeRestrictions: {
                        maxWidth: e.width,
                        maxHeight: e.height,
                        minWidth: 0,
                        minHeight: 0
                    },
                    width: a.width,
                    height: a.height,
                    aspectRatio: {
                        minimum: n.minimum,
                        maximum: n.maximum
                    }
                })),
                (a.width > e.width || a.height > e.height) && (a = He({
                    sizeRestrictions: {
                        maxWidth: e.width,
                        maxHeight: e.height,
                        minWidth: 0,
                        minHeight: 0
                    },
                    width: a.width,
                    height: a.height,
                    aspectRatio: {
                        minimum: te(a),
                        maximum: te(a)
                    }
                })),
                a;
            var t, e, i, n, a
        },
        getPublicProperties: function() {
            return {
                coefficient: this.coefficient,
                visibleArea: this.visibleArea,
                coordinates: this.coordinates,
                boundaries: this.boundaries,
                sizeRestrictions: this.sizeRestrictions,
                positionRestrictions: this.positionRestrictions,
                aspectRatio: this.getAspectRatio(),
                imageRestriction: this.imageRestriction
            }
        },
        defaultCoordinates: function() {
            return ee({}, Qi)
        },
        flip: function(t, e) {
            var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}
              , n = i.transitions
              , a = n === void 0 || n;
            if (!this.transitionsActive) {
                a && this.enableTransitions();
                var s = ee({}, this.imageTransforms.flip)
                  , o = _o({
                    flip: {
                        horizontal: t ? !s.horizontal : s.horizontal,
                        vertical: e ? !s.vertical : s.vertical
                    },
                    previousFlip: s,
                    rotate: this.imageTransforms.rotate,
                    visibleArea: this.visibleArea,
                    coordinates: this.coordinates,
                    imageSize: this.imageSize,
                    positionRestrictions: this.positionRestrictions,
                    sizeRestrictions: this.sizeRestrictions,
                    getAreaRestrictions: this.getAreaRestrictions,
                    aspectRatio: this.getAspectRatio()
                })
                  , l = o.visibleArea
                  , r = o.coordinates;
                t && (this.appliedImageTransforms.flip.horizontal = !this.appliedImageTransforms.flip.horizontal),
                e && (this.appliedImageTransforms.flip.vertical = !this.appliedImageTransforms.flip.vertical),
                this.visibleArea = l,
                this.coordinates = r,
                this.onChange(),
                a && this.debouncedDisableTransitions()
            }
        },
        rotate: function(t) {
            var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}
              , i = e.transitions
              , n = i === void 0 || i;
            if (!this.transitionsActive) {
                n && this.enableTransitions();
                var a = ee({}, this.imageSize);
                this.appliedImageTransforms.rotate += t;
                var s = yo({
                    visibleArea: this.visibleArea,
                    coordinates: this.coordinates,
                    previousImageSize: a,
                    imageSize: this.imageSize,
                    angle: t,
                    positionRestrictions: this.positionRestrictions,
                    sizeRestrictions: this.sizeRestrictions,
                    getAreaRestrictions: this.getAreaRestrictions,
                    aspectRatio: this.getAspectRatio()
                })
                  , o = s.visibleArea
                  , l = s.coordinates
                  , r = this.processAutoZoom("rotateImage", o, l);
                o = r.visibleArea,
                l = r.coordinates,
                this.visibleArea = o,
                this.coordinates = l,
                this.onChange(),
                n && this.debouncedDisableTransitions()
            }
        }
    },
    emits: ["change", "error", "ready"]
}
  , Ro = {
    key: 0,
    ref: "canvas",
    style: {
        display: "none"
    }
}
  , Io = {
    key: 1,
    ref: "sourceCanvas",
    style: {
        display: "none"
    }
};
Un.render = function(t, e, i, n, a, s) {
    return T(),
    H("div", {
        ref: "cropper",
        class: s.classes.cropper
    }, [O("div", {
        ref: "stretcher",
        class: s.classes.stretcher
    }, null, 2), O("div", {
        class: s.classes.boundaries,
        style: s.boundariesStyle
    }, [(T(),
    H(Je(i.backgroundWrapperComponent), {
        class: s.classes.cropperWrapper,
        "wheel-resize": s.settings.resizeImage.wheel,
        "touch-resize": s.settings.resizeImage.touch,
        "touch-move": s.settings.moveImage.touch,
        "mouse-move": s.settings.moveImage.mouse,
        onMove: s.onManipulateImage,
        onResize: s.onManipulateImage
    }, {
        default: Z(function() {
            return [O("div", {
                class: s.classes.background,
                style: s.boundariesStyle
            }, null, 6), O("div", {
                class: s.classes.imageWrapper
            }, [O("img", {
                ref: "image",
                crossorigin: a.imageAttributes.crossOrigin,
                src: a.imageAttributes.src,
                class: s.classes.image,
                style: s.imageStyle,
                onMousedown: e[1] || (e[1] = at(function() {}, ["prevent"]))
            }, null, 46, ["crossorigin", "src"])], 2), O("div", {
                class: s.classes.foreground,
                style: s.boundariesStyle
            }, null, 6), Se((T(),
            H(Je(i.stencilComponent), Ge({
                ref: "stencil",
                image: s.image,
                coordinates: a.coordinates,
                "stencil-coordinates": s.stencilCoordinates,
                transitions: s.transitionsOptions
            }, i.stencilProps, {
                onResize: s.onResize,
                onResizeEnd: s.onResizeEnd,
                onMove: s.onMove,
                onMoveEnd: s.onMoveEnd
            }), null, 16, ["image", "coordinates", "stencil-coordinates", "transitions", "onResize", "onResizeEnd", "onMove", "onMoveEnd"])), [[_i, a.imageLoaded]]), i.canvas ? (T(),
            H("canvas", Ro, null, 512)) : X("", !0), i.canvas ? (T(),
            H("canvas", Io, null, 512)) : X("", !0)]
        }),
        _: 1
    }, 8, ["class", "wheel-resize", "touch-resize", "touch-move", "mouse-move", "onMove", "onResize"]))], 6)], 2)
}
;
function an(t) {
    return t !== null && typeof t == "object" && "constructor"in t && t.constructor === Object
}
function $i(t, e) {
    t === void 0 && (t = {}),
    e === void 0 && (e = {}),
    Object.keys(e).forEach(i => {
        typeof t[i] > "u" ? t[i] = e[i] : an(e[i]) && an(t[i]) && Object.keys(e[i]).length > 0 && $i(t[i], e[i])
    }
    )
}
const Zn = {
    body: {},
    addEventListener() {},
    removeEventListener() {},
    activeElement: {
        blur() {},
        nodeName: ""
    },
    querySelector() {
        return null
    },
    querySelectorAll() {
        return []
    },
    getElementById() {
        return null
    },
    createEvent() {
        return {
            initEvent() {}
        }
    },
    createElement() {
        return {
            children: [],
            childNodes: [],
            style: {},
            setAttribute() {},
            getElementsByTagName() {
                return []
            }
        }
    },
    createElementNS() {
        return {}
    },
    importNode() {
        return null
    },
    location: {
        hash: "",
        host: "",
        hostname: "",
        href: "",
        origin: "",
        pathname: "",
        protocol: "",
        search: ""
    }
};
function it() {
    const t = typeof document < "u" ? document : {};
    return $i(t, Zn),
    t
}
const Lo = {
    document: Zn,
    navigator: {
        userAgent: ""
    },
    location: {
        hash: "",
        host: "",
        hostname: "",
        href: "",
        origin: "",
        pathname: "",
        protocol: "",
        search: ""
    },
    history: {
        replaceState() {},
        pushState() {},
        go() {},
        back() {}
    },
    CustomEvent: function() {
        return this
    },
    addEventListener() {},
    removeEventListener() {},
    getComputedStyle() {
        return {
            getPropertyValue() {
                return ""
            }
        }
    },
    Image() {},
    Date() {},
    screen: {},
    setTimeout() {},
    clearTimeout() {},
    matchMedia() {
        return {}
    },
    requestAnimationFrame(t) {
        return typeof setTimeout > "u" ? (t(),
        null) : setTimeout(t, 0)
    },
    cancelAnimationFrame(t) {
        typeof setTimeout > "u" || clearTimeout(t)
    }
};
function xe() {
    const t = typeof window < "u" ? window : {};
    return $i(t, Lo),
    t
}
function Oo(t) {
    return t === void 0 && (t = ""),
    t.trim().split(" ").filter(e => !!e.trim())
}
function Do(t) {
    const e = t;
    Object.keys(e).forEach(i => {
        try {
            e[i] = null
        } catch {}
        try {
            delete e[i]
        } catch {}
    }
    )
}
function fi(t, e) {
    return e === void 0 && (e = 0),
    setTimeout(t, e)
}
function Lt() {
    return Date.now()
}
function ko(t) {
    const e = xe();
    let i;
    return e.getComputedStyle && (i = e.getComputedStyle(t, null)),
    !i && t.currentStyle && (i = t.currentStyle),
    i || (i = t.style),
    i
}
function Bo(t, e) {
    e === void 0 && (e = "x");
    const i = xe();
    let n, a, s;
    const o = ko(t);
    return i.WebKitCSSMatrix ? (a = o.transform || o.webkitTransform,
    a.split(",").length > 6 && (a = a.split(", ").map(l => l.replace(",", ".")).join(", ")),
    s = new i.WebKitCSSMatrix(a === "none" ? "" : a)) : (s = o.MozTransform || o.OTransform || o.MsTransform || o.msTransform || o.transform || o.getPropertyValue("transform").replace("translate(", "matrix(1, 0, 0, 1,"),
    n = s.toString().split(",")),
    e === "x" && (i.WebKitCSSMatrix ? a = s.m41 : n.length === 16 ? a = parseFloat(n[12]) : a = parseFloat(n[4])),
    e === "y" && (i.WebKitCSSMatrix ? a = s.m42 : n.length === 16 ? a = parseFloat(n[13]) : a = parseFloat(n[5])),
    a || 0
}
function Ct(t) {
    return typeof t == "object" && t !== null && t.constructor && Object.prototype.toString.call(t).slice(8, -1) === "Object"
}
function Vo(t) {
    return typeof window < "u" && typeof window.HTMLElement < "u" ? t instanceof HTMLElement : t && (t.nodeType === 1 || t.nodeType === 11)
}
function _e() {
    const t = Object(arguments.length <= 0 ? void 0 : arguments[0])
      , e = ["__proto__", "constructor", "prototype"];
    for (let i = 1; i < arguments.length; i += 1) {
        const n = i < 0 || arguments.length <= i ? void 0 : arguments[i];
        if (n != null && !Vo(n)) {
            const a = Object.keys(Object(n)).filter(s => e.indexOf(s) < 0);
            for (let s = 0, o = a.length; s < o; s += 1) {
                const l = a[s]
                  , r = Object.getOwnPropertyDescriptor(n, l);
                r !== void 0 && r.enumerable && (Ct(t[l]) && Ct(n[l]) ? n[l].__swiper__ ? t[l] = n[l] : _e(t[l], n[l]) : !Ct(t[l]) && Ct(n[l]) ? (t[l] = {},
                n[l].__swiper__ ? t[l] = n[l] : _e(t[l], n[l])) : t[l] = n[l])
            }
        }
    }
    return t
}
function gt(t, e, i) {
    t.style.setProperty(e, i)
}
function qn(t) {
    let {swiper: e, targetPosition: i, side: n} = t;
    const a = xe()
      , s = -e.translate;
    let o = null, l;
    const r = e.params.speed;
    e.wrapperEl.style.scrollSnapType = "none",
    a.cancelAnimationFrame(e.cssModeFrameID);
    const d = i > s ? "next" : "prev"
      , c = (p, m) => d === "next" && p >= m || d === "prev" && p <= m
      , u = () => {
        l = new Date().getTime(),
        o === null && (o = l);
        const p = Math.max(Math.min((l - o) / r, 1), 0)
          , m = .5 - Math.cos(p * Math.PI) / 2;
        let g = s + m * (i - s);
        if (c(g, i) && (g = i),
        e.wrapperEl.scrollTo({
            [n]: g
        }),
        c(g, i)) {
            e.wrapperEl.style.overflow = "hidden",
            e.wrapperEl.style.scrollSnapType = "",
            setTimeout( () => {
                e.wrapperEl.style.overflow = "",
                e.wrapperEl.scrollTo({
                    [n]: g
                })
            }
            ),
            a.cancelAnimationFrame(e.cssModeFrameID);
            return
        }
        e.cssModeFrameID = a.requestAnimationFrame(u)
    }
    ;
    u()
}
function $e(t, e) {
    e === void 0 && (e = "");
    const i = [...t.children];
    return t instanceof HTMLSlotElement && i.push(...t.assignedElements()),
    e ? i.filter(n => n.matches(e)) : i
}
function Fo(t, e) {
    const i = e.contains(t);
    return !i && e instanceof HTMLSlotElement ? [...element.assignedElements()].includes(t) : i
}
function Ot(t) {
    try {
        console.warn(t);
        return
    } catch {}
}
function ht(t, e) {
    e === void 0 && (e = []);
    const i = document.createElement(t);
    return i.classList.add(...Array.isArray(e) ? e : Oo(e)),
    i
}
function Wo(t, e) {
    const i = [];
    for (; t.previousElementSibling; ) {
        const n = t.previousElementSibling;
        e ? n.matches(e) && i.push(n) : i.push(n),
        t = n
    }
    return i
}
function Ho(t, e) {
    const i = [];
    for (; t.nextElementSibling; ) {
        const n = t.nextElementSibling;
        e ? n.matches(e) && i.push(n) : i.push(n),
        t = n
    }
    return i
}
function qe(t, e) {
    return xe().getComputedStyle(t, null).getPropertyValue(e)
}
function Dt(t) {
    let e = t, i;
    if (e) {
        for (i = 0; (e = e.previousSibling) !== null; )
            e.nodeType === 1 && (i += 1);
        return i
    }
}
function Xn(t, e) {
    const i = [];
    let n = t.parentElement;
    for (; n; )
        e ? n.matches(e) && i.push(n) : i.push(n),
        n = n.parentElement;
    return i
}
function mi(t, e, i) {
    const n = xe();
    return i ? t[e === "width" ? "offsetWidth" : "offsetHeight"] + parseFloat(n.getComputedStyle(t, null).getPropertyValue(e === "width" ? "margin-right" : "margin-top")) + parseFloat(n.getComputedStyle(t, null).getPropertyValue(e === "width" ? "margin-left" : "margin-bottom")) : t.offsetWidth
}
function Fe(t) {
    return (Array.isArray(t) ? t : [t]).filter(e => !!e)
}
let Jt;
function Go() {
    const t = xe()
      , e = it();
    return {
        smoothScroll: e.documentElement && e.documentElement.style && "scrollBehavior"in e.documentElement.style,
        touch: !!("ontouchstart"in t || t.DocumentTouch && e instanceof t.DocumentTouch)
    }
}
function Yn() {
    return Jt || (Jt = Go()),
    Jt
}
let ei;
function jo(t) {
    let {userAgent: e} = t === void 0 ? {} : t;
    const i = Yn()
      , n = xe()
      , a = n.navigator.platform
      , s = e || n.navigator.userAgent
      , o = {
        ios: !1,
        android: !1
    }
      , l = n.screen.width
      , r = n.screen.height
      , d = s.match(/(Android);?[\s\/]+([\d.]+)?/);
    let c = s.match(/(iPad).*OS\s([\d_]+)/);
    const u = s.match(/(iPod)(.*OS\s([\d_]+))?/)
      , p = !c && s.match(/(iPhone\sOS|iOS)\s([\d_]+)/)
      , m = a === "Win32";
    let g = a === "MacIntel";
    const w = ["1024x1366", "1366x1024", "834x1194", "1194x834", "834x1112", "1112x834", "768x1024", "1024x768", "820x1180", "1180x820", "810x1080", "1080x810"];
    return !c && g && i.touch && w.indexOf(`${l}x${r}`) >= 0 && (c = s.match(/(Version)\/([\d.]+)/),
    c || (c = [0, 1, "13_0_0"]),
    g = !1),
    d && !m && (o.os = "android",
    o.android = !0),
    (c || p || u) && (o.os = "ios",
    o.ios = !0),
    o
}
function Kn(t) {
    return t === void 0 && (t = {}),
    ei || (ei = jo(t)),
    ei
}
let ti;
function No() {
    const t = xe()
      , e = Kn();
    let i = !1;
    function n() {
        const l = t.navigator.userAgent.toLowerCase();
        return l.indexOf("safari") >= 0 && l.indexOf("chrome") < 0 && l.indexOf("android") < 0
    }
    if (n()) {
        const l = String(t.navigator.userAgent);
        if (l.includes("Version/")) {
            const [r,d] = l.split("Version/")[1].split(" ")[0].split(".").map(c => Number(c));
            i = r < 16 || r === 16 && d < 2
        }
    }
    const a = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(t.navigator.userAgent)
      , s = n()
      , o = s || a && e.ios;
    return {
        isSafari: i || s,
        needPerspectiveFix: i,
        need3dFix: o,
        isWebView: a
    }
}
function Uo() {
    return ti || (ti = No()),
    ti
}
function Zo(t) {
    let {swiper: e, on: i, emit: n} = t;
    const a = xe();
    let s = null
      , o = null;
    const l = () => {
        !e || e.destroyed || !e.initialized || (n("beforeResize"),
        n("resize"))
    }
      , r = () => {
        !e || e.destroyed || !e.initialized || (s = new ResizeObserver(u => {
            o = a.requestAnimationFrame( () => {
                const {width: p, height: m} = e;
                let g = p
                  , w = m;
                u.forEach(b => {
                    let {contentBoxSize: h, contentRect: v, target: f} = b;
                    f && f !== e.el || (g = v ? v.width : (h[0] || h).inlineSize,
                    w = v ? v.height : (h[0] || h).blockSize)
                }
                ),
                (g !== p || w !== m) && l()
            }
            )
        }
        ),
        s.observe(e.el))
    }
      , d = () => {
        o && a.cancelAnimationFrame(o),
        s && s.unobserve && e.el && (s.unobserve(e.el),
        s = null)
    }
      , c = () => {
        !e || e.destroyed || !e.initialized || n("orientationchange")
    }
    ;
    i("init", () => {
        if (e.params.resizeObserver && typeof a.ResizeObserver < "u") {
            r();
            return
        }
        a.addEventListener("resize", l),
        a.addEventListener("orientationchange", c)
    }
    ),
    i("destroy", () => {
        d(),
        a.removeEventListener("resize", l),
        a.removeEventListener("orientationchange", c)
    }
    )
}
function qo(t) {
    let {swiper: e, extendParams: i, on: n, emit: a} = t;
    const s = []
      , o = xe()
      , l = function(c, u) {
        u === void 0 && (u = {});
        const p = o.MutationObserver || o.WebkitMutationObserver
          , m = new p(g => {
            if (e.__preventObserver__)
                return;
            if (g.length === 1) {
                a("observerUpdate", g[0]);
                return
            }
            const w = function() {
                a("observerUpdate", g[0])
            };
            o.requestAnimationFrame ? o.requestAnimationFrame(w) : o.setTimeout(w, 0)
        }
        );
        m.observe(c, {
            attributes: typeof u.attributes > "u" ? !0 : u.attributes,
            childList: e.isElement || (typeof u.childList > "u" ? !0 : u).childList,
            characterData: typeof u.characterData > "u" ? !0 : u.characterData
        }),
        s.push(m)
    }
      , r = () => {
        if (e.params.observer) {
            if (e.params.observeParents) {
                const c = Xn(e.hostEl);
                for (let u = 0; u < c.length; u += 1)
                    l(c[u])
            }
            l(e.hostEl, {
                childList: e.params.observeSlideChildren
            }),
            l(e.wrapperEl, {
                attributes: !1
            })
        }
    }
      , d = () => {
        s.forEach(c => {
            c.disconnect()
        }
        ),
        s.splice(0, s.length)
    }
    ;
    i({
        observer: !1,
        observeParents: !1,
        observeSlideChildren: !1
    }),
    n("init", r),
    n("destroy", d)
}
var Xo = {
    on(t, e, i) {
        const n = this;
        if (!n.eventsListeners || n.destroyed || typeof e != "function")
            return n;
        const a = i ? "unshift" : "push";
        return t.split(" ").forEach(s => {
            n.eventsListeners[s] || (n.eventsListeners[s] = []),
            n.eventsListeners[s][a](e)
        }
        ),
        n
    },
    once(t, e, i) {
        const n = this;
        if (!n.eventsListeners || n.destroyed || typeof e != "function")
            return n;
        function a() {
            n.off(t, a),
            a.__emitterProxy && delete a.__emitterProxy;
            for (var s = arguments.length, o = new Array(s), l = 0; l < s; l++)
                o[l] = arguments[l];
            e.apply(n, o)
        }
        return a.__emitterProxy = e,
        n.on(t, a, i)
    },
    onAny(t, e) {
        const i = this;
        if (!i.eventsListeners || i.destroyed || typeof t != "function")
            return i;
        const n = e ? "unshift" : "push";
        return i.eventsAnyListeners.indexOf(t) < 0 && i.eventsAnyListeners[n](t),
        i
    },
    offAny(t) {
        const e = this;
        if (!e.eventsListeners || e.destroyed || !e.eventsAnyListeners)
            return e;
        const i = e.eventsAnyListeners.indexOf(t);
        return i >= 0 && e.eventsAnyListeners.splice(i, 1),
        e
    },
    off(t, e) {
        const i = this;
        return !i.eventsListeners || i.destroyed || !i.eventsListeners || t.split(" ").forEach(n => {
            typeof e > "u" ? i.eventsListeners[n] = [] : i.eventsListeners[n] && i.eventsListeners[n].forEach( (a, s) => {
                (a === e || a.__emitterProxy && a.__emitterProxy === e) && i.eventsListeners[n].splice(s, 1)
            }
            )
        }
        ),
        i
    },
    emit() {
        const t = this;
        if (!t.eventsListeners || t.destroyed || !t.eventsListeners)
            return t;
        let e, i, n;
        for (var a = arguments.length, s = new Array(a), o = 0; o < a; o++)
            s[o] = arguments[o];
        return typeof s[0] == "string" || Array.isArray(s[0]) ? (e = s[0],
        i = s.slice(1, s.length),
        n = t) : (e = s[0].events,
        i = s[0].data,
        n = s[0].context || t),
        i.unshift(n),
        (Array.isArray(e) ? e : e.split(" ")).forEach(r => {
            t.eventsAnyListeners && t.eventsAnyListeners.length && t.eventsAnyListeners.forEach(d => {
                d.apply(n, [r, ...i])
            }
            ),
            t.eventsListeners && t.eventsListeners[r] && t.eventsListeners[r].forEach(d => {
                d.apply(n, i)
            }
            )
        }
        ),
        t
    }
};
function Yo() {
    const t = this;
    let e, i;
    const n = t.el;
    typeof t.params.width < "u" && t.params.width !== null ? e = t.params.width : e = n.clientWidth,
    typeof t.params.height < "u" && t.params.height !== null ? i = t.params.height : i = n.clientHeight,
    !(e === 0 && t.isHorizontal() || i === 0 && t.isVertical()) && (e = e - parseInt(qe(n, "padding-left") || 0, 10) - parseInt(qe(n, "padding-right") || 0, 10),
    i = i - parseInt(qe(n, "padding-top") || 0, 10) - parseInt(qe(n, "padding-bottom") || 0, 10),
    Number.isNaN(e) && (e = 0),
    Number.isNaN(i) && (i = 0),
    Object.assign(t, {
        width: e,
        height: i,
        size: t.isHorizontal() ? e : i
    }))
}
function Ko() {
    const t = this;
    function e(M, D) {
        return parseFloat(M.getPropertyValue(t.getDirectionLabel(D)) || 0)
    }
    const i = t.params
      , {wrapperEl: n, slidesEl: a, size: s, rtlTranslate: o, wrongRTL: l} = t
      , r = t.virtual && i.virtual.enabled
      , d = r ? t.virtual.slides.length : t.slides.length
      , c = $e(a, `.${t.params.slideClass}, swiper-slide`)
      , u = r ? t.virtual.slides.length : c.length;
    let p = [];
    const m = []
      , g = [];
    let w = i.slidesOffsetBefore;
    typeof w == "function" && (w = i.slidesOffsetBefore.call(t));
    let b = i.slidesOffsetAfter;
    typeof b == "function" && (b = i.slidesOffsetAfter.call(t));
    const h = t.snapGrid.length
      , v = t.slidesGrid.length;
    let f = i.spaceBetween
      , _ = -w
      , S = 0
      , I = 0;
    if (typeof s > "u")
        return;
    typeof f == "string" && f.indexOf("%") >= 0 ? f = parseFloat(f.replace("%", "")) / 100 * s : typeof f == "string" && (f = parseFloat(f)),
    t.virtualSize = -f,
    c.forEach(M => {
        o ? M.style.marginLeft = "" : M.style.marginRight = "",
        M.style.marginBottom = "",
        M.style.marginTop = ""
    }
    ),
    i.centeredSlides && i.cssMode && (gt(n, "--swiper-centered-offset-before", ""),
    gt(n, "--swiper-centered-offset-after", ""));
    const j = i.grid && i.grid.rows > 1 && t.grid;
    j ? t.grid.initSlides(c) : t.grid && t.grid.unsetSlides();
    let P;
    const C = i.slidesPerView === "auto" && i.breakpoints && Object.keys(i.breakpoints).filter(M => typeof i.breakpoints[M].slidesPerView < "u").length > 0;
    for (let M = 0; M < u; M += 1) {
        P = 0;
        let D;
        if (c[M] && (D = c[M]),
        j && t.grid.updateSlide(M, D, c),
        !(c[M] && qe(D, "display") === "none")) {
            if (i.slidesPerView === "auto") {
                C && (c[M].style[t.getDirectionLabel("width")] = "");
                const L = getComputedStyle(D)
                  , E = D.style.transform
                  , R = D.style.webkitTransform;
                if (E && (D.style.transform = "none"),
                R && (D.style.webkitTransform = "none"),
                i.roundLengths)
                    P = t.isHorizontal() ? mi(D, "width", !0) : mi(D, "height", !0);
                else {
                    const V = e(L, "width")
                      , $ = e(L, "padding-left")
                      , F = e(L, "padding-right")
                      , N = e(L, "margin-left")
                      , Q = e(L, "margin-right")
                      , ce = L.getPropertyValue("box-sizing");
                    if (ce && ce === "border-box")
                        P = V + N + Q;
                    else {
                        const {clientWidth: ge, offsetWidth: A} = D;
                        P = V + $ + F + N + Q + (A - ge)
                    }
                }
                E && (D.style.transform = E),
                R && (D.style.webkitTransform = R),
                i.roundLengths && (P = Math.floor(P))
            } else
                P = (s - (i.slidesPerView - 1) * f) / i.slidesPerView,
                i.roundLengths && (P = Math.floor(P)),
                c[M] && (c[M].style[t.getDirectionLabel("width")] = `${P}px`);
            c[M] && (c[M].swiperSlideSize = P),
            g.push(P),
            i.centeredSlides ? (_ = _ + P / 2 + S / 2 + f,
            S === 0 && M !== 0 && (_ = _ - s / 2 - f),
            M === 0 && (_ = _ - s / 2 - f),
            Math.abs(_) < 1 / 1e3 && (_ = 0),
            i.roundLengths && (_ = Math.floor(_)),
            I % i.slidesPerGroup === 0 && p.push(_),
            m.push(_)) : (i.roundLengths && (_ = Math.floor(_)),
            (I - Math.min(t.params.slidesPerGroupSkip, I)) % t.params.slidesPerGroup === 0 && p.push(_),
            m.push(_),
            _ = _ + P + f),
            t.virtualSize += P + f,
            S = P,
            I += 1
        }
    }
    if (t.virtualSize = Math.max(t.virtualSize, s) + b,
    o && l && (i.effect === "slide" || i.effect === "coverflow") && (n.style.width = `${t.virtualSize + f}px`),
    i.setWrapperSize && (n.style[t.getDirectionLabel("width")] = `${t.virtualSize + f}px`),
    j && t.grid.updateWrapperSize(P, p),
    !i.centeredSlides) {
        const M = [];
        for (let D = 0; D < p.length; D += 1) {
            let L = p[D];
            i.roundLengths && (L = Math.floor(L)),
            p[D] <= t.virtualSize - s && M.push(L)
        }
        p = M,
        Math.floor(t.virtualSize - s) - Math.floor(p[p.length - 1]) > 1 && p.push(t.virtualSize - s)
    }
    if (r && i.loop) {
        const M = g[0] + f;
        if (i.slidesPerGroup > 1) {
            const D = Math.ceil((t.virtual.slidesBefore + t.virtual.slidesAfter) / i.slidesPerGroup)
              , L = M * i.slidesPerGroup;
            for (let E = 0; E < D; E += 1)
                p.push(p[p.length - 1] + L)
        }
        for (let D = 0; D < t.virtual.slidesBefore + t.virtual.slidesAfter; D += 1)
            i.slidesPerGroup === 1 && p.push(p[p.length - 1] + M),
            m.push(m[m.length - 1] + M),
            t.virtualSize += M
    }
    if (p.length === 0 && (p = [0]),
    f !== 0) {
        const M = t.isHorizontal() && o ? "marginLeft" : t.getDirectionLabel("marginRight");
        c.filter( (D, L) => !i.cssMode || i.loop ? !0 : L !== c.length - 1).forEach(D => {
            D.style[M] = `${f}px`
        }
        )
    }
    if (i.centeredSlides && i.centeredSlidesBounds) {
        let M = 0;
        g.forEach(L => {
            M += L + (f || 0)
        }
        ),
        M -= f;
        const D = M - s;
        p = p.map(L => L <= 0 ? -w : L > D ? D + b : L)
    }
    if (i.centerInsufficientSlides) {
        let M = 0;
        g.forEach(L => {
            M += L + (f || 0)
        }
        ),
        M -= f;
        const D = (i.slidesOffsetBefore || 0) + (i.slidesOffsetAfter || 0);
        if (M + D < s) {
            const L = (s - M - D) / 2;
            p.forEach( (E, R) => {
                p[R] = E - L
            }
            ),
            m.forEach( (E, R) => {
                m[R] = E + L
            }
            )
        }
    }
    if (Object.assign(t, {
        slides: c,
        snapGrid: p,
        slidesGrid: m,
        slidesSizesGrid: g
    }),
    i.centeredSlides && i.cssMode && !i.centeredSlidesBounds) {
        gt(n, "--swiper-centered-offset-before", `${-p[0]}px`),
        gt(n, "--swiper-centered-offset-after", `${t.size / 2 - g[g.length - 1] / 2}px`);
        const M = -t.snapGrid[0]
          , D = -t.slidesGrid[0];
        t.snapGrid = t.snapGrid.map(L => L + M),
        t.slidesGrid = t.slidesGrid.map(L => L + D)
    }
    if (u !== d && t.emit("slidesLengthChange"),
    p.length !== h && (t.params.watchOverflow && t.checkOverflow(),
    t.emit("snapGridLengthChange")),
    m.length !== v && t.emit("slidesGridLengthChange"),
    i.watchSlidesProgress && t.updateSlidesOffset(),
    t.emit("slidesUpdated"),
    !r && !i.cssMode && (i.effect === "slide" || i.effect === "fade")) {
        const M = `${i.containerModifierClass}backface-hidden`
          , D = t.el.classList.contains(M);
        u <= i.maxBackfaceHiddenSlides ? D || t.el.classList.add(M) : D && t.el.classList.remove(M)
    }
}
function Qo(t) {
    const e = this
      , i = []
      , n = e.virtual && e.params.virtual.enabled;
    let a = 0, s;
    typeof t == "number" ? e.setTransition(t) : t === !0 && e.setTransition(e.params.speed);
    const o = l => n ? e.slides[e.getSlideIndexByData(l)] : e.slides[l];
    if (e.params.slidesPerView !== "auto" && e.params.slidesPerView > 1)
        if (e.params.centeredSlides)
            (e.visibleSlides || []).forEach(l => {
                i.push(l)
            }
            );
        else
            for (s = 0; s < Math.ceil(e.params.slidesPerView); s += 1) {
                const l = e.activeIndex + s;
                if (l > e.slides.length && !n)
                    break;
                i.push(o(l))
            }
    else
        i.push(o(e.activeIndex));
    for (s = 0; s < i.length; s += 1)
        if (typeof i[s] < "u") {
            const l = i[s].offsetHeight;
            a = l > a ? l : a
        }
    (a || a === 0) && (e.wrapperEl.style.height = `${a}px`)
}
function Jo() {
    const t = this
      , e = t.slides
      , i = t.isElement ? t.isHorizontal() ? t.wrapperEl.offsetLeft : t.wrapperEl.offsetTop : 0;
    for (let n = 0; n < e.length; n += 1)
        e[n].swiperSlideOffset = (t.isHorizontal() ? e[n].offsetLeft : e[n].offsetTop) - i - t.cssOverflowAdjustment()
}
const rn = (t, e, i) => {
    e && !t.classList.contains(i) ? t.classList.add(i) : !e && t.classList.contains(i) && t.classList.remove(i)
}
;
function el(t) {
    t === void 0 && (t = this && this.translate || 0);
    const e = this
      , i = e.params
      , {slides: n, rtlTranslate: a, snapGrid: s} = e;
    if (n.length === 0)
        return;
    typeof n[0].swiperSlideOffset > "u" && e.updateSlidesOffset();
    let o = -t;
    a && (o = t),
    e.visibleSlidesIndexes = [],
    e.visibleSlides = [];
    let l = i.spaceBetween;
    typeof l == "string" && l.indexOf("%") >= 0 ? l = parseFloat(l.replace("%", "")) / 100 * e.size : typeof l == "string" && (l = parseFloat(l));
    for (let r = 0; r < n.length; r += 1) {
        const d = n[r];
        let c = d.swiperSlideOffset;
        i.cssMode && i.centeredSlides && (c -= n[0].swiperSlideOffset);
        const u = (o + (i.centeredSlides ? e.minTranslate() : 0) - c) / (d.swiperSlideSize + l)
          , p = (o - s[0] + (i.centeredSlides ? e.minTranslate() : 0) - c) / (d.swiperSlideSize + l)
          , m = -(o - c)
          , g = m + e.slidesSizesGrid[r]
          , w = m >= 0 && m <= e.size - e.slidesSizesGrid[r]
          , b = m >= 0 && m < e.size - 1 || g > 1 && g <= e.size || m <= 0 && g >= e.size;
        b && (e.visibleSlides.push(d),
        e.visibleSlidesIndexes.push(r)),
        rn(d, b, i.slideVisibleClass),
        rn(d, w, i.slideFullyVisibleClass),
        d.progress = a ? -u : u,
        d.originalProgress = a ? -p : p
    }
}
function tl(t) {
    const e = this;
    if (typeof t > "u") {
        const c = e.rtlTranslate ? -1 : 1;
        t = e && e.translate && e.translate * c || 0
    }
    const i = e.params
      , n = e.maxTranslate() - e.minTranslate();
    let {progress: a, isBeginning: s, isEnd: o, progressLoop: l} = e;
    const r = s
      , d = o;
    if (n === 0)
        a = 0,
        s = !0,
        o = !0;
    else {
        a = (t - e.minTranslate()) / n;
        const c = Math.abs(t - e.minTranslate()) < 1
          , u = Math.abs(t - e.maxTranslate()) < 1;
        s = c || a <= 0,
        o = u || a >= 1,
        c && (a = 0),
        u && (a = 1)
    }
    if (i.loop) {
        const c = e.getSlideIndexByData(0)
          , u = e.getSlideIndexByData(e.slides.length - 1)
          , p = e.slidesGrid[c]
          , m = e.slidesGrid[u]
          , g = e.slidesGrid[e.slidesGrid.length - 1]
          , w = Math.abs(t);
        w >= p ? l = (w - p) / g : l = (w + g - m) / g,
        l > 1 && (l -= 1)
    }
    Object.assign(e, {
        progress: a,
        progressLoop: l,
        isBeginning: s,
        isEnd: o
    }),
    (i.watchSlidesProgress || i.centeredSlides && i.autoHeight) && e.updateSlidesProgress(t),
    s && !r && e.emit("reachBeginning toEdge"),
    o && !d && e.emit("reachEnd toEdge"),
    (r && !s || d && !o) && e.emit("fromEdge"),
    e.emit("progress", a)
}
const ii = (t, e, i) => {
    e && !t.classList.contains(i) ? t.classList.add(i) : !e && t.classList.contains(i) && t.classList.remove(i)
}
;
function il() {
    const t = this
      , {slides: e, params: i, slidesEl: n, activeIndex: a} = t
      , s = t.virtual && i.virtual.enabled
      , o = t.grid && i.grid && i.grid.rows > 1
      , l = u => $e(n, `.${i.slideClass}${u}, swiper-slide${u}`)[0];
    let r, d, c;
    if (s)
        if (i.loop) {
            let u = a - t.virtual.slidesBefore;
            u < 0 && (u = t.virtual.slides.length + u),
            u >= t.virtual.slides.length && (u -= t.virtual.slides.length),
            r = l(`[data-swiper-slide-index="${u}"]`)
        } else
            r = l(`[data-swiper-slide-index="${a}"]`);
    else
        o ? (r = e.filter(u => u.column === a)[0],
        c = e.filter(u => u.column === a + 1)[0],
        d = e.filter(u => u.column === a - 1)[0]) : r = e[a];
    r && (o || (c = Ho(r, `.${i.slideClass}, swiper-slide`)[0],
    i.loop && !c && (c = e[0]),
    d = Wo(r, `.${i.slideClass}, swiper-slide`)[0],
    i.loop && !d === 0 && (d = e[e.length - 1]))),
    e.forEach(u => {
        ii(u, u === r, i.slideActiveClass),
        ii(u, u === c, i.slideNextClass),
        ii(u, u === d, i.slidePrevClass)
    }
    ),
    t.emitSlidesClasses()
}
const $t = (t, e) => {
    if (!t || t.destroyed || !t.params)
        return;
    const i = () => t.isElement ? "swiper-slide" : `.${t.params.slideClass}`
      , n = e.closest(i());
    if (n) {
        let a = n.querySelector(`.${t.params.lazyPreloaderClass}`);
        !a && t.isElement && (n.shadowRoot ? a = n.shadowRoot.querySelector(`.${t.params.lazyPreloaderClass}`) : requestAnimationFrame( () => {
            n.shadowRoot && (a = n.shadowRoot.querySelector(`.${t.params.lazyPreloaderClass}`),
            a && a.remove())
        }
        )),
        a && a.remove()
    }
}
  , ni = (t, e) => {
    if (!t.slides[e])
        return;
    const i = t.slides[e].querySelector('[loading="lazy"]');
    i && i.removeAttribute("loading")
}
  , gi = t => {
    if (!t || t.destroyed || !t.params)
        return;
    let e = t.params.lazyPreloadPrevNext;
    const i = t.slides.length;
    if (!i || !e || e < 0)
        return;
    e = Math.min(e, i);
    const n = t.params.slidesPerView === "auto" ? t.slidesPerViewDynamic() : Math.ceil(t.params.slidesPerView)
      , a = t.activeIndex;
    if (t.params.grid && t.params.grid.rows > 1) {
        const o = a
          , l = [o - e];
        l.push(...Array.from({
            length: e
        }).map( (r, d) => o + n + d)),
        t.slides.forEach( (r, d) => {
            l.includes(r.column) && ni(t, d)
        }
        );
        return
    }
    const s = a + n - 1;
    if (t.params.rewind || t.params.loop)
        for (let o = a - e; o <= s + e; o += 1) {
            const l = (o % i + i) % i;
            (l < a || l > s) && ni(t, l)
        }
    else
        for (let o = Math.max(a - e, 0); o <= Math.min(s + e, i - 1); o += 1)
            o !== a && (o > s || o < a) && ni(t, o)
}
;
function nl(t) {
    const {slidesGrid: e, params: i} = t
      , n = t.rtlTranslate ? t.translate : -t.translate;
    let a;
    for (let s = 0; s < e.length; s += 1)
        typeof e[s + 1] < "u" ? n >= e[s] && n < e[s + 1] - (e[s + 1] - e[s]) / 2 ? a = s : n >= e[s] && n < e[s + 1] && (a = s + 1) : n >= e[s] && (a = s);
    return i.normalizeSlideIndex && (a < 0 || typeof a > "u") && (a = 0),
    a
}
function sl(t) {
    const e = this
      , i = e.rtlTranslate ? e.translate : -e.translate
      , {snapGrid: n, params: a, activeIndex: s, realIndex: o, snapIndex: l} = e;
    let r = t, d;
    const c = m => {
        let g = m - e.virtual.slidesBefore;
        return g < 0 && (g = e.virtual.slides.length + g),
        g >= e.virtual.slides.length && (g -= e.virtual.slides.length),
        g
    }
    ;
    if (typeof r > "u" && (r = nl(e)),
    n.indexOf(i) >= 0)
        d = n.indexOf(i);
    else {
        const m = Math.min(a.slidesPerGroupSkip, r);
        d = m + Math.floor((r - m) / a.slidesPerGroup)
    }
    if (d >= n.length && (d = n.length - 1),
    r === s && !e.params.loop) {
        d !== l && (e.snapIndex = d,
        e.emit("snapIndexChange"));
        return
    }
    if (r === s && e.params.loop && e.virtual && e.params.virtual.enabled) {
        e.realIndex = c(r);
        return
    }
    const u = e.grid && a.grid && a.grid.rows > 1;
    let p;
    if (e.virtual && a.virtual.enabled && a.loop)
        p = c(r);
    else if (u) {
        const m = e.slides.filter(w => w.column === r)[0];
        let g = parseInt(m.getAttribute("data-swiper-slide-index"), 10);
        Number.isNaN(g) && (g = Math.max(e.slides.indexOf(m), 0)),
        p = Math.floor(g / a.grid.rows)
    } else if (e.slides[r]) {
        const m = e.slides[r].getAttribute("data-swiper-slide-index");
        m ? p = parseInt(m, 10) : p = r
    } else
        p = r;
    Object.assign(e, {
        previousSnapIndex: l,
        snapIndex: d,
        previousRealIndex: o,
        realIndex: p,
        previousIndex: s,
        activeIndex: r
    }),
    e.initialized && gi(e),
    e.emit("activeIndexChange"),
    e.emit("snapIndexChange"),
    (e.initialized || e.params.runCallbacksOnInit) && (o !== p && e.emit("realIndexChange"),
    e.emit("slideChange"))
}
function al(t, e) {
    const i = this
      , n = i.params;
    let a = t.closest(`.${n.slideClass}, swiper-slide`);
    !a && i.isElement && e && e.length > 1 && e.includes(t) && [...e.slice(e.indexOf(t) + 1, e.length)].forEach(l => {
        !a && l.matches && l.matches(`.${n.slideClass}, swiper-slide`) && (a = l)
    }
    );
    let s = !1, o;
    if (a) {
        for (let l = 0; l < i.slides.length; l += 1)
            if (i.slides[l] === a) {
                s = !0,
                o = l;
                break
            }
    }
    if (a && s)
        i.clickedSlide = a,
        i.virtual && i.params.virtual.enabled ? i.clickedIndex = parseInt(a.getAttribute("data-swiper-slide-index"), 10) : i.clickedIndex = o;
    else {
        i.clickedSlide = void 0,
        i.clickedIndex = void 0;
        return
    }
    n.slideToClickedSlide && i.clickedIndex !== void 0 && i.clickedIndex !== i.activeIndex && i.slideToClickedSlide()
}
var rl = {
    updateSize: Yo,
    updateSlides: Ko,
    updateAutoHeight: Qo,
    updateSlidesOffset: Jo,
    updateSlidesProgress: el,
    updateProgress: tl,
    updateSlidesClasses: il,
    updateActiveIndex: sl,
    updateClickedSlide: al
};
function ol(t) {
    t === void 0 && (t = this.isHorizontal() ? "x" : "y");
    const e = this
      , {params: i, rtlTranslate: n, translate: a, wrapperEl: s} = e;
    if (i.virtualTranslate)
        return n ? -a : a;
    if (i.cssMode)
        return a;
    let o = Bo(s, t);
    return o += e.cssOverflowAdjustment(),
    n && (o = -o),
    o || 0
}
function ll(t, e) {
    const i = this
      , {rtlTranslate: n, params: a, wrapperEl: s, progress: o} = i;
    let l = 0
      , r = 0;
    const d = 0;
    i.isHorizontal() ? l = n ? -t : t : r = t,
    a.roundLengths && (l = Math.floor(l),
    r = Math.floor(r)),
    i.previousTranslate = i.translate,
    i.translate = i.isHorizontal() ? l : r,
    a.cssMode ? s[i.isHorizontal() ? "scrollLeft" : "scrollTop"] = i.isHorizontal() ? -l : -r : a.virtualTranslate || (i.isHorizontal() ? l -= i.cssOverflowAdjustment() : r -= i.cssOverflowAdjustment(),
    s.style.transform = `translate3d(${l}px, ${r}px, ${d}px)`);
    let c;
    const u = i.maxTranslate() - i.minTranslate();
    u === 0 ? c = 0 : c = (t - i.minTranslate()) / u,
    c !== o && i.updateProgress(t),
    i.emit("setTranslate", i.translate, e)
}
function dl() {
    return -this.snapGrid[0]
}
function cl() {
    return -this.snapGrid[this.snapGrid.length - 1]
}
function ul(t, e, i, n, a) {
    t === void 0 && (t = 0),
    e === void 0 && (e = this.params.speed),
    i === void 0 && (i = !0),
    n === void 0 && (n = !0);
    const s = this
      , {params: o, wrapperEl: l} = s;
    if (s.animating && o.preventInteractionOnTransition)
        return !1;
    const r = s.minTranslate()
      , d = s.maxTranslate();
    let c;
    if (n && t > r ? c = r : n && t < d ? c = d : c = t,
    s.updateProgress(c),
    o.cssMode) {
        const u = s.isHorizontal();
        if (e === 0)
            l[u ? "scrollLeft" : "scrollTop"] = -c;
        else {
            if (!s.support.smoothScroll)
                return qn({
                    swiper: s,
                    targetPosition: -c,
                    side: u ? "left" : "top"
                }),
                !0;
            l.scrollTo({
                [u ? "left" : "top"]: -c,
                behavior: "smooth"
            })
        }
        return !0
    }
    return e === 0 ? (s.setTransition(0),
    s.setTranslate(c),
    i && (s.emit("beforeTransitionStart", e, a),
    s.emit("transitionEnd"))) : (s.setTransition(e),
    s.setTranslate(c),
    i && (s.emit("beforeTransitionStart", e, a),
    s.emit("transitionStart")),
    s.animating || (s.animating = !0,
    s.onTranslateToWrapperTransitionEnd || (s.onTranslateToWrapperTransitionEnd = function(p) {
        !s || s.destroyed || p.target === this && (s.wrapperEl.removeEventListener("transitionend", s.onTranslateToWrapperTransitionEnd),
        s.onTranslateToWrapperTransitionEnd = null,
        delete s.onTranslateToWrapperTransitionEnd,
        s.animating = !1,
        i && s.emit("transitionEnd"))
    }
    ),
    s.wrapperEl.addEventListener("transitionend", s.onTranslateToWrapperTransitionEnd))),
    !0
}
var hl = {
    getTranslate: ol,
    setTranslate: ll,
    minTranslate: dl,
    maxTranslate: cl,
    translateTo: ul
};
function pl(t, e) {
    const i = this;
    i.params.cssMode || (i.wrapperEl.style.transitionDuration = `${t}ms`,
    i.wrapperEl.style.transitionDelay = t === 0 ? "0ms" : ""),
    i.emit("setTransition", t, e)
}
function Qn(t) {
    let {swiper: e, runCallbacks: i, direction: n, step: a} = t;
    const {activeIndex: s, previousIndex: o} = e;
    let l = n;
    if (l || (s > o ? l = "next" : s < o ? l = "prev" : l = "reset"),
    e.emit(`transition${a}`),
    i && s !== o) {
        if (l === "reset") {
            e.emit(`slideResetTransition${a}`);
            return
        }
        e.emit(`slideChangeTransition${a}`),
        l === "next" ? e.emit(`slideNextTransition${a}`) : e.emit(`slidePrevTransition${a}`)
    }
}
function fl(t, e) {
    t === void 0 && (t = !0);
    const i = this
      , {params: n} = i;
    n.cssMode || (n.autoHeight && i.updateAutoHeight(),
    Qn({
        swiper: i,
        runCallbacks: t,
        direction: e,
        step: "Start"
    }))
}
function ml(t, e) {
    t === void 0 && (t = !0);
    const i = this
      , {params: n} = i;
    i.animating = !1,
    !n.cssMode && (i.setTransition(0),
    Qn({
        swiper: i,
        runCallbacks: t,
        direction: e,
        step: "End"
    }))
}
var gl = {
    setTransition: pl,
    transitionStart: fl,
    transitionEnd: ml
};
function vl(t, e, i, n, a) {
    t === void 0 && (t = 0),
    i === void 0 && (i = !0),
    typeof t == "string" && (t = parseInt(t, 10));
    const s = this;
    let o = t;
    o < 0 && (o = 0);
    const {params: l, snapGrid: r, slidesGrid: d, previousIndex: c, activeIndex: u, rtlTranslate: p, wrapperEl: m, enabled: g} = s;
    if (!g && !n && !a || s.destroyed || s.animating && l.preventInteractionOnTransition)
        return !1;
    typeof e > "u" && (e = s.params.speed);
    const w = Math.min(s.params.slidesPerGroupSkip, o);
    let b = w + Math.floor((o - w) / s.params.slidesPerGroup);
    b >= r.length && (b = r.length - 1);
    const h = -r[b];
    if (l.normalizeSlideIndex)
        for (let f = 0; f < d.length; f += 1) {
            const _ = -Math.floor(h * 100)
              , S = Math.floor(d[f] * 100)
              , I = Math.floor(d[f + 1] * 100);
            typeof d[f + 1] < "u" ? _ >= S && _ < I - (I - S) / 2 ? o = f : _ >= S && _ < I && (o = f + 1) : _ >= S && (o = f)
        }
    if (s.initialized && o !== u && (!s.allowSlideNext && (p ? h > s.translate && h > s.minTranslate() : h < s.translate && h < s.minTranslate()) || !s.allowSlidePrev && h > s.translate && h > s.maxTranslate() && (u || 0) !== o))
        return !1;
    o !== (c || 0) && i && s.emit("beforeSlideChangeStart"),
    s.updateProgress(h);
    let v;
    if (o > u ? v = "next" : o < u ? v = "prev" : v = "reset",
    p && -h === s.translate || !p && h === s.translate)
        return s.updateActiveIndex(o),
        l.autoHeight && s.updateAutoHeight(),
        s.updateSlidesClasses(),
        l.effect !== "slide" && s.setTranslate(h),
        v !== "reset" && (s.transitionStart(i, v),
        s.transitionEnd(i, v)),
        !1;
    if (l.cssMode) {
        const f = s.isHorizontal()
          , _ = p ? h : -h;
        if (e === 0) {
            const S = s.virtual && s.params.virtual.enabled;
            S && (s.wrapperEl.style.scrollSnapType = "none",
            s._immediateVirtual = !0),
            S && !s._cssModeVirtualInitialSet && s.params.initialSlide > 0 ? (s._cssModeVirtualInitialSet = !0,
            requestAnimationFrame( () => {
                m[f ? "scrollLeft" : "scrollTop"] = _
            }
            )) : m[f ? "scrollLeft" : "scrollTop"] = _,
            S && requestAnimationFrame( () => {
                s.wrapperEl.style.scrollSnapType = "",
                s._immediateVirtual = !1
            }
            )
        } else {
            if (!s.support.smoothScroll)
                return qn({
                    swiper: s,
                    targetPosition: _,
                    side: f ? "left" : "top"
                }),
                !0;
            m.scrollTo({
                [f ? "left" : "top"]: _,
                behavior: "smooth"
            })
        }
        return !0
    }
    return s.setTransition(e),
    s.setTranslate(h),
    s.updateActiveIndex(o),
    s.updateSlidesClasses(),
    s.emit("beforeTransitionStart", e, n),
    s.transitionStart(i, v),
    e === 0 ? s.transitionEnd(i, v) : s.animating || (s.animating = !0,
    s.onSlideToWrapperTransitionEnd || (s.onSlideToWrapperTransitionEnd = function(_) {
        !s || s.destroyed || _.target === this && (s.wrapperEl.removeEventListener("transitionend", s.onSlideToWrapperTransitionEnd),
        s.onSlideToWrapperTransitionEnd = null,
        delete s.onSlideToWrapperTransitionEnd,
        s.transitionEnd(i, v))
    }
    ),
    s.wrapperEl.addEventListener("transitionend", s.onSlideToWrapperTransitionEnd)),
    !0
}
function wl(t, e, i, n) {
    t === void 0 && (t = 0),
    i === void 0 && (i = !0),
    typeof t == "string" && (t = parseInt(t, 10));
    const a = this;
    if (a.destroyed)
        return;
    typeof e > "u" && (e = a.params.speed);
    const s = a.grid && a.params.grid && a.params.grid.rows > 1;
    let o = t;
    if (a.params.loop)
        if (a.virtual && a.params.virtual.enabled)
            o = o + a.virtual.slidesBefore;
        else {
            let l;
            if (s) {
                const p = o * a.params.grid.rows;
                l = a.slides.filter(m => m.getAttribute("data-swiper-slide-index") * 1 === p)[0].column
            } else
                l = a.getSlideIndexByData(o);
            const r = s ? Math.ceil(a.slides.length / a.params.grid.rows) : a.slides.length
              , {centeredSlides: d} = a.params;
            let c = a.params.slidesPerView;
            c === "auto" ? c = a.slidesPerViewDynamic() : (c = Math.ceil(parseFloat(a.params.slidesPerView, 10)),
            d && c % 2 === 0 && (c = c + 1));
            let u = r - l < c;
            if (d && (u = u || l < Math.ceil(c / 2)),
            n && d && a.params.slidesPerView !== "auto" && !s && (u = !1),
            u) {
                const p = d ? l < a.activeIndex ? "prev" : "next" : l - a.activeIndex - 1 < a.params.slidesPerView ? "next" : "prev";
                a.loopFix({
                    direction: p,
                    slideTo: !0,
                    activeSlideIndex: p === "next" ? l + 1 : l - r + 1,
                    slideRealIndex: p === "next" ? a.realIndex : void 0
                })
            }
            if (s) {
                const p = o * a.params.grid.rows;
                o = a.slides.filter(m => m.getAttribute("data-swiper-slide-index") * 1 === p)[0].column
            } else
                o = a.getSlideIndexByData(o)
        }
    return requestAnimationFrame( () => {
        a.slideTo(o, e, i, n)
    }
    ),
    a
}
function bl(t, e, i) {
    e === void 0 && (e = !0);
    const n = this
      , {enabled: a, params: s, animating: o} = n;
    if (!a || n.destroyed)
        return n;
    typeof t > "u" && (t = n.params.speed);
    let l = s.slidesPerGroup;
    s.slidesPerView === "auto" && s.slidesPerGroup === 1 && s.slidesPerGroupAuto && (l = Math.max(n.slidesPerViewDynamic("current", !0), 1));
    const r = n.activeIndex < s.slidesPerGroupSkip ? 1 : l
      , d = n.virtual && s.virtual.enabled;
    if (s.loop) {
        if (o && !d && s.loopPreventsSliding)
            return !1;
        if (n.loopFix({
            direction: "next"
        }),
        n._clientLeft = n.wrapperEl.clientLeft,
        n.activeIndex === n.slides.length - 1 && s.cssMode)
            return requestAnimationFrame( () => {
                n.slideTo(n.activeIndex + r, t, e, i)
            }
            ),
            !0
    }
    return s.rewind && n.isEnd ? n.slideTo(0, t, e, i) : n.slideTo(n.activeIndex + r, t, e, i)
}
function yl(t, e, i) {
    e === void 0 && (e = !0);
    const n = this
      , {params: a, snapGrid: s, slidesGrid: o, rtlTranslate: l, enabled: r, animating: d} = n;
    if (!r || n.destroyed)
        return n;
    typeof t > "u" && (t = n.params.speed);
    const c = n.virtual && a.virtual.enabled;
    if (a.loop) {
        if (d && !c && a.loopPreventsSliding)
            return !1;
        n.loopFix({
            direction: "prev"
        }),
        n._clientLeft = n.wrapperEl.clientLeft
    }
    const u = l ? n.translate : -n.translate;
    function p(h) {
        return h < 0 ? -Math.floor(Math.abs(h)) : Math.floor(h)
    }
    const m = p(u)
      , g = s.map(h => p(h));
    let w = s[g.indexOf(m) - 1];
    if (typeof w > "u" && a.cssMode) {
        let h;
        s.forEach( (v, f) => {
            m >= v && (h = f)
        }
        ),
        typeof h < "u" && (w = s[h > 0 ? h - 1 : h])
    }
    let b = 0;
    if (typeof w < "u" && (b = o.indexOf(w),
    b < 0 && (b = n.activeIndex - 1),
    a.slidesPerView === "auto" && a.slidesPerGroup === 1 && a.slidesPerGroupAuto && (b = b - n.slidesPerViewDynamic("previous", !0) + 1,
    b = Math.max(b, 0))),
    a.rewind && n.isBeginning) {
        const h = n.params.virtual && n.params.virtual.enabled && n.virtual ? n.virtual.slides.length - 1 : n.slides.length - 1;
        return n.slideTo(h, t, e, i)
    } else if (a.loop && n.activeIndex === 0 && a.cssMode)
        return requestAnimationFrame( () => {
            n.slideTo(b, t, e, i)
        }
        ),
        !0;
    return n.slideTo(b, t, e, i)
}
function _l(t, e, i) {
    e === void 0 && (e = !0);
    const n = this;
    if (!n.destroyed)
        return typeof t > "u" && (t = n.params.speed),
        n.slideTo(n.activeIndex, t, e, i)
}
function Sl(t, e, i, n) {
    e === void 0 && (e = !0),
    n === void 0 && (n = .5);
    const a = this;
    if (a.destroyed)
        return;
    typeof t > "u" && (t = a.params.speed);
    let s = a.activeIndex;
    const o = Math.min(a.params.slidesPerGroupSkip, s)
      , l = o + Math.floor((s - o) / a.params.slidesPerGroup)
      , r = a.rtlTranslate ? a.translate : -a.translate;
    if (r >= a.snapGrid[l]) {
        const d = a.snapGrid[l]
          , c = a.snapGrid[l + 1];
        r - d > (c - d) * n && (s += a.params.slidesPerGroup)
    } else {
        const d = a.snapGrid[l - 1]
          , c = a.snapGrid[l];
        r - d <= (c - d) * n && (s -= a.params.slidesPerGroup)
    }
    return s = Math.max(s, 0),
    s = Math.min(s, a.slidesGrid.length - 1),
    a.slideTo(s, t, e, i)
}
function xl() {
    const t = this;
    if (t.destroyed)
        return;
    const {params: e, slidesEl: i} = t
      , n = e.slidesPerView === "auto" ? t.slidesPerViewDynamic() : e.slidesPerView;
    let a = t.clickedIndex, s;
    const o = t.isElement ? "swiper-slide" : `.${e.slideClass}`;
    if (e.loop) {
        if (t.animating)
            return;
        s = parseInt(t.clickedSlide.getAttribute("data-swiper-slide-index"), 10),
        e.centeredSlides ? a < t.loopedSlides - n / 2 || a > t.slides.length - t.loopedSlides + n / 2 ? (t.loopFix(),
        a = t.getSlideIndex($e(i, `${o}[data-swiper-slide-index="${s}"]`)[0]),
        fi( () => {
            t.slideTo(a)
        }
        )) : t.slideTo(a) : a > t.slides.length - n ? (t.loopFix(),
        a = t.getSlideIndex($e(i, `${o}[data-swiper-slide-index="${s}"]`)[0]),
        fi( () => {
            t.slideTo(a)
        }
        )) : t.slideTo(a)
    } else
        t.slideTo(a)
}
var Tl = {
    slideTo: vl,
    slideToLoop: wl,
    slideNext: bl,
    slidePrev: yl,
    slideReset: _l,
    slideToClosest: Sl,
    slideToClickedSlide: xl
};
function El(t) {
    const e = this
      , {params: i, slidesEl: n} = e;
    if (!i.loop || e.virtual && e.params.virtual.enabled)
        return;
    const a = () => {
        $e(n, `.${i.slideClass}, swiper-slide`).forEach( (u, p) => {
            u.setAttribute("data-swiper-slide-index", p)
        }
        )
    }
      , s = e.grid && i.grid && i.grid.rows > 1
      , o = i.slidesPerGroup * (s ? i.grid.rows : 1)
      , l = e.slides.length % o !== 0
      , r = s && e.slides.length % i.grid.rows !== 0
      , d = c => {
        for (let u = 0; u < c; u += 1) {
            const p = e.isElement ? ht("swiper-slide", [i.slideBlankClass]) : ht("div", [i.slideClass, i.slideBlankClass]);
            e.slidesEl.append(p)
        }
    }
    ;
    if (l) {
        if (i.loopAddBlankSlides) {
            const c = o - e.slides.length % o;
            d(c),
            e.recalcSlides(),
            e.updateSlides()
        } else
            Ot("Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");
        a()
    } else if (r) {
        if (i.loopAddBlankSlides) {
            const c = i.grid.rows - e.slides.length % i.grid.rows;
            d(c),
            e.recalcSlides(),
            e.updateSlides()
        } else
            Ot("Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");
        a()
    } else
        a();
    e.loopFix({
        slideRealIndex: t,
        direction: i.centeredSlides ? void 0 : "next"
    })
}
function Ml(t) {
    let {slideRealIndex: e, slideTo: i=!0, direction: n, setTranslate: a, activeSlideIndex: s, byController: o, byMousewheel: l} = t === void 0 ? {} : t;
    const r = this;
    if (!r.params.loop)
        return;
    r.emit("beforeLoopFix");
    const {slides: d, allowSlidePrev: c, allowSlideNext: u, slidesEl: p, params: m} = r
      , {centeredSlides: g} = m;
    if (r.allowSlidePrev = !0,
    r.allowSlideNext = !0,
    r.virtual && m.virtual.enabled) {
        i && (!m.centeredSlides && r.snapIndex === 0 ? r.slideTo(r.virtual.slides.length, 0, !1, !0) : m.centeredSlides && r.snapIndex < m.slidesPerView ? r.slideTo(r.virtual.slides.length + r.snapIndex, 0, !1, !0) : r.snapIndex === r.snapGrid.length - 1 && r.slideTo(r.virtual.slidesBefore, 0, !1, !0)),
        r.allowSlidePrev = c,
        r.allowSlideNext = u,
        r.emit("loopFix");
        return
    }
    let w = m.slidesPerView;
    w === "auto" ? w = r.slidesPerViewDynamic() : (w = Math.ceil(parseFloat(m.slidesPerView, 10)),
    g && w % 2 === 0 && (w = w + 1));
    const b = m.slidesPerGroupAuto ? w : m.slidesPerGroup;
    let h = b;
    h % b !== 0 && (h += b - h % b),
    h += m.loopAdditionalSlides,
    r.loopedSlides = h;
    const v = r.grid && m.grid && m.grid.rows > 1;
    d.length < w + h ? Ot("Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled and not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters") : v && m.grid.fill === "row" && Ot("Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`");
    const f = []
      , _ = [];
    let S = r.activeIndex;
    typeof s > "u" ? s = r.getSlideIndex(d.filter(E => E.classList.contains(m.slideActiveClass))[0]) : S = s;
    const I = n === "next" || !n
      , j = n === "prev" || !n;
    let P = 0
      , C = 0;
    const M = v ? Math.ceil(d.length / m.grid.rows) : d.length
      , L = (v ? d[s].column : s) + (g && typeof a > "u" ? -w / 2 + .5 : 0);
    if (L < h) {
        P = Math.max(h - L, b);
        for (let E = 0; E < h - L; E += 1) {
            const R = E - Math.floor(E / M) * M;
            if (v) {
                const V = M - R - 1;
                for (let $ = d.length - 1; $ >= 0; $ -= 1)
                    d[$].column === V && f.push($)
            } else
                f.push(M - R - 1)
        }
    } else if (L + w > M - h) {
        C = Math.max(L - (M - h * 2), b);
        for (let E = 0; E < C; E += 1) {
            const R = E - Math.floor(E / M) * M;
            v ? d.forEach( (V, $) => {
                V.column === R && _.push($)
            }
            ) : _.push(R)
        }
    }
    if (r.__preventObserver__ = !0,
    requestAnimationFrame( () => {
        r.__preventObserver__ = !1
    }
    ),
    j && f.forEach(E => {
        d[E].swiperLoopMoveDOM = !0,
        p.prepend(d[E]),
        d[E].swiperLoopMoveDOM = !1
    }
    ),
    I && _.forEach(E => {
        d[E].swiperLoopMoveDOM = !0,
        p.append(d[E]),
        d[E].swiperLoopMoveDOM = !1
    }
    ),
    r.recalcSlides(),
    m.slidesPerView === "auto" ? r.updateSlides() : v && (f.length > 0 && j || _.length > 0 && I) && r.slides.forEach( (E, R) => {
        r.grid.updateSlide(R, E, r.slides)
    }
    ),
    m.watchSlidesProgress && r.updateSlidesOffset(),
    i) {
        if (f.length > 0 && j) {
            if (typeof e > "u") {
                const E = r.slidesGrid[S]
                  , V = r.slidesGrid[S + P] - E;
                l ? r.setTranslate(r.translate - V) : (r.slideTo(S + Math.ceil(P), 0, !1, !0),
                a && (r.touchEventsData.startTranslate = r.touchEventsData.startTranslate - V,
                r.touchEventsData.currentTranslate = r.touchEventsData.currentTranslate - V))
            } else if (a) {
                const E = v ? f.length / m.grid.rows : f.length;
                r.slideTo(r.activeIndex + E, 0, !1, !0),
                r.touchEventsData.currentTranslate = r.translate
            }
        } else if (_.length > 0 && I)
            if (typeof e > "u") {
                const E = r.slidesGrid[S]
                  , V = r.slidesGrid[S - C] - E;
                l ? r.setTranslate(r.translate - V) : (r.slideTo(S - C, 0, !1, !0),
                a && (r.touchEventsData.startTranslate = r.touchEventsData.startTranslate - V,
                r.touchEventsData.currentTranslate = r.touchEventsData.currentTranslate - V))
            } else {
                const E = v ? _.length / m.grid.rows : _.length;
                r.slideTo(r.activeIndex - E, 0, !1, !0)
            }
    }
    if (r.allowSlidePrev = c,
    r.allowSlideNext = u,
    r.controller && r.controller.control && !o) {
        const E = {
            slideRealIndex: e,
            direction: n,
            setTranslate: a,
            activeSlideIndex: s,
            byController: !0
        };
        Array.isArray(r.controller.control) ? r.controller.control.forEach(R => {
            !R.destroyed && R.params.loop && R.loopFix({
                ...E,
                slideTo: R.params.slidesPerView === m.slidesPerView ? i : !1
            })
        }
        ) : r.controller.control instanceof r.constructor && r.controller.control.params.loop && r.controller.control.loopFix({
            ...E,
            slideTo: r.controller.control.params.slidesPerView === m.slidesPerView ? i : !1
        })
    }
    r.emit("loopFix")
}
function Cl() {
    const t = this
      , {params: e, slidesEl: i} = t;
    if (!e.loop || t.virtual && t.params.virtual.enabled)
        return;
    t.recalcSlides();
    const n = [];
    t.slides.forEach(a => {
        const s = typeof a.swiperSlideIndex > "u" ? a.getAttribute("data-swiper-slide-index") * 1 : a.swiperSlideIndex;
        n[s] = a
    }
    ),
    t.slides.forEach(a => {
        a.removeAttribute("data-swiper-slide-index")
    }
    ),
    n.forEach(a => {
        i.append(a)
    }
    ),
    t.recalcSlides(),
    t.slideTo(t.realIndex, 0)
}
var zl = {
    loopCreate: El,
    loopFix: Ml,
    loopDestroy: Cl
};
function Al(t) {
    const e = this;
    if (!e.params.simulateTouch || e.params.watchOverflow && e.isLocked || e.params.cssMode)
        return;
    const i = e.params.touchEventsTarget === "container" ? e.el : e.wrapperEl;
    e.isElement && (e.__preventObserver__ = !0),
    i.style.cursor = "move",
    i.style.cursor = t ? "grabbing" : "grab",
    e.isElement && requestAnimationFrame( () => {
        e.__preventObserver__ = !1
    }
    )
}
function $l() {
    const t = this;
    t.params.watchOverflow && t.isLocked || t.params.cssMode || (t.isElement && (t.__preventObserver__ = !0),
    t[t.params.touchEventsTarget === "container" ? "el" : "wrapperEl"].style.cursor = "",
    t.isElement && requestAnimationFrame( () => {
        t.__preventObserver__ = !1
    }
    ))
}
var Pl = {
    setGrabCursor: Al,
    unsetGrabCursor: $l
};
function Rl(t, e) {
    e === void 0 && (e = this);
    function i(n) {
        if (!n || n === it() || n === xe())
            return null;
        n.assignedSlot && (n = n.assignedSlot);
        const a = n.closest(t);
        return !a && !n.getRootNode ? null : a || i(n.getRootNode().host)
    }
    return i(e)
}
function on(t, e, i) {
    const n = xe()
      , {params: a} = t
      , s = a.edgeSwipeDetection
      , o = a.edgeSwipeThreshold;
    return s && (i <= o || i >= n.innerWidth - o) ? s === "prevent" ? (e.preventDefault(),
    !0) : !1 : !0
}
function Il(t) {
    const e = this
      , i = it();
    let n = t;
    n.originalEvent && (n = n.originalEvent);
    const a = e.touchEventsData;
    if (n.type === "pointerdown") {
        if (a.pointerId !== null && a.pointerId !== n.pointerId)
            return;
        a.pointerId = n.pointerId
    } else
        n.type === "touchstart" && n.targetTouches.length === 1 && (a.touchId = n.targetTouches[0].identifier);
    if (n.type === "touchstart") {
        on(e, n, n.targetTouches[0].pageX);
        return
    }
    const {params: s, touches: o, enabled: l} = e;
    if (!l || !s.simulateTouch && n.pointerType === "mouse" || e.animating && s.preventInteractionOnTransition)
        return;
    !e.animating && s.cssMode && s.loop && e.loopFix();
    let r = n.target;
    if (s.touchEventsTarget === "wrapper" && !Fo(r, e.wrapperEl) || "which"in n && n.which === 3 || "button"in n && n.button > 0 || a.isTouched && a.isMoved)
        return;
    const d = !!s.noSwipingClass && s.noSwipingClass !== ""
      , c = n.composedPath ? n.composedPath() : n.path;
    d && n.target && n.target.shadowRoot && c && (r = c[0]);
    const u = s.noSwipingSelector ? s.noSwipingSelector : `.${s.noSwipingClass}`
      , p = !!(n.target && n.target.shadowRoot);
    if (s.noSwiping && (p ? Rl(u, r) : r.closest(u))) {
        e.allowClick = !0;
        return
    }
    if (s.swipeHandler && !r.closest(s.swipeHandler))
        return;
    o.currentX = n.pageX,
    o.currentY = n.pageY;
    const m = o.currentX
      , g = o.currentY;
    if (!on(e, n, m))
        return;
    Object.assign(a, {
        isTouched: !0,
        isMoved: !1,
        allowTouchCallbacks: !0,
        isScrolling: void 0,
        startMoving: void 0
    }),
    o.startX = m,
    o.startY = g,
    a.touchStartTime = Lt(),
    e.allowClick = !0,
    e.updateSize(),
    e.swipeDirection = void 0,
    s.threshold > 0 && (a.allowThresholdMove = !1);
    let w = !0;
    r.matches(a.focusableElements) && (w = !1,
    r.nodeName === "SELECT" && (a.isTouched = !1)),
    i.activeElement && i.activeElement.matches(a.focusableElements) && i.activeElement !== r && i.activeElement.blur();
    const b = w && e.allowTouchMove && s.touchStartPreventDefault;
    (s.touchStartForcePreventDefault || b) && !r.isContentEditable && n.preventDefault(),
    s.freeMode && s.freeMode.enabled && e.freeMode && e.animating && !s.cssMode && e.freeMode.onTouchStart(),
    e.emit("touchStart", n)
}
function Ll(t) {
    const e = it()
      , i = this
      , n = i.touchEventsData
      , {params: a, touches: s, rtlTranslate: o, enabled: l} = i;
    if (!l || !a.simulateTouch && t.pointerType === "mouse")
        return;
    let r = t;
    if (r.originalEvent && (r = r.originalEvent),
    r.type === "pointermove" && (n.touchId !== null || r.pointerId !== n.pointerId))
        return;
    let d;
    if (r.type === "touchmove") {
        if (d = [...r.changedTouches].filter(I => I.identifier === n.touchId)[0],
        !d || d.identifier !== n.touchId)
            return
    } else
        d = r;
    if (!n.isTouched) {
        n.startMoving && n.isScrolling && i.emit("touchMoveOpposite", r);
        return
    }
    const c = d.pageX
      , u = d.pageY;
    if (r.preventedByNestedSwiper) {
        s.startX = c,
        s.startY = u;
        return
    }
    if (!i.allowTouchMove) {
        r.target.matches(n.focusableElements) || (i.allowClick = !1),
        n.isTouched && (Object.assign(s, {
            startX: c,
            startY: u,
            currentX: c,
            currentY: u
        }),
        n.touchStartTime = Lt());
        return
    }
    if (a.touchReleaseOnEdges && !a.loop) {
        if (i.isVertical()) {
            if (u < s.startY && i.translate <= i.maxTranslate() || u > s.startY && i.translate >= i.minTranslate()) {
                n.isTouched = !1,
                n.isMoved = !1;
                return
            }
        } else if (c < s.startX && i.translate <= i.maxTranslate() || c > s.startX && i.translate >= i.minTranslate())
            return
    }
    if (e.activeElement && r.target === e.activeElement && r.target.matches(n.focusableElements)) {
        n.isMoved = !0,
        i.allowClick = !1;
        return
    }
    n.allowTouchCallbacks && i.emit("touchMove", r),
    s.previousX = s.currentX,
    s.previousY = s.currentY,
    s.currentX = c,
    s.currentY = u;
    const p = s.currentX - s.startX
      , m = s.currentY - s.startY;
    if (i.params.threshold && Math.sqrt(p ** 2 + m ** 2) < i.params.threshold)
        return;
    if (typeof n.isScrolling > "u") {
        let I;
        i.isHorizontal() && s.currentY === s.startY || i.isVertical() && s.currentX === s.startX ? n.isScrolling = !1 : p * p + m * m >= 25 && (I = Math.atan2(Math.abs(m), Math.abs(p)) * 180 / Math.PI,
        n.isScrolling = i.isHorizontal() ? I > a.touchAngle : 90 - I > a.touchAngle)
    }
    if (n.isScrolling && i.emit("touchMoveOpposite", r),
    typeof n.startMoving > "u" && (s.currentX !== s.startX || s.currentY !== s.startY) && (n.startMoving = !0),
    n.isScrolling || r.type === "touchmove" && n.preventTouchMoveFromPointerMove) {
        n.isTouched = !1;
        return
    }
    if (!n.startMoving)
        return;
    i.allowClick = !1,
    !a.cssMode && r.cancelable && r.preventDefault(),
    a.touchMoveStopPropagation && !a.nested && r.stopPropagation();
    let g = i.isHorizontal() ? p : m
      , w = i.isHorizontal() ? s.currentX - s.previousX : s.currentY - s.previousY;
    a.oneWayMovement && (g = Math.abs(g) * (o ? 1 : -1),
    w = Math.abs(w) * (o ? 1 : -1)),
    s.diff = g,
    g *= a.touchRatio,
    o && (g = -g,
    w = -w);
    const b = i.touchesDirection;
    i.swipeDirection = g > 0 ? "prev" : "next",
    i.touchesDirection = w > 0 ? "prev" : "next";
    const h = i.params.loop && !a.cssMode
      , v = i.touchesDirection === "next" && i.allowSlideNext || i.touchesDirection === "prev" && i.allowSlidePrev;
    if (!n.isMoved) {
        if (h && v && i.loopFix({
            direction: i.swipeDirection
        }),
        n.startTranslate = i.getTranslate(),
        i.setTransition(0),
        i.animating) {
            const I = new window.CustomEvent("transitionend",{
                bubbles: !0,
                cancelable: !0,
                detail: {
                    bySwiperTouchMove: !0
                }
            });
            i.wrapperEl.dispatchEvent(I)
        }
        n.allowMomentumBounce = !1,
        a.grabCursor && (i.allowSlideNext === !0 || i.allowSlidePrev === !0) && i.setGrabCursor(!0),
        i.emit("sliderFirstMove", r)
    }
    let f;
    if (new Date().getTime(),
    n.isMoved && n.allowThresholdMove && b !== i.touchesDirection && h && v && Math.abs(g) >= 1) {
        Object.assign(s, {
            startX: c,
            startY: u,
            currentX: c,
            currentY: u,
            startTranslate: n.currentTranslate
        }),
        n.loopSwapReset = !0,
        n.startTranslate = n.currentTranslate;
        return
    }
    i.emit("sliderMove", r),
    n.isMoved = !0,
    n.currentTranslate = g + n.startTranslate;
    let _ = !0
      , S = a.resistanceRatio;
    if (a.touchReleaseOnEdges && (S = 0),
    g > 0 ? (h && v && !f && n.allowThresholdMove && n.currentTranslate > (a.centeredSlides ? i.minTranslate() - i.slidesSizesGrid[i.activeIndex + 1] : i.minTranslate()) && i.loopFix({
        direction: "prev",
        setTranslate: !0,
        activeSlideIndex: 0
    }),
    n.currentTranslate > i.minTranslate() && (_ = !1,
    a.resistance && (n.currentTranslate = i.minTranslate() - 1 + (-i.minTranslate() + n.startTranslate + g) ** S))) : g < 0 && (h && v && !f && n.allowThresholdMove && n.currentTranslate < (a.centeredSlides ? i.maxTranslate() + i.slidesSizesGrid[i.slidesSizesGrid.length - 1] : i.maxTranslate()) && i.loopFix({
        direction: "next",
        setTranslate: !0,
        activeSlideIndex: i.slides.length - (a.slidesPerView === "auto" ? i.slidesPerViewDynamic() : Math.ceil(parseFloat(a.slidesPerView, 10)))
    }),
    n.currentTranslate < i.maxTranslate() && (_ = !1,
    a.resistance && (n.currentTranslate = i.maxTranslate() + 1 - (i.maxTranslate() - n.startTranslate - g) ** S))),
    _ && (r.preventedByNestedSwiper = !0),
    !i.allowSlideNext && i.swipeDirection === "next" && n.currentTranslate < n.startTranslate && (n.currentTranslate = n.startTranslate),
    !i.allowSlidePrev && i.swipeDirection === "prev" && n.currentTranslate > n.startTranslate && (n.currentTranslate = n.startTranslate),
    !i.allowSlidePrev && !i.allowSlideNext && (n.currentTranslate = n.startTranslate),
    a.threshold > 0)
        if (Math.abs(g) > a.threshold || n.allowThresholdMove) {
            if (!n.allowThresholdMove) {
                n.allowThresholdMove = !0,
                s.startX = s.currentX,
                s.startY = s.currentY,
                n.currentTranslate = n.startTranslate,
                s.diff = i.isHorizontal() ? s.currentX - s.startX : s.currentY - s.startY;
                return
            }
        } else {
            n.currentTranslate = n.startTranslate;
            return
        }
    !a.followFinger || a.cssMode || ((a.freeMode && a.freeMode.enabled && i.freeMode || a.watchSlidesProgress) && (i.updateActiveIndex(),
    i.updateSlidesClasses()),
    a.freeMode && a.freeMode.enabled && i.freeMode && i.freeMode.onTouchMove(),
    i.updateProgress(n.currentTranslate),
    i.setTranslate(n.currentTranslate))
}
function Ol(t) {
    const e = this
      , i = e.touchEventsData;
    let n = t;
    n.originalEvent && (n = n.originalEvent);
    let a;
    if (n.type === "touchend" || n.type === "touchcancel") {
        if (a = [...n.changedTouches].filter(S => S.identifier === i.touchId)[0],
        !a || a.identifier !== i.touchId)
            return
    } else {
        if (i.touchId !== null || n.pointerId !== i.pointerId)
            return;
        a = n
    }
    if (["pointercancel", "pointerout", "pointerleave", "contextmenu"].includes(n.type) && !(["pointercancel", "contextmenu"].includes(n.type) && (e.browser.isSafari || e.browser.isWebView)))
        return;
    i.pointerId = null,
    i.touchId = null;
    const {params: o, touches: l, rtlTranslate: r, slidesGrid: d, enabled: c} = e;
    if (!c || !o.simulateTouch && n.pointerType === "mouse")
        return;
    if (i.allowTouchCallbacks && e.emit("touchEnd", n),
    i.allowTouchCallbacks = !1,
    !i.isTouched) {
        i.isMoved && o.grabCursor && e.setGrabCursor(!1),
        i.isMoved = !1,
        i.startMoving = !1;
        return
    }
    o.grabCursor && i.isMoved && i.isTouched && (e.allowSlideNext === !0 || e.allowSlidePrev === !0) && e.setGrabCursor(!1);
    const u = Lt()
      , p = u - i.touchStartTime;
    if (e.allowClick) {
        const S = n.path || n.composedPath && n.composedPath();
        e.updateClickedSlide(S && S[0] || n.target, S),
        e.emit("tap click", n),
        p < 300 && u - i.lastClickTime < 300 && e.emit("doubleTap doubleClick", n)
    }
    if (i.lastClickTime = Lt(),
    fi( () => {
        e.destroyed || (e.allowClick = !0)
    }
    ),
    !i.isTouched || !i.isMoved || !e.swipeDirection || l.diff === 0 && !i.loopSwapReset || i.currentTranslate === i.startTranslate && !i.loopSwapReset) {
        i.isTouched = !1,
        i.isMoved = !1,
        i.startMoving = !1;
        return
    }
    i.isTouched = !1,
    i.isMoved = !1,
    i.startMoving = !1;
    let m;
    if (o.followFinger ? m = r ? e.translate : -e.translate : m = -i.currentTranslate,
    o.cssMode)
        return;
    if (o.freeMode && o.freeMode.enabled) {
        e.freeMode.onTouchEnd({
            currentPos: m
        });
        return
    }
    const g = m >= -e.maxTranslate() && !e.params.loop;
    let w = 0
      , b = e.slidesSizesGrid[0];
    for (let S = 0; S < d.length; S += S < o.slidesPerGroupSkip ? 1 : o.slidesPerGroup) {
        const I = S < o.slidesPerGroupSkip - 1 ? 1 : o.slidesPerGroup;
        typeof d[S + I] < "u" ? (g || m >= d[S] && m < d[S + I]) && (w = S,
        b = d[S + I] - d[S]) : (g || m >= d[S]) && (w = S,
        b = d[d.length - 1] - d[d.length - 2])
    }
    let h = null
      , v = null;
    o.rewind && (e.isBeginning ? v = o.virtual && o.virtual.enabled && e.virtual ? e.virtual.slides.length - 1 : e.slides.length - 1 : e.isEnd && (h = 0));
    const f = (m - d[w]) / b
      , _ = w < o.slidesPerGroupSkip - 1 ? 1 : o.slidesPerGroup;
    if (p > o.longSwipesMs) {
        if (!o.longSwipes) {
            e.slideTo(e.activeIndex);
            return
        }
        e.swipeDirection === "next" && (f >= o.longSwipesRatio ? e.slideTo(o.rewind && e.isEnd ? h : w + _) : e.slideTo(w)),
        e.swipeDirection === "prev" && (f > 1 - o.longSwipesRatio ? e.slideTo(w + _) : v !== null && f < 0 && Math.abs(f) > o.longSwipesRatio ? e.slideTo(v) : e.slideTo(w))
    } else {
        if (!o.shortSwipes) {
            e.slideTo(e.activeIndex);
            return
        }
        e.navigation && (n.target === e.navigation.nextEl || n.target === e.navigation.prevEl) ? n.target === e.navigation.nextEl ? e.slideTo(w + _) : e.slideTo(w) : (e.swipeDirection === "next" && e.slideTo(h !== null ? h : w + _),
        e.swipeDirection === "prev" && e.slideTo(v !== null ? v : w))
    }
}
function ln() {
    const t = this
      , {params: e, el: i} = t;
    if (i && i.offsetWidth === 0)
        return;
    e.breakpoints && t.setBreakpoint();
    const {allowSlideNext: n, allowSlidePrev: a, snapGrid: s} = t
      , o = t.virtual && t.params.virtual.enabled;
    t.allowSlideNext = !0,
    t.allowSlidePrev = !0,
    t.updateSize(),
    t.updateSlides(),
    t.updateSlidesClasses();
    const l = o && e.loop;
    (e.slidesPerView === "auto" || e.slidesPerView > 1) && t.isEnd && !t.isBeginning && !t.params.centeredSlides && !l ? t.slideTo(t.slides.length - 1, 0, !1, !0) : t.params.loop && !o ? t.slideToLoop(t.realIndex, 0, !1, !0) : t.slideTo(t.activeIndex, 0, !1, !0),
    t.autoplay && t.autoplay.running && t.autoplay.paused && (clearTimeout(t.autoplay.resizeTimeout),
    t.autoplay.resizeTimeout = setTimeout( () => {
        t.autoplay && t.autoplay.running && t.autoplay.paused && t.autoplay.resume()
    }
    , 500)),
    t.allowSlidePrev = a,
    t.allowSlideNext = n,
    t.params.watchOverflow && s !== t.snapGrid && t.checkOverflow()
}
function Dl(t) {
    const e = this;
    e.enabled && (e.allowClick || (e.params.preventClicks && t.preventDefault(),
    e.params.preventClicksPropagation && e.animating && (t.stopPropagation(),
    t.stopImmediatePropagation())))
}
function kl() {
    const t = this
      , {wrapperEl: e, rtlTranslate: i, enabled: n} = t;
    if (!n)
        return;
    t.previousTranslate = t.translate,
    t.isHorizontal() ? t.translate = -e.scrollLeft : t.translate = -e.scrollTop,
    t.translate === 0 && (t.translate = 0),
    t.updateActiveIndex(),
    t.updateSlidesClasses();
    let a;
    const s = t.maxTranslate() - t.minTranslate();
    s === 0 ? a = 0 : a = (t.translate - t.minTranslate()) / s,
    a !== t.progress && t.updateProgress(i ? -t.translate : t.translate),
    t.emit("setTranslate", t.translate, !1)
}
function Bl(t) {
    const e = this;
    $t(e, t.target),
    !(e.params.cssMode || e.params.slidesPerView !== "auto" && !e.params.autoHeight) && e.update()
}
function Vl() {
    const t = this;
    t.documentTouchHandlerProceeded || (t.documentTouchHandlerProceeded = !0,
    t.params.touchReleaseOnEdges && (t.el.style.touchAction = "auto"))
}
const Jn = (t, e) => {
    const i = it()
      , {params: n, el: a, wrapperEl: s, device: o} = t
      , l = !!n.nested
      , r = e === "on" ? "addEventListener" : "removeEventListener"
      , d = e;
    !a || typeof a == "string" || (i[r]("touchstart", t.onDocumentTouchStart, {
        passive: !1,
        capture: l
    }),
    a[r]("touchstart", t.onTouchStart, {
        passive: !1
    }),
    a[r]("pointerdown", t.onTouchStart, {
        passive: !1
    }),
    i[r]("touchmove", t.onTouchMove, {
        passive: !1,
        capture: l
    }),
    i[r]("pointermove", t.onTouchMove, {
        passive: !1,
        capture: l
    }),
    i[r]("touchend", t.onTouchEnd, {
        passive: !0
    }),
    i[r]("pointerup", t.onTouchEnd, {
        passive: !0
    }),
    i[r]("pointercancel", t.onTouchEnd, {
        passive: !0
    }),
    i[r]("touchcancel", t.onTouchEnd, {
        passive: !0
    }),
    i[r]("pointerout", t.onTouchEnd, {
        passive: !0
    }),
    i[r]("pointerleave", t.onTouchEnd, {
        passive: !0
    }),
    i[r]("contextmenu", t.onTouchEnd, {
        passive: !0
    }),
    (n.preventClicks || n.preventClicksPropagation) && a[r]("click", t.onClick, !0),
    n.cssMode && s[r]("scroll", t.onScroll),
    n.updateOnWindowResize ? t[d](o.ios || o.android ? "resize orientationchange observerUpdate" : "resize observerUpdate", ln, !0) : t[d]("observerUpdate", ln, !0),
    a[r]("load", t.onLoad, {
        capture: !0
    }))
}
;
function Fl() {
    const t = this
      , {params: e} = t;
    t.onTouchStart = Il.bind(t),
    t.onTouchMove = Ll.bind(t),
    t.onTouchEnd = Ol.bind(t),
    t.onDocumentTouchStart = Vl.bind(t),
    e.cssMode && (t.onScroll = kl.bind(t)),
    t.onClick = Dl.bind(t),
    t.onLoad = Bl.bind(t),
    Jn(t, "on")
}
function Wl() {
    Jn(this, "off")
}
var Hl = {
    attachEvents: Fl,
    detachEvents: Wl
};
const dn = (t, e) => t.grid && e.grid && e.grid.rows > 1;
function Gl() {
    const t = this
      , {realIndex: e, initialized: i, params: n, el: a} = t
      , s = n.breakpoints;
    if (!s || s && Object.keys(s).length === 0)
        return;
    const o = t.getBreakpoint(s, t.params.breakpointsBase, t.el);
    if (!o || t.currentBreakpoint === o)
        return;
    const r = (o in s ? s[o] : void 0) || t.originalParams
      , d = dn(t, n)
      , c = dn(t, r)
      , u = t.params.grabCursor
      , p = r.grabCursor
      , m = n.enabled;
    d && !c ? (a.classList.remove(`${n.containerModifierClass}grid`, `${n.containerModifierClass}grid-column`),
    t.emitContainerClasses()) : !d && c && (a.classList.add(`${n.containerModifierClass}grid`),
    (r.grid.fill && r.grid.fill === "column" || !r.grid.fill && n.grid.fill === "column") && a.classList.add(`${n.containerModifierClass}grid-column`),
    t.emitContainerClasses()),
    u && !p ? t.unsetGrabCursor() : !u && p && t.setGrabCursor(),
    ["navigation", "pagination", "scrollbar"].forEach(f => {
        if (typeof r[f] > "u")
            return;
        const _ = n[f] && n[f].enabled
          , S = r[f] && r[f].enabled;
        _ && !S && t[f].disable(),
        !_ && S && t[f].enable()
    }
    );
    const g = r.direction && r.direction !== n.direction
      , w = n.loop && (r.slidesPerView !== n.slidesPerView || g)
      , b = n.loop;
    g && i && t.changeDirection(),
    _e(t.params, r);
    const h = t.params.enabled
      , v = t.params.loop;
    Object.assign(t, {
        allowTouchMove: t.params.allowTouchMove,
        allowSlideNext: t.params.allowSlideNext,
        allowSlidePrev: t.params.allowSlidePrev
    }),
    m && !h ? t.disable() : !m && h && t.enable(),
    t.currentBreakpoint = o,
    t.emit("_beforeBreakpoint", r),
    i && (w ? (t.loopDestroy(),
    t.loopCreate(e),
    t.updateSlides()) : !b && v ? (t.loopCreate(e),
    t.updateSlides()) : b && !v && t.loopDestroy()),
    t.emit("breakpoint", r)
}
function jl(t, e, i) {
    if (e === void 0 && (e = "window"),
    !t || e === "container" && !i)
        return;
    let n = !1;
    const a = xe()
      , s = e === "window" ? a.innerHeight : i.clientHeight
      , o = Object.keys(t).map(l => {
        if (typeof l == "string" && l.indexOf("@") === 0) {
            const r = parseFloat(l.substr(1));
            return {
                value: s * r,
                point: l
            }
        }
        return {
            value: l,
            point: l
        }
    }
    );
    o.sort( (l, r) => parseInt(l.value, 10) - parseInt(r.value, 10));
    for (let l = 0; l < o.length; l += 1) {
        const {point: r, value: d} = o[l];
        e === "window" ? a.matchMedia(`(min-width: ${d}px)`).matches && (n = r) : d <= i.clientWidth && (n = r)
    }
    return n || "max"
}
var Nl = {
    setBreakpoint: Gl,
    getBreakpoint: jl
};
function Ul(t, e) {
    const i = [];
    return t.forEach(n => {
        typeof n == "object" ? Object.keys(n).forEach(a => {
            n[a] && i.push(e + a)
        }
        ) : typeof n == "string" && i.push(e + n)
    }
    ),
    i
}
function Zl() {
    const t = this
      , {classNames: e, params: i, rtl: n, el: a, device: s} = t
      , o = Ul(["initialized", i.direction, {
        "free-mode": t.params.freeMode && i.freeMode.enabled
    }, {
        autoheight: i.autoHeight
    }, {
        rtl: n
    }, {
        grid: i.grid && i.grid.rows > 1
    }, {
        "grid-column": i.grid && i.grid.rows > 1 && i.grid.fill === "column"
    }, {
        android: s.android
    }, {
        ios: s.ios
    }, {
        "css-mode": i.cssMode
    }, {
        centered: i.cssMode && i.centeredSlides
    }, {
        "watch-progress": i.watchSlidesProgress
    }], i.containerModifierClass);
    e.push(...o),
    a.classList.add(...e),
    t.emitContainerClasses()
}
function ql() {
    const t = this
      , {el: e, classNames: i} = t;
    !e || typeof e == "string" || (e.classList.remove(...i),
    t.emitContainerClasses())
}
var Xl = {
    addClasses: Zl,
    removeClasses: ql
};
function Yl() {
    const t = this
      , {isLocked: e, params: i} = t
      , {slidesOffsetBefore: n} = i;
    if (n) {
        const a = t.slides.length - 1
          , s = t.slidesGrid[a] + t.slidesSizesGrid[a] + n * 2;
        t.isLocked = t.size > s
    } else
        t.isLocked = t.snapGrid.length === 1;
    i.allowSlideNext === !0 && (t.allowSlideNext = !t.isLocked),
    i.allowSlidePrev === !0 && (t.allowSlidePrev = !t.isLocked),
    e && e !== t.isLocked && (t.isEnd = !1),
    e !== t.isLocked && t.emit(t.isLocked ? "lock" : "unlock")
}
var Kl = {
    checkOverflow: Yl
}
  , vi = {
    init: !0,
    direction: "horizontal",
    oneWayMovement: !1,
    swiperElementNodeName: "SWIPER-CONTAINER",
    touchEventsTarget: "wrapper",
    initialSlide: 0,
    speed: 300,
    cssMode: !1,
    updateOnWindowResize: !0,
    resizeObserver: !0,
    nested: !1,
    createElements: !1,
    eventsPrefix: "swiper",
    enabled: !0,
    focusableElements: "input, select, option, textarea, button, video, label",
    width: null,
    height: null,
    preventInteractionOnTransition: !1,
    userAgent: null,
    url: null,
    edgeSwipeDetection: !1,
    edgeSwipeThreshold: 20,
    autoHeight: !1,
    setWrapperSize: !1,
    virtualTranslate: !1,
    effect: "slide",
    breakpoints: void 0,
    breakpointsBase: "window",
    spaceBetween: 0,
    slidesPerView: 1,
    slidesPerGroup: 1,
    slidesPerGroupSkip: 0,
    slidesPerGroupAuto: !1,
    centeredSlides: !1,
    centeredSlidesBounds: !1,
    slidesOffsetBefore: 0,
    slidesOffsetAfter: 0,
    normalizeSlideIndex: !0,
    centerInsufficientSlides: !1,
    watchOverflow: !0,
    roundLengths: !1,
    touchRatio: 1,
    touchAngle: 45,
    simulateTouch: !0,
    shortSwipes: !0,
    longSwipes: !0,
    longSwipesRatio: .5,
    longSwipesMs: 300,
    followFinger: !0,
    allowTouchMove: !0,
    threshold: 5,
    touchMoveStopPropagation: !1,
    touchStartPreventDefault: !0,
    touchStartForcePreventDefault: !1,
    touchReleaseOnEdges: !1,
    uniqueNavElements: !0,
    resistance: !0,
    resistanceRatio: .85,
    watchSlidesProgress: !1,
    grabCursor: !1,
    preventClicks: !0,
    preventClicksPropagation: !0,
    slideToClickedSlide: !1,
    loop: !1,
    loopAddBlankSlides: !0,
    loopAdditionalSlides: 0,
    loopPreventsSliding: !0,
    rewind: !1,
    allowSlidePrev: !0,
    allowSlideNext: !0,
    swipeHandler: null,
    noSwiping: !0,
    noSwipingClass: "swiper-no-swiping",
    noSwipingSelector: null,
    passiveListeners: !0,
    maxBackfaceHiddenSlides: 10,
    containerModifierClass: "swiper-",
    slideClass: "swiper-slide",
    slideBlankClass: "swiper-slide-blank",
    slideActiveClass: "swiper-slide-active",
    slideVisibleClass: "swiper-slide-visible",
    slideFullyVisibleClass: "swiper-slide-fully-visible",
    slideNextClass: "swiper-slide-next",
    slidePrevClass: "swiper-slide-prev",
    wrapperClass: "swiper-wrapper",
    lazyPreloaderClass: "swiper-lazy-preloader",
    lazyPreloadPrevNext: 0,
    runCallbacksOnInit: !0,
    _emitClasses: !1
};
function Ql(t, e) {
    return function(n) {
        n === void 0 && (n = {});
        const a = Object.keys(n)[0]
          , s = n[a];
        if (typeof s != "object" || s === null) {
            _e(e, n);
            return
        }
        if (t[a] === !0 && (t[a] = {
            enabled: !0
        }),
        a === "navigation" && t[a] && t[a].enabled && !t[a].prevEl && !t[a].nextEl && (t[a].auto = !0),
        ["pagination", "scrollbar"].indexOf(a) >= 0 && t[a] && t[a].enabled && !t[a].el && (t[a].auto = !0),
        !(a in t && "enabled"in s)) {
            _e(e, n);
            return
        }
        typeof t[a] == "object" && !("enabled"in t[a]) && (t[a].enabled = !0),
        t[a] || (t[a] = {
            enabled: !1
        }),
        _e(e, n)
    }
}
const si = {
    eventsEmitter: Xo,
    update: rl,
    translate: hl,
    transition: gl,
    slide: Tl,
    loop: zl,
    grabCursor: Pl,
    events: Hl,
    breakpoints: Nl,
    checkOverflow: Kl,
    classes: Xl
}
  , ai = {};
let Pi = class We {
    constructor() {
        let e, i;
        for (var n = arguments.length, a = new Array(n), s = 0; s < n; s++)
            a[s] = arguments[s];
        a.length === 1 && a[0].constructor && Object.prototype.toString.call(a[0]).slice(8, -1) === "Object" ? i = a[0] : [e,i] = a,
        i || (i = {}),
        i = _e({}, i),
        e && !i.el && (i.el = e);
        const o = it();
        if (i.el && typeof i.el == "string" && o.querySelectorAll(i.el).length > 1) {
            const c = [];
            return o.querySelectorAll(i.el).forEach(u => {
                const p = _e({}, i, {
                    el: u
                });
                c.push(new We(p))
            }
            ),
            c
        }
        const l = this;
        l.__swiper__ = !0,
        l.support = Yn(),
        l.device = Kn({
            userAgent: i.userAgent
        }),
        l.browser = Uo(),
        l.eventsListeners = {},
        l.eventsAnyListeners = [],
        l.modules = [...l.__modules__],
        i.modules && Array.isArray(i.modules) && l.modules.push(...i.modules);
        const r = {};
        l.modules.forEach(c => {
            c({
                params: i,
                swiper: l,
                extendParams: Ql(i, r),
                on: l.on.bind(l),
                once: l.once.bind(l),
                off: l.off.bind(l),
                emit: l.emit.bind(l)
            })
        }
        );
        const d = _e({}, vi, r);
        return l.params = _e({}, d, ai, i),
        l.originalParams = _e({}, l.params),
        l.passedParams = _e({}, i),
        l.params && l.params.on && Object.keys(l.params.on).forEach(c => {
            l.on(c, l.params.on[c])
        }
        ),
        l.params && l.params.onAny && l.onAny(l.params.onAny),
        Object.assign(l, {
            enabled: l.params.enabled,
            el: e,
            classNames: [],
            slides: [],
            slidesGrid: [],
            snapGrid: [],
            slidesSizesGrid: [],
            isHorizontal() {
                return l.params.direction === "horizontal"
            },
            isVertical() {
                return l.params.direction === "vertical"
            },
            activeIndex: 0,
            realIndex: 0,
            isBeginning: !0,
            isEnd: !1,
            translate: 0,
            previousTranslate: 0,
            progress: 0,
            velocity: 0,
            animating: !1,
            cssOverflowAdjustment() {
                return Math.trunc(this.translate / 2 ** 23) * 2 ** 23
            },
            allowSlideNext: l.params.allowSlideNext,
            allowSlidePrev: l.params.allowSlidePrev,
            touchEventsData: {
                isTouched: void 0,
                isMoved: void 0,
                allowTouchCallbacks: void 0,
                touchStartTime: void 0,
                isScrolling: void 0,
                currentTranslate: void 0,
                startTranslate: void 0,
                allowThresholdMove: void 0,
                focusableElements: l.params.focusableElements,
                lastClickTime: 0,
                clickTimeout: void 0,
                velocities: [],
                allowMomentumBounce: void 0,
                startMoving: void 0,
                pointerId: null,
                touchId: null
            },
            allowClick: !0,
            allowTouchMove: l.params.allowTouchMove,
            touches: {
                startX: 0,
                startY: 0,
                currentX: 0,
                currentY: 0,
                diff: 0
            },
            imagesToLoad: [],
            imagesLoaded: 0
        }),
        l.emit("_swiper"),
        l.params.init && l.init(),
        l
    }
    getDirectionLabel(e) {
        return this.isHorizontal() ? e : {
            width: "height",
            "margin-top": "margin-left",
            "margin-bottom ": "margin-right",
            "margin-left": "margin-top",
            "margin-right": "margin-bottom",
            "padding-left": "padding-top",
            "padding-right": "padding-bottom",
            marginRight: "marginBottom"
        }[e]
    }
    getSlideIndex(e) {
        const {slidesEl: i, params: n} = this
          , a = $e(i, `.${n.slideClass}, swiper-slide`)
          , s = Dt(a[0]);
        return Dt(e) - s
    }
    getSlideIndexByData(e) {
        return this.getSlideIndex(this.slides.filter(i => i.getAttribute("data-swiper-slide-index") * 1 === e)[0])
    }
    recalcSlides() {
        const e = this
          , {slidesEl: i, params: n} = e;
        e.slides = $e(i, `.${n.slideClass}, swiper-slide`)
    }
    enable() {
        const e = this;
        e.enabled || (e.enabled = !0,
        e.params.grabCursor && e.setGrabCursor(),
        e.emit("enable"))
    }
    disable() {
        const e = this;
        e.enabled && (e.enabled = !1,
        e.params.grabCursor && e.unsetGrabCursor(),
        e.emit("disable"))
    }
    setProgress(e, i) {
        const n = this;
        e = Math.min(Math.max(e, 0), 1);
        const a = n.minTranslate()
          , o = (n.maxTranslate() - a) * e + a;
        n.translateTo(o, typeof i > "u" ? 0 : i),
        n.updateActiveIndex(),
        n.updateSlidesClasses()
    }
    emitContainerClasses() {
        const e = this;
        if (!e.params._emitClasses || !e.el)
            return;
        const i = e.el.className.split(" ").filter(n => n.indexOf("swiper") === 0 || n.indexOf(e.params.containerModifierClass) === 0);
        e.emit("_containerClasses", i.join(" "))
    }
    getSlideClasses(e) {
        const i = this;
        return i.destroyed ? "" : e.className.split(" ").filter(n => n.indexOf("swiper-slide") === 0 || n.indexOf(i.params.slideClass) === 0).join(" ")
    }
    emitSlidesClasses() {
        const e = this;
        if (!e.params._emitClasses || !e.el)
            return;
        const i = [];
        e.slides.forEach(n => {
            const a = e.getSlideClasses(n);
            i.push({
                slideEl: n,
                classNames: a
            }),
            e.emit("_slideClass", n, a)
        }
        ),
        e.emit("_slideClasses", i)
    }
    slidesPerViewDynamic(e, i) {
        e === void 0 && (e = "current"),
        i === void 0 && (i = !1);
        const n = this
          , {params: a, slides: s, slidesGrid: o, slidesSizesGrid: l, size: r, activeIndex: d} = n;
        let c = 1;
        if (typeof a.slidesPerView == "number")
            return a.slidesPerView;
        if (a.centeredSlides) {
            let u = s[d] ? Math.ceil(s[d].swiperSlideSize) : 0, p;
            for (let m = d + 1; m < s.length; m += 1)
                s[m] && !p && (u += Math.ceil(s[m].swiperSlideSize),
                c += 1,
                u > r && (p = !0));
            for (let m = d - 1; m >= 0; m -= 1)
                s[m] && !p && (u += s[m].swiperSlideSize,
                c += 1,
                u > r && (p = !0))
        } else if (e === "current")
            for (let u = d + 1; u < s.length; u += 1)
                (i ? o[u] + l[u] - o[d] < r : o[u] - o[d] < r) && (c += 1);
        else
            for (let u = d - 1; u >= 0; u -= 1)
                o[d] - o[u] < r && (c += 1);
        return c
    }
    update() {
        const e = this;
        if (!e || e.destroyed)
            return;
        const {snapGrid: i, params: n} = e;
        n.breakpoints && e.setBreakpoint(),
        [...e.el.querySelectorAll('[loading="lazy"]')].forEach(o => {
            o.complete && $t(e, o)
        }
        ),
        e.updateSize(),
        e.updateSlides(),
        e.updateProgress(),
        e.updateSlidesClasses();
        function a() {
            const o = e.rtlTranslate ? e.translate * -1 : e.translate
              , l = Math.min(Math.max(o, e.maxTranslate()), e.minTranslate());
            e.setTranslate(l),
            e.updateActiveIndex(),
            e.updateSlidesClasses()
        }
        let s;
        if (n.freeMode && n.freeMode.enabled && !n.cssMode)
            a(),
            n.autoHeight && e.updateAutoHeight();
        else {
            if ((n.slidesPerView === "auto" || n.slidesPerView > 1) && e.isEnd && !n.centeredSlides) {
                const o = e.virtual && n.virtual.enabled ? e.virtual.slides : e.slides;
                s = e.slideTo(o.length - 1, 0, !1, !0)
            } else
                s = e.slideTo(e.activeIndex, 0, !1, !0);
            s || a()
        }
        n.watchOverflow && i !== e.snapGrid && e.checkOverflow(),
        e.emit("update")
    }
    changeDirection(e, i) {
        i === void 0 && (i = !0);
        const n = this
          , a = n.params.direction;
        return e || (e = a === "horizontal" ? "vertical" : "horizontal"),
        e === a || e !== "horizontal" && e !== "vertical" || (n.el.classList.remove(`${n.params.containerModifierClass}${a}`),
        n.el.classList.add(`${n.params.containerModifierClass}${e}`),
        n.emitContainerClasses(),
        n.params.direction = e,
        n.slides.forEach(s => {
            e === "vertical" ? s.style.width = "" : s.style.height = ""
        }
        ),
        n.emit("changeDirection"),
        i && n.update()),
        n
    }
    changeLanguageDirection(e) {
        const i = this;
        i.rtl && e === "rtl" || !i.rtl && e === "ltr" || (i.rtl = e === "rtl",
        i.rtlTranslate = i.params.direction === "horizontal" && i.rtl,
        i.rtl ? (i.el.classList.add(`${i.params.containerModifierClass}rtl`),
        i.el.dir = "rtl") : (i.el.classList.remove(`${i.params.containerModifierClass}rtl`),
        i.el.dir = "ltr"),
        i.update())
    }
    mount(e) {
        const i = this;
        if (i.mounted)
            return !0;
        let n = e || i.params.el;
        if (typeof n == "string" && (n = document.querySelector(n)),
        !n)
            return !1;
        n.swiper = i,
        n.parentNode && n.parentNode.host && n.parentNode.host.nodeName === i.params.swiperElementNodeName.toUpperCase() && (i.isElement = !0);
        const a = () => `.${(i.params.wrapperClass || "").trim().split(" ").join(".")}`;
        let o = ( () => n && n.shadowRoot && n.shadowRoot.querySelector ? n.shadowRoot.querySelector(a()) : $e(n, a())[0])();
        return !o && i.params.createElements && (o = ht("div", i.params.wrapperClass),
        n.append(o),
        $e(n, `.${i.params.slideClass}`).forEach(l => {
            o.append(l)
        }
        )),
        Object.assign(i, {
            el: n,
            wrapperEl: o,
            slidesEl: i.isElement && !n.parentNode.host.slideSlots ? n.parentNode.host : o,
            hostEl: i.isElement ? n.parentNode.host : n,
            mounted: !0,
            rtl: n.dir.toLowerCase() === "rtl" || qe(n, "direction") === "rtl",
            rtlTranslate: i.params.direction === "horizontal" && (n.dir.toLowerCase() === "rtl" || qe(n, "direction") === "rtl"),
            wrongRTL: qe(o, "display") === "-webkit-box"
        }),
        !0
    }
    init(e) {
        const i = this;
        if (i.initialized || i.mount(e) === !1)
            return i;
        i.emit("beforeInit"),
        i.params.breakpoints && i.setBreakpoint(),
        i.addClasses(),
        i.updateSize(),
        i.updateSlides(),
        i.params.watchOverflow && i.checkOverflow(),
        i.params.grabCursor && i.enabled && i.setGrabCursor(),
        i.params.loop && i.virtual && i.params.virtual.enabled ? i.slideTo(i.params.initialSlide + i.virtual.slidesBefore, 0, i.params.runCallbacksOnInit, !1, !0) : i.slideTo(i.params.initialSlide, 0, i.params.runCallbacksOnInit, !1, !0),
        i.params.loop && i.loopCreate(),
        i.attachEvents();
        const a = [...i.el.querySelectorAll('[loading="lazy"]')];
        return i.isElement && a.push(...i.hostEl.querySelectorAll('[loading="lazy"]')),
        a.forEach(s => {
            s.complete ? $t(i, s) : s.addEventListener("load", o => {
                $t(i, o.target)
            }
            )
        }
        ),
        gi(i),
        i.initialized = !0,
        gi(i),
        i.emit("init"),
        i.emit("afterInit"),
        i
    }
    destroy(e, i) {
        e === void 0 && (e = !0),
        i === void 0 && (i = !0);
        const n = this
          , {params: a, el: s, wrapperEl: o, slides: l} = n;
        return typeof n.params > "u" || n.destroyed || (n.emit("beforeDestroy"),
        n.initialized = !1,
        n.detachEvents(),
        a.loop && n.loopDestroy(),
        i && (n.removeClasses(),
        s && typeof s != "string" && s.removeAttribute("style"),
        o && o.removeAttribute("style"),
        l && l.length && l.forEach(r => {
            r.classList.remove(a.slideVisibleClass, a.slideFullyVisibleClass, a.slideActiveClass, a.slideNextClass, a.slidePrevClass),
            r.removeAttribute("style"),
            r.removeAttribute("data-swiper-slide-index")
        }
        )),
        n.emit("destroy"),
        Object.keys(n.eventsListeners).forEach(r => {
            n.off(r)
        }
        ),
        e !== !1 && (n.el && typeof n.el != "string" && (n.el.swiper = null),
        Do(n)),
        n.destroyed = !0),
        null
    }
    static extendDefaults(e) {
        _e(ai, e)
    }
    static get extendedDefaults() {
        return ai
    }
    static get defaults() {
        return vi
    }
    static installModule(e) {
        We.prototype.__modules__ || (We.prototype.__modules__ = []);
        const i = We.prototype.__modules__;
        typeof e == "function" && i.indexOf(e) < 0 && i.push(e)
    }
    static use(e) {
        return Array.isArray(e) ? (e.forEach(i => We.installModule(i)),
        We) : (We.installModule(e),
        We)
    }
}
;
Object.keys(si).forEach(t => {
    Object.keys(si[t]).forEach(e => {
        Pi.prototype[e] = si[t][e]
    }
    )
}
);
Pi.use([Zo, qo]);
const es = ["eventsPrefix", "injectStyles", "injectStylesUrls", "modules", "init", "_direction", "oneWayMovement", "swiperElementNodeName", "touchEventsTarget", "initialSlide", "_speed", "cssMode", "updateOnWindowResize", "resizeObserver", "nested", "focusableElements", "_enabled", "_width", "_height", "preventInteractionOnTransition", "userAgent", "url", "_edgeSwipeDetection", "_edgeSwipeThreshold", "_freeMode", "_autoHeight", "setWrapperSize", "virtualTranslate", "_effect", "breakpoints", "breakpointsBase", "_spaceBetween", "_slidesPerView", "maxBackfaceHiddenSlides", "_grid", "_slidesPerGroup", "_slidesPerGroupSkip", "_slidesPerGroupAuto", "_centeredSlides", "_centeredSlidesBounds", "_slidesOffsetBefore", "_slidesOffsetAfter", "normalizeSlideIndex", "_centerInsufficientSlides", "_watchOverflow", "roundLengths", "touchRatio", "touchAngle", "simulateTouch", "_shortSwipes", "_longSwipes", "longSwipesRatio", "longSwipesMs", "_followFinger", "allowTouchMove", "_threshold", "touchMoveStopPropagation", "touchStartPreventDefault", "touchStartForcePreventDefault", "touchReleaseOnEdges", "uniqueNavElements", "_resistance", "_resistanceRatio", "_watchSlidesProgress", "_grabCursor", "preventClicks", "preventClicksPropagation", "_slideToClickedSlide", "_loop", "loopAdditionalSlides", "loopAddBlankSlides", "loopPreventsSliding", "_rewind", "_allowSlidePrev", "_allowSlideNext", "_swipeHandler", "_noSwiping", "noSwipingClass", "noSwipingSelector", "passiveListeners", "containerModifierClass", "slideClass", "slideActiveClass", "slideVisibleClass", "slideFullyVisibleClass", "slideNextClass", "slidePrevClass", "slideBlankClass", "wrapperClass", "lazyPreloaderClass", "lazyPreloadPrevNext", "runCallbacksOnInit", "observer", "observeParents", "observeSlideChildren", "a11y", "_autoplay", "_controller", "coverflowEffect", "cubeEffect", "fadeEffect", "flipEffect", "creativeEffect", "cardsEffect", "hashNavigation", "history", "keyboard", "mousewheel", "_navigation", "_pagination", "parallax", "_scrollbar", "_thumbs", "virtual", "zoom", "control"];
function tt(t) {
    return typeof t == "object" && t !== null && t.constructor && Object.prototype.toString.call(t).slice(8, -1) === "Object" && !t.__swiper__
}
function rt(t, e) {
    const i = ["__proto__", "constructor", "prototype"];
    Object.keys(e).filter(n => i.indexOf(n) < 0).forEach(n => {
        typeof t[n] > "u" ? t[n] = e[n] : tt(e[n]) && tt(t[n]) && Object.keys(e[n]).length > 0 ? e[n].__swiper__ ? t[n] = e[n] : rt(t[n], e[n]) : t[n] = e[n]
    }
    )
}
function ts(t) {
    return t === void 0 && (t = {}),
    t.navigation && typeof t.navigation.nextEl > "u" && typeof t.navigation.prevEl > "u"
}
function is(t) {
    return t === void 0 && (t = {}),
    t.pagination && typeof t.pagination.el > "u"
}
function ns(t) {
    return t === void 0 && (t = {}),
    t.scrollbar && typeof t.scrollbar.el > "u"
}
function ss(t) {
    t === void 0 && (t = "");
    const e = t.split(" ").map(n => n.trim()).filter(n => !!n)
      , i = [];
    return e.forEach(n => {
        i.indexOf(n) < 0 && i.push(n)
    }
    ),
    i.join(" ")
}
function Jl(t) {
    return t === void 0 && (t = ""),
    t ? t.includes("swiper-wrapper") ? t : `swiper-wrapper ${t}` : "swiper-wrapper"
}
function ed(t) {
    let {swiper: e, slides: i, passedParams: n, changedParams: a, nextEl: s, prevEl: o, scrollbarEl: l, paginationEl: r} = t;
    const d = a.filter(C => C !== "children" && C !== "direction" && C !== "wrapperClass")
      , {params: c, pagination: u, navigation: p, scrollbar: m, virtual: g, thumbs: w} = e;
    let b, h, v, f, _, S, I, j;
    a.includes("thumbs") && n.thumbs && n.thumbs.swiper && c.thumbs && !c.thumbs.swiper && (b = !0),
    a.includes("controller") && n.controller && n.controller.control && c.controller && !c.controller.control && (h = !0),
    a.includes("pagination") && n.pagination && (n.pagination.el || r) && (c.pagination || c.pagination === !1) && u && !u.el && (v = !0),
    a.includes("scrollbar") && n.scrollbar && (n.scrollbar.el || l) && (c.scrollbar || c.scrollbar === !1) && m && !m.el && (f = !0),
    a.includes("navigation") && n.navigation && (n.navigation.prevEl || o) && (n.navigation.nextEl || s) && (c.navigation || c.navigation === !1) && p && !p.prevEl && !p.nextEl && (_ = !0);
    const P = C => {
        e[C] && (e[C].destroy(),
        C === "navigation" ? (e.isElement && (e[C].prevEl.remove(),
        e[C].nextEl.remove()),
        c[C].prevEl = void 0,
        c[C].nextEl = void 0,
        e[C].prevEl = void 0,
        e[C].nextEl = void 0) : (e.isElement && e[C].el.remove(),
        c[C].el = void 0,
        e[C].el = void 0))
    }
    ;
    a.includes("loop") && e.isElement && (c.loop && !n.loop ? S = !0 : !c.loop && n.loop ? I = !0 : j = !0),
    d.forEach(C => {
        if (tt(c[C]) && tt(n[C]))
            Object.assign(c[C], n[C]),
            (C === "navigation" || C === "pagination" || C === "scrollbar") && "enabled"in n[C] && !n[C].enabled && P(C);
        else {
            const M = n[C];
            (M === !0 || M === !1) && (C === "navigation" || C === "pagination" || C === "scrollbar") ? M === !1 && P(C) : c[C] = n[C]
        }
    }
    ),
    d.includes("controller") && !h && e.controller && e.controller.control && c.controller && c.controller.control && (e.controller.control = c.controller.control),
    a.includes("children") && i && g && c.virtual.enabled ? (g.slides = i,
    g.update(!0)) : a.includes("virtual") && g && c.virtual.enabled && (i && (g.slides = i),
    g.update(!0)),
    a.includes("children") && i && c.loop && (j = !0),
    b && w.init() && w.update(!0),
    h && (e.controller.control = c.controller.control),
    v && (e.isElement && (!r || typeof r == "string") && (r = document.createElement("div"),
    r.classList.add("swiper-pagination"),
    r.part.add("pagination"),
    e.el.appendChild(r)),
    r && (c.pagination.el = r),
    u.init(),
    u.render(),
    u.update()),
    f && (e.isElement && (!l || typeof l == "string") && (l = document.createElement("div"),
    l.classList.add("swiper-scrollbar"),
    l.part.add("scrollbar"),
    e.el.appendChild(l)),
    l && (c.scrollbar.el = l),
    m.init(),
    m.updateSize(),
    m.setTranslate()),
    _ && (e.isElement && ((!s || typeof s == "string") && (s = document.createElement("div"),
    s.classList.add("swiper-button-next"),
    s.innerHTML = e.hostEl.constructor.nextButtonSvg,
    s.part.add("button-next"),
    e.el.appendChild(s)),
    (!o || typeof o == "string") && (o = document.createElement("div"),
    o.classList.add("swiper-button-prev"),
    o.innerHTML = e.hostEl.constructor.prevButtonSvg,
    o.part.add("button-prev"),
    e.el.appendChild(o))),
    s && (c.navigation.nextEl = s),
    o && (c.navigation.prevEl = o),
    p.init(),
    p.update()),
    a.includes("allowSlideNext") && (e.allowSlideNext = n.allowSlideNext),
    a.includes("allowSlidePrev") && (e.allowSlidePrev = n.allowSlidePrev),
    a.includes("direction") && e.changeDirection(n.direction, !1),
    (S || j) && e.loopDestroy(),
    (I || j) && e.loopCreate(),
    e.update()
}
function cn(t, e) {
    t === void 0 && (t = {}),
    e === void 0 && (e = !0);
    const i = {
        on: {}
    }
      , n = {}
      , a = {};
    rt(i, vi),
    i._emitClasses = !0,
    i.init = !1;
    const s = {}
      , o = es.map(r => r.replace(/_/, ""))
      , l = Object.assign({}, t);
    return Object.keys(l).forEach(r => {
        typeof t[r] > "u" || (o.indexOf(r) >= 0 ? tt(t[r]) ? (i[r] = {},
        a[r] = {},
        rt(i[r], t[r]),
        rt(a[r], t[r])) : (i[r] = t[r],
        a[r] = t[r]) : r.search(/on[A-Z]/) === 0 && typeof t[r] == "function" ? e ? n[`${r[2].toLowerCase()}${r.substr(3)}`] = t[r] : i.on[`${r[2].toLowerCase()}${r.substr(3)}`] = t[r] : s[r] = t[r])
    }
    ),
    ["navigation", "pagination", "scrollbar"].forEach(r => {
        i[r] === !0 && (i[r] = {}),
        i[r] === !1 && delete i[r]
    }
    ),
    {
        params: i,
        passedParams: a,
        rest: s,
        events: n
    }
}
function td(t, e) {
    let {el: i, nextEl: n, prevEl: a, paginationEl: s, scrollbarEl: o, swiper: l} = t;
    ts(e) && n && a && (l.params.navigation.nextEl = n,
    l.originalParams.navigation.nextEl = n,
    l.params.navigation.prevEl = a,
    l.originalParams.navigation.prevEl = a),
    is(e) && s && (l.params.pagination.el = s,
    l.originalParams.pagination.el = s),
    ns(e) && o && (l.params.scrollbar.el = o,
    l.originalParams.scrollbar.el = o),
    l.init(i)
}
function id(t, e, i, n, a) {
    const s = [];
    if (!e)
        return s;
    const o = r => {
        s.indexOf(r) < 0 && s.push(r)
    }
    ;
    if (i && n) {
        const r = n.map(a)
          , d = i.map(a);
        r.join("") !== d.join("") && o("children"),
        n.length !== i.length && o("children")
    }
    return es.filter(r => r[0] === "_").map(r => r.replace(/_/, "")).forEach(r => {
        if (r in t && r in e)
            if (tt(t[r]) && tt(e[r])) {
                const d = Object.keys(t[r])
                  , c = Object.keys(e[r]);
                d.length !== c.length ? o(r) : (d.forEach(u => {
                    t[r][u] !== e[r][u] && o(r)
                }
                ),
                c.forEach(u => {
                    t[r][u] !== e[r][u] && o(r)
                }
                ))
            } else
                t[r] !== e[r] && o(r)
    }
    ),
    s
}
const nd = t => {
    !t || t.destroyed || !t.params.virtual || t.params.virtual && !t.params.virtual.enabled || (t.updateSlides(),
    t.updateProgress(),
    t.updateSlidesClasses(),
    t.parallax && t.params.parallax && t.params.parallax.enabled && t.parallax.setTranslate())
}
;
function ri(t, e, i) {
    t === void 0 && (t = {});
    const n = []
      , a = {
        "container-start": [],
        "container-end": [],
        "wrapper-start": [],
        "wrapper-end": []
    }
      , s = (o, l) => {
        Array.isArray(o) && o.forEach(r => {
            const d = typeof r.type == "symbol";
            l === "default" && (l = "container-end"),
            d && r.children ? s(r.children, l) : r.type && (r.type.name === "SwiperSlide" || r.type.name === "AsyncComponentWrapper") || r.componentOptions && r.componentOptions.tag === "SwiperSlide" ? n.push(r) : a[l] && a[l].push(r)
        }
        )
    }
    ;
    return Object.keys(t).forEach(o => {
        if (typeof t[o] != "function")
            return;
        const l = t[o]();
        s(l, o)
    }
    ),
    i.value = e.value,
    e.value = n,
    {
        slides: n,
        slots: a
    }
}
function sd(t, e, i) {
    if (!i)
        return null;
    const n = c => {
        let u = c;
        return c < 0 ? u = e.length + c : u >= e.length && (u = u - e.length),
        u
    }
      , a = t.value.isHorizontal() ? {
        [t.value.rtlTranslate ? "right" : "left"]: `${i.offset}px`
    } : {
        top: `${i.offset}px`
    }
      , {from: s, to: o} = i
      , l = t.value.params.loop ? -e.length : 0
      , r = t.value.params.loop ? e.length * 2 : e.length
      , d = [];
    for (let c = l; c < r; c += 1)
        c >= s && c <= o && d.length < e.length && d.push(e[n(c)]);
    return d.map(c => {
        if (c.props || (c.props = {}),
        c.props.style || (c.props.style = {}),
        c.props.swiperRef = t,
        c.props.style = a,
        c.type)
            return Te(c.type, {
                ...c.props
            }, c.children);
        if (c.componentOptions)
            return Te(c.componentOptions.Ctor, {
                ...c.props
            }, c.componentOptions.children)
    }
    )
}
const as = {
    name: "Swiper",
    props: {
        tag: {
            type: String,
            default: "div"
        },
        wrapperTag: {
            type: String,
            default: "div"
        },
        modules: {
            type: Array,
            default: void 0
        },
        init: {
            type: Boolean,
            default: void 0
        },
        direction: {
            type: String,
            default: void 0
        },
        oneWayMovement: {
            type: Boolean,
            default: void 0
        },
        swiperElementNodeName: {
            type: String,
            default: "SWIPER-CONTAINER"
        },
        touchEventsTarget: {
            type: String,
            default: void 0
        },
        initialSlide: {
            type: Number,
            default: void 0
        },
        speed: {
            type: Number,
            default: void 0
        },
        cssMode: {
            type: Boolean,
            default: void 0
        },
        updateOnWindowResize: {
            type: Boolean,
            default: void 0
        },
        resizeObserver: {
            type: Boolean,
            default: void 0
        },
        nested: {
            type: Boolean,
            default: void 0
        },
        focusableElements: {
            type: String,
            default: void 0
        },
        width: {
            type: Number,
            default: void 0
        },
        height: {
            type: Number,
            default: void 0
        },
        preventInteractionOnTransition: {
            type: Boolean,
            default: void 0
        },
        userAgent: {
            type: String,
            default: void 0
        },
        url: {
            type: String,
            default: void 0
        },
        edgeSwipeDetection: {
            type: [Boolean, String],
            default: void 0
        },
        edgeSwipeThreshold: {
            type: Number,
            default: void 0
        },
        autoHeight: {
            type: Boolean,
            default: void 0
        },
        setWrapperSize: {
            type: Boolean,
            default: void 0
        },
        virtualTranslate: {
            type: Boolean,
            default: void 0
        },
        effect: {
            type: String,
            default: void 0
        },
        breakpoints: {
            type: Object,
            default: void 0
        },
        breakpointsBase: {
            type: String,
            default: void 0
        },
        spaceBetween: {
            type: [Number, String],
            default: void 0
        },
        slidesPerView: {
            type: [Number, String],
            default: void 0
        },
        maxBackfaceHiddenSlides: {
            type: Number,
            default: void 0
        },
        slidesPerGroup: {
            type: Number,
            default: void 0
        },
        slidesPerGroupSkip: {
            type: Number,
            default: void 0
        },
        slidesPerGroupAuto: {
            type: Boolean,
            default: void 0
        },
        centeredSlides: {
            type: Boolean,
            default: void 0
        },
        centeredSlidesBounds: {
            type: Boolean,
            default: void 0
        },
        slidesOffsetBefore: {
            type: Number,
            default: void 0
        },
        slidesOffsetAfter: {
            type: Number,
            default: void 0
        },
        normalizeSlideIndex: {
            type: Boolean,
            default: void 0
        },
        centerInsufficientSlides: {
            type: Boolean,
            default: void 0
        },
        watchOverflow: {
            type: Boolean,
            default: void 0
        },
        roundLengths: {
            type: Boolean,
            default: void 0
        },
        touchRatio: {
            type: Number,
            default: void 0
        },
        touchAngle: {
            type: Number,
            default: void 0
        },
        simulateTouch: {
            type: Boolean,
            default: void 0
        },
        shortSwipes: {
            type: Boolean,
            default: void 0
        },
        longSwipes: {
            type: Boolean,
            default: void 0
        },
        longSwipesRatio: {
            type: Number,
            default: void 0
        },
        longSwipesMs: {
            type: Number,
            default: void 0
        },
        followFinger: {
            type: Boolean,
            default: void 0
        },
        allowTouchMove: {
            type: Boolean,
            default: void 0
        },
        threshold: {
            type: Number,
            default: void 0
        },
        touchMoveStopPropagation: {
            type: Boolean,
            default: void 0
        },
        touchStartPreventDefault: {
            type: Boolean,
            default: void 0
        },
        touchStartForcePreventDefault: {
            type: Boolean,
            default: void 0
        },
        touchReleaseOnEdges: {
            type: Boolean,
            default: void 0
        },
        uniqueNavElements: {
            type: Boolean,
            default: void 0
        },
        resistance: {
            type: Boolean,
            default: void 0
        },
        resistanceRatio: {
            type: Number,
            default: void 0
        },
        watchSlidesProgress: {
            type: Boolean,
            default: void 0
        },
        grabCursor: {
            type: Boolean,
            default: void 0
        },
        preventClicks: {
            type: Boolean,
            default: void 0
        },
        preventClicksPropagation: {
            type: Boolean,
            default: void 0
        },
        slideToClickedSlide: {
            type: Boolean,
            default: void 0
        },
        loop: {
            type: Boolean,
            default: void 0
        },
        loopedSlides: {
            type: Number,
            default: void 0
        },
        loopPreventsSliding: {
            type: Boolean,
            default: void 0
        },
        rewind: {
            type: Boolean,
            default: void 0
        },
        allowSlidePrev: {
            type: Boolean,
            default: void 0
        },
        allowSlideNext: {
            type: Boolean,
            default: void 0
        },
        swipeHandler: {
            type: Boolean,
            default: void 0
        },
        noSwiping: {
            type: Boolean,
            default: void 0
        },
        noSwipingClass: {
            type: String,
            default: void 0
        },
        noSwipingSelector: {
            type: String,
            default: void 0
        },
        passiveListeners: {
            type: Boolean,
            default: void 0
        },
        containerModifierClass: {
            type: String,
            default: void 0
        },
        slideClass: {
            type: String,
            default: void 0
        },
        slideActiveClass: {
            type: String,
            default: void 0
        },
        slideVisibleClass: {
            type: String,
            default: void 0
        },
        slideFullyVisibleClass: {
            type: String,
            default: void 0
        },
        slideBlankClass: {
            type: String,
            default: void 0
        },
        slideNextClass: {
            type: String,
            default: void 0
        },
        slidePrevClass: {
            type: String,
            default: void 0
        },
        wrapperClass: {
            type: String,
            default: void 0
        },
        lazyPreloaderClass: {
            type: String,
            default: void 0
        },
        lazyPreloadPrevNext: {
            type: Number,
            default: void 0
        },
        runCallbacksOnInit: {
            type: Boolean,
            default: void 0
        },
        observer: {
            type: Boolean,
            default: void 0
        },
        observeParents: {
            type: Boolean,
            default: void 0
        },
        observeSlideChildren: {
            type: Boolean,
            default: void 0
        },
        a11y: {
            type: [Boolean, Object],
            default: void 0
        },
        autoplay: {
            type: [Boolean, Object],
            default: void 0
        },
        controller: {
            type: Object,
            default: void 0
        },
        coverflowEffect: {
            type: Object,
            default: void 0
        },
        cubeEffect: {
            type: Object,
            default: void 0
        },
        fadeEffect: {
            type: Object,
            default: void 0
        },
        flipEffect: {
            type: Object,
            default: void 0
        },
        creativeEffect: {
            type: Object,
            default: void 0
        },
        cardsEffect: {
            type: Object,
            default: void 0
        },
        hashNavigation: {
            type: [Boolean, Object],
            default: void 0
        },
        history: {
            type: [Boolean, Object],
            default: void 0
        },
        keyboard: {
            type: [Boolean, Object],
            default: void 0
        },
        mousewheel: {
            type: [Boolean, Object],
            default: void 0
        },
        navigation: {
            type: [Boolean, Object],
            default: void 0
        },
        pagination: {
            type: [Boolean, Object],
            default: void 0
        },
        parallax: {
            type: [Boolean, Object],
            default: void 0
        },
        scrollbar: {
            type: [Boolean, Object],
            default: void 0
        },
        thumbs: {
            type: Object,
            default: void 0
        },
        virtual: {
            type: [Boolean, Object],
            default: void 0
        },
        zoom: {
            type: [Boolean, Object],
            default: void 0
        },
        grid: {
            type: [Object],
            default: void 0
        },
        freeMode: {
            type: [Boolean, Object],
            default: void 0
        },
        enabled: {
            type: Boolean,
            default: void 0
        }
    },
    emits: ["_beforeBreakpoint", "_containerClasses", "_slideClass", "_slideClasses", "_swiper", "_freeModeNoMomentumRelease", "activeIndexChange", "afterInit", "autoplay", "autoplayStart", "autoplayStop", "autoplayPause", "autoplayResume", "autoplayTimeLeft", "beforeDestroy", "beforeInit", "beforeLoopFix", "beforeResize", "beforeSlideChangeStart", "beforeTransitionStart", "breakpoint", "changeDirection", "click", "disable", "doubleTap", "doubleClick", "destroy", "enable", "fromEdge", "hashChange", "hashSet", "init", "keyPress", "lock", "loopFix", "momentumBounce", "navigationHide", "navigationShow", "navigationPrev", "navigationNext", "observerUpdate", "orientationchange", "paginationHide", "paginationRender", "paginationShow", "paginationUpdate", "progress", "reachBeginning", "reachEnd", "realIndexChange", "resize", "scroll", "scrollbarDragEnd", "scrollbarDragMove", "scrollbarDragStart", "setTransition", "setTranslate", "slidesUpdated", "slideChange", "slideChangeTransitionEnd", "slideChangeTransitionStart", "slideNextTransitionEnd", "slideNextTransitionStart", "slidePrevTransitionEnd", "slidePrevTransitionStart", "slideResetTransitionStart", "slideResetTransitionEnd", "sliderMove", "sliderFirstMove", "slidesLengthChange", "slidesGridLengthChange", "snapGridLengthChange", "snapIndexChange", "swiper", "tap", "toEdge", "touchEnd", "touchMove", "touchMoveOpposite", "touchStart", "transitionEnd", "transitionStart", "unlock", "update", "virtualUpdate", "zoomChange"],
    setup(t, e) {
        let {slots: i, emit: n} = e;
        const {tag: a, wrapperTag: s} = t
          , o = z("swiper")
          , l = z(null)
          , r = z(!1)
          , d = z(!1)
          , c = z(null)
          , u = z(null)
          , p = z(null)
          , m = {
            value: []
        }
          , g = {
            value: []
        }
          , w = z(null)
          , b = z(null)
          , h = z(null)
          , v = z(null)
          , {params: f, passedParams: _} = cn(t, !1);
        ri(i, m, g),
        p.value = _,
        g.value = m.value;
        const S = () => {
            ri(i, m, g),
            r.value = !0
        }
        ;
        f.onAny = function(P) {
            for (var C = arguments.length, M = new Array(C > 1 ? C - 1 : 0), D = 1; D < C; D++)
                M[D - 1] = arguments[D];
            n(P, ...M)
        }
        ,
        Object.assign(f.on, {
            _beforeBreakpoint: S,
            _containerClasses(P, C) {
                o.value = C
            }
        });
        const I = {
            ...f
        };
        if (delete I.wrapperClass,
        u.value = new Pi(I),
        u.value.virtual && u.value.params.virtual.enabled) {
            u.value.virtual.slides = m.value;
            const P = {
                cache: !1,
                slides: m.value,
                renderExternal: C => {
                    l.value = C
                }
                ,
                renderExternalUpdate: !1
            };
            rt(u.value.params.virtual, P),
            rt(u.value.originalParams.virtual, P)
        }
        bn( () => {
            !d.value && u.value && (u.value.emitSlidesClasses(),
            d.value = !0);
            const {passedParams: P} = cn(t, !1)
              , C = id(P, p.value, m.value, g.value, M => M.props && M.props.key);
            p.value = P,
            (C.length || r.value) && u.value && !u.value.destroyed && ed({
                swiper: u.value,
                slides: m.value,
                passedParams: P,
                changedParams: C,
                nextEl: w.value,
                prevEl: b.value,
                scrollbarEl: v.value,
                paginationEl: h.value
            }),
            r.value = !1
        }
        ),
        yn("swiper", u),
        pe(l, () => {
            Pt( () => {
                nd(u.value)
            }
            )
        }
        ),
        Ae( () => {
            c.value && (td({
                el: c.value,
                nextEl: w.value,
                prevEl: b.value,
                paginationEl: h.value,
                scrollbarEl: v.value,
                swiper: u.value
            }, f),
            n("swiper", u.value))
        }
        ),
        _n( () => {
            u.value && !u.value.destroyed && u.value.destroy(!0, !1)
        }
        );
        function j(P) {
            return f.virtual ? sd(u, P, l.value) : (P.forEach( (C, M) => {
                C.props || (C.props = {}),
                C.props.swiperRef = u,
                C.props.swiperSlideIndex = M
            }
            ),
            P)
        }
        return () => {
            const {slides: P, slots: C} = ri(i, m, g);
            return Te(a, {
                ref: c,
                class: ss(o.value)
            }, [C["container-start"], Te(s, {
                class: Jl(f.wrapperClass)
            }, [C["wrapper-start"], j(P), C["wrapper-end"]]), ts(t) && [Te("div", {
                ref: b,
                class: "swiper-button-prev"
            }), Te("div", {
                ref: w,
                class: "swiper-button-next"
            })], ns(t) && Te("div", {
                ref: v,
                class: "swiper-scrollbar"
            }), is(t) && Te("div", {
                ref: h,
                class: "swiper-pagination"
            }), C["container-end"]])
        }
    }
}
  , rs = {
    name: "SwiperSlide",
    props: {
        tag: {
            type: String,
            default: "div"
        },
        swiperRef: {
            type: Object,
            required: !1
        },
        swiperSlideIndex: {
            type: Number,
            default: void 0,
            required: !1
        },
        zoom: {
            type: Boolean,
            default: void 0,
            required: !1
        },
        lazy: {
            type: Boolean,
            default: !1,
            required: !1
        },
        virtualIndex: {
            type: [String, Number],
            default: void 0
        }
    },
    setup(t, e) {
        let {slots: i} = e
          , n = !1;
        const {swiperRef: a} = t
          , s = z(null)
          , o = z("swiper-slide")
          , l = z(!1);
        function r(u, p, m) {
            p === s.value && (o.value = m)
        }
        Ae( () => {
            !a || !a.value || (a.value.on("_slideClass", r),
            n = !0)
        }
        ),
        Es( () => {
            n || !a || !a.value || (a.value.on("_slideClass", r),
            n = !0)
        }
        ),
        bn( () => {
            !s.value || !a || !a.value || (typeof t.swiperSlideIndex < "u" && (s.value.swiperSlideIndex = t.swiperSlideIndex),
            a.value.destroyed && o.value !== "swiper-slide" && (o.value = "swiper-slide"))
        }
        ),
        _n( () => {
            !a || !a.value || a.value.off("_slideClass", r)
        }
        );
        const d = oe( () => ({
            isActive: o.value.indexOf("swiper-slide-active") >= 0,
            isVisible: o.value.indexOf("swiper-slide-visible") >= 0,
            isPrev: o.value.indexOf("swiper-slide-prev") >= 0,
            isNext: o.value.indexOf("swiper-slide-next") >= 0
        }));
        yn("swiperSlide", d);
        const c = () => {
            l.value = !0
        }
        ;
        return () => Te(t.tag, {
            class: ss(`${o.value}`),
            ref: s,
            "data-swiper-slide-index": typeof t.virtualIndex > "u" && a && a.value && a.value.params.loop ? t.swiperSlideIndex : t.virtualIndex,
            onLoadCapture: c
        }, t.zoom ? Te("div", {
            class: "swiper-zoom-container",
            "data-swiper-zoom": typeof t.zoom == "number" ? t.zoom : void 0
        }, [i.default && i.default(d.value), t.lazy && !l.value && Te("div", {
            class: "swiper-lazy-preloader"
        })]) : [i.default && i.default(d.value), t.lazy && !l.value && Te("div", {
            class: "swiper-lazy-preloader"
        })])
    }
};
function ad(t) {
    let {swiper: e, extendParams: i, on: n, emit: a} = t;
    i({
        virtual: {
            enabled: !1,
            slides: [],
            cache: !0,
            renderSlide: null,
            renderExternal: null,
            renderExternalUpdate: !0,
            addSlidesBefore: 0,
            addSlidesAfter: 0
        }
    });
    let s;
    const o = it();
    e.virtual = {
        cache: {},
        from: void 0,
        to: void 0,
        slides: [],
        offset: 0,
        slidesGrid: []
    };
    const l = o.createElement("div");
    function r(g, w) {
        const b = e.params.virtual;
        if (b.cache && e.virtual.cache[w])
            return e.virtual.cache[w];
        let h;
        return b.renderSlide ? (h = b.renderSlide.call(e, g, w),
        typeof h == "string" && (l.innerHTML = h,
        h = l.children[0])) : e.isElement ? h = ht("swiper-slide") : h = ht("div", e.params.slideClass),
        h.setAttribute("data-swiper-slide-index", w),
        b.renderSlide || (h.innerHTML = g),
        b.cache && (e.virtual.cache[w] = h),
        h
    }
    function d(g, w) {
        const {slidesPerView: b, slidesPerGroup: h, centeredSlides: v, loop: f, initialSlide: _} = e.params;
        if (w && !f && _ > 0)
            return;
        const {addSlidesBefore: S, addSlidesAfter: I} = e.params.virtual
          , {from: j, to: P, slides: C, slidesGrid: M, offset: D} = e.virtual;
        e.params.cssMode || e.updateActiveIndex();
        const L = e.activeIndex || 0;
        let E;
        e.rtlTranslate ? E = "right" : E = e.isHorizontal() ? "left" : "top";
        let R, V;
        v ? (R = Math.floor(b / 2) + h + I,
        V = Math.floor(b / 2) + h + S) : (R = b + (h - 1) + I,
        V = (f ? b : h) + S);
        let $ = L - V
          , F = L + R;
        f || ($ = Math.max($, 0),
        F = Math.min(F, C.length - 1));
        let N = (e.slidesGrid[$] || 0) - (e.slidesGrid[0] || 0);
        f && L >= V ? ($ -= V,
        v || (N += e.slidesGrid[0])) : f && L < V && ($ = -V,
        v && (N += e.slidesGrid[0])),
        Object.assign(e.virtual, {
            from: $,
            to: F,
            offset: N,
            slidesGrid: e.slidesGrid,
            slidesBefore: V,
            slidesAfter: R
        });
        function Q() {
            e.updateSlides(),
            e.updateProgress(),
            e.updateSlidesClasses(),
            a("virtualUpdate")
        }
        if (j === $ && P === F && !g) {
            e.slidesGrid !== M && N !== D && e.slides.forEach(G => {
                G.style[E] = `${N - Math.abs(e.cssOverflowAdjustment())}px`
            }
            ),
            e.updateProgress(),
            a("virtualUpdate");
            return
        }
        if (e.params.virtual.renderExternal) {
            e.params.virtual.renderExternal.call(e, {
                offset: N,
                from: $,
                to: F,
                slides: function() {
                    const ie = [];
                    for (let ve = $; ve <= F; ve += 1)
                        ie.push(C[ve]);
                    return ie
                }()
            }),
            e.params.virtual.renderExternalUpdate ? Q() : a("virtualUpdate");
            return
        }
        const ce = []
          , ge = []
          , A = G => {
            let ie = G;
            return G < 0 ? ie = C.length + G : ie >= C.length && (ie = ie - C.length),
            ie
        }
        ;
        if (g)
            e.slides.filter(G => G.matches(`.${e.params.slideClass}, swiper-slide`)).forEach(G => {
                G.remove()
            }
            );
        else
            for (let G = j; G <= P; G += 1)
                if (G < $ || G > F) {
                    const ie = A(G);
                    e.slides.filter(ve => ve.matches(`.${e.params.slideClass}[data-swiper-slide-index="${ie}"], swiper-slide[data-swiper-slide-index="${ie}"]`)).forEach(ve => {
                        ve.remove()
                    }
                    )
                }
        const U = f ? -C.length : 0
          , K = f ? C.length * 2 : C.length;
        for (let G = U; G < K; G += 1)
            if (G >= $ && G <= F) {
                const ie = A(G);
                typeof P > "u" || g ? ge.push(ie) : (G > P && ge.push(ie),
                G < j && ce.push(ie))
            }
        if (ge.forEach(G => {
            e.slidesEl.append(r(C[G], G))
        }
        ),
        f)
            for (let G = ce.length - 1; G >= 0; G -= 1) {
                const ie = ce[G];
                e.slidesEl.prepend(r(C[ie], ie))
            }
        else
            ce.sort( (G, ie) => ie - G),
            ce.forEach(G => {
                e.slidesEl.prepend(r(C[G], G))
            }
            );
        $e(e.slidesEl, ".swiper-slide, swiper-slide").forEach(G => {
            G.style[E] = `${N - Math.abs(e.cssOverflowAdjustment())}px`
        }
        ),
        Q()
    }
    function c(g) {
        if (typeof g == "object" && "length"in g)
            for (let w = 0; w < g.length; w += 1)
                g[w] && e.virtual.slides.push(g[w]);
        else
            e.virtual.slides.push(g);
        d(!0)
    }
    function u(g) {
        const w = e.activeIndex;
        let b = w + 1
          , h = 1;
        if (Array.isArray(g)) {
            for (let v = 0; v < g.length; v += 1)
                g[v] && e.virtual.slides.unshift(g[v]);
            b = w + g.length,
            h = g.length
        } else
            e.virtual.slides.unshift(g);
        if (e.params.virtual.cache) {
            const v = e.virtual.cache
              , f = {};
            Object.keys(v).forEach(_ => {
                const S = v[_]
                  , I = S.getAttribute("data-swiper-slide-index");
                I && S.setAttribute("data-swiper-slide-index", parseInt(I, 10) + h),
                f[parseInt(_, 10) + h] = S
            }
            ),
            e.virtual.cache = f
        }
        d(!0),
        e.slideTo(b, 0)
    }
    function p(g) {
        if (typeof g > "u" || g === null)
            return;
        let w = e.activeIndex;
        if (Array.isArray(g))
            for (let b = g.length - 1; b >= 0; b -= 1)
                e.params.virtual.cache && (delete e.virtual.cache[g[b]],
                Object.keys(e.virtual.cache).forEach(h => {
                    h > g && (e.virtual.cache[h - 1] = e.virtual.cache[h],
                    e.virtual.cache[h - 1].setAttribute("data-swiper-slide-index", h - 1),
                    delete e.virtual.cache[h])
                }
                )),
                e.virtual.slides.splice(g[b], 1),
                g[b] < w && (w -= 1),
                w = Math.max(w, 0);
        else
            e.params.virtual.cache && (delete e.virtual.cache[g],
            Object.keys(e.virtual.cache).forEach(b => {
                b > g && (e.virtual.cache[b - 1] = e.virtual.cache[b],
                e.virtual.cache[b - 1].setAttribute("data-swiper-slide-index", b - 1),
                delete e.virtual.cache[b])
            }
            )),
            e.virtual.slides.splice(g, 1),
            g < w && (w -= 1),
            w = Math.max(w, 0);
        d(!0),
        e.slideTo(w, 0)
    }
    function m() {
        e.virtual.slides = [],
        e.params.virtual.cache && (e.virtual.cache = {}),
        d(!0),
        e.slideTo(0, 0)
    }
    n("beforeInit", () => {
        if (!e.params.virtual.enabled)
            return;
        let g;
        if (typeof e.passedParams.virtual.slides > "u") {
            const w = [...e.slidesEl.children].filter(b => b.matches(`.${e.params.slideClass}, swiper-slide`));
            w && w.length && (e.virtual.slides = [...w],
            g = !0,
            w.forEach( (b, h) => {
                b.setAttribute("data-swiper-slide-index", h),
                e.virtual.cache[h] = b,
                b.remove()
            }
            ))
        }
        g || (e.virtual.slides = e.params.virtual.slides),
        e.classNames.push(`${e.params.containerModifierClass}virtual`),
        e.params.watchSlidesProgress = !0,
        e.originalParams.watchSlidesProgress = !0,
        d(!1, !0)
    }
    ),
    n("setTranslate", () => {
        e.params.virtual.enabled && (e.params.cssMode && !e._immediateVirtual ? (clearTimeout(s),
        s = setTimeout( () => {
            d()
        }
        , 100)) : d())
    }
    ),
    n("init update resize", () => {
        e.params.virtual.enabled && e.params.cssMode && gt(e.wrapperEl, "--swiper-virtual-size", `${e.virtualSize}px`)
    }
    ),
    Object.assign(e.virtual, {
        appendSlide: c,
        prependSlide: u,
        removeSlide: p,
        removeAllSlides: m,
        update: d
    })
}
function rd(t, e, i, n) {
    return t.params.createElements && Object.keys(n).forEach(a => {
        if (!i[a] && i.auto === !0) {
            let s = $e(t.el, `.${n[a]}`)[0];
            s || (s = ht("div", n[a]),
            s.className = n[a],
            t.el.append(s)),
            i[a] = s,
            e[a] = s
        }
    }
    ),
    i
}
function mt(t) {
    return t === void 0 && (t = ""),
    `.${t.trim().replace(/([\.:!+\/])/g, "\\$1").replace(/ /g, ".")}`
}
function od(t) {
    let {swiper: e, extendParams: i, on: n, emit: a} = t;
    const s = "swiper-pagination";
    i({
        pagination: {
            el: null,
            bulletElement: "span",
            clickable: !1,
            hideOnClick: !1,
            renderBullet: null,
            renderProgressbar: null,
            renderFraction: null,
            renderCustom: null,
            progressbarOpposite: !1,
            type: "bullets",
            dynamicBullets: !1,
            dynamicMainBullets: 1,
            formatFractionCurrent: h => h,
            formatFractionTotal: h => h,
            bulletClass: `${s}-bullet`,
            bulletActiveClass: `${s}-bullet-active`,
            modifierClass: `${s}-`,
            currentClass: `${s}-current`,
            totalClass: `${s}-total`,
            hiddenClass: `${s}-hidden`,
            progressbarFillClass: `${s}-progressbar-fill`,
            progressbarOppositeClass: `${s}-progressbar-opposite`,
            clickableClass: `${s}-clickable`,
            lockClass: `${s}-lock`,
            horizontalClass: `${s}-horizontal`,
            verticalClass: `${s}-vertical`,
            paginationDisabledClass: `${s}-disabled`
        }
    }),
    e.pagination = {
        el: null,
        bullets: []
    };
    let o, l = 0;
    function r() {
        return !e.params.pagination.el || !e.pagination.el || Array.isArray(e.pagination.el) && e.pagination.el.length === 0
    }
    function d(h, v) {
        const {bulletActiveClass: f} = e.params.pagination;
        h && (h = h[`${v === "prev" ? "previous" : "next"}ElementSibling`],
        h && (h.classList.add(`${f}-${v}`),
        h = h[`${v === "prev" ? "previous" : "next"}ElementSibling`],
        h && h.classList.add(`${f}-${v}-${v}`)))
    }
    function c(h) {
        const v = h.target.closest(mt(e.params.pagination.bulletClass));
        if (!v)
            return;
        h.preventDefault();
        const f = Dt(v) * e.params.slidesPerGroup;
        if (e.params.loop) {
            if (e.realIndex === f)
                return;
            e.slideToLoop(f)
        } else
            e.slideTo(f)
    }
    function u() {
        const h = e.rtl
          , v = e.params.pagination;
        if (r())
            return;
        let f = e.pagination.el;
        f = Fe(f);
        let _, S;
        const I = e.virtual && e.params.virtual.enabled ? e.virtual.slides.length : e.slides.length
          , j = e.params.loop ? Math.ceil(I / e.params.slidesPerGroup) : e.snapGrid.length;
        if (e.params.loop ? (S = e.previousRealIndex || 0,
        _ = e.params.slidesPerGroup > 1 ? Math.floor(e.realIndex / e.params.slidesPerGroup) : e.realIndex) : typeof e.snapIndex < "u" ? (_ = e.snapIndex,
        S = e.previousSnapIndex) : (S = e.previousIndex || 0,
        _ = e.activeIndex || 0),
        v.type === "bullets" && e.pagination.bullets && e.pagination.bullets.length > 0) {
            const P = e.pagination.bullets;
            let C, M, D;
            if (v.dynamicBullets && (o = mi(P[0], e.isHorizontal() ? "width" : "height", !0),
            f.forEach(L => {
                L.style[e.isHorizontal() ? "width" : "height"] = `${o * (v.dynamicMainBullets + 4)}px`
            }
            ),
            v.dynamicMainBullets > 1 && S !== void 0 && (l += _ - (S || 0),
            l > v.dynamicMainBullets - 1 ? l = v.dynamicMainBullets - 1 : l < 0 && (l = 0)),
            C = Math.max(_ - l, 0),
            M = C + (Math.min(P.length, v.dynamicMainBullets) - 1),
            D = (M + C) / 2),
            P.forEach(L => {
                const E = [...["", "-next", "-next-next", "-prev", "-prev-prev", "-main"].map(R => `${v.bulletActiveClass}${R}`)].map(R => typeof R == "string" && R.includes(" ") ? R.split(" ") : R).flat();
                L.classList.remove(...E)
            }
            ),
            f.length > 1)
                P.forEach(L => {
                    const E = Dt(L);
                    E === _ ? L.classList.add(...v.bulletActiveClass.split(" ")) : e.isElement && L.setAttribute("part", "bullet"),
                    v.dynamicBullets && (E >= C && E <= M && L.classList.add(...`${v.bulletActiveClass}-main`.split(" ")),
                    E === C && d(L, "prev"),
                    E === M && d(L, "next"))
                }
                );
            else {
                const L = P[_];
                if (L && L.classList.add(...v.bulletActiveClass.split(" ")),
                e.isElement && P.forEach( (E, R) => {
                    E.setAttribute("part", R === _ ? "bullet-active" : "bullet")
                }
                ),
                v.dynamicBullets) {
                    const E = P[C]
                      , R = P[M];
                    for (let V = C; V <= M; V += 1)
                        P[V] && P[V].classList.add(...`${v.bulletActiveClass}-main`.split(" "));
                    d(E, "prev"),
                    d(R, "next")
                }
            }
            if (v.dynamicBullets) {
                const L = Math.min(P.length, v.dynamicMainBullets + 4)
                  , E = (o * L - o) / 2 - D * o
                  , R = h ? "right" : "left";
                P.forEach(V => {
                    V.style[e.isHorizontal() ? R : "top"] = `${E}px`
                }
                )
            }
        }
        f.forEach( (P, C) => {
            if (v.type === "fraction" && (P.querySelectorAll(mt(v.currentClass)).forEach(M => {
                M.textContent = v.formatFractionCurrent(_ + 1)
            }
            ),
            P.querySelectorAll(mt(v.totalClass)).forEach(M => {
                M.textContent = v.formatFractionTotal(j)
            }
            )),
            v.type === "progressbar") {
                let M;
                v.progressbarOpposite ? M = e.isHorizontal() ? "vertical" : "horizontal" : M = e.isHorizontal() ? "horizontal" : "vertical";
                const D = (_ + 1) / j;
                let L = 1
                  , E = 1;
                M === "horizontal" ? L = D : E = D,
                P.querySelectorAll(mt(v.progressbarFillClass)).forEach(R => {
                    R.style.transform = `translate3d(0,0,0) scaleX(${L}) scaleY(${E})`,
                    R.style.transitionDuration = `${e.params.speed}ms`
                }
                )
            }
            v.type === "custom" && v.renderCustom ? (P.innerHTML = v.renderCustom(e, _ + 1, j),
            C === 0 && a("paginationRender", P)) : (C === 0 && a("paginationRender", P),
            a("paginationUpdate", P)),
            e.params.watchOverflow && e.enabled && P.classList[e.isLocked ? "add" : "remove"](v.lockClass)
        }
        )
    }
    function p() {
        const h = e.params.pagination;
        if (r())
            return;
        const v = e.virtual && e.params.virtual.enabled ? e.virtual.slides.length : e.grid && e.params.grid.rows > 1 ? e.slides.length / Math.ceil(e.params.grid.rows) : e.slides.length;
        let f = e.pagination.el;
        f = Fe(f);
        let _ = "";
        if (h.type === "bullets") {
            let S = e.params.loop ? Math.ceil(v / e.params.slidesPerGroup) : e.snapGrid.length;
            e.params.freeMode && e.params.freeMode.enabled && S > v && (S = v);
            for (let I = 0; I < S; I += 1)
                h.renderBullet ? _ += h.renderBullet.call(e, I, h.bulletClass) : _ += `<${h.bulletElement} ${e.isElement ? 'part="bullet"' : ""} class="${h.bulletClass}"></${h.bulletElement}>`
        }
        h.type === "fraction" && (h.renderFraction ? _ = h.renderFraction.call(e, h.currentClass, h.totalClass) : _ = `<span class="${h.currentClass}"></span> / <span class="${h.totalClass}"></span>`),
        h.type === "progressbar" && (h.renderProgressbar ? _ = h.renderProgressbar.call(e, h.progressbarFillClass) : _ = `<span class="${h.progressbarFillClass}"></span>`),
        e.pagination.bullets = [],
        f.forEach(S => {
            h.type !== "custom" && (S.innerHTML = _ || ""),
            h.type === "bullets" && e.pagination.bullets.push(...S.querySelectorAll(mt(h.bulletClass)))
        }
        ),
        h.type !== "custom" && a("paginationRender", f[0])
    }
    function m() {
        e.params.pagination = rd(e, e.originalParams.pagination, e.params.pagination, {
            el: "swiper-pagination"
        });
        const h = e.params.pagination;
        if (!h.el)
            return;
        let v;
        typeof h.el == "string" && e.isElement && (v = e.el.querySelector(h.el)),
        !v && typeof h.el == "string" && (v = [...document.querySelectorAll(h.el)]),
        v || (v = h.el),
        !(!v || v.length === 0) && (e.params.uniqueNavElements && typeof h.el == "string" && Array.isArray(v) && v.length > 1 && (v = [...e.el.querySelectorAll(h.el)],
        v.length > 1 && (v = v.filter(f => Xn(f, ".swiper")[0] === e.el)[0])),
        Array.isArray(v) && v.length === 1 && (v = v[0]),
        Object.assign(e.pagination, {
            el: v
        }),
        v = Fe(v),
        v.forEach(f => {
            h.type === "bullets" && h.clickable && f.classList.add(...(h.clickableClass || "").split(" ")),
            f.classList.add(h.modifierClass + h.type),
            f.classList.add(e.isHorizontal() ? h.horizontalClass : h.verticalClass),
            h.type === "bullets" && h.dynamicBullets && (f.classList.add(`${h.modifierClass}${h.type}-dynamic`),
            l = 0,
            h.dynamicMainBullets < 1 && (h.dynamicMainBullets = 1)),
            h.type === "progressbar" && h.progressbarOpposite && f.classList.add(h.progressbarOppositeClass),
            h.clickable && f.addEventListener("click", c),
            e.enabled || f.classList.add(h.lockClass)
        }
        ))
    }
    function g() {
        const h = e.params.pagination;
        if (r())
            return;
        let v = e.pagination.el;
        v && (v = Fe(v),
        v.forEach(f => {
            f.classList.remove(h.hiddenClass),
            f.classList.remove(h.modifierClass + h.type),
            f.classList.remove(e.isHorizontal() ? h.horizontalClass : h.verticalClass),
            h.clickable && (f.classList.remove(...(h.clickableClass || "").split(" ")),
            f.removeEventListener("click", c))
        }
        )),
        e.pagination.bullets && e.pagination.bullets.forEach(f => f.classList.remove(...h.bulletActiveClass.split(" ")))
    }
    n("changeDirection", () => {
        if (!e.pagination || !e.pagination.el)
            return;
        const h = e.params.pagination;
        let {el: v} = e.pagination;
        v = Fe(v),
        v.forEach(f => {
            f.classList.remove(h.horizontalClass, h.verticalClass),
            f.classList.add(e.isHorizontal() ? h.horizontalClass : h.verticalClass)
        }
        )
    }
    ),
    n("init", () => {
        e.params.pagination.enabled === !1 ? b() : (m(),
        p(),
        u())
    }
    ),
    n("activeIndexChange", () => {
        typeof e.snapIndex > "u" && u()
    }
    ),
    n("snapIndexChange", () => {
        u()
    }
    ),
    n("snapGridLengthChange", () => {
        p(),
        u()
    }
    ),
    n("destroy", () => {
        g()
    }
    ),
    n("enable disable", () => {
        let {el: h} = e.pagination;
        h && (h = Fe(h),
        h.forEach(v => v.classList[e.enabled ? "remove" : "add"](e.params.pagination.lockClass)))
    }
    ),
    n("lock unlock", () => {
        u()
    }
    ),
    n("click", (h, v) => {
        const f = v.target
          , _ = Fe(e.pagination.el);
        if (e.params.pagination.el && e.params.pagination.hideOnClick && _ && _.length > 0 && !f.classList.contains(e.params.pagination.bulletClass)) {
            if (e.navigation && (e.navigation.nextEl && f === e.navigation.nextEl || e.navigation.prevEl && f === e.navigation.prevEl))
                return;
            const S = _[0].classList.contains(e.params.pagination.hiddenClass);
            a(S === !0 ? "paginationShow" : "paginationHide"),
            _.forEach(I => I.classList.toggle(e.params.pagination.hiddenClass))
        }
    }
    );
    const w = () => {
        e.el.classList.remove(e.params.pagination.paginationDisabledClass);
        let {el: h} = e.pagination;
        h && (h = Fe(h),
        h.forEach(v => v.classList.remove(e.params.pagination.paginationDisabledClass))),
        m(),
        p(),
        u()
    }
      , b = () => {
        e.el.classList.add(e.params.pagination.paginationDisabledClass);
        let {el: h} = e.pagination;
        h && (h = Fe(h),
        h.forEach(v => v.classList.add(e.params.pagination.paginationDisabledClass))),
        g()
    }
    ;
    Object.assign(e.pagination, {
        enable: w,
        disable: b,
        render: p,
        update: u,
        init: m,
        destroy: g
    })
}
const ld = {
    width: "18",
    height: "15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , dd = x("path", {
    d: "M5.875 3.875A.625.625 0 0 1 6.5 3.25a8.133 8.133 0 0 1 8.125 8.125.624.624 0 1 1-1.25 0A6.883 6.883 0 0 0 6.5 4.5a.625.625 0 0 1-.625-.625Zm11.25 9.375h-12.5V.75a.625.625 0 0 0-1.25 0v2.5h-2.5a.625.625 0 0 0 0 1.25h2.5v9.375A.625.625 0 0 0 4 14.5h13.125a.624.624 0 1 0 0-1.25Z",
    fill: "#FF8200"
}, null, -1)
  , cd = [dd];
function ud(t, e) {
    return T(),
    B("svg", ld, [...cd])
}
const hd = {
    width: "8",
    height: "4",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , pd = x("path", {
    d: "m0 4 4-4 4 4H0Z",
    fill: "#FF8200"
}, null, -1)
  , fd = [pd];
function md(t, e) {
    return T(),
    B("svg", hd, [...fd])
}
const gd = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "18",
    height: "19",
    fill: "none"
}
  , vd = x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M3.87 9.378a.315.315 0 0 0-.25-.509h-.932c0-2.498.46-4.015 1.374-4.93.915-.916 2.433-1.374 4.931-1.374a.63.63 0 1 0 0-1.261c-2.592 0-4.543.463-5.822 1.743-1.28 1.28-1.743 3.23-1.744 5.822H.496a.315.315 0 0 0-.249.51l1.562 2.008a.315.315 0 0 0 .498 0l1.562-2.009Zm2.601-2.4v8.827c0 .348.283.63.63.63h8.828a.63.63 0 0 0 .63-.63V6.978a.63.63 0 0 0-.63-.63H7.102a.63.63 0 0 0-.63.63Zm-1.26 8.827a1.89 1.89 0 0 0 1.89 1.891h8.828a1.891 1.891 0 0 0 1.891-1.891V6.978a1.891 1.891 0 0 0-1.891-1.891H7.102A1.891 1.891 0 0 0 5.21 6.978v8.827Z",
    fill: "#000"
}, null, -1)
  , wd = [vd];
function bd(t, e) {
    return T(),
    B("svg", gd, [...wd])
}
const yd = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "18",
    height: "19",
    fill: "none"
}
  , _d = x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M14.131 9.378a.315.315 0 0 1 .249-.509h.932c0-2.498-.459-4.015-1.374-4.93-.915-.916-2.433-1.374-4.931-1.374a.63.63 0 1 1 0-1.261c2.593 0 4.543.463 5.823 1.743 1.28 1.28 1.743 3.23 1.743 5.822h.931c.263 0 .41.302.25.51l-1.563 2.008a.315.315 0 0 1-.498 0l-1.562-2.009Zm-2.602-2.4v8.827a.63.63 0 0 1-.63.63H2.072a.63.63 0 0 1-.63-.63V6.978a.63.63 0 0 1 .63-.63h8.827a.63.63 0 0 1 .63.63Zm1.26 8.827a1.891 1.891 0 0 1-1.89 1.891H2.072A1.892 1.892 0 0 1 .18 15.805V6.978c0-1.045.847-1.891 1.892-1.891h8.827a1.89 1.89 0 0 1 1.89 1.891v8.827Z",
    fill: "#000"
}, null, -1)
  , Sd = [_d];
function xd(t, e) {
    return T(),
    B("svg", yd, [...Sd])
}
const Td = {
    class: "container"
}
  , Ed = {
    class: "angle-container"
}
  , Md = {
    class: "angle-value"
}
  , Cd = {
    class: "angle-symbol"
}
  , zd = {
    class: "append-buttons"
}
  , Ad = 361
  , $d = he({
    __name: "CustomRotationSlider",
    props: {
        reset: {
            type: Boolean,
            default: !1
        },
        disable: {
            type: Boolean,
            default: !1
        },
        defaultAngle: {
            default: 0
        }
    },
    emits: ["rotate", "reset"],
    setup(t, {emit: e}) {
        const i = z(null)
          , n = z(!1)
          , a = z(Array.from({
            length: Ad
        }).map( (f, _) => `${_}`))
          , s = t
          , o = () => {
            const f = de(i.value);
            return f ? d(f.activeIndex + 1) : `${s.defaultAngle}`
        }
        ;
        let l = o();
        const r = f => !f && f !== 0 ? 0 : Math.floor(f) + Math.floor(a.value.length / 2)
          , d = f => !f && f !== 0 ? Math.round(a.value.length / 2) : f - Math.round(a.value.length / 2)
          , c = e
          , u = wn(f => {
            c("rotate", f)
        }
        , 500)
          , p = f => {
            var _;
            i.value && ((_ = i.value) == null || _.slideTo(f - 1, 0))
        }
          , m = () => {
            var I, j;
            if (!i.value)
                return;
            const S = de(i.value).activeIndex + 1 + 90;
            S <= a.value.length ? (I = i.value) == null || I.slideTo(S - 1, 0) : (j = i.value) == null || j.slideTo(360, 0)
        }
          , g = () => {
            var S, I;
            if (!i.value)
                return;
            const _ = de(i.value).activeIndex + 1 - 90;
            _ > 0 ? (S = i.value) == null || S.slideTo(_ - 1, 0) : (I = i.value) == null || I.slideTo(0, 0)
        }
          , w = () => {
            !i.value || s.disable || (c("reset"),
            n.value = !0,
            p(Math.round(a.value.length / 2)))
        }
          , b = f => {
            f && (i.value = f)
        }
          , h = f => {
            if (!f)
                return;
            if (l = o(),
            n.value)
                return n.value = !1;
            const _ = d(f.activeIndex + 1);
            u(_)
        }
        ;
        pe( () => s.disable, f => {
            var _, S;
            i.value && (f ? (_ = i.value) == null || _.disable() : (S = i.value) == null || S.enable())
        }
        ),
        Ae( () => {
            var f, _;
            i.value && (s.disable ? (f = i.value) == null || f.disable() : (_ = i.value) == null || _.enable())
        }
        );
        const v = [od, ad];
        return (f, _) => {
            const S = Pe;
            return T(),
            B("div", Td, [O(y(as), {
                modules: v,
                slidesPerView: y(Ms) ? 15 : y(Sn) ? 20 : 35,
                grabCursor: !0,
                centeredSlides: !0,
                initialSlide: r(s.defaultAngle),
                spaceBetween: 0,
                virtual: !0,
                onSwiper: b,
                onSlideChange: h
            }, {
                default: Z( () => [(T(!0),
                B(be, null, je(a.value, (I, j) => (T(),
                H(y(rs), {
                    key: j,
                    virtualIndex: j,
                    class: "swiper-rotation-slide"
                }, {
                    default: Z( () => [x("div", {
                        class: se({
                            "circle-slide": !0,
                            "circle-slide-10": j % 10 === 0,
                            "circle-slide-90": j % 90 === 0
                        })
                    }, null, 2)]),
                    _: 2
                }, 1032, ["virtualIndex"]))), 128))]),
                _: 1
            }, 8, ["slidesPerView", "initialSlide"]), x("div", Ed, [x("span", Md, ae(y(l)), 1), x("span", Cd, [O(y(md), {
                class: "angle-arrow"
            }), O(y(ud), {
                class: "angle-icon"
            })]), x("div", zd, [O(S, {
                class: "append-button",
                variant: "ghost",
                size: "xs",
                onClick: _[0] || (_[0] = I => w())
            }, {
                default: Z( () => [O(y(Ei))]),
                _: 1
            }), O(S, {
                class: "append-button",
                variant: "ghost",
                size: "xs",
                onClick: g
            }, {
                default: Z( () => [O(y(bd))]),
                _: 1
            }), O(S, {
                class: "append-button",
                variant: "ghost",
                size: "xs",
                onClick: m
            }, {
                default: Z( () => [O(y(xd))]),
                _: 1
            })])])])
        }
    }
});
const Pd = {
    width: "20",
    height: "20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , Rd = x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M9.533 3.75a5.783 5.783 0 1 0 0 11.567 5.783 5.783 0 0 0 0-11.567Zm5.619 10.418a7.283 7.283 0 1 0-1.069 1.053l2.396 2.318a.75.75 0 1 0 1.043-1.078l-2.37-2.293Z",
    fill: "#FF8200"
}, null, -1)
  , Id = [Rd];
function Ld(t, e) {
    return T(),
    B("svg", Pd, [...Id])
}
const Od = {
    width: "4",
    height: "9",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , Dd = x("path", {
    d: "m4 8.5-4-4 4-4v8Z",
    fill: "#FF8200"
}, null, -1)
  , kd = [Dd];
function Bd(t, e) {
    return T(),
    B("svg", Od, [...kd])
}
const Vd = {
    width: "14",
    height: "14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , Fd = x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M6.627 2a4.627 4.627 0 1 0 0 9.253 4.627 4.627 0 0 0 0-9.253Zm4.494 8.335a5.827 5.827 0 1 0-.855.842l1.917 1.854a.6.6 0 0 0 .834-.862l-1.896-1.835ZM6.6 4a.6.6 0 0 1 .6.6V6h1.4a.6.6 0 1 1 0 1.2H7.2v1.4a.6.6 0 1 1-1.2 0V7.2H4.6a.6.6 0 0 1 0-1.2H6V4.6a.6.6 0 0 1 .6-.6Z",
    fill: "#000"
}, null, -1)
  , Wd = [Fd];
function Hd(t, e) {
    return T(),
    B("svg", Vd, [...Wd])
}
const Gd = {
    width: "14",
    height: "14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}
  , jd = x("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M6.627 2a4.627 4.627 0 1 0 0 9.253 4.627 4.627 0 0 0 0-9.253Zm4.494 8.335a5.827 5.827 0 1 0-.855.842l1.917 1.854a.6.6 0 0 0 .834-.862l-1.896-1.835ZM4 6.6a.6.6 0 0 1 .6-.6h4a.6.6 0 1 1 0 1.2h-4a.6.6 0 0 1-.6-.6Z",
    fill: "#000"
}, null, -1)
  , Nd = [jd];
function Ud(t, e) {
    return T(),
    B("svg", Gd, [...Nd])
}
function Zd(t=.5, e=40, i=60, n=9, a=.2) {
    const s = []
      , o = (n - t) / e
      , l = (t - a) / (i - e)
      , r = 60
      , d = 80;
    let c = 1;
    for (let u = 0; u <= i; u++) {
        let p;
        if (u > e) {
            p = t - l * (u - e),
            s.push(p);
            continue
        }
        if (u === e)
            s.push(t);
        else {
            const m = u < d && u > r && t / o < 1
              , g = n - o * u;
            c = m ? .5 : 1,
            p = g * c,
            s.push(p)
        }
    }
    return s
}
function qd(t, e) {
    if (!t.length)
        return {
            index: 0,
            value: 0
        };
    let i = t.length - 1
      , n = 0
      , a = Math.abs(e - n);
    for (let s = 1; s < t.length; s++) {
        const o = Math.abs(e - t[s]);
        o < a && (a = o,
        i = s,
        n = t[s])
    }
    return {
        index: i,
        value: n
    }
}
const Xd = {
    class: "div zoom-info"
}
  , Yd = {
    class: "zoom-icon"
}
  , Kd = {
    class: "zoom-arrow"
}
  , Qd = {
    class: "zoom-value"
}
  , zt = 101
  , Jd = he({
    __name: "CustomZoomSlider",
    props: {
        zoom: {
            default: 0
        },
        reset: {
            type: Boolean,
            default: !1
        },
        disable: {
            type: Boolean,
            default: !1
        },
        slides: {
            default: 20
        }
    },
    emits: ["zoom", "reset"],
    setup(t, {emit: e}) {
        const i = z(Array.from({
            length: zt
        }).map( (h, v) => `${v}`))
          , n = z(null)
          , a = z(80)
          , s = z(0)
          , o = z([])
          , l = z(!1);
        let r = .2
          , d = 8.9
          , c = a.value;
        const u = t
          , p = e
          , m = h => {
            h && (n.value = h)
        }
          , g = (h=5) => {
            var f, _;
            if (!n.value)
                return;
            const v = de(n.value).activeIndex - h;
            v < 0 ? (f = n.value) == null || f.slideTo(0, 100) : (_ = n.value) == null || _.slideTo(v, 100)
        }
          , w = (h=5) => {
            var f, _;
            if (!n.value)
                return;
            const v = de(n.value).activeIndex + h;
            v >= zt - 1 ? (f = n.value) == null || f.slideTo(zt - 1, 100) : (_ = n.value) == null || _.slideTo(v, 100)
        }
        ;
        pe( () => u.zoom, (h, v) => {
            var _;
            if (s.value || (s.value = u.zoom,
            r = Number((s.value / 5).toFixed(3)),
            o.value = Zd(s.value, a.value, zt - 1, d, r)),
            h < r && p("zoom", r / h),
            !o.value)
                return;
            const {index: f} = qd(de(o.value), u.zoom);
            if (n.value && f + 1 !== de(n.value).activeIndex) {
                if (l.value) {
                    l.value = !1;
                    return
                }
                (_ = n.value) == null || _.slideTo(f, 100)
            }
        }
        ),
        pe( () => u.reset, (h, v) => {
            h && p("reset")
        }
        ),
        pe( () => u.disable, h => {
            var v, f;
            h ? (v = n.value) == null || v.disable() : (f = n.value) == null || f.enable()
        }
        ),
        Ae( () => {
            var h, v;
            u.disable ? (h = n.value) == null || h.disable() : (v = n.value) == null || v.enable()
        }
        );
        const b = h => {
            if (!h)
                return;
            const v = h.activeIndex;
            if (l.value = !0,
            v === c)
                return;
            let f = de(o.value)[v] / u.zoom;
            p("zoom", f),
            c = v,
            l.value = !0
        }
        ;
        return (h, v) => {
            var f;
            return T(),
            B("div", null, [O(y(as), {
                direction: "vertical",
                slidesPerView: u.slides ?? 20,
                initialSlide: y(a),
                grabCursor: !0,
                centeredSlides: !0,
                onSwiper: m,
                onSlideChange: b
            }, {
                default: Z( () => [(T(!0),
                B(be, null, je(y(i), (_, S) => (T(),
                H(y(rs), {
                    key: S,
                    index: S,
                    class: "swiper-zoom-slide"
                }, {
                    default: Z( () => [x("div", {
                        class: se({
                            "circle-slide": !0,
                            "circle-slide-10": S % 10 === 0,
                            "circle-slide-90": S % 20 === 0
                        })
                    }, null, 2)]),
                    _: 2
                }, 1032, ["index"]))), 128))]),
                _: 1
            }, 8, ["slidesPerView", "initialSlide"]), x("div", Xd, [x("span", Yd, [O(y(Ld))]), x("span", {
                class: "zoom-in",
                onClick: v[0] || (v[0] = _ => g())
            }, [O(y(Hd))]), x("span", {
                class: "zoom-out",
                onClick: v[1] || (v[1] = _ => w())
            }, [O(y(Ud))]), x("span", Kd, [O(y(Bd))]), x("span", Qd, ae(((y(a) - Number((f = y(n)) == null ? void 0 : f.activeIndex)) / 10 || 0).toFixed(1)) + " x ", 1)])])
        }
    }
});
const Xe = 0;
function ec(t, e) {
    if (!t || !e)
        throw new Error("Invalid input: initImageSize and currentImagePositions are required.");
    const {width: i, height: n} = t
      , {left: a, top: s, width: o, height: l} = e
      , r = o + a <= Xe
      , d = i - a <= Xe
      , c = n - s <= Xe
      , u = l + s <= Xe;
    return !(r || d || u || c)
}
function tc(t, e) {
    if (!t || !e)
        throw new Error("Invalid input");
    const {width: i, height: n} = t
      , {left: a, top: s, width: o, height: l} = e;
    let r = 0
      , d = 0;
    return o + a <= Xe && (r = (o - a) / 2),
    i - a <= Xe && (r = -(o + a) / 2),
    n - s <= Xe && (d = -(l + s) / 2),
    l + s <= Xe && (d = (l - s) / 2),
    {
        x: r,
        y: d
    }
}
const ic = {
    class: "modal__body"
}
  , nc = {
    class: "button-group signature"
}
  , sc = he({
    __name: "GCropperSignature",
    props: {
        modelValue: {},
        close: {
            type: Function
        },
        aspectRatio: {},
        imageDetails: {},
        stencilProps: {}
    },
    emits: ["update", "crop"],
    setup(t, {expose: e, emit: i}) {
        const n = t
          , a = i
          , s = z(String(n.modelValue) || "")
          , o = z(0)
          , l = z(0)
          , r = z(!1)
          , d = z(null)
          , c = z(null)
          , u = (f, _) => {
            if (!f)
                return;
            if (s.value !== f && (d.value = null,
            o.value = 0),
            d.value = _ ?? d.value,
            typeof f == "string") {
                f.startsWith("data:") || f.startsWith("http") ? s.value = f : s.value = `${Ue}/media/${f}`;
                return
            }
            const S = new FileReader;
            d.value = null,
            S.readAsDataURL(f),
            S.onload = () => {
                s.value = String(S.result)
            }
        }
          , p = () => {
            var _;
            const f = (_ = c.value) == null ? void 0 : _.getResult();
            d.value = f.coordinates,
            a("crop", f),
            n.close()
        }
          , m = (f=2) => {
            c.value && c.value.zoom(f)
        }
          , g = f => {
            c.value && c.value.move(f.x, f.y)
        }
          , w = (f=90) => {
            var _;
            f !== o.value && ((_ = c.value) == null || _.rotate(f - o.value),
            o.value = f)
        }
          , b = f => {
            if (!f)
                return;
            const _ = {
                width: f.image.width,
                height: f.image.height
            }
              , S = f.visibleArea
              , {scaleX: I} = f.image.transforms;
            l.value = I,
            !ec(_, S) && g(tc(_, S))
        }
          , h = () => {
            var f;
            r.value = !0,
            o.value = 0,
            (f = c.value) == null || f.reset()
        }
          , v = () => {
            r.value = !1
        }
        ;
        return e({
            init: u
        }),
        (f, _) => {
            const S = Pe;
            return T(),
            B(be, null, [x("div", ic, [O(y(Un), {
                class: "cropper-signature",
                ref_key: "cropper",
                ref: c,
                src: y(s),
                backgroundClass: "foreground",
                resizeImage: !0,
                "image-restriction": "none",
                minHeight: 1,
                checkOrientation: !1,
                defaultPosition: y(d),
                defaultTransforms: {
                    rotate: y(o)
                },
                "stencil-props": {
                    handlerClasses: {
                        default: "stencil__handler"
                    },
                    visibleArea: {
                        left: .01,
                        top: .01,
                        width: .99,
                        height: .99
                    },
                    defaultBoundaries: "fit",
                    previewClass: "stencil__preview",
                    linesClasses: ["stencil__line"],
                    ...n.stencilProps
                },
                onChange: b
            }, null, 8, ["src", "defaultPosition", "defaultTransforms", "stencil-props"]), O(Jd, {
                class: "zoom",
                slides: 10,
                zoom: y(l),
                reset: y(r),
                disable: !n.modelValue,
                onZoom: m,
                onReset: v
            }, null, 8, ["zoom", "reset", "disable"])]), O($d, {
                class: "slider-signature",
                defaultAngle: y(o),
                reset: y(r),
                disable: !n.modelValue,
                onRotate: w,
                onReset: h
            }, null, 8, ["defaultAngle", "reset", "disable"]), x("div", nc, [O(S, {
                variant: "outlined",
                size: "lg",
                class: "control-buttons",
                onClick: n.close
            }, {
                default: Z( () => [O(y(Ti))]),
                _: 1
            }, 8, ["onClick"]), O(S, {
                size: "lg",
                variant: "green",
                onClick: p
            }, {
                default: Z( () => [O(y(xi))]),
                _: 1
            })])], 64)
        }
    }
});
const ac = t => /^image\/(png|jpg|jpeg)$/i.test(t.type)
  , rc = {
    class: "drop-overlay"
}
  , oc = {
    class: "signature__trigger"
}
  , lc = {
    class: "signature-content"
}
  , dc = {
    class: "modes"
}
  , cc = {
    class: "left-side"
}
  , uc = ["checked"]
  , hc = ["checked"]
  , pc = ["checked"]
  , fc = he({
    __name: "GeneratorSignature",
    props: {
        defaultFile: {},
        error: {
            type: Boolean
        },
        modelValue: {},
        formValidation: {},
        name: {},
        externalResults: {},
        hiddenInput: {
            type: Boolean
        }
    },
    emits: ["update:modelValue"],
    setup(t, {expose: e, emit: i}) {
        wi();
        const n = {
            eastNorth: !0,
            westNorth: !0,
            westSouth: !0,
            eastSouth: !0
        }
          , a = t
          , s = z(null)
          , o = z("")
          , l = z()
          , r = z(null)
          , d = z(null)
          , c = z("onload")
          , u = z(null)
          , p = z({})
          , m = () => {
            var $;
            return ($ = r.value) == null ? void 0 : $.close()
        }
          , g = () => {
            var $;
            ($ = r.value) == null || $.open()
        }
          , w = i;
        e({
            close: m
        });
        const b = {
            width: 930,
            height: 1200
        }
          , h = z()
          , v = z(!1)
          , f = z()
          , _ = z()
          , S = z()
          , I = z(b.width / b.height)
          , j = async () => {
            var $;
            await Pt(),
            ($ = f.value) == null || $.call(f)
        }
          , P = async ({coordinates: $, canvas: F}) => {
            F != null && F.toDataURL() && (h.value = F == null ? void 0 : F.toDataURL(),
            S.value = {
                ...$,
                x: $.left,
                y: $.top
            },
            v.value = !1)
        }
          , C = ($, F=!0) => {
            const {newCroppedImg: N} = $;
            p.value = $,
            h.value = N,
            S.value = void 0,
            F && setTimeout( () => c.value = "cropper", 100)
        }
          , M = $ => {
            var F;
            (F = d.value) == null || F.saveSignature(!1),
            setTimeout( () => {
                c.value = $
            }
            , 100)
        }
        ;
        pe(h, $ => {
            $ && w("update:modelValue", mn($, a.name))
        }
        ),
        Ae( () => {
            typeof a.defaultFile == "string" && (l.value = a.defaultFile)
        }
        ),
        pe(u, () => {
            !u.value || !l.value || (u.value.onload = () => {
                if (!s.value)
                    return;
                const {width: $, height: F} = s.value.getBoundingClientRect();
                I.value = $ / F
            }
            )
        }
        );
        const D = z(null)
          , L = async $ => {
            var Q, ce;
            $.preventDefault(),
            $.stopPropagation(),
            E.value = !1;
            const F = (Q = $.dataTransfer) == null ? void 0 : Q.files;
            if (!(F != null && F.length))
                return;
            const N = F[0];
            ac(N) && (c.value = "onload",
            (ce = r.value) != null && ce.isOpen || g(),
            await Pt(),
            await new Promise(ge => setTimeout(ge, 50)),
            D.value ? D.value.handleImageUpload(N) : console.warn("uploadSignatureRef is null after mounting"))
        }
          , E = z(!1)
          , R = $ => {
            $.preventDefault(),
            $.stopPropagation(),
            E.value = !0
        }
          , V = $ => {
            $.preventDefault(),
            $.stopPropagation(),
            E.value = !1
        }
        ;
        return ($, F) => {
            const N = ot("img");
            return T(),
            B(be, null, [x("div", {
                class: "signature",
                onClick: g
            }, [x("div", {
                class: se(["signature__preview", {
                    "is-dragging": y(E)
                }]),
                ref_key: "imageRef",
                ref: s,
                onDragover: R,
                onDrop: L,
                onDragleave: V
            }, [x("div", rc, [x("span", null, ae($.$t("components.base.file-input.drop")), 1)]), y(o) || y(l) ? Se((T(),
            B("img", {
                key: 0,
                ref_key: "imageElement",
                ref: u,
                alt: "Signature",
                width: "140"
            }, null, 512)), [[N, y(h) ? y(h) : y(l)]]) : X("", !0)], 34), x("div", oc, [O(Pe, {
                size: "md",
                variant: "outlined",
                color: "green",
                "aria-label": "Upload signature"
            }, {
                default: Z( () => [O(y(Fa))]),
                _: 1
            })])]), O(Cr, {
                ref_key: "modal",
                ref: r
            }, {
                default: Z( () => [x("div", lc, [x("div", dc, [x("div", cc, [x("span", {
                    class: se(["borders", {
                        "flat-border": y(c) !== "onload"
                    }])
                }, [x("input", {
                    id: "onload",
                    type: "radio",
                    value: "onload",
                    checked: y(c) === "onload",
                    onClick: F[0] || (F[0] = at(Q => M("onload"), ["prevent"]))
                }, null, 8, uc), x("label", {
                    for: "onload",
                    class: se({
                        "mode-icon": !0,
                        gray: y(c) !== "onload"
                    })
                }, [(T(),
                H(Je(y(c) === "onload" ? y(Ui) : y(Ui)), {
                    class: "onload-icon"
                }))], 2)], 2), x("span", {
                    class: se(["borders", {
                        "flat-border": y(c) !== "handwriting"
                    }])
                }, [x("input", {
                    id: "handwriting",
                    type: "radio",
                    value: "handwriting",
                    checked: y(c) === "handwriting",
                    onClick: F[1] || (F[1] = at(Q => M("handwriting"), ["prevent"]))
                }, null, 8, hc), x("label", {
                    for: "handwriting",
                    class: se({
                        "mode-icon": !0,
                        gray: y(c) !== "handwriting"
                    })
                }, [(T(),
                H(Je(y(c) === "handwriting" ? y(Ni) : y(Ni))))], 2)], 2)]), x("span", {
                    class: se({
                        borders: !0,
                        "icon-margin": y(c) === "cropper",
                        "flat-border": y(c) !== "cropper"
                    })
                }, [Se(x("input", {
                    id: "cropper",
                    type: "radio",
                    value: "cropper",
                    "onUpdate:modelValue": F[2] || (F[2] = Q => Qe(c) ? c.value = Q : null),
                    checked: y(c) === "cropper",
                    onClick: F[3] || (F[3] = at(Q => M("cropper"), ["prevent"]))
                }, null, 8, pc), [[Cs, y(c)]]), x("label", {
                    for: "cropper",
                    class: se({
                        "mode-icon": !0,
                        gray: y(c) !== "cropper"
                    })
                }, [O(y(Mn))], 2)], 2)]), y(c) === "onload" ? (T(),
                H(Jr, {
                    key: 0,
                    ref_key: "uploadSignatureRef",
                    ref: D,
                    close: m,
                    modelValue: y(o),
                    "onUpdate:modelValue": F[4] || (F[4] = Q => Qe(o) ? o.value = Q : null),
                    formValidation: $.formValidation,
                    name: "signature",
                    externalResults: $.externalResults,
                    aspectRatio: y(I),
                    imageDetails: y(p),
                    "onUpdate:croppedImg": C
                }, null, 8, ["modelValue", "formValidation", "externalResults", "aspectRatio", "imageDetails"])) : X("", !0), y(c) === "handwriting" ? (T(),
                H(Er, {
                    key: 1,
                    close: m,
                    aspectRatio: y(I),
                    modelValue: y(o),
                    "onUpdate:modelValue": F[5] || (F[5] = Q => Qe(o) ? o.value = Q : null),
                    ref_key: "tabHandwritting",
                    ref: d,
                    imageDetails: y(p),
                    "onUpdate:croppedImg": C
                }, null, 8, ["aspectRatio", "modelValue", "imageDetails"])) : X("", !0), (T(),
                H(gn, {
                    onResolve: j
                }, {
                    default: Z( () => [y(c) === "cropper" ? (T(),
                    H(sc, {
                        key: 0,
                        ref_key: "imageCropper",
                        ref: _,
                        close: m,
                        aspectRatio: y(I),
                        modelValue: y(o),
                        "onUpdate:modelValue": F[6] || (F[6] = Q => Qe(o) ? o.value = Q : null),
                        imageDetails: y(p),
                        stencilProps: {
                            aspectRatio: y(I) ?? b.width / b.height,
                            handlers: n
                        },
                        onCrop: P
                    }, null, 8, ["aspectRatio", "modelValue", "imageDetails", "stencilProps"])) : X("", !0)]),
                    _: 1
                }))])]),
                _: 1
            }, 512)], 64)
        }
    }
});
const mc = t => (kt("data-v-e7fc1d83"),
t = t(),
Bt(),
t)
  , gc = {
    class: "wrapper"
}
  , vc = {
    class: "title"
}
  , wc = ["for"]
  , bc = {
    key: 0,
    class: "red"
}
  , yc = ["type", "id", "placeholder", "onUpdate:modelValue", "onFocus", "onBlur"]
  , _c = ["placeholder", "value"]
  , Sc = mc( () => x("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 32 32",
    fill: "currentColor",
    "aria-hidden": "true",
    class: "dp__icon dp__input_icon dp__input_icons"
}, [x("path", {
    d: "M29.333 8c0-2.208-1.792-4-4-4h-18.667c-2.208 0-4 1.792-4 4v18.667c0 2.208 1.792 4 4 4h18.667c2.208 0 4-1.792 4-4v-18.667zM26.667 8v18.667c0 0.736-0.597 1.333-1.333 1.333 0 0-18.667 0-18.667 0-0.736 0-1.333-0.597-1.333-1.333 0 0 0-18.667 0-18.667 0-0.736 0.597-1.333 1.333-1.333 0 0 18.667 0 18.667 0 0.736 0 1.333 0.597 1.333 1.333z"
}), x("path", {
    d: "M20 2.667v5.333c0 0.736 0.597 1.333 1.333 1.333s1.333-0.597 1.333-1.333v-5.333c0-0.736-0.597-1.333-1.333-1.333s-1.333 0.597-1.333 1.333z"
}), x("path", {
    d: "M9.333 2.667v5.333c0 0.736 0.597 1.333 1.333 1.333s1.333-0.597 1.333-1.333v-5.333c0-0.736-0.597-1.333-1.333-1.333s-1.333 0.597-1.333 1.333z"
}), x("path", {
    d: "M4 14.667h24c0.736 0 1.333-0.597 1.333-1.333s-0.597-1.333-1.333-1.333h-24c-0.736 0-1.333 0.597-1.333 1.333s0.597 1.333 1.333 1.333z"
})], -1))
  , xc = ["for"]
  , Tc = ["for"]
  , Ec = he({
    __name: "GeneratorStep",
    props: {
        step: {},
        formData: {},
        validation: {},
        imagesValidation: {},
        images: {},
        externalResults: {}
    },
    setup(t) {
        const e = t
          , i = bi()
          , n = d => !!d.required
          , a = d => i.generatorForm && d && i.generatorForm[`image${d}_facsimile_signature`]
          , s = d => i.generatorForm && d && i.generatorForm[`image${d}_face_cropper`]
          , o = d => {
            var c, u;
            return (u = (c = e.imagesValidation) == null ? void 0 : c.value[`image${d}`]) == null ? void 0 : u.$error
        }
          , l = d => i.generatorForm && d ? i.generatorForm[`image${d}_default`] : null
          , r = d => {
            if (!d)
                return [];
            const c = /{{(.*?)}}/g
              , u = d.match(c);
            return (u ? u.map(m => m.slice(2, -2)) : []).map(m => ({
                value: m,
                label: m
            }))
        }
        ;
        return Ae( () => {
            var d;
            (d = e.step.fields) == null || d.forEach(c => {
                if (c.type === "radio_select" && c.input_name) {
                    const u = r(c.value);
                    u.length > 0 && (e.formData[c.input_name] = u[0].value)
                }
            }
            )
        }
        ),
        (d, c) => {
            const u = Da
              , p = Pa
              , m = Ma
              , g = Me("ClientOnly")
              , w = wa
              , b = As;
            return T(),
            B("div", gc, [x("h2", vc, ae(d.$t("components.partials.generator-step.input-fields")), 1), (T(!0),
            B(be, null, je(d.step.fields, h => {
                var v, f, _, S, I, j, P, C, M, D, L, E;
                return T(),
                B("div", {
                    class: se(["form-field", `is-${h.type}`])
                }, [(T(),
                B("div", {
                    class: se(["field-wrapper", {
                        "field-wrapper__datepicker": h.type == "date"
                    }]),
                    key: h.id
                }, [h.input_label ? (T(),
                B("label", {
                    key: 0,
                    class: "label",
                    for: h.input_name
                }, [n(h) ? (T(),
                B("span", bc, "*")) : X("", !0), lt(" " + ae(h.input_label), 1)], 8, wc)) : X("", !0), h.type !== "file" && h.type !== "radio" && h.type !== "date" && h.type !== "height" && h.type !== "radio_select" ? Se((T(),
                B("input", {
                    key: 1,
                    type: h.type,
                    id: h.input_name && h.input_name,
                    placeholder: h.input_placeholder && h.input_placeholder,
                    "onUpdate:modelValue": R => d.formData[h.input_name] = R,
                    class: se(((v = d.validation) == null ? void 0 : v.value) && ((f = d.validation.value[h.input_name]) == null ? void 0 : f.$error) && "error"),
                    onFocus: R => {
                        var V;
                        return y(Ye)((V = d.validation) == null ? void 0 : V.value, d.externalResults, h.input_name)
                    }
                    ,
                    onBlur: R => {
                        var V;
                        return y(Ye)((V = d.validation) == null ? void 0 : V.value, d.externalResults, h.input_name)
                    }
                }, null, 42, yc)), [[zs, d.formData[h.input_name]]]) : X("", !0), h.type === "radio_select" ? (T(),
                H(u, {
                    key: 2,
                    id: h.input_name && h.input_name,
                    formValidation: (_ = d.validation) == null ? void 0 : _.value,
                    name: h.input_name,
                    select: r(h.value),
                    externalResults: d.externalResults,
                    required: h.required,
                    modelValue: d.formData[h.input_name],
                    "onUpdate:modelValue": R => d.formData[h.input_name] = R,
                    class: "labels-group"
                }, null, 8, ["id", "formValidation", "name", "select", "externalResults", "required", "modelValue", "onUpdate:modelValue"])) : X("", !0), h.type === "radio" ? (T(),
                H(p, {
                    key: 3,
                    id: h.input_name && h.input_name,
                    value: h.value,
                    modelValue: d.formData[h.input_name],
                    "onUpdate:modelValue": R => d.formData[h.input_name] = R,
                    name: h.input_name,
                    label: h.input_label,
                    externalResults: d.externalResults,
                    formValidation: (S = d.validation) == null ? void 0 : S.value
                }, null, 8, ["id", "value", "modelValue", "onUpdate:modelValue", "name", "label", "externalResults", "formValidation"])) : X("", !0), h.type === "height" ? (T(),
                H(m, {
                    key: 4,
                    modelValue: d.formData[h.input_name],
                    "onUpdate:modelValue": R => d.formData[h.input_name] = R,
                    name: h.input_name,
                    externalResults: d.externalResults,
                    formValidation: (I = d.validation) == null ? void 0 : I.value,
                    error: ((j = d.validation) == null ? void 0 : j.value) && ((P = d.validation.value[h.input_name]) == null ? void 0 : P.$error)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "name", "externalResults", "formValidation", "error"])) : X("", !0), O(g, null, {
                    default: Z( () => {
                        var R, V;
                        return [h.type === "date" ? (T(),
                        H(y(Ns), {
                            key: 0,
                            modelValue: d.formData[h.input_name],
                            "onUpdate:modelValue": $ => d.formData[h.input_name] = $,
                            "text-input": "",
                            "auto-apply": "",
                            id: h.input_name && h.input_name,
                            "enable-time-picker": !1,
                            placeholder: h.input_placeholder && h.input_placeholder,
                            class: se(((R = d.validation) == null ? void 0 : R.value) && ((V = d.validation.value[h.input_name]) == null ? void 0 : V.$error) && "error"),
                            onBlur: $ => {
                                var F;
                                return y(Ye)((F = d.validation) == null ? void 0 : F.value, d.externalResults, h.input_name)
                            }
                        }, {
                            "dp-input": Z( ({value: $, onInput: F, onEnter: N, onTab: Q, onClear: ce, onBlur: ge}) => [x("input", {
                                class: "dp__input dp__input_icon_pad",
                                type: "text",
                                autocomplete: "off",
                                placeholder: h.input_placeholder && h.input_placeholder,
                                value: $
                            }, null, 8, _c), Sc, x("label", {
                                class: "pseudo-placeholder",
                                for: h.input_name
                            }, ae(h.input_placeholder), 9, xc)]),
                            _: 2
                        }, 1032, ["modelValue", "onUpdate:modelValue", "id", "placeholder", "class", "onBlur"])) : X("", !0)]
                    }
                    ),
                    _: 2
                }, 1024), h.input_placeholder && h.type !== "file" && h.type !== "height" && h.type !== "radio" && h.type !== "range" && h.type !== "hidden" && h.type !== "date" && h.type !== "radio_select" ? (T(),
                B("label", {
                    key: 5,
                    class: "pseudo-placeholder",
                    for: h.input_name
                }, ae(h.input_placeholder), 9, Tc)) : X("", !0), h.type === "file" && !a(h.index) ? (T(),
                H(w, {
                    key: 6,
                    modelValue: d.images[`image${h.index}`],
                    "onUpdate:modelValue": R => d.images[`image${h.index}`] = R,
                    error: o(h.index),
                    defaultFile: l(h.index),
                    formValidation: d.imagesValidation,
                    name: `image${h.index}`,
                    externalResults: d.externalResults,
                    detectFace: s(h.index)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "error", "defaultFile", "formValidation", "name", "externalResults", "detectFace"])) : X("", !0), a(h.index) ? (T(),
                H(fc, {
                    key: 7,
                    modelValue: d.images[`image${h.index}`],
                    "onUpdate:modelValue": R => d.images[`image${h.index}`] = R,
                    error: o(h.index),
                    defaultFile: l(h.index),
                    formValidation: d.imagesValidation,
                    name: `image${h.index}`,
                    externalResults: d.externalResults
                }, null, 8, ["modelValue", "onUpdate:modelValue", "error", "defaultFile", "formValidation", "name", "externalResults"])) : X("", !0)], 2)), h.type !== "file" && ((C = d.validation) != null && C.value) && ((M = d.validation) != null && M.value[h.input_name]) ? (T(),
                H(b, {
                    key: 0,
                    errors: (L = (D = d.validation) == null ? void 0 : D.value[h.input_name]) == null ? void 0 : L.$errors
                }, null, 8, ["errors"])) : X("", !0), h.type === "file" ? (T(),
                H(b, {
                    key: 1,
                    errors: d.imagesValidation ? (E = d.imagesValidation.value[`image${h.index}`]) == null ? void 0 : E.$errors : void 0
                }, null, 8, ["errors"])) : X("", !0)], 2)
            }
            ), 256))])
        }
    }
});
const Mc = ze(Ec, [["__scopeId", "data-v-e7fc1d83"]])
  , Cc = {
    class: "generator-page"
}
  , zc = {
    class: "generator-page__top"
}
  , Ac = {
    class: "label"
}
  , $c = {
    class: "money"
}
  , Pc = {
    class: "generator-page__top-titleblock",
    itemscope: "",
    itemtype: "https://schema.org/Offer"
}
  , Rc = {
    itemprop: "name",
    class: "name"
}
  , Ic = x("span", {
    itemprop: "priceCurrency",
    content: "USD"
}, "$ ", -1)
  , Lc = ["content"]
  , Oc = {
    class: "generator-page__top-generator"
}
  , Dc = {
    class: "generator-page__top-generator__steps"
}
  , kc = ["onClick"]
  , Bc = {
    class: "step-title"
}
  , Vc = {
    key: 0,
    class: "generator-page__top-result"
}
  , Fc = {
    class: "title"
}
  , Wc = {
    key: 0,
    class: "image",
    alt: "loading"
}
  , Hc = ["src", "alt"]
  , Gc = ["href"]
  , jc = ["innerHTML"]
  , os = he({
    __name: "[slug]",
    async setup(t) {
        let e, i;
        const n = new $s
          , {t: a, locale: s} = wi()
          , o = Ps()
          , l = Rs()
          , r = Is()
          , d = Ls()
          , c = Os()
          , u = bi()
          , p = Ds()
          , m = ks()
          , g = Bs()
          , {initialState: w, url: b} = Vs()
          , h = oe( () => {
            var k;
            return (k = js.find(ne => ne.locale === s.value)) == null ? void 0 : k.lcid
        }
        );
        b.protocol = "https";
        const v = oe( () => l.params.slug)
          , f = z(!0)
          , _ = z(!1)
          , S = z("loading")
          , I = z()
          , j = z()
          , P = z()
          , C = z(0)
          , M = z(!1)
          , D = z({})
          , L = z({})
          , E = z({})
          , R = z()
          , V = z()
          , $ = z()
          , F = z({})
          , N = z()
          , Q = z()
          , ce = Wi({})
          , ge = Wi({})
          , A = z()
          , U = z()
          , K = oe( () => a(`pages.generator.statuses.${S.value}-title`))
          , G = oe( () => a(`pages.generator.statuses.${S.value}-description`))
          , ie = oe( () => {
            const k = () => {
                var J;
                return (J = u.generatorForm) == null ? void 0 : J.steps.reduce( (q, Y) => [...q, ...Y.fields ? Y.fields : []], []).findIndex(q => q.type !== "file" && q.required && !D.value[q.input_name] || q.type === "file" && q.required && !L.value[`image${q.index}`])
            }
              , ne = () => {
                var J;
                return (J = u.generatorForm) == null ? void 0 : J.steps.reduce( (q, Y) => [...q, ...Y.fields ? Y.fields : []], []).findIndex(q => {
                    var Y;
                    return q.type !== "file" && q.regular_expression && ((Y = A.value) == null ? void 0 : Y.value[q.input_name].$invalid)
                }
                )
            }
            ;
            return k() !== -1 ? "invalid" : ne() !== -1 ? "regex-invalid" : "valid"
        }
        )
          , ve = oe( () => {
            var k;
            return $.value ? $.value.result_image_with_watermark ? `${Ue}/media/${$.value.result_image_with_watermark}` : `${Ue}/media/${$.value.result_pdf_with_watermark}` : `${Ue}/media/${(k = u.generatorForm) == null ? void 0 : k.preview}`
        }
        )
          , ye = oe( () => {
            var k, ne, J;
            return (k = u.generatorForm) != null && k.is_pdf ? $.value ? "/pdf.png" : `${Ue}/media/${(ne = u.generatorForm) == null ? void 0 : ne.preview}` : $.value && $.value.result_image_with_watermark ? `${Ue}/media/${$.value.result_image_with_watermark}` : `${Ue}/media/${(J = u.generatorForm) == null ? void 0 : J.preview}`
        }
        )
          , Ke = async () => {
            var ne, J, q;
            const k = Y => Y.result_image_with_watermark !== void 0;
            try {
                const Y = await n.getResult((ne = V.value) == null ? void 0 : ne.id);
                if (S.value = Y.status,
                k(Y)) {
                    if ($.value = Y,
                    M.value = !1,
                    Y.status === "end") {
                        typeof N.value == "number" && clearInterval(N.value),
                        (J = I.value.modal) == null || J.close(),
                        M.value = !1,
                        Sn.value && ((q = document.body.querySelector(".generator-page__top-result")) == null || q.scrollIntoView({
                            behavior: "smooth",
                            block: "center",
                            inline: "nearest"
                        }));
                        return
                    }
                } else
                    Y.status == "error" || Y.status === "fail" || Y.status === "mrz_error" || Y.status === "server_error" ? (M.value = !1,
                    typeof N.value == "number" && clearInterval(N.value),
                    setTimeout( () => {
                        var re;
                        (re = I.value.modal) == null || re.close(),
                        M.value = !1
                    }
                    , 5e3),
                    o == null || o.error(a("notyf.generation-failed"))) : Y.status == "user_code_error" && (typeof N.value == "number" && clearInterval(N.value),
                    setTimeout( () => {
                        var re;
                        (re = I.value.modal) == null || re.close(),
                        M.value = !1
                    }
                    , 3e3),
                    o == null || o.error(a("notyf.generation-failed")))
            } catch (Y) {
                console.error(Y),
                typeof N.value == "number" && clearInterval(N.value),
                setTimeout( () => {
                    var re;
                    (re = I.value.modal) == null || re.close(),
                    M.value = !1
                }
                , 3e3);
                return
            }
        }
          , bt = () => {
            var J;
            const k = q => {
                let Y = {};
                return q.required && (Y = {
                    ...Y,
                    required: c.required
                }),
                q.regular_expression && (Y = {
                    ...Y,
                    regex: Gi.withMessage(a("validations.regex"), Gi.regex(new RegExp(q.regular_expression)))
                }),
                Y
            }
            ;
            D.value = {},
            L.value = {};
            let ne = 0;
            (J = u.generatorForm) == null || J.steps.forEach(q => {
                var Y;
                (Y = q.fields) == null || Y.forEach(re => {
                    re.type === "file" ? (ne++,
                    re.index = ne,
                    L.value[`image${re.index}`] = null,
                    ge[`image${re.index}`] = k(re)) : (ce[re.input_name] = k(re),
                    re.value ? D.value[re.input_name] = re.value : D.value[re.input_name] = "")
                }
                )
            }
            ),
            A.value = Hi(ce, D, {
                $externalResults: F
            }),
            U.value = Hi(ge, L, {
                $externalResults: F
            }),
            C.value = 0
        }
          , yt = async () => {
            var k;
            if (d.isLoggedIn && V.value) {
                const ne = {
                    generator_item: V.value.id
                };
                try {
                    await m.addItemToCart(ne),
                    o == null || o.success(a("notyf.added-to-cart"))
                } catch (J) {
                    J.data.detail ? o == null || o.error(J.data.detail) : J.data.generator_item ? o == null || o.error(a("notyf.already-added")) : o == null || o.error(J.data)
                }
            } else
                (k = Gs.value.modal) == null || k.open()
        }
          , _t = async () => {
            var ne, J, q, Y, re;
            if (M.value || !((ne = A == null ? void 0 : A.value) != null && ne.value) || !((J = U.value) != null && J.value))
                return;
            if (!g) {
                o == null || o.warning(a("notyf.cannot-init-recaptcha"));
                return
            }
            await A.value.value.$validate() && await U.value.value.$validate() || A.value.value.$errors.forEach(Ie => {
                Ie.$validator
            }
            ),
            M.value = !0,
            M.value = !1,
            S.value = "loading",
            (q = I.value.modal) == null || q.open(),
            await g.recaptchaLoaded();
            const k = await g.executeRecaptcha("login");
            Q.value = k,
            E.value = {
                ...L.value,
                ...de(u.croppedImages),
                data: D.value,
                generator: (Y = u.generatorForm) == null ? void 0 : Y.id,
                g_recaptcha_response: Q.value
            };
            try {
                V.value = await n.sendFormData(E.value),
                R.value = "ok",
                R.value === "ok" && V.value && (N.value = setInterval(Ke, 1e3))
            } catch (Ie) {
                Ie.status === 400 ? (F.value = Ie.data,
                o == null || o.error(Ie.data.detail)) : Ie.data.detail ? o == null || o.error(Ie.data.detail) : o == null || o.error(Ie.data),
                R.value = "bad",
                (re = I.value.modal) == null || re.close(),
                M.value = !1
            }
        }
          , pt = async k => {
            try {
                L.value = {},
                u.croppedImages = {},
                E.value = {},
                await u.fetchGeneratorForm(v.value),
                bt(),
                k === "change" && ($.value = void 0),
                f.value = !0
            } catch (ne) {
                console.error(ne),
                r.push({
                    name: "index"
                })
            }
        }
          , ft = () => {
            const k = de(u.generatorForm) || {}
              , ne = Object.keys(k).filter(q => q.includes("face_cropper") && k[q] === !0).map(q => q + "_type");
            let J = {};
            return ne.forEach(q => {
                Cn(k[q]) || ua(k[q]) && (J[q.split("_")[0]] = k[q])
            }
            ),
            u.generatorsToUpdate.value = J,
            J
        }
        ;
        pe(v, async (k, ne) => {
            ne !== k && k && await pt("change").then( () => ft())
        }
        ),
        Fs({
            title: oe( () => {
                var k;
                return ((k = u.generatorForm) == null ? void 0 : k.name) + " — Verif Tools"
            }
            ),
            htmlAttrs: {
                lang: s.value
            },
            meta: [{
                property: "og:description",
                content: oe( () => {
                    var k;
                    return `${a("meta.you-can-create")}${(k = u.generatorForm) == null ? void 0 : k.name}${a("meta.no-photoshop")}`
                }
                )
            }, {
                name: "description",
                content: oe( () => {
                    var k;
                    return `${a("meta.you-can-create")}${(k = u.generatorForm) == null ? void 0 : k.name}${a("meta.no-photoshop")}`
                }
                )
            }, {
                property: "og:title",
                content: oe( () => {
                    var k;
                    return `${(k = u.generatorForm) == null ? void 0 : k.name}${a("meta.online-generator")}`
                }
                )
            }, {
                property: "og:type",
                content: "article"
            }, {
                property: "og:image",
                content: oe( () => ye.value)
            }, {
                property: "og:site_name",
                content: oe( () => {
                    var k;
                    return (k = u.generatorForm) == null ? void 0 : k.name
                }
                )
            }, {
                property: "og:locale",
                content: oe( () => h.value).value
            }]
        }),
        u.generatorForm || ([e,i] = Ws( () => pt("fetch").then( () => {
            ft()
        }
        )),
        await e,
        i()),
        pn(async () => {
            await pt("fetch").then( () => {
                ft()
            }
            )
        }
        ),
        pe( () => {
            var k;
            return (k = u.generatorForm) == null ? void 0 : k.name
        }
        , () => {
            const k = document.querySelector("div[slug]");
            k && k.removeAttribute("slug")
        }
        );
        const Ht = oe( () => k => {
            var J;
            return {
                [`els${((J = u.generatorForm) == null ? void 0 : J.steps.length) || 0}`]: !0,
                active: C.value === k
            }
        }
        )
          , ls = oe( () => {
            var k;
            return {
                "is-active": C.value === (((k = u.generatorForm) == null ? void 0 : k.steps.length) || 0) - 1
            }
        }
        )
          , ds = oe( () => !!u.generatorForm)
          , cs = oe( () => {
            var k;
            return ((k = u.generatorForm) == null ? void 0 : k.steps) || []
        }
        );
        Ae( () => {
            _.value = !0,
            bt()
        }
        );
        const Ri = z(0)
          , Ii = z(0);
        return (k, ne) => {
            var Li, Oi, Di, ki, Bi, Vi;
            const J = Pe
              , q = Mc
              , Y = ea
              , re = Ks
              , Ie = vs
              , us = ws
              , hs = Me("ClientOnly")
              , ps = ot("lazy");
            return T(),
            B("div", Cc, [x("div", zc, [x("div", {
                class: se(["generator-page__top-top-up", y(d).isLoggedIn && "is-auth"])
            }, [x("div", null, [x("p", Ac, ae(k.$t("pages.cart.balance")), 1), x("p", $c, " $ " + ae(Number((Oi = (Li = y(d).user) == null ? void 0 : Li.pocket) == null ? void 0 : Oi.balance).toFixed(2)), 1)]), O(J, {
                variant: "green",
                onClick: ne[0] || (ne[0] = Be => j.value.modal.open())
            }, {
                default: Z( () => [lt(ae(k.$t("pages.cart.top-up")), 1)]),
                _: 1
            })], 2), x("div", Pc, [x("h1", Rc, ae((Di = y(u).generatorForm) == null ? void 0 : Di.name), 1), x("div", null, [Ic, x("span", {
                itemprop: "price",
                content: (ki = y(u).generatorForm) == null ? void 0 : ki.price,
                class: "price"
            }, ae((Bi = y(u).generatorForm) == null ? void 0 : Bi.price), 9, Lc)])]), x("section", Oc, [x("div", Dc, [(T(!0),
            B(be, null, je((Vi = y(u).generatorForm) == null ? void 0 : Vi.steps, (Be, Ne) => (T(),
            B("div", {
                class: se(["step", Ht.value(Ne)]),
                onClick: Nc => C.value = Ne
            }, [x("span", Bc, ae(k.$t("pages.generator.step")) + " " + ae(Ne + 1), 1)], 10, kc))), 256))]), O(oi, {
                name: "fade-slow"
            }, {
                default: Z( () => [Se(x("div", {
                    class: se(["generator-page__top-generator__form", ls.value])
                }, [x("form", {
                    class: "form",
                    onSubmit: at(_t, ["prevent"])
                }, [(T(!0),
                B(be, null, je(cs.value, (Be, Ne) => (T(),
                H(q, {
                    class: se(C.value === Ne && "is-active"),
                    step: Be,
                    formData: D.value,
                    imagesValidation: U.value,
                    validation: A.value,
                    externalResults: F.value,
                    images: L.value
                }, null, 8, ["class", "step", "formData", "imagesValidation", "validation", "externalResults", "images"]))), 256))], 32), O(Y, {
                    class: "form-submit",
                    status: ie.value,
                    disabled: ie.value !== "valid",
                    onClick: _t
                }, null, 8, ["status", "disabled"])], 2), [[_i, ds.value]])]),
                _: 1
            })]), y(u).generatorForm ? (T(),
            B("section", Vc, [x("div", null, [x("h2", Fc, ae(k.$t("pages.generator.result")), 1), M.value ? Se((T(),
            B("img", Wc, null, 512)), [[ps, "/gif/loader.gif"]]) : (T(),
            B("img", {
                key: 1,
                itemprop: "image",
                class: "image",
                src: ye.value,
                width: "300",
                onLoad: ne[1] || (ne[1] = Be => {
                    const Ne = Be.target;
                    Ri.value = Ne.naturalWidth,
                    Ii.value = Ne.naturalHeight
                }
                ),
                onClick: ne[2] || (ne[2] = Be => P.value.open(ye.value, y(u).generatorForm.name, Ri.value, Ii.value)),
                alt: `${y(u).generatorForm.name}`
            }, null, 40, Hc)), x("a", {
                class: "button",
                href: ve.value,
                download: ""
            }, ae(k.$t("download")), 9, Gc), $.value ? (T(),
            H(J, {
                key: 2,
                variant: "green",
                style: {
                    color: "#ffffff"
                },
                onClick: yt
            }, {
                default: Z( () => [lt(ae(y(d).isLoggedIn ? k.$t("pages.generator.add-to-cart") : k.$t("pages.generator.download-without-watermark")) + " ", 1), y(d).isLoggedIn ? (T(),
                H(Je(y(Hs)), {
                    key: 0,
                    class: "cart-icon"
                })) : X("", !0)]),
                _: 1
            })) : X("", !0)])])) : X("", !0)]), O(oi, {
                name: "fade"
            }, {
                default: Z( () => {
                    var Be;
                    return [(Be = y(u).generatorForm) != null && Be.description && y(l).name === "slug" ? (T(),
                    B("div", {
                        key: 0,
                        itemprop: "description",
                        class: se(["generator-description", y(p).isRtl && "rtl"])
                    }, [x("div", {
                        class: "content",
                        id: "generator-description__content",
                        innerHTML: y(u).generatorForm.description
                    }, null, 8, jc)], 2)) : X("", !0)]
                }
                ),
                _: 1
            }), O(hs, null, {
                default: Z( () => [O(re, {
                    status: K.value,
                    description: G.value,
                    ref_key: "statusModal",
                    ref: I
                }, null, 8, ["status", "description"]), O(Ie, {
                    ref_key: "imagePreviewModal",
                    ref: P
                }, null, 512), O(us, {
                    ref_key: "topUpModal",
                    ref: j
                }, null, 512)]),
                _: 1
            })])
        }
    }
});
typeof ji == "function" && ji(os);
const Kc = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: os
}, Symbol.toStringTag, {
    value: "Module"
}));
export {Jd as _, $d as a, xi as b, ec as c, Kc as d, Un as f, tc as g, Ti as r};
