if (!self.define) {
    let s, e = {};
    const l = (l, r) => (l = new URL(l + ".js", r).href, e[l] || new Promise((e => {
        if ("document" in self) {
            const s = document.createElement("script");
            s.src = l, s.onload = e, document.head.appendChild(s)
        } else s = l, importScripts(l), e()
    })).then((() => {
        let s = e[l];
        if (!s) throw new Error(`Module ${l} didn’t register its module`);
        return s
    })));
    self.define = (r, i) => {
        const n = s || ("document" in self ? document.currentScript.src : "") || location.href;
        if (e[n]) return;
        let u = {};
        const o = s => l(s, n),
            a = {
                module: {
                    uri: n
                },
                exports: u,
                require: o
            };
        e[n] = Promise.all(r.map((s => a[s] || o(s)))).then((s => (i(...s), u)))
    }
}
define(["./workbox-f2b05a00"], (function(s) {
    "use strict";
    self.addEventListener("message", (s => {
        s.data && "SKIP_WAITING" === s.data.type && self.skipWaiting()
    })), s.precacheAndRoute([{
        url: "assets/_...all_-5529e652.js",
        revision: null
    }, {
        url: "assets/_slug_-38b8520d.js",
        revision: null
    }, {
        url: "assets/_slug_-8d2b1ab4.css",
        revision: null
    }, {
        url: "assets/_slug_-cb5169bf.js",
        revision: null
    }, {
        url: "assets/_slug_-e120e8fb.css",
        revision: null
    }, {
        url: "assets/ar-f075d087.js",
        revision: null
    }, {
        url: "assets/bn-bbfc3426.js",
        revision: null
    }, {
        url: "assets/cart-4b10466b.css",
        revision: null
    }, {
        url: "assets/cart-e537fa6a.js",
        revision: null
    }, {
        url: "assets/cv.worker-c3ef5ed8.js",
        revision: null
    }, {
        url: "assets/de-6a2864df.js",
        revision: null
    }, {
        url: "assets/delete_topup-c06ec327.js",
        revision: null
    }, {
        url: "assets/en-b22c1556.js",
        revision: null
    }, {
        url: "assets/es-bb67cc02.js",
        revision: null
    }, {
        url: "assets/fa-287f9bdb.js",
        revision: null
    }, {
        url: "assets/fr-bcb5ca10.js",
        revision: null
    }, {
        url: "assets/GeneratorImageCropper-5a469981.js",
        revision: null
    }, {
        url: "assets/GeneratorImageCropper-c52fb585.css",
        revision: null
    }, {
        url: "assets/hi-0e96dda1.js",
        revision: null
    }, {
        url: "assets/index-9bc21176.css",
        revision: null
    }, {
        url: "assets/index-e774e785.js",
        revision: null
    }, {
        url: "assets/index-eab8e80e.css",
        revision: null
    }, {
        url: "assets/index-fd8d0c4e.js",
        revision: null
    }, {
        url: "assets/it-a12271ca.js",
        revision: null
    }, {
        url: "assets/ja-7b629665.js",
        revision: null
    }, {
        url: "assets/ko-41d67504.js",
        revision: null
    }, {
        url: "assets/ms-44b47d4c.js",
        revision: null
    }, {
        url: "assets/photoswipe.esm-3ee328cd.js",
        revision: null
    }, {
        url: "assets/pt-cd06a108.js",
        revision: null
    }, {
        url: "assets/route-block-83d24a4e.js",
        revision: null
    }, {
        url: "assets/ru-0d9e0d0b.js",
        revision: null
    }, {
        url: "assets/TopUpModal-8b8db944.js",
        revision: null
    }, {
        url: "assets/TopUpModal-dc1f33b7.css",
        revision: null
    }, {
        url: "assets/tr-99684ed3.js",
        revision: null
    }, {
        url: "assets/ur-1f4a945d.js",
        revision: null
    }, {
        url: "assets/vi-9fcd1046.js",
        revision: null
    }, {
        url: "assets/vue-datepicker-748359e3.js",
        revision: null
    }, {
        url: "assets/vue3-apexcharts.common-e6a1b344.js",
        revision: null
    }, {
        url: "assets/workbox-window.prod.es5-42ea5fe7.js",
        revision: null
    }, {
        url: "assets/zh_hans-1d804cf5.js",
        revision: null
    }, {
        url: "gif/loader.gif",
        revision: "133d3e6c8862b1f33d734b831e7ab3db"
    }, {
        url: "gif/loading.gif",
        revision: "3f2590067056b4f0630d5b360e694fce"
    }, {
        url: "manifest.webmanifest",
        revision: "92ff388f237a5a29e8238a8e6f93916e"
    }], {}), s.cleanupOutdatedCaches(), s.registerRoute(new s.NavigationRoute(s.createHandlerBoundToURL("index.html")))
}));