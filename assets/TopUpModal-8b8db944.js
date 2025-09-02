import {d as T, E as u, $ as V, ad as W, o as R, a as U, a1 as B, g as Z, D as G, U as j, c as A, G as q, aE as H, q as K, w as F, b as c, n as $, t as S, I as X, J, u as P, K as Y, e as M, p as Q, F as ee, f as te, A as se, L as ie, M as ne, O as ae, _ as oe} from "./index-fd8d0c4e.js";
/*!
  * PhotoSwipe Lightbox 5.4.4 - https://photoswipe.com
  * (c) 2024 Dmytro Semenov
  */
function L(n, e, s) {
    const t = document.createElement(e);
    return n && (t.className = n),
    s && s.appendChild(t),
    t
}
function le(n, e, s) {
    let t = `translate3d(${n}px,${e || 0}px,0)`;
    return s !== void 0 && (t += ` scale3d(${s},${s},1)`),
    t
}
function z(n, e, s) {
    n.style.width = typeof e == "number" ? `${e}px` : e,
    n.style.height = typeof s == "number" ? `${s}px` : s
}
const p = {
    IDLE: "idle",
    LOADING: "loading",
    LOADED: "loaded",
    ERROR: "error"
};
function re(n) {
    return "button"in n && n.button === 1 || n.ctrlKey || n.metaKey || n.altKey || n.shiftKey
}
function D(n, e, s=document) {
    let t = [];
    if (n instanceof Element)
        t = [n];
    else if (n instanceof NodeList || Array.isArray(n))
        t = Array.from(n);
    else {
        const i = typeof n == "string" ? n : e;
        i && (t = Array.from(s.querySelectorAll(i)))
    }
    return t
}
function he(n) {
    return typeof n == "function" && n.prototype && n.prototype.goTo
}
function k() {
    return !!(navigator.vendor && navigator.vendor.match(/apple/i))
}
class de {
    constructor(e, s) {
        this.type = e,
        this.defaultPrevented = !1,
        s && Object.assign(this, s)
    }
    preventDefault() {
        this.defaultPrevented = !0
    }
}
class ce {
    constructor() {
        this._listeners = {},
        this._filters = {},
        this.pswp = void 0,
        this.options = void 0
    }
    addFilter(e, s, t=100) {
        var i, a, o;
        this._filters[e] || (this._filters[e] = []),
        (i = this._filters[e]) === null || i === void 0 || i.push({
            fn: s,
            priority: t
        }),
        (a = this._filters[e]) === null || a === void 0 || a.sort( (r, l) => r.priority - l.priority),
        (o = this.pswp) === null || o === void 0 || o.addFilter(e, s, t)
    }
    removeFilter(e, s) {
        this._filters[e] && (this._filters[e] = this._filters[e].filter(t => t.fn !== s)),
        this.pswp && this.pswp.removeFilter(e, s)
    }
    applyFilters(e, ...s) {
        var t;
        return (t = this._filters[e]) === null || t === void 0 || t.forEach(i => {
            s[0] = i.fn.apply(this, s)
        }
        ),
        s[0]
    }
    on(e, s) {
        var t, i;
        this._listeners[e] || (this._listeners[e] = []),
        (t = this._listeners[e]) === null || t === void 0 || t.push(s),
        (i = this.pswp) === null || i === void 0 || i.on(e, s)
    }
    off(e, s) {
        var t;
        this._listeners[e] && (this._listeners[e] = this._listeners[e].filter(i => s !== i)),
        (t = this.pswp) === null || t === void 0 || t.off(e, s)
    }
    dispatch(e, s) {
        var t;
        if (this.pswp)
            return this.pswp.dispatch(e, s);
        const i = new de(e,s);
        return (t = this._listeners[e]) === null || t === void 0 || t.forEach(a => {
            a.call(this, i)
        }
        ),
        i
    }
}
class pe {
    constructor(e, s) {
        if (this.element = L("pswp__img pswp__img--placeholder", e ? "img" : "div", s),
        e) {
            const t = this.element;
            t.decoding = "async",
            t.alt = "",
            t.src = e,
            t.setAttribute("role", "presentation")
        }
        this.element.setAttribute("aria-hidden", "true")
    }
    setDisplayedSize(e, s) {
        this.element && (this.element.tagName === "IMG" ? (z(this.element, 250, "auto"),
        this.element.style.transformOrigin = "0 0",
        this.element.style.transform = le(0, 0, e / 250)) : z(this.element, e, s))
    }
    destroy() {
        var e;
        (e = this.element) !== null && e !== void 0 && e.parentNode && this.element.remove(),
        this.element = null
    }
}
class ue {
    constructor(e, s, t) {
        this.instance = s,
        this.data = e,
        this.index = t,
        this.element = void 0,
        this.placeholder = void 0,
        this.slide = void 0,
        this.displayedImageWidth = 0,
        this.displayedImageHeight = 0,
        this.width = Number(this.data.w) || Number(this.data.width) || 0,
        this.height = Number(this.data.h) || Number(this.data.height) || 0,
        this.isAttached = !1,
        this.hasSlide = !1,
        this.isDecoding = !1,
        this.state = p.IDLE,
        this.data.type ? this.type = this.data.type : this.data.src ? this.type = "image" : this.type = "html",
        this.instance.dispatch("contentInit", {
            content: this
        })
    }
    removePlaceholder() {
        this.placeholder && !this.keepPlaceholder() && setTimeout( () => {
            this.placeholder && (this.placeholder.destroy(),
            this.placeholder = void 0)
        }
        , 1e3)
    }
    load(e, s) {
        if (this.slide && this.usePlaceholder())
            if (this.placeholder) {
                const t = this.placeholder.element;
                t && !t.parentElement && this.slide.container.prepend(t)
            } else {
                const t = this.instance.applyFilters("placeholderSrc", this.data.msrc && this.slide.isFirstSlide ? this.data.msrc : !1, this);
                this.placeholder = new pe(t,this.slide.container)
            }
        this.element && !s || this.instance.dispatch("contentLoad", {
            content: this,
            isLazy: e
        }).defaultPrevented || (this.isImageContent() ? (this.element = L("pswp__img", "img"),
        this.displayedImageWidth && this.loadImage(e)) : (this.element = L("pswp__content", "div"),
        this.element.innerHTML = this.data.html || ""),
        s && this.slide && this.slide.updateContentSize(!0))
    }
    loadImage(e) {
        var s, t;
        if (!this.isImageContent() || !this.element || this.instance.dispatch("contentLoadImage", {
            content: this,
            isLazy: e
        }).defaultPrevented)
            return;
        const i = this.element;
        this.updateSrcsetSizes(),
        this.data.srcset && (i.srcset = this.data.srcset),
        i.src = (s = this.data.src) !== null && s !== void 0 ? s : "",
        i.alt = (t = this.data.alt) !== null && t !== void 0 ? t : "",
        this.state = p.LOADING,
        i.complete ? this.onLoaded() : (i.onload = () => {
            this.onLoaded()
        }
        ,
        i.onerror = () => {
            this.onError()
        }
        )
    }
    setSlide(e) {
        this.slide = e,
        this.hasSlide = !0,
        this.instance = e.pswp
    }
    onLoaded() {
        this.state = p.LOADED,
        this.slide && this.element && (this.instance.dispatch("loadComplete", {
            slide: this.slide,
            content: this
        }),
        this.slide.isActive && this.slide.heavyAppended && !this.element.parentNode && (this.append(),
        this.slide.updateContentSize(!0)),
        (this.state === p.LOADED || this.state === p.ERROR) && this.removePlaceholder())
    }
    onError() {
        this.state = p.ERROR,
        this.slide && (this.displayError(),
        this.instance.dispatch("loadComplete", {
            slide: this.slide,
            isError: !0,
            content: this
        }),
        this.instance.dispatch("loadError", {
            slide: this.slide,
            content: this
        }))
    }
    isLoading() {
        return this.instance.applyFilters("isContentLoading", this.state === p.LOADING, this)
    }
    isError() {
        return this.state === p.ERROR
    }
    isImageContent() {
        return this.type === "image"
    }
    setDisplayedSize(e, s) {
        if (this.element && (this.placeholder && this.placeholder.setDisplayedSize(e, s),
        !this.instance.dispatch("contentResize", {
            content: this,
            width: e,
            height: s
        }).defaultPrevented && (z(this.element, e, s),
        this.isImageContent() && !this.isError()))) {
            const t = !this.displayedImageWidth && e;
            this.displayedImageWidth = e,
            this.displayedImageHeight = s,
            t ? this.loadImage(!1) : this.updateSrcsetSizes(),
            this.slide && this.instance.dispatch("imageSizeChange", {
                slide: this.slide,
                width: e,
                height: s,
                content: this
            })
        }
    }
    isZoomable() {
        return this.instance.applyFilters("isContentZoomable", this.isImageContent() && this.state !== p.ERROR, this)
    }
    updateSrcsetSizes() {
        if (!this.isImageContent() || !this.element || !this.data.srcset)
            return;
        const e = this.element
          , s = this.instance.applyFilters("srcsetSizesWidth", this.displayedImageWidth, this);
        (!e.dataset.largestUsedSize || s > parseInt(e.dataset.largestUsedSize, 10)) && (e.sizes = s + "px",
        e.dataset.largestUsedSize = String(s))
    }
    usePlaceholder() {
        return this.instance.applyFilters("useContentPlaceholder", this.isImageContent(), this)
    }
    lazyLoad() {
        this.instance.dispatch("contentLazyLoad", {
            content: this
        }).defaultPrevented || this.load(!0)
    }
    keepPlaceholder() {
        return this.instance.applyFilters("isKeepingPlaceholder", this.isLoading(), this)
    }
    destroy() {
        this.hasSlide = !1,
        this.slide = void 0,
        !this.instance.dispatch("contentDestroy", {
            content: this
        }).defaultPrevented && (this.remove(),
        this.placeholder && (this.placeholder.destroy(),
        this.placeholder = void 0),
        this.isImageContent() && this.element && (this.element.onload = null,
        this.element.onerror = null,
        this.element = void 0))
    }
    displayError() {
        if (this.slide) {
            var e, s;
            let t = L("pswp__error-msg", "div");
            t.innerText = (e = (s = this.instance.options) === null || s === void 0 ? void 0 : s.errorMsg) !== null && e !== void 0 ? e : "",
            t = this.instance.applyFilters("contentErrorElement", t, this),
            this.element = L("pswp__content pswp__error-msg-container", "div"),
            this.element.appendChild(t),
            this.slide.container.innerText = "",
            this.slide.container.appendChild(this.element),
            this.slide.updateContentSize(!0),
            this.removePlaceholder()
        }
    }
    append() {
        if (this.isAttached || !this.element)
            return;
        if (this.isAttached = !0,
        this.state === p.ERROR) {
            this.displayError();
            return
        }
        if (this.instance.dispatch("contentAppend", {
            content: this
        }).defaultPrevented)
            return;
        const e = "decode"in this.element;
        this.isImageContent() ? e && this.slide && (!this.slide.isActive || k()) ? (this.isDecoding = !0,
        this.element.decode().catch( () => {}
        ).finally( () => {
            this.isDecoding = !1,
            this.appendImage()
        }
        )) : this.appendImage() : this.slide && !this.element.parentNode && this.slide.container.appendChild(this.element)
    }
    activate() {
        this.instance.dispatch("contentActivate", {
            content: this
        }).defaultPrevented || !this.slide || (this.isImageContent() && this.isDecoding && !k() ? this.appendImage() : this.isError() && this.load(!1, !0),
        this.slide.holderElement && this.slide.holderElement.setAttribute("aria-hidden", "false"))
    }
    deactivate() {
        this.instance.dispatch("contentDeactivate", {
            content: this
        }),
        this.slide && this.slide.holderElement && this.slide.holderElement.setAttribute("aria-hidden", "true")
    }
    remove() {
        this.isAttached = !1,
        !this.instance.dispatch("contentRemove", {
            content: this
        }).defaultPrevented && (this.element && this.element.parentNode && this.element.remove(),
        this.placeholder && this.placeholder.element && this.placeholder.element.remove())
    }
    appendImage() {
        this.isAttached && (this.instance.dispatch("contentAppendImage", {
            content: this
        }).defaultPrevented || (this.slide && this.element && !this.element.parentNode && this.slide.container.appendChild(this.element),
        (this.state === p.LOADED || this.state === p.ERROR) && this.removePlaceholder()))
    }
}
function me(n, e) {
    if (n.getViewportSizeFn) {
        const s = n.getViewportSizeFn(n, e);
        if (s)
            return s
    }
    return {
        x: document.documentElement.clientWidth,
        y: window.innerHeight
    }
}
function O(n, e, s, t, i) {
    let a = 0;
    if (e.paddingFn)
        a = e.paddingFn(s, t, i)[n];
    else if (e.padding)
        a = e.padding[n];
    else {
        const o = "padding" + n[0].toUpperCase() + n.slice(1);
        e[o] && (a = e[o])
    }
    return Number(a) || 0
}
function fe(n, e, s, t) {
    return {
        x: e.x - O("left", n, e, s, t) - O("right", n, e, s, t),
        y: e.y - O("top", n, e, s, t) - O("bottom", n, e, s, t)
    }
}
const x = 4e3;
class ve {
    constructor(e, s, t, i) {
        this.pswp = i,
        this.options = e,
        this.itemData = s,
        this.index = t,
        this.panAreaSize = null,
        this.elementSize = null,
        this.fit = 1,
        this.fill = 1,
        this.vFill = 1,
        this.initial = 1,
        this.secondary = 1,
        this.max = 1,
        this.min = 1
    }
    update(e, s, t) {
        const i = {
            x: e,
            y: s
        };
        this.elementSize = i,
        this.panAreaSize = t;
        const a = t.x / i.x
          , o = t.y / i.y;
        this.fit = Math.min(1, a < o ? a : o),
        this.fill = Math.min(1, a > o ? a : o),
        this.vFill = Math.min(1, o),
        this.initial = this._getInitial(),
        this.secondary = this._getSecondary(),
        this.max = Math.max(this.initial, this.secondary, this._getMax()),
        this.min = Math.min(this.fit, this.initial, this.secondary),
        this.pswp && this.pswp.dispatch("zoomLevelsUpdate", {
            zoomLevels: this,
            slideData: this.itemData
        })
    }
    _parseZoomLevelOption(e) {
        const s = e + "ZoomLevel"
          , t = this.options[s];
        if (t)
            return typeof t == "function" ? t(this) : t === "fill" ? this.fill : t === "fit" ? this.fit : Number(t)
    }
    _getSecondary() {
        let e = this._parseZoomLevelOption("secondary");
        return e || (e = Math.min(1, this.fit * 3),
        this.elementSize && e * this.elementSize.x > x && (e = x / this.elementSize.x),
        e)
    }
    _getInitial() {
        return this._parseZoomLevelOption("initial") || this.fit
    }
    _getMax() {
        return this._parseZoomLevelOption("max") || Math.max(1, this.fit * 4)
    }
}
function N(n, e, s) {
    const t = e.createContentFromData(n, s);
    let i;
    const {options: a} = e;
    if (a) {
        i = new ve(a,n,-1);
        let o;
        e.pswp ? o = e.pswp.viewportSize : o = me(a, e);
        const r = fe(a, o, n, s);
        i.update(t.width, t.height, r)
    }
    return t.lazyLoad(),
    i && t.setDisplayedSize(Math.ceil(t.width * i.initial), Math.ceil(t.height * i.initial)),
    t
}
function ge(n, e) {
    const s = e.getItemData(n);
    if (!e.dispatch("lazyLoadSlide", {
        index: n,
        itemData: s
    }).defaultPrevented)
        return N(s, e, n)
}
class _e extends ce {
    getNumItems() {
        var e;
        let s = 0;
        const t = (e = this.options) === null || e === void 0 ? void 0 : e.dataSource;
        t && "length"in t ? s = t.length : t && "gallery"in t && (t.items || (t.items = this._getGalleryDOMElements(t.gallery)),
        t.items && (s = t.items.length));
        const i = this.dispatch("numItems", {
            dataSource: t,
            numItems: s
        });
        return this.applyFilters("numItems", i.numItems, t)
    }
    createContentFromData(e, s) {
        return new ue(e,this,s)
    }
    getItemData(e) {
        var s;
        const t = (s = this.options) === null || s === void 0 ? void 0 : s.dataSource;
        let i = {};
        Array.isArray(t) ? i = t[e] : t && "gallery"in t && (t.items || (t.items = this._getGalleryDOMElements(t.gallery)),
        i = t.items[e]);
        let a = i;
        a instanceof Element && (a = this._domElementToItemData(a));
        const o = this.dispatch("itemData", {
            itemData: a || {},
            index: e
        });
        return this.applyFilters("itemData", o.itemData, e)
    }
    _getGalleryDOMElements(e) {
        var s, t;
        return (s = this.options) !== null && s !== void 0 && s.children || (t = this.options) !== null && t !== void 0 && t.childSelector ? D(this.options.children, this.options.childSelector, e) || [] : [e]
    }
    _domElementToItemData(e) {
        const s = {
            element: e
        }
          , t = e.tagName === "A" ? e : e.querySelector("a");
        if (t) {
            s.src = t.dataset.pswpSrc || t.href,
            t.dataset.pswpSrcset && (s.srcset = t.dataset.pswpSrcset),
            s.width = t.dataset.pswpWidth ? parseInt(t.dataset.pswpWidth, 10) : 0,
            s.height = t.dataset.pswpHeight ? parseInt(t.dataset.pswpHeight, 10) : 0,
            s.w = s.width,
            s.h = s.height,
            t.dataset.pswpType && (s.type = t.dataset.pswpType);
            const a = e.querySelector("img");
            if (a) {
                var i;
                s.msrc = a.currentSrc || a.src,
                s.alt = (i = a.getAttribute("alt")) !== null && i !== void 0 ? i : ""
            }
            (t.dataset.pswpCropped || t.dataset.cropped) && (s.thumbCropped = !0)
        }
        return this.applyFilters("domItemData", s, e, t)
    }
    lazyLoadData(e, s) {
        return N(e, this, s)
    }
}
class ye extends _e {
    constructor(e) {
        super(),
        this.options = e || {},
        this._uid = 0,
        this.shouldOpen = !1,
        this._preloadedContent = void 0,
        this.onThumbnailsClick = this.onThumbnailsClick.bind(this)
    }
    init() {
        D(this.options.gallery, this.options.gallerySelector).forEach(e => {
            e.addEventListener("click", this.onThumbnailsClick, !1)
        }
        )
    }
    onThumbnailsClick(e) {
        if (re(e) || window.pswp)
            return;
        let s = {
            x: e.clientX,
            y: e.clientY
        };
        !s.x && !s.y && (s = null);
        let t = this.getClickedIndex(e);
        t = this.applyFilters("clickedIndex", t, e, this);
        const i = {
            gallery: e.currentTarget
        };
        t >= 0 && (e.preventDefault(),
        this.loadAndOpen(t, i, s))
    }
    getClickedIndex(e) {
        if (this.options.getClickedIndexFn)
            return this.options.getClickedIndexFn.call(this, e);
        const s = e.target
          , i = D(this.options.children, this.options.childSelector, e.currentTarget).findIndex(a => a === s || a.contains(s));
        return i !== -1 ? i : this.options.children || this.options.childSelector ? -1 : 0
    }
    loadAndOpen(e, s, t) {
        if (window.pswp || !this.options)
            return !1;
        if (!s && this.options.gallery && this.options.children) {
            const i = D(this.options.gallery);
            i[0] && (s = {
                gallery: i[0]
            })
        }
        return this.options.index = e,
        this.options.initialPointerPos = t,
        this.shouldOpen = !0,
        this.preload(e, s),
        !0
    }
    preload(e, s) {
        const {options: t} = this;
        s && (t.dataSource = s);
        const i = []
          , a = typeof t.pswpModule;
        if (he(t.pswpModule))
            i.push(Promise.resolve(t.pswpModule));
        else {
            if (a === "string")
                throw new Error("pswpModule as string is no longer supported");
            if (a === "function")
                i.push(t.pswpModule());
            else
                throw new Error("pswpModule is not valid")
        }
        typeof t.openPromise == "function" && i.push(t.openPromise()),
        t.preloadFirstSlide !== !1 && e >= 0 && (this._preloadedContent = ge(e, this));
        const o = ++this._uid;
        Promise.all(i).then(r => {
            if (this.shouldOpen) {
                const l = r[0];
                this._openPhotoswipe(l, o)
            }
        }
        )
    }
    _openPhotoswipe(e, s) {
        if (s !== this._uid && this.shouldOpen || (this.shouldOpen = !1,
        window.pswp))
            return;
        const t = typeof e == "object" ? new e.default(this.options) : new e(this.options);
        this.pswp = t,
        window.pswp = t,
        Object.keys(this._listeners).forEach(i => {
            var a;
            (a = this._listeners[i]) === null || a === void 0 || a.forEach(o => {
                t.on(i, o)
            }
            )
        }
        ),
        Object.keys(this._filters).forEach(i => {
            var a;
            (a = this._filters[i]) === null || a === void 0 || a.forEach(o => {
                t.addFilter(i, o.fn, o.priority)
            }
            )
        }
        ),
        this._preloadedContent && (t.contentLoader.addToCache(this._preloadedContent),
        this._preloadedContent = void 0),
        t.on("destroy", () => {
            this.pswp = void 0,
            delete window.pswp
        }
        ),
        t.init()
    }
    destroy() {
        var e;
        (e = this.pswp) === null || e === void 0 || e.destroy(),
        this.shouldOpen = !1,
        this._listeners = {},
        D(this.options.gallery, this.options.gallerySelector).forEach(s => {
            s.removeEventListener("click", this.onThumbnailsClick, !1)
        }
        )
    }
}
function $e(n) {
    return new Promise(e => {
        const s = new Image;
        s.onload = () => {
            URL.revokeObjectURL(s.src),
            e(s)
        }
        ,
        s.src = typeof n == "string" ? n : URL.createObjectURL(n)
    }
    )
}
function Re(n) {
    return new Promise(e => {
        const s = new FileReader;
        s.onload = t => {
            var i;
            e((i = t.target) == null ? void 0 : i.result)
        }
        ,
        s.readAsDataURL(n)
    }
    )
}
async function we(n, e) {
    try {
        const s = await fetch(n);
        if (s.status !== 200)
            throw new Error("Bad url for image");
        const t = await s.blob();
        if (!t)
            throw new Error("Failed to create blob");
        const i = new Image;
        if (i.src = URL.createObjectURL(t),
        !i.src)
            throw new Error("Failed to set image source");
        return new Promise( (a, o) => {
            i.onload = () => {
                const r = i.width
                  , l = i.height;
                URL.revokeObjectURL(i.src),
                a({
                    src: n,
                    alt: e,
                    width: r,
                    height: l
                })
            }
            ,
            i.onerror = () => {
                o(new Error("Failed to load image"))
            }
        }
        )
    } catch (s) {
        throw new Error(`Error getting image dimensions: ${s}`)
    }
}
async function ze(n) {
    const s = await (await fetch(n)).blob()
      , t = new FileReader;
    return new Promise( (i, a) => {
        t.onload = () => {
            const o = new Image;
            o.onload = () => {
                const r = document.createElement("canvas")
                  , l = r.getContext("2d");
                r.width = o.width,
                r.height = o.height,
                l == null || l.drawImage(o, 0, 0);
                const g = l == null ? void 0 : l.getImageData(0, 0, o.width, o.height);
                i(g)
            }
            ,
            o.src = t.result
        }
        ,
        t.onerror = a,
        t.readAsDataURL(s)
    }
    )
}
function Fe(n) {
    if (!n)
        return "";
    const e = "https://api.veriftools.com";
    return n.includes(e) ? n.replace(" ", "%20") : `${e}/media/${n.replace(" ", "%20")}`
}
const Ie = {
    style: {
        display: "none"
    }
}
  , Me = T({
    __name: "ImagePreviewModal",
    props: {
        shouldReset: {
            type: Boolean,
            default: !1
        }
    },
    setup(n, {expose: e}) {
        const s = n
          , t = u(!1)
          , i = u("")
          , a = u("image preview")
          , o = u(0)
          , r = u({})
          , l = (y, m, v, C) => {
            t.value = !0,
            i.value = y,
            a.value = m || a.value,
            v && C && (r.value = {
                src: y,
                alt: m,
                width: v,
                height: C
            })
        }
          , g = () => {
            s.shouldReset && (r.value = {}),
            t.value = !1
        }
          , _ = {
            maxZoomLevel: 4,
            allowPanToNext: !1,
            bgOpacity: .5,
            wheelToZoom: !0,
            pswpModule: () => B( () => import("./photoswipe.esm-3ee328cd.js"), [])
        }
          , h = new ye(_);
        return h.init(),
        h.on("close", () => g()),
        V(t, async y => {
            var m;
            if (y) {
                document.body.classList.toggle("noscroll");
                try {
                    if (!((m = r.value) != null && m.width)) {
                        const v = await we(i.value, a.value);
                        r.value = v
                    }
                    h.loadAndOpen(o.value, [r.value])
                } catch (v) {
                    console.warn("Something went wrong: ", v),
                    t.value = !1
                }
            } else
                document.body.classList.remove("noscroll")
        }
        ),
        W( () => {
            h.destroy()
        }
        ),
        e({
            isOpen: t,
            open: l,
            close: g
        }),
        (y, m) => (R(),
        U("div", Ie))
    }
});
const Ee = {
    class: "topup"
}
  , Se = {
    for: "amount"
}
  , be = ["placeholder"]
  , Le = ["data-value", "onClick"]
  , De = ["value"]
  , Ce = {
    class: "p1"
}
  , Pe = T({
    __name: "TopUpModal",
    setup(n, {expose: e}) {
        Z();
        const s = G()
          , t = u()
          , i = u(!1)
          , a = u(!1)
          , o = u()
          , r = u({})
          , l = u(!1)
          , g = j.Instance
          , _ = [{
            value: "litecoin",
            label: A( () => "Litecoin").value
        }, {
            value: "dogecoin",
            label: A( () => "Dogecoin").value
        }, {
            value: "bitcart_usdt",
            label: A( () => "Bitcoin, USDT (trc20)").value
        }]
          , h = u({
            amount: "30",
            payment_type: _[0].value
        })
          , y = {
            amount: {
                required: s.required,
                minValue: s.minValue(5)
            },
            payment_type: {
                required: s.required
            }
        }
          , m = q(y, h.value, {
            $externalResults: r
        });
        H(o, () => a.value = !1);
        const v = () => /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
          , C = async w => {
            if (w.preventDefault(),
            !(i.value || l.value)) {
                if (l.value = !0,
                !await m.value.$validate()) {
                    l.value = !1;
                    return
                }
                try {
                    const {amount: d, payment_type: b} = h.value;
                    if (se)
                        if (!b || !d) {
                            l.value = !1;
                            return
                        } else if (v()) {
                            const I = window.open("https://veriftools.net/img/svg/logo.svg", "_blank");
                            if (!I) {
                                l.value = !1;
                                return
                            }
                            try {
                                const f = (await g.payment({
                                    amount: d,
                                    payment_type: b
                                })).link;
                                I.location.href = f
                            } catch (E) {
                                console.error(E),
                                l.value = !1,
                                I.close()
                            }
                        } else {
                            const E = (await g.payment({
                                amount: d,
                                payment_type: b
                            })).link;
                            window.open(E, "_blank")
                        }
                } catch (d) {
                    console.error(d),
                    l.value = !1;
                    return
                }
                l.value = !1
            }
        }
        ;
        return e({
            modal: t
        }),
        (w, d) => {
            const b = ie
              , I = ne
              , E = ae;
            return R(),
            K(E, {
                ref_key: "modal",
                ref: t
            }, {
                default: F( () => [c("div", Ee, [c("form", {
                    class: "topup-form",
                    onSubmit: C
                }, [c("div", {
                    class: $(["topup-form__field", {
                        "is-processing": l.value
                    }])
                }, [c("label", Se, S(w.$t("components.partials.cart.amount")), 1), X(c("input", {
                    class: $(["input", P(m).amount.$error && "error"]),
                    type: "number",
                    name: "amount",
                    id: "amount",
                    step: "0.01",
                    placeholder: w.$t("components.partials.cart.amount-placeholder"),
                    "onUpdate:modelValue": d[0] || (d[0] = f => h.value.amount = f),
                    onBlur: d[1] || (d[1] = f => P(Y)(P(m), r.value, "amount"))
                }, null, 42, be), [[J, h.value.amount]]), M(b, {
                    errors: P(m).amount.$errors
                }, null, 8, ["errors"])], 2), c("div", {
                    class: "topup-form__field",
                    ref_key: "optionsWrapper",
                    ref: o
                }, [c("label", null, S(w.$t("components.partials.cart.payment-system")), 1), c("div", {
                    class: "select",
                    onClick: d[2] || (d[2] = f => a.value = !0)
                }, S(h.value.payment_type ? _[_.findIndex(f => f.value === h.value.payment_type)].label : _[0].label), 1), c("div", {
                    class: $(["options", a.value && "active"])
                }, [(R(),
                U(ee, null, Q(_, f => c("div", {
                    class: "option",
                    "data-value": f.value,
                    onClick: Oe => {
                        h.value.payment_type = f.value,
                        a.value = !1
                    }
                }, S(f.label), 9, Le)), 64))], 2), c("input", {
                    type: "hidden",
                    name: "method",
                    value: h.value.payment_type
                }, null, 8, De)], 512), M(I, {
                    variant: "green",
                    type: "submit"
                }, {
                    default: F( () => [te(S(w.$t("components.partials.cart.top-up")), 1)]),
                    _: 1
                })], 32), c("p", Ce, S(w.$t("components.partials.cart.top-up-modal-p1")), 1)])]),
                _: 1
            }, 512)
        }
    }
});
const ke = oe(Pe, [["__scopeId", "data-v-d9ad5ad0"]]);
export {ke as _, Me as a, ze as f, Fe as g, $e as l, Re as r};
