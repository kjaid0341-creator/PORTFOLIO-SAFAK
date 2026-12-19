(() => {
    var Dr = Object.defineProperty;
    var kr = (e, t, r) => t in e ? Dr(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: r
    }) : e[t] = r;
    var v = (e, t, r) => kr(e, typeof t != "symbol" ? t + "" : t, r);
    var N = (function(e) {
            return e[e.DomContentLoaded = 0] = "DomContentLoaded", e[e.Load = 1] = "Load", e[e.FullSnapshot = 2] = "FullSnapshot", e[e.IncrementalSnapshot = 3] = "IncrementalSnapshot", e[e.Meta = 4] = "Meta", e[e.Custom = 5] = "Custom", e[e.Plugin = 6] = "Plugin", e[e.Asset = 7] = "Asset", e[e.Annotation = 8] = "Annotation", e
        })({}),
        D = (function(e) {
            return e[e.Mutation = 0] = "Mutation", e[e.MouseMove = 1] = "MouseMove", e[e.MouseInteraction = 2] = "MouseInteraction", e[e.Scroll = 3] = "Scroll", e[e.ViewportResize = 4] = "ViewportResize", e[e.Input = 5] = "Input", e[e.TouchMove = 6] = "TouchMove", e[e.MediaInteraction = 7] = "MediaInteraction", e[e.StyleSheetRule = 8] = "StyleSheetRule", e[e.CanvasMutation = 9] = "CanvasMutation", e[e.Font = 10] = "Font", e[e.Log = 11] = "Log", e[e.Drag = 12] = "Drag", e[e.StyleDeclaration = 13] = "StyleDeclaration", e[e.Selection = 14] = "Selection", e[e.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", e[e.CustomElement = 16] = "CustomElement", e
        })({}),
        ie = (function(e) {
            return e[e.MouseUp = 0] = "MouseUp", e[e.MouseDown = 1] = "MouseDown", e[e.Click = 2] = "Click", e[e.ContextMenu = 3] = "ContextMenu", e[e.DblClick = 4] = "DblClick", e[e.Focus = 5] = "Focus", e[e.Blur = 6] = "Blur", e[e.TouchStart = 7] = "TouchStart", e[e.TouchMove_Departed = 8] = "TouchMove_Departed", e[e.TouchEnd = 9] = "TouchEnd", e[e.TouchCancel = 10] = "TouchCancel", e
        })({}),
        ve = (function(e) {
            return e[e.Mouse = 0] = "Mouse", e[e.Pen = 1] = "Pen", e[e.Touch = 2] = "Touch", e
        })({}),
        Ue = (function(e) {
            return e[e["2D"] = 0] = "2D", e[e.WebGL = 1] = "WebGL", e[e.WebGL2 = 2] = "WebGL2", e
        })({}),
        De = (function(e) {
            return e[e.Play = 0] = "Play", e[e.Pause = 1] = "Pause", e[e.Seeked = 2] = "Seeked", e[e.VolumeChange = 3] = "VolumeChange", e[e.RateChange = 4] = "RateChange", e
        })({}),
        V = (function(e) {
            return e[e.Document = 0] = "Document", e[e.DocumentType = 1] = "DocumentType", e[e.Element = 2] = "Element", e[e.Text = 3] = "Text", e[e.CDATA = 4] = "CDATA", e[e.Comment = 5] = "Comment", e
        })({}),
        It = {
            Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
            ShadowRoot: ["host", "styleSheets"],
            Element: ["shadowRoot", "querySelector", "querySelectorAll"],
            MutationObserver: []
        },
        xt = {
            Node: ["contains", "getRootNode"],
            ShadowRoot: ["getSelection"],
            Element: [],
            MutationObserver: ["constructor"]
        },
        Le = {},
        lt = {},
        Rt = 0;

    function Lr(e) {
        var r, n;
        let t = (n = (r = globalThis == null ? void 0 : globalThis.Zone) == null ? void 0 : r.__symbol__) == null ? void 0 : n.call(r, e);
        if (t && globalThis[t]) return globalThis[t]
    }

    function pt(e) {
        if (Le[e]) return Le[e];
        let t = (Lr(e) || globalThis[e]).prototype,
            r = e in It ? It[e] : void 0,
            n = !!(r && r.every(u => {
                var a, d;
                return !!((d = (a = Object.getOwnPropertyDescriptor(t, u)) == null ? void 0 : a.get) != null && d.toString().includes("[native code]"))
            })),
            i = e in xt ? xt[e] : void 0,
            o = !!(i && i.every(u => {
                var a;
                return typeof t[u] == "function" && ((a = t[u]) == null ? void 0 : a.toString().includes("[native code]"))
            }));
        if (n && o) return Le[e] = t, t;
        let s;
        try {
            s = document.createElement("iframe"), s.style.display = "none", document.body.appendChild(s);
            let u = s.contentWindow[e].prototype;
            if (!u) throw new Error("no prototype on untainted constructor");
            let a = navigator.userAgent;
            return a.includes("Safari") && !a.includes("Chrome") ? (s.classList.add("rr-block"), s.setAttribute("__rrwebUntaintedMutationObserver", ""), lt[e] = () => s == null ? void 0 : s.remove()) : s.remove(), Le[e] = u, u
        } catch {
            return s == null || s.remove(), t
        }
    }
    var je = {};

    function oe(e, t, r) {
        var s, u;
        let n = (s = je[e]) == null ? void 0 : s[r];
        if (n) return n.call(t);
        let i = pt(e),
            o = (u = Object.getOwnPropertyDescriptor(i, r)) == null ? void 0 : u.get;
        return o ? ((je[e] || (je[e] = {}))[r] = o, o.call(t)) : t[r]
    }
    var ot = {};

    function Bt(e, t, r) {
        let n = `${e}.${String(r)}`;
        if (ot[n]) return ot[n].bind(t);
        let i = pt(e)[r];
        return typeof i != "function" ? t[r] : (ot[n] = i, i.bind(t))
    }

    function Ar(e) {
        return oe("Node", e, "ownerDocument")
    }

    function zr(e) {
        return oe("Node", e, "childNodes")
    }

    function Fr(e) {
        return oe("Node", e, "parentNode")
    }

    function Ur(e) {
        return oe("Node", e, "parentElement")
    }

    function Pr(e) {
        return oe("Node", e, "textContent")
    }

    function Wr(e) {
        return oe("Node", e, "firstChild")
    }

    function Br(e) {
        return oe("Node", e, "lastChild")
    }

    function Hr(e) {
        return oe("Node", e, "nextSibling")
    }

    function Gr(e) {
        return oe("Node", e, "previousSibling")
    }

    function $r(e, t) {
        return Bt("Node", e, "contains")(t)
    }

    function _r(e) {
        return Bt("Node", e, "getRootNode")()
    }

    function jr(e) {
        return !e || !("host" in e) ? null : oe("ShadowRoot", e, "host")
    }

    function Vr(e) {
        return e.styleSheets
    }

    function qr(e) {
        return !e || !("shadowRoot" in e) ? null : oe("Element", e, "shadowRoot")
    }

    function Zr(e, t) {
        return oe("Element", e, "querySelector")(t)
    }

    function Xr(e, t) {
        return oe("Element", e, "querySelectorAll")(t)
    }

    function Ht() {
        let e = pt("MutationObserver");
        Rt++;
        let t = !1;
        return [e.constructor, () => {
            if (t || (t = !0, --Rt !== 0)) return;
            let r = lt.MutationObserver;
            if (r) try {
                r()
            } finally {
                delete Le.MutationObserver, delete lt.MutationObserver
            }
        }]
    }
    var Pe = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Pe = () => new Date().getTime());

    function be(e, t, r) {
        try {
            if (!(t in e)) return () => {};
            let n = e[t],
                i = r(n);
            return typeof i == "function" && (i.prototype = i.prototype || {}, Object.defineProperties(i, {
                __rrweb_original__: {
                    enumerable: !1,
                    value: n
                }
            })), e[t] = i, () => {
                e[t] = n
            }
        } catch {
            return () => {}
        }
    }
    var M = {
        ownerDocument: Ar,
        childNodes: zr,
        parentNode: Fr,
        parentElement: Ur,
        textContent: Pr,
        firstChild: Wr,
        lastChild: Br,
        nextSibling: Hr,
        previousSibling: Gr,
        contains: $r,
        getRootNode: _r,
        host: jr,
        styleSheets: Vr,
        shadowRoot: qr,
        querySelector: Zr,
        querySelectorAll: Xr,
        nowTimestamp: Pe,
        mutationObserverCtor: Ht,
        patch: be
    };

    function Gt(e) {
        return e.nodeType === e.ELEMENT_NODE
    }

    function Ae(e) {
        let t = e && "host" in e && "mode" in e && M.host(e) || null;
        return !!(t && "shadowRoot" in t && M.shadowRoot(t) === e)
    }

    function ze(e) {
        return Object.prototype.toString.call(e) === "[object ShadowRoot]"
    }

    function Yr(e) {
        return e.includes(" background-clip: text;") && !e.includes(" -webkit-background-clip: text;") && (e = e.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), e
    }

    function Jr(e) {
        let {
            cssText: t
        } = e;
        if (t.split('"').length < 3) return t;
        let r = ["@import", `url(${JSON.stringify(e.href)})`];
        return e.layerName === "" ? r.push("layer") : e.layerName && r.push(`layer(${e.layerName})`), e.supportsText && r.push(`supports(${e.supportsText})`), e.media.length && r.push(e.media.mediaText), r.join(" ") + ";"
    }

    function ut(e) {
        try {
            let t = e.rules || e.cssRules;
            if (!t) return null;
            let r = e.href;
            return !r && e.ownerNode && (r = e.ownerNode.baseURI), Yr(Array.from(t, n => $t(n, r)).join(""))
        } catch {
            return null
        }
    }

    function $t(e, t) {
        if (Qr(e)) {
            let r;
            try {
                r = ut(e.styleSheet) || Jr(e)
            } catch {
                r = e.cssText
            }
            return e.styleSheet.href ? Qe(r, e.styleSheet.href) : r
        } else {
            let r = e.cssText;
            return en(e) && e.selectorText.includes(":") && (r = Kr(r)), t ? Qe(r, t) : r
        }
    }

    function Kr(e) {
        return e.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
    }

    function Qr(e) {
        return "styleSheet" in e
    }

    function en(e) {
        return "selectorText" in e
    }
    var _t = class {
        constructor() {
            v(this, "idNodeMap", new Map);
            v(this, "nodeMetaMap", new WeakMap)
        }
        getId(e) {
            var t, r;
            return e && (r = (t = this.getMeta(e)) == null ? void 0 : t.id) != null ? r : -1
        }
        getNode(e) {
            return this.idNodeMap.get(e) || null
        }
        getIds() {
            return Array.from(this.idNodeMap.keys())
        }
        getMeta(e) {
            return this.nodeMetaMap.get(e) || null
        }
        removeNodeFromMap(e) {
            let t = this.getId(e);
            this.idNodeMap.delete(t), e.childNodes && e.childNodes.forEach(n => this.removeNodeFromMap(n));
            let r = M.shadowRoot(e);
            r && this.removeNodeFromMap(r)
        }
        has(e) {
            return this.idNodeMap.has(e)
        }
        hasNode(e) {
            return this.nodeMetaMap.has(e)
        }
        add(e, t) {
            let r = t.id;
            this.idNodeMap.set(r, e), this.nodeMetaMap.set(e, t)
        }
        replace(e, t) {
            let r = this.getNode(e);
            if (r) {
                let n = this.nodeMetaMap.get(r);
                n && this.nodeMetaMap.set(t, n)
            }
            this.idNodeMap.set(e, t)
        }
        reset() {
            this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
    };

    function tn() {
        return new _t
    }

    function Je({
        element: e,
        maskInputOptions: t,
        tagName: r,
        type: n,
        value: i,
        maskInputFn: o
    }) {
        let s = i || "",
            u = n && we(n);
        return (t[r.toLowerCase()] || u && t[u]) && (o ? s = o(s, e) : s = "*".repeat(s.length)), s
    }

    function we(e) {
        return e.toLowerCase()
    }
    var Ot = "__rrweb_original__";

    function rn(e) {
        let t = e.getContext("2d");
        if (!t) return !0;
        let r = 50;
        for (let n = 0; n < e.width; n += r)
            for (let i = 0; i < e.height; i += r) {
                let o = t.getImageData,
                    s = Ot in o ? o[Ot] : o;
                if (new Uint32Array(s.call(t, n, i, Math.min(r, e.width - n), Math.min(r, e.height - i)).data.buffer).some(u => u !== 0)) return !1
            }
        return !0
    }

    function Ke(e) {
        let t = e.type;
        return e.hasAttribute("data-rr-is-password") ? "password" : t ? we(t) : null
    }

    function jt(e, t) {
        var n, i;
        let r;
        try {
            r = new URL(e, t != null ? t : window.location.href)
        } catch {
            return null
        }
        return (i = (n = r.pathname.match(/\.([0-9a-z]+)(?:$)/i)) == null ? void 0 : n[1]) != null ? i : null
    }

    function nn(e) {
        let t = "";
        return e.indexOf("//") > -1 ? t = e.split("/").slice(0, 3).join("/") : t = e.split("/")[0], t = t.split("?")[0], t
    }
    var on = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        sn = /^(?:[a-z+]+:)?\/\//i,
        an = /^www\..*/i,
        ln = /^(data:)([^,]*),(.*)/i,
        un = /^blob:/i;

    function Qe(e, t) {
        return (e || "").replace(on, (r, n, i, o, s, u) => {
            let a = i || s || u,
                d = n || o || "";
            if (!a) return r;
            if (sn.test(a) || an.test(a)) return `url(${d}${a}${d})`;
            if (ln.test(a) || un.test(a)) return `url(${d}${a}${d})`;
            if (a[0] === "#") return `url(${d}${a}${d})`;
            if (a[0] === "/") return `url(${d}${nn(t)+a}${d})`;
            let l = a.split("#")[0],
                c = a.substring(l.length),
                m = t.split("#")[0].split("/"),
                p = l.split("/");
            m.pop();
            for (let f of p) f !== "." && (f === ".." ? m.pop() : m.push(f));
            return `url(${d}${m.join("/")}${c}${d})`
        })
    }
    var Vt = "(?:/\\*[^*]*\\*/)|[\\s;]",
        cn = new RegExp(`${Vt}|\\b(0)px?`, "g"),
        fn = new RegExp(Vt, "g");

    function Ve(e, t = !1) {
        return t ? e.replace(fn, "") : e.replace(cn, "$1")
    }

    function hn(e, t, r = !1) {
        let n = Array.from(t.childNodes),
            i = [],
            o = 0;
        if (n.length > 1 && e && typeof e == "string") {
            let s = Ve(e, r),
                u = s.length / e.length;
            for (let a = 1; a < n.length; a++)
                if (n[a].textContent && typeof n[a].textContent == "string") {
                    let d = Ve(n[a].textContent, r),
                        l = 100,
                        c = 3;
                    for (; c < d.length && (d[c].match(/[a-zA-Z0-9]/) || d.indexOf(d.substring(0, c), 1) !== -1); c++);
                    for (; c < d.length; c++) {
                        let m = d.substring(0, c),
                            p = s.split(m),
                            f = -1;
                        if (p.length === 2) f = p[0].length;
                        else if (p.length > 2 && p[0] === "" && n[a - 1].textContent !== "") f = s.indexOf(m, 1);
                        else if (p.length === 1) {
                            if (m = m.substring(0, m.length - 1), p = s.split(m), p.length <= 1) return i.push(e), i;
                            c = 101
                        } else c === d.length - 1 && (f = s.indexOf(m));
                        if (p.length >= 2 && c > l) {
                            let h = n[a - 1].textContent;
                            if (h && typeof h == "string") {
                                let g = Ve(h).length;
                                f = s.indexOf(m, g)
                            }
                            f === -1 && (f = p[0].length)
                        }
                        if (f !== -1) {
                            let h = Math.floor(f / u);
                            for (; h > 0 && h < e.length;) {
                                if (o += 1, o > 50 * n.length) return i.push(e), i;
                                let g = Ve(e.substring(0, h), r);
                                if (g.length === f) {
                                    i.push(e.substring(0, h)), e = e.substring(h), s = s.substring(f);
                                    break
                                } else g.length < f ? h += Math.max(1, Math.floor((f - g.length) / u)) : h -= Math.max(1, Math.floor((g.length - f) * u))
                            }
                            break
                        }
                    }
                }
        }
        return i.push(e), i
    }

    function dn(e, t) {
        return hn(e, t).join("/* rr_split */")
    }
    var pn = 1,
        mn = new RegExp("[^a-z0-9-_:]");

    function qt() {
        return pn++
    }

    function gn(e) {
        if (e instanceof HTMLFormElement) return "form";
        let t = we(e.tagName);
        return mn.test(t) ? "div" : t
    }
    var Ie, Et, vn = /^[^ \t\n\r\u000c]+/,
        yn = /^[, \t\n\r\u000c]+/;

    function Sn(e, t) {
        if (t.trim() === "") return t;
        let r = 0;

        function n(o) {
            let s, u = o.exec(t.substring(r));
            return u ? (s = u[0], r += s.length, s) : ""
        }
        let i = [];
        for (; n(yn), !(r >= t.length);) {
            let o = n(vn);
            if (o.slice(-1) === ",") o = Re(e, o.substring(0, o.length - 1)), i.push(o);
            else {
                let s = "";
                o = Re(e, o);
                let u = !1;
                for (;;) {
                    let a = t.charAt(r);
                    if (a === "") {
                        i.push((o + s).trim());
                        break
                    } else if (u) a === ")" && (u = !1);
                    else if (a === ",") {
                        r += 1, i.push((o + s).trim());
                        break
                    } else a === "(" && (u = !0);
                    s += a, r += 1
                }
            }
        }
        return i.join(", ")
    }
    var Tt = new WeakMap;

    function Re(e, t) {
        return !t || t.trim() === "" ? t : mt(e, t)
    }

    function wn(e) {
        return !!(e.tagName === "svg" || e.ownerSVGElement)
    }

    function mt(e, t) {
        let r = Tt.get(e);
        if (r || (r = e.createElement("a"), Tt.set(e, r)), !t) t = "";
        else if (t.startsWith("blob:") || t.startsWith("data:")) return t;
        return r.setAttribute("href", t), r.href
    }

    function Zt(e, t, r, n) {
        return n && (r === "src" || r === "href" && !(t === "use" && n[0] === "#") || r === "xlink:href" && n[0] !== "#" || r === "background" && ["table", "td", "th"].includes(t) ? Re(e, n) : r === "srcset" ? Sn(e, n) : r === "style" ? Qe(n, mt(e)) : t === "object" && r === "data" ? Re(e, n) : n)
    }

    function Xt(e, t, r) {
        return ["video", "audio"].includes(e) && we(t) === "autoplay"
    }

    function Yt(e, t, r) {
        try {
            if (typeof t == "string") {
                if (e.classList.contains(t)) return !0
            } else
                for (let n = e.classList.length; n--;) {
                    let i = e.classList[n];
                    if (t.test(i)) return !0
                }
            if (r) return e.matches(r)
        } catch {}
        return !1
    }

    function et(e, t, r) {
        if (!e) return !1;
        if (e.nodeType !== e.ELEMENT_NODE) return r ? et(M.parentNode(e), t, r) : !1;
        for (let n = e.classList.length; n--;) {
            let i = e.classList[n];
            if (t.test(i)) return !0
        }
        return r ? et(M.parentNode(e), t, r) : !1
    }

    function Jt(e, t, r, n) {
        let i;
        if (Gt(e)) {
            if (i = e, !M.childNodes(i).length) return !1
        } else {
            if (M.parentElement(e) === null) return !1;
            i = M.parentElement(e)
        }
        try {
            if (typeof t == "string") {
                if (n) {
                    if (i.closest(`.${t}`)) return !0
                } else if (i.classList.contains(t)) return !0
            } else if (et(i, t, n)) return !0;
            if (r) {
                if (n) {
                    if (i.closest(r)) return !0
                } else if (i.matches(r)) return !0
            }
        } catch {}
        return !1
    }

    function bn(e, t, r) {
        let n = e.contentWindow;
        if (!n) return;
        let i = !1,
            o;
        try {
            o = n.document.readyState
        } catch {
            return
        }
        if (o !== "complete") {
            let u = setTimeout(() => {
                i || (t(), i = !0)
            }, r);
            e.addEventListener("load", () => {
                clearTimeout(u), i = !0, t()
            });
            return
        }
        let s = "about:blank";
        if (n.location.href !== s || e.src === s || e.src === "") return setTimeout(t, 0), e.addEventListener("load", t);
        e.addEventListener("load", t)
    }

    function Mn(e, t, r) {
        let n = !1,
            i;
        try {
            i = e.sheet
        } catch {
            return
        }
        if (i) return;
        let o = setTimeout(() => {
            n || (t(), n = !0)
        }, r);
        e.addEventListener("load", () => {
            clearTimeout(o), n = !0, t()
        })
    }

    function Cn(e, t) {
        let {
            doc: r,
            mirror: n,
            blockClass: i,
            blockSelector: o,
            needsMask: s,
            inlineStylesheet: u,
            maskInputOptions: a = {},
            maskTextFn: d,
            maskInputFn: l,
            dataURLOptions: c = {},
            inlineImages: m,
            recordCanvas: p,
            keepIframeSrcFn: f,
            newlyAddedElement: h = !1,
            cssCaptured: g = !1
        } = t, w = In(r, n);
        switch (e.nodeType) {
            case e.DOCUMENT_NODE:
                return e.compatMode !== "CSS1Compat" ? {
                    type: V.Document,
                    childNodes: [],
                    compatMode: e.compatMode
                } : {
                    type: V.Document,
                    childNodes: []
                };
            case e.DOCUMENT_TYPE_NODE:
                return {
                    type: V.DocumentType,
                    name: e.name,
                    publicId: e.publicId,
                    systemId: e.systemId,
                    rootId: w
                };
            case e.ELEMENT_NODE:
                return Rn(e, {
                    doc: r,
                    blockClass: i,
                    blockSelector: o,
                    inlineStylesheet: u,
                    maskInputOptions: a,
                    maskInputFn: l,
                    dataURLOptions: c,
                    inlineImages: m,
                    recordCanvas: p,
                    keepIframeSrcFn: f,
                    newlyAddedElement: h,
                    rootId: w
                });
            case e.TEXT_NODE:
                return xn(e, {
                    doc: r,
                    needsMask: s,
                    maskTextFn: d,
                    rootId: w,
                    cssCaptured: g
                });
            case e.CDATA_SECTION_NODE:
                return {
                    type: V.CDATA,
                    textContent: "",
                    rootId: w
                };
            case e.COMMENT_NODE:
                return {
                    type: V.Comment,
                    textContent: M.textContent(e) || "",
                    rootId: w
                };
            default:
                return !1
        }
    }

    function In(e, t) {
        if (!t.hasNode(e)) return;
        let r = t.getId(e);
        return r === 1 ? void 0 : r
    }

    function xn(e, t) {
        let {
            needsMask: r,
            maskTextFn: n,
            rootId: i,
            cssCaptured: o
        } = t, s = M.parentNode(e), u = s && s.tagName, a = "", d = u === "STYLE" ? !0 : void 0, l = u === "SCRIPT" ? !0 : void 0;
        return l ? a = "SCRIPT_PLACEHOLDER" : o || (a = M.textContent(e), d && a && (a = Qe(a, mt(t.doc)))), !d && !l && a && r && (a = n ? n(a, M.parentElement(e)) : a.replace(/[\S]/g, "*")), {
            type: V.Text,
            textContent: a || "",
            rootId: i
        }
    }

    function Rn(e, t) {
        let {
            doc: r,
            blockClass: n,
            blockSelector: i,
            inlineStylesheet: o,
            maskInputOptions: s = {},
            maskInputFn: u,
            dataURLOptions: a = {},
            inlineImages: d,
            recordCanvas: l,
            keepIframeSrcFn: c,
            newlyAddedElement: m = !1,
            rootId: p
        } = t, f = Yt(e, n, i), h = gn(e), g = {}, w = e.attributes.length;
        for (let y = 0; y < w; y++) {
            let S = e.attributes[y];
            Xt(h, S.name, S.value) || (g[S.name] = Zt(r, h, we(S.name), S.value))
        }
        if (h === "link" && o) {
            let y = Array.from(r.styleSheets).find(I => I.href === e.href),
                S = null;
            y && (S = ut(y)), S && (delete g.rel, delete g.href, g._cssText = S)
        }
        if (h === "style" && e.sheet) {
            let y = ut(e.sheet);
            y && (e.childNodes.length > 1 && (y = dn(y, e)), g._cssText = y)
        }
        if (["input", "textarea", "select"].includes(h)) {
            let y = e.value,
                S = e.checked;
            g.type !== "radio" && g.type !== "checkbox" && g.type !== "submit" && g.type !== "button" && y ? g.value = Je({
                element: e,
                type: Ke(e),
                tagName: h,
                value: y,
                maskInputOptions: s,
                maskInputFn: u
            }) : S && (g.checked = S)
        }
        if (h === "option" && (e.selected && !s.select ? g.selected = !0 : delete g.selected), h === "dialog" && e.open && (g.rr_open_mode = e.matches("dialog:modal") ? "modal" : "non-modal"), h === "canvas" && l) {
            if (e.__context === "2d") rn(e) || (g.rr_dataURL = e.toDataURL(a.type, a.quality));
            else if (!("__context" in e)) {
                let y = e.toDataURL(a.type, a.quality),
                    S = r.createElement("canvas");
                S.width = e.width, S.height = e.height, y !== S.toDataURL(a.type, a.quality) && (g.rr_dataURL = y)
            }
        }
        if (h === "img" && d && !f) {
            Ie || (Ie = r.createElement("canvas"), Et = Ie.getContext("2d"));
            let y = e,
                S = y.currentSrc || y.getAttribute("src") || "<unknown-src>",
                I = y.crossOrigin,
                T = () => {
                    y.removeEventListener("load", T);
                    try {
                        Ie.width = y.naturalWidth, Ie.height = y.naturalHeight, Et.drawImage(y, 0, 0), g.rr_dataURL = Ie.toDataURL(a.type, a.quality)
                    } catch (R) {
                        if (y.crossOrigin !== "anonymous") {
                            y.crossOrigin = "anonymous", y.complete && y.naturalWidth !== 0 ? T() : y.addEventListener("load", T);
                            return
                        } else console.warn(`Cannot inline img src=${S}! Error: ${R}`)
                    }
                    y.crossOrigin === "anonymous" && (I ? g.crossOrigin = I : y.removeAttribute("crossorigin"))
                };
            y.complete && y.naturalWidth !== 0 ? T() : y.addEventListener("load", T)
        }
        if (["audio", "video"].includes(h)) {
            let y = g;
            y.rr_mediaState = e.paused ? "paused" : "played", y.rr_mediaCurrentTime = e.currentTime, y.rr_mediaPlaybackRate = e.playbackRate, y.rr_mediaMuted = e.muted, y.rr_mediaLoop = e.loop, y.rr_mediaVolume = e.volume
        }
        if (m || (e.scrollLeft && (g.rr_scrollLeft = e.scrollLeft), e.scrollTop && (g.rr_scrollTop = e.scrollTop)), f) {
            let {
                width: y,
                height: S
            } = e.getBoundingClientRect();
            g = {
                class: g.class,
                rr_width: `${y}px`,
                rr_height: `${S}px`
            }
        }
        h === "iframe" && !c(g.src) && (e.contentDocument || (g.rr_src = g.src), delete g.src);
        let b;
        try {
            customElements.get(h) && (b = !0)
        } catch {}
        return {
            type: V.Element,
            tagName: h,
            attributes: g,
            childNodes: [],
            isSVG: wn(e) || void 0,
            needBlock: f,
            rootId: p,
            isCustom: b
        }
    }

    function U(e) {
        return e == null ? "" : e.toLowerCase()
    }

    function Kt(e) {
        return e === !0 || e === "all" ? {
            script: !0,
            comment: !0,
            headFavicon: !0,
            headWhitespace: !0,
            headMetaSocial: !0,
            headMetaRobots: !0,
            headMetaHttpEquiv: !0,
            headMetaVerification: !0,
            headMetaAuthorship: e === "all",
            headMetaDescKeywords: e === "all",
            headTitleMutations: e === "all"
        } : e || {}
    }

    function On(e, t) {
        if (t.comment && e.type === V.Comment) return !0;
        if (e.type === V.Element) {
            if (t.script && (e.tagName === "script" || e.tagName === "link" && (e.attributes.rel === "preload" && e.attributes.as === "script" || e.attributes.rel === "modulepreload") || e.tagName === "link" && e.attributes.rel === "prefetch" && typeof e.attributes.href == "string" && jt(e.attributes.href) === "js")) return !0;
            if (t.headFavicon && (e.tagName === "link" && e.attributes.rel === "shortcut icon" || e.tagName === "meta" && (U(e.attributes.name).match(/^msapplication-tile(image|color)$/) || U(e.attributes.name) === "application-name" || U(e.attributes.rel) === "icon" || U(e.attributes.rel) === "apple-touch-icon" || U(e.attributes.rel) === "shortcut icon"))) return !0;
            if (e.tagName === "meta") {
                if (t.headMetaDescKeywords && U(e.attributes.name).match(/^description|keywords$/)) return !0;
                if (t.headMetaSocial && (U(e.attributes.property).match(/^(og|twitter|fb):/) || U(e.attributes.name).match(/^(og|twitter):/) || U(e.attributes.name) === "pinterest")) return !0;
                if (t.headMetaRobots && (U(e.attributes.name) === "robots" || U(e.attributes.name) === "googlebot" || U(e.attributes.name) === "bingbot")) return !0;
                if (t.headMetaHttpEquiv && e.attributes["http-equiv"] !== void 0) return !0;
                if (t.headMetaAuthorship && (U(e.attributes.name) === "author" || U(e.attributes.name) === "generator" || U(e.attributes.name) === "framework" || U(e.attributes.name) === "publisher" || U(e.attributes.name) === "progid" || U(e.attributes.property).match(/^article:/) || U(e.attributes.property).match(/^product:/))) return !0;
                if (t.headMetaVerification && (U(e.attributes.name) === "google-site-verification" || U(e.attributes.name) === "yandex-verification" || U(e.attributes.name) === "csrf-token" || U(e.attributes.name) === "p:domain_verify" || U(e.attributes.name) === "verify-v1" || U(e.attributes.name) === "verification" || U(e.attributes.name) === "shopify-checkout-api-token")) return !0
            }
        }
        return !1
    }

    function Oe(e, t) {
        let {
            doc: r,
            mirror: n,
            blockClass: i,
            blockSelector: o,
            maskTextClass: s,
            maskTextSelector: u,
            skipChild: a = !1,
            inlineStylesheet: d = !0,
            maskInputOptions: l = {},
            maskTextFn: c,
            maskInputFn: m,
            slimDOMOptions: p,
            dataURLOptions: f = {},
            inlineImages: h = !1,
            recordCanvas: g = !1,
            onSerialize: w,
            onIframeLoad: b,
            iframeLoadTimeout: y = 5e3,
            onStylesheetLoad: S,
            stylesheetLoadTimeout: I = 5e3,
            keepIframeSrcFn: T = () => !1,
            newlyAddedElement: R = !1,
            cssCaptured: O = !1
        } = t, {
            needsMask: H
        } = t, {
            preserveWhiteSpace: C = !0
        } = t;
        H || (H = Jt(e, s, u, H === void 0));
        let G = Cn(e, {
            doc: r,
            mirror: n,
            blockClass: i,
            blockSelector: o,
            needsMask: H,
            inlineStylesheet: d,
            maskInputOptions: l,
            maskTextFn: c,
            maskInputFn: m,
            dataURLOptions: f,
            inlineImages: h,
            recordCanvas: g,
            keepIframeSrcFn: T,
            newlyAddedElement: R,
            cssCaptured: O
        });
        if (!G) return console.warn(e, "not serialized"), null;
        let P;
        n.hasNode(e) ? P = n.getId(e) : On(G, p) || !C && G.type === V.Text && !G.textContent.replace(/^\s+|\s+$/gm, "").length ? P = -2 : P = qt();
        let x = Object.assign(G, {
            id: P
        });
        if (n.add(e, x), P === -2) return null;
        w && w(e);
        let Z = !a;
        if (x.type === V.Element) {
            Z = Z && !x.needBlock, delete x.needBlock;
            let F = M.shadowRoot(e);
            F && ze(F) && (x.isShadowHost = !0)
        }
        if ((x.type === V.Document || x.type === V.Element) && Z) {
            p.headWhitespace && x.type === V.Element && x.tagName === "head" && (C = !1);
            let F = {
                doc: r,
                mirror: n,
                blockClass: i,
                blockSelector: o,
                needsMask: H,
                maskTextClass: s,
                maskTextSelector: u,
                skipChild: a,
                inlineStylesheet: d,
                maskInputOptions: l,
                maskTextFn: c,
                maskInputFn: m,
                slimDOMOptions: p,
                dataURLOptions: f,
                inlineImages: h,
                recordCanvas: g,
                preserveWhiteSpace: C,
                onSerialize: w,
                onIframeLoad: b,
                iframeLoadTimeout: y,
                onStylesheetLoad: S,
                stylesheetLoadTimeout: I,
                keepIframeSrcFn: T,
                cssCaptured: !1
            };
            if (!(x.type === V.Element && x.tagName === "textarea" && x.attributes.value !== void 0)) {
                x.type === V.Element && x.attributes._cssText !== void 0 && typeof x.attributes._cssText == "string" && (F.cssCaptured = !0);
                for (let $ of Array.from(M.childNodes(e))) {
                    let _ = Oe($, F);
                    _ && x.childNodes.push(_)
                }
            }
            let z = null;
            if (Gt(e) && (z = M.shadowRoot(e)))
                for (let $ of Array.from(M.childNodes(z))) {
                    let _ = Oe($, F);
                    _ && (ze(z) && (_.isShadow = !0), x.childNodes.push(_))
                }
        }
        let X = M.parentNode(e);
        return X && Ae(X) && ze(X) && (x.isShadow = !0), x.type === V.Element && x.tagName === "iframe" && !Yt(e, i, o) && bn(e, () => {
            let F = e.contentDocument;
            if (F && b) {
                let z = Oe(F, {
                    doc: F,
                    mirror: n,
                    blockClass: i,
                    blockSelector: o,
                    needsMask: H,
                    maskTextClass: s,
                    maskTextSelector: u,
                    skipChild: !1,
                    inlineStylesheet: d,
                    maskInputOptions: l,
                    maskTextFn: c,
                    maskInputFn: m,
                    slimDOMOptions: p,
                    dataURLOptions: f,
                    inlineImages: h,
                    recordCanvas: g,
                    preserveWhiteSpace: C,
                    onSerialize: w,
                    onIframeLoad: b,
                    iframeLoadTimeout: y,
                    onStylesheetLoad: S,
                    stylesheetLoadTimeout: I,
                    keepIframeSrcFn: T
                });
                z && b(e, z)
            }
        }, y), x.type === V.Element && x.tagName === "link" && typeof x.attributes.rel == "string" && (x.attributes.rel === "stylesheet" || x.attributes.rel === "preload" && typeof x.attributes.href == "string" && jt(x.attributes.href) === "css") && Mn(e, () => {
            if (S) {
                let F = Oe(e, {
                    doc: r,
                    mirror: n,
                    blockClass: i,
                    blockSelector: o,
                    needsMask: H,
                    maskTextClass: s,
                    maskTextSelector: u,
                    skipChild: !1,
                    inlineStylesheet: d,
                    maskInputOptions: l,
                    maskTextFn: c,
                    maskInputFn: m,
                    slimDOMOptions: p,
                    dataURLOptions: f,
                    inlineImages: h,
                    recordCanvas: g,
                    preserveWhiteSpace: C,
                    onSerialize: w,
                    onIframeLoad: b,
                    iframeLoadTimeout: y,
                    onStylesheetLoad: S,
                    stylesheetLoadTimeout: I,
                    keepIframeSrcFn: T
                });
                F && S(e, F)
            }
        }, I), x
    }

    function En(e, t) {
        let {
            mirror: r = new _t,
            blockClass: n = "rr-block",
            blockSelector: i = null,
            maskTextClass: o = "rr-mask",
            maskTextSelector: s = null,
            inlineStylesheet: u = !0,
            inlineImages: a = !1,
            recordCanvas: d = !1,
            maskAllInputs: l = !1,
            maskTextFn: c,
            maskInputFn: m,
            slimDOM: p = !1,
            dataURLOptions: f,
            preserveWhiteSpace: h,
            onSerialize: g,
            onIframeLoad: w,
            iframeLoadTimeout: b,
            onStylesheetLoad: y,
            stylesheetLoadTimeout: S,
            keepIframeSrcFn: I = () => !1
        } = t || {};
        return Oe(e, {
            doc: e,
            mirror: r,
            blockClass: n,
            blockSelector: i,
            maskTextClass: o,
            maskTextSelector: s,
            skipChild: !1,
            inlineStylesheet: u,
            maskInputOptions: l === !0 ? {
                color: !0,
                date: !0,
                "datetime-local": !0,
                email: !0,
                month: !0,
                number: !0,
                range: !0,
                search: !0,
                tel: !0,
                text: !0,
                time: !0,
                url: !0,
                week: !0,
                textarea: !0,
                select: !0,
                password: !0
            } : l === !1 ? {
                password: !0
            } : l,
            maskTextFn: c,
            maskInputFn: m,
            slimDOMOptions: Kt(p),
            dataURLOptions: f,
            inlineImages: a,
            recordCanvas: d,
            preserveWhiteSpace: h,
            onSerialize: g,
            onIframeLoad: w,
            iframeLoadTimeout: b,
            onStylesheetLoad: y,
            stylesheetLoadTimeout: S,
            keepIframeSrcFn: I,
            newlyAddedElement: !1
        })
    }

    function Y(e, t, r = document) {
        let n = {
            capture: !0,
            passive: !0
        };
        return r.addEventListener(e, t, n), () => r.removeEventListener(e, t, n)
    }
    var xe = `Please stop import mirror directly. Instead of that,\r
now you can use replayer.getMirror() to access the mirror instance of a replayer,\r
or you can use record.mirror to access the mirror instance during recording.`,
        Nt = {
            map: {},
            getId() {
                return console.error(xe), -1
            },
            getNode() {
                return console.error(xe), null
            },
            removeNodeFromMap() {
                console.error(xe)
            },
            has() {
                return console.error(xe), !1
            },
            reset() {
                console.error(xe)
            }
        };
    typeof window != "undefined" && window.Proxy && window.Reflect && (Nt = new Proxy(Nt, {
        get(e, t, r) {
            return t === "map" && console.error(xe), Reflect.get(e, t, r)
        }
    }));

    function We(e, t, r = {}) {
        let n = null,
            i = 0;
        return function(...o) {
            let s = Date.now();
            !i && r.leading === !1 && (i = s);
            let u = t - (s - i),
                a = this;
            u <= 0 || u > t ? (n && (clearTimeout(n), n = null), i = s, e.apply(a, o)) : !n && r.trailing !== !1 && (n = setTimeout(() => {
                i = r.leading === !1 ? 0 : Date.now(), n = null, e.apply(a, o)
            }, u))
        }
    }

    function rt(e, t, r, n, i = window) {
        let o = i.Object.getOwnPropertyDescriptor(e, t);
        return i.Object.defineProperty(e, t, n ? r : {
            set(s) {
                setTimeout(() => {
                    r.set.call(this, s)
                }, 0), o && o.set && o.set.call(this, s)
            }
        }), () => rt(e, t, o || {}, !0)
    }

    function Qt(e) {
        var r, n, i, o;
        let t = e.document;
        return {
            left: t.scrollingElement ? t.scrollingElement.scrollLeft : e.pageXOffset !== void 0 ? e.pageXOffset : t.documentElement.scrollLeft || (t == null ? void 0 : t.body) && ((r = M.parentElement(t.body)) == null ? void 0 : r.scrollLeft) || ((n = t == null ? void 0 : t.body) == null ? void 0 : n.scrollLeft) || 0,
            top: t.scrollingElement ? t.scrollingElement.scrollTop : e.pageYOffset !== void 0 ? e.pageYOffset : (t == null ? void 0 : t.documentElement.scrollTop) || (t == null ? void 0 : t.body) && ((i = M.parentElement(t.body)) == null ? void 0 : i.scrollTop) || ((o = t == null ? void 0 : t.body) == null ? void 0 : o.scrollTop) || 0
        }
    }

    function er() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function tr() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function rr(e) {
        return e ? e.nodeType === e.ELEMENT_NODE ? e : M.parentElement(e) : null
    }

    function K(e, t, r, n) {
        if (!e) return !1;
        let i = rr(e);
        if (!i) return !1;
        try {
            if (typeof t == "string") {
                if (i.classList.contains(t) || n && i.closest("." + t) !== null) return !0
            } else if (et(i, t, n)) return !0
        } catch {}
        return !!(r && (i.matches(r) || n && i.closest(r) !== null))
    }

    function Tn(e, t) {
        return t.getId(e) !== -1
    }

    function st(e, t, r) {
        return e.tagName === "TITLE" && r.headTitleMutations ? !0 : t.getId(e) === -2
    }

    function nr(e, t) {
        if (Ae(e)) return !1;
        let r = t.getId(e);
        if (!t.has(r)) return !0;
        let n = M.parentNode(e);
        return n && n.nodeType === e.DOCUMENT_NODE ? !1 : n ? nr(n, t) : !0
    }

    function ct(e) {
        return !!e.changedTouches
    }

    function Nn(e = window) {
        "NodeList" in e && !e.NodeList.prototype.forEach && (e.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in e && !e.DOMTokenList.prototype.forEach && (e.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function ir(e, t) {
        return !!(e.nodeName === "IFRAME" && t.getMeta(e))
    }

    function or(e, t) {
        return !!(e.nodeName === "LINK" && e.nodeType === e.ELEMENT_NODE && e.getAttribute && e.getAttribute("rel") === "stylesheet" && t.getMeta(e))
    }

    function ft(e) {
        return e ? "RRNodeType" in e && "shadowRoot" in e ? !!e.shadowRoot : !!M.shadowRoot(e) : !1
    }
    var Dn = class {
        constructor() {
            v(this, "id", 1);
            v(this, "styleIDMap", new WeakMap)
        }
        getId(e) {
            var t;
            return (t = this.styleIDMap.get(e)) != null ? t : -1
        }
        has(e) {
            return this.styleIDMap.has(e)
        }
        add(e, t) {
            if (this.has(e)) return this.getId(e);
            let r;
            return t === void 0 ? r = this.id++ : r = t, this.styleIDMap.set(e, r), r
        }
        reset() {
            this.styleIDMap = new WeakMap, this.id = 1
        }
        generateId() {
            return this.id++
        }
    };

    function sr(e) {
        var r;
        let t = null;
        return "getRootNode" in e && ((r = M.getRootNode(e)) == null ? void 0 : r.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && M.host(M.getRootNode(e)) && (t = M.host(M.getRootNode(e))), t
    }

    function kn(e) {
        let t = e,
            r;
        for (; r = sr(t);) t = r;
        return t
    }

    function Ln(e) {
        let t = M.ownerDocument(e);
        if (!t) return !1;
        let r = kn(e);
        return M.contains(t, r)
    }

    function ht(e) {
        let t = M.ownerDocument(e);
        return t ? M.contains(t, e) || Ln(e) : !1
    }
    var Dt = (e, t) => `${e}@${t}`,
        An = class {
            constructor() {
                v(this, "frozen", !1);
                v(this, "locked", !1);
                v(this, "texts", []);
                v(this, "attributes", []);
                v(this, "attributeMap", new WeakMap);
                v(this, "removes", []);
                v(this, "mapRemoves", []);
                v(this, "movedMap", {});
                v(this, "addedSet", new Set);
                v(this, "movedSet", new Set);
                v(this, "droppedSet", new Set);
                v(this, "removesSubTreeCache", new Set);
                v(this, "mutationCb");
                v(this, "blockClass");
                v(this, "blockSelector");
                v(this, "maskTextClass");
                v(this, "maskTextSelector");
                v(this, "inlineStylesheet");
                v(this, "maskInputOptions");
                v(this, "maskTextFn");
                v(this, "maskInputFn");
                v(this, "keepIframeSrcFn");
                v(this, "recordCanvas");
                v(this, "inlineImages");
                v(this, "slimDOMOptions");
                v(this, "dataURLOptions");
                v(this, "doc");
                v(this, "mirror");
                v(this, "iframeManager");
                v(this, "stylesheetManager");
                v(this, "shadowDomManager");
                v(this, "processedNodeManager");
                v(this, "processMutations", e => {
                    e.forEach(this.processMutation), this.emit()
                });
                v(this, "emit", () => {
                    if (this.frozen || this.locked) return;
                    let e = [],
                        t = new Set;
                    for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
                    for (let c of this.movedSet) {
                        let m = M.parentNode(c);
                        this.removesSubTreeCache.has(m) && !this.movedSet.has(m) || this.addedSet.add(c)
                    }
                    let r = null,
                        n = null,
                        i = -1,
                        o = null,
                        s = !1,
                        u = new Set,
                        a = this.addedSet.values(),
                        d = a.next();
                    for (; this.addedSet.size;) {
                        if (r !== null && this.addedSet.has(M.previousSibling(r))) o = r, r = M.previousSibling(r);
                        else {
                            for (this.addedSet.has(d.value) || (d = a.next()), r = d.value;;) {
                                if (n = M.parentNode(r), this.addedSet.has(n)) {
                                    r = n;
                                    continue
                                }
                                break
                            }
                            if (u.has(n)) n = null;
                            else if (n) {
                                if (ht(n) ? (s = kt(this.droppedSet, n) || this.removesSubTreeCache.has(n), s && kt(this.movedSet, r) && (s = !1)) : s = !0, this.addedSet.has(M.lastChild(n))) r = M.lastChild(n), o = null;
                                else
                                    for (;;) {
                                        if (o = M.nextSibling(r), this.addedSet.has(o)) {
                                            r = o;
                                            continue
                                        }
                                        break
                                    }
                                if (i = Ae(n) ? this.mirror.getId(sr(r)) : this.mirror.getId(n), i === -1 && n.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                                    let f = M.host(n);
                                    i = this.mirror.getId(f)
                                }
                            }
                        }
                        if (this.addedSet.delete(r), !n || i === -1) {
                            u.add(r);
                            continue
                        } else if (s) {
                            this.droppedSet.add(r);
                            continue
                        }
                        let c = !1;
                        if (r.nodeType === Node.TEXT_NODE) {
                            let f = n.tagName;
                            if (f === "TEXTAREA") continue;
                            f === "STYLE" && t.has(i) && (c = !0)
                        }
                        let m = o ? this.mirror.getId(o) : null;
                        for (; m === -2;) o = o && M.nextSibling(o), m = o && this.mirror.getId(o);
                        if (m === -1) {
                            console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", o), r = null;
                            continue
                        }
                        let p = Oe(r, {
                            doc: this.doc,
                            mirror: this.mirror,
                            blockClass: this.blockClass,
                            blockSelector: this.blockSelector,
                            maskTextClass: this.maskTextClass,
                            maskTextSelector: this.maskTextSelector,
                            skipChild: !0,
                            newlyAddedElement: !0,
                            inlineStylesheet: this.inlineStylesheet,
                            maskInputOptions: this.maskInputOptions,
                            maskTextFn: this.maskTextFn,
                            maskInputFn: this.maskInputFn,
                            slimDOMOptions: this.slimDOMOptions,
                            dataURLOptions: this.dataURLOptions,
                            recordCanvas: this.recordCanvas,
                            inlineImages: this.inlineImages,
                            onSerialize: f => {
                                ir(f, this.mirror) && this.iframeManager.addIframe(f), or(f, this.mirror) && this.stylesheetManager.trackLinkElement(f), ft(r) && this.shadowDomManager.addShadowRoot(M.shadowRoot(r), this.doc)
                            },
                            onIframeLoad: (f, h) => {
                                this.iframeManager.attachIframe(f, h), this.shadowDomManager.observeAttachShadow(f)
                            },
                            onStylesheetLoad: (f, h) => {
                                this.stylesheetManager.attachLinkElement(f, h)
                            },
                            cssCaptured: c
                        });
                        p && (e.push({
                            parentId: i,
                            nextId: m,
                            node: p
                        }), t.add(p.id))
                    }
                    let l = {
                        texts: this.texts.map(c => {
                            let m = c.node,
                                p = M.parentNode(m);
                            return p && p.tagName === "TEXTAREA" && this.genTextAreaValueMutation(p), {
                                id: this.mirror.getId(m),
                                value: c.value
                            }
                        }).filter(c => !t.has(c.id)).filter(c => this.mirror.has(c.id)),
                        attributes: this.attributes.map(c => {
                            let {
                                attributes: m
                            } = c;
                            if (typeof m.style == "string") {
                                let p = JSON.stringify(c.styleDiff),
                                    f = JSON.stringify(c._unchangedStyles);
                                p.length < m.style.length && (p + f).split("var(").length === m.style.split("var(").length && (m.style = c.styleDiff)
                            }
                            return {
                                id: this.mirror.getId(c.node),
                                attributes: m
                            }
                        }).filter(c => !t.has(c.id)).filter(c => this.mirror.has(c.id)),
                        removes: this.removes,
                        adds: e
                    };
                    !l.texts.length && !l.attributes.length && !l.removes.length && !l.adds.length || (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(l))
                });
                v(this, "genTextAreaValueMutation", e => {
                    let t = this.attributeMap.get(e);
                    t || (t = {
                        node: e,
                        attributes: {},
                        styleDiff: {},
                        _unchangedStyles: {}
                    }, this.attributes.push(t), this.attributeMap.set(e, t));
                    let r = Array.from(M.childNodes(e), n => M.textContent(n) || "").join("");
                    t.attributes.value = Je({
                        element: e,
                        maskInputOptions: this.maskInputOptions,
                        tagName: e.tagName,
                        type: Ke(e),
                        value: r,
                        maskInputFn: this.maskInputFn
                    })
                });
                v(this, "processMutation", e => {
                    if (!st(e.target, this.mirror, this.slimDOMOptions)) switch (e.type) {
                        case "characterData":
                            {
                                let t = M.textContent(e.target);!K(e.target, this.blockClass, this.blockSelector, !1) && t !== e.oldValue && this.texts.push({
                                    value: Jt(e.target, this.maskTextClass, this.maskTextSelector, !0) && t ? this.maskTextFn ? this.maskTextFn(t, rr(e.target)) : t.replace(/[\S]/g, "*") : t,
                                    node: e.target
                                });
                                break
                            }
                        case "attributes":
                            {
                                let t = e.target,
                                    r = we(t.tagName),
                                    n = e.attributeName,
                                    i = e.target.getAttribute(n);
                                if (n === "value") {
                                    let s = Ke(t);
                                    i = Je({
                                        element: t,
                                        maskInputOptions: this.maskInputOptions,
                                        tagName: t.tagName,
                                        type: s,
                                        value: i,
                                        maskInputFn: this.maskInputFn
                                    })
                                }
                                if (K(e.target, this.blockClass, this.blockSelector, !1) || i === e.oldValue) return;
                                let o = this.attributeMap.get(e.target);
                                if (r === "iframe" && n === "src" && !this.keepIframeSrcFn(i))
                                    if (!t.contentDocument) n = "rr_src";
                                    else return;
                                if (o || (o = {
                                        node: e.target,
                                        attributes: {},
                                        styleDiff: {},
                                        _unchangedStyles: {}
                                    }, this.attributes.push(o), this.attributeMap.set(e.target, o)), n === "type" && r === "input" && (e.oldValue || "").toLowerCase() === "password" && t.setAttribute("data-rr-is-password", "true"), !Xt(r, n, i))
                                    if (o.attributes[n] = Zt(this.doc, r, we(n), i), n === "style") {
                                        let s = this.doc.createElement("span");
                                        e.oldValue && (s.style.cssText = e.oldValue);
                                        for (let u of Array.from(t.style)) {
                                            let a = t.style.getPropertyValue(u),
                                                d = t.style.getPropertyPriority(u);
                                            a !== s.style.getPropertyValue(u) || d !== s.style.getPropertyPriority(u) ? d === "" ? o.styleDiff[u] = a : o.styleDiff[u] = [a, d] : o._unchangedStyles[u] = [a, d]
                                        }
                                        for (let u of Array.from(s.style)) t.style.getPropertyValue(u) === "" && (o.styleDiff[u] = !1)
                                    } else n === "open" && t.tagName === "DIALOG" && (t.matches("dialog:modal") ? o.attributes.rr_open_mode = "modal" : o.attributes.rr_open_mode = "non-modal");
                                break
                            }
                        case "childList":
                            if (K(e.target, this.blockClass, this.blockSelector, !0)) return;
                            if (e.target.tagName === "TEXTAREA") {
                                this.genTextAreaValueMutation(e.target);
                                return
                            }
                            e.addedNodes.forEach(t => this.genAdds(t, e.target)), e.removedNodes.forEach(t => {
                                ht(t) || this.shadowDomManager.removeShadowRootsIn(t);
                                let r = this.mirror.getId(t),
                                    n = Ae(e.target) ? this.mirror.getId(M.host(e.target)) : this.mirror.getId(e.target);
                                K(e.target, this.blockClass, this.blockSelector, !1) || st(t, this.mirror, this.slimDOMOptions) || !Tn(t, this.mirror) || (this.addedSet.has(t) ? (dt(this.addedSet, t), this.droppedSet.add(t)) : this.addedSet.has(e.target) && r === -1 || nr(e.target, this.mirror) || (this.movedSet.has(t) && this.movedMap[Dt(r, n)] ? dt(this.movedSet, t) : (this.removes.push({
                                    parentId: n,
                                    id: r,
                                    isShadow: Ae(e.target) && ze(e.target) ? !0 : void 0
                                }), zn(t, this.removesSubTreeCache))), this.mapRemoves.push(t))
                            })
                    }
                });
                v(this, "genAdds", (e, t) => {
                    if (!this.processedNodeManager.inOtherBuffer(e, this) && !(this.addedSet.has(e) || this.movedSet.has(e))) {
                        if (this.mirror.hasNode(e)) {
                            if (st(e, this.mirror, this.slimDOMOptions)) return;
                            this.movedSet.add(e);
                            let r = null;
                            t && this.mirror.hasNode(t) && (r = this.mirror.getId(t)), r && r !== -1 && (this.movedMap[Dt(this.mirror.getId(e), r)] = !0)
                        } else this.addedSet.add(e), this.droppedSet.delete(e);
                        K(e, this.blockClass, this.blockSelector, !1) || (M.childNodes(e).forEach(r => this.genAdds(r)), ft(e) && M.childNodes(M.shadowRoot(e)).forEach(r => {
                            this.processedNodeManager.add(r, this), this.genAdds(r, e)
                        }))
                    }
                })
            }
            init(e) {
                ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "processedNodeManager"].forEach(t => {
                    this[t] = e[t]
                })
            }
            freeze() {
                this.frozen = !0
            }
            unfreeze() {
                this.frozen = !1, this.emit()
            }
            isFrozen() {
                return this.frozen
            }
            lock() {
                this.locked = !0
            }
            unlock() {
                this.locked = !1, this.emit()
            }
        };

    function dt(e, t) {
        e.delete(t), M.childNodes(t).forEach(r => dt(e, r))
    }

    function zn(e, t) {
        let r = [e];
        for (; r.length;) {
            let n = r.pop();
            t.has(n) || (t.add(n), M.childNodes(n).forEach(i => r.push(i)))
        }
    }

    function kt(e, t) {
        return e.size === 0 ? !1 : ar(e, t)
    }

    function ar(e, t) {
        if (e.has(t)) return !0;
        let r = M.parentNode(t);
        return r ? ar(e, r) : !1
    }
    var Fe;

    function Fn(e) {
        Fe = e
    }

    function Un() {
        Fe = void 0
    }
    var k = e => Fe ? ((...r) => {
            try {
                return e(...r)
            } catch (n) {
                if (Fe && Fe(n) === !0) return;
                throw n
            }
        }) : e,
        Te = new Set;

    function He(e) {
        try {
            if ("composedPath" in e) {
                let t = e.composedPath();
                if (t.length) return t[0]
            } else if ("path" in e && e.path.length) return e.path[0]
        } catch {}
        return e && e.target
    }

    function lr(e, t) {
        let r = new An;
        Te.add(r), r.init(e);
        let [n, i] = Ht(), o = new n(k(r.processMutations.bind(r)));
        return o.observe(t, {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
        }), () => {
            o.disconnect(), Te.delete(r), i()
        }
    }

    function Pn({
        mousemoveCb: e,
        sampling: t,
        doc: r,
        mirror: n
    }) {
        if (t.mousemove === !1) return () => {};
        let i = typeof t.mousemove == "number" ? t.mousemove : 50,
            o = typeof t.mousemoveCallback == "number" ? t.mousemoveCallback : 500,
            s = [],
            u, a = We(k(c => {
                let m = Date.now() - u;
                e(s.map(p => (p.timeOffset -= m, p)), c), s = [], u = null
            }), o),
            d = k(We(k(c => {
                let m = He(c),
                    {
                        clientX: p,
                        clientY: f
                    } = ct(c) ? c.changedTouches[0] : c;
                u || (u = Pe()), s.push({
                    x: p,
                    y: f,
                    id: n.getId(m),
                    timeOffset: Pe() - u
                }), a(typeof DragEvent != "undefined" && c instanceof DragEvent ? D.Drag : c instanceof MouseEvent ? D.MouseMove : D.TouchMove)
            }), i, {
                trailing: !1
            })),
            l = [Y("mousemove", d, r), Y("touchmove", d, r), Y("drag", d, r)];
        return k(() => {
            l.forEach(c => c())
        })
    }

    function Wn({
        mouseInteractionCb: e,
        doc: t,
        mirror: r,
        blockClass: n,
        blockSelector: i,
        sampling: o
    }) {
        if (o.mouseInteraction === !1) return () => {};
        let s = o.mouseInteraction === !0 || o.mouseInteraction === void 0 ? {} : o.mouseInteraction,
            u = [],
            a = null,
            d = l => c => {
                let m = He(c);
                if (K(m, n, i, !0)) return;
                let p = null,
                    f = l;
                if ("pointerType" in c) {
                    switch (c.pointerType) {
                        case "mouse":
                            p = ve.Mouse;
                            break;
                        case "touch":
                            p = ve.Touch;
                            break;
                        case "pen":
                            p = ve.Pen
                    }
                    p === ve.Touch ? ie[l] === ie.MouseDown ? f = "TouchStart" : ie[l] === ie.MouseUp && (f = "TouchEnd") : ve.Pen
                } else ct(c) && (p = ve.Touch);
                p !== null ? (a = p, (f.startsWith("Touch") && p === ve.Touch || f.startsWith("Mouse") && p === ve.Mouse) && (p = null)) : ie[l] === ie.Click && (p = a, a = null);
                let h = ct(c) ? c.changedTouches[0] : c;
                if (!h) return;
                let g = r.getId(m),
                    {
                        clientX: w,
                        clientY: b
                    } = h;
                k(e)({
                    type: ie[f],
                    id: g,
                    x: w,
                    y: b,
                    ...p !== null && {
                        pointerType: p
                    }
                })
            };
        return Object.keys(ie).filter(l => Number.isNaN(Number(l)) && !l.endsWith("_Departed") && s[l] !== !1).forEach(l => {
            let c = we(l),
                m = d(l);
            if (window.PointerEvent) switch (ie[l]) {
                case ie.MouseDown:
                case ie.MouseUp:
                    c = c.replace("mouse", "pointer");
                    break;
                case ie.TouchStart:
                case ie.TouchEnd:
                    return
            }
            u.push(Y(c, m, t))
        }), k(() => {
            u.forEach(l => l())
        })
    }

    function ur({
        scrollCb: e,
        doc: t,
        mirror: r,
        blockClass: n,
        blockSelector: i,
        sampling: o
    }) {
        return Y("scroll", k(We(k(s => {
            let u = He(s);
            if (!u || K(u, n, i, !0)) return;
            let a = r.getId(u);
            if (u === t && t.defaultView) {
                let d = Qt(t.defaultView);
                e({
                    id: a,
                    x: d.left,
                    y: d.top
                })
            } else e({
                id: a,
                x: u.scrollLeft,
                y: u.scrollTop
            })
        }), o.scroll || 100)), t)
    }

    function Bn({
        viewportResizeCb: e
    }, {
        win: t
    }) {
        let r = -1,
            n = -1;
        return Y("resize", k(We(k(() => {
            let i = er(),
                o = tr();
            (r !== i || n !== o) && (e({
                width: Number(o),
                height: Number(i)
            }), r = i, n = o)
        }), 200)), t)
    }
    var Hn = ["INPUT", "TEXTAREA", "SELECT"],
        Lt = new WeakMap;

    function Gn({
        inputCb: e,
        doc: t,
        mirror: r,
        blockClass: n,
        blockSelector: i,
        ignoreClass: o,
        ignoreSelector: s,
        maskInputOptions: u,
        maskInputFn: a,
        sampling: d,
        userTriggeredOnInput: l
    }) {
        function c(w) {
            let b = He(w),
                y = w.isTrusted,
                S = b && b.tagName;
            if (b && S === "OPTION" && (b = M.parentElement(b)), !b || !S || Hn.indexOf(S) < 0 || K(b, n, i, !0) || b.classList.contains(o) || s && b.matches(s)) return;
            let I = b.value,
                T = !1,
                R = Ke(b) || "";
            R === "radio" || R === "checkbox" ? T = b.checked : (u[S.toLowerCase()] || u[R]) && (I = Je({
                element: b,
                maskInputOptions: u,
                tagName: S,
                type: R,
                value: I,
                maskInputFn: a
            })), m(b, l ? {
                text: I,
                isChecked: T,
                userTriggered: y
            } : {
                text: I,
                isChecked: T
            });
            let O = b.name;
            R === "radio" && O && T && t.querySelectorAll(`input[type="radio"][name="${O}"]`).forEach(H => {
                if (H !== b) {
                    let C = H.value;
                    m(H, l ? {
                        text: C,
                        isChecked: !T,
                        userTriggered: !1
                    } : {
                        text: C,
                        isChecked: !T
                    })
                }
            })
        }

        function m(w, b) {
            let y = Lt.get(w);
            if (!y || y.text !== b.text || y.isChecked !== b.isChecked) {
                Lt.set(w, b);
                let S = r.getId(w);
                k(e)({ ...b,
                    id: S
                })
            }
        }
        let p = (d.input === "last" ? ["change"] : ["input", "change"]).map(w => Y(w, k(c), t)),
            f = t.defaultView;
        if (!f) return () => {
            p.forEach(w => w())
        };
        let h = f.Object.getOwnPropertyDescriptor(f.HTMLInputElement.prototype, "value"),
            g = [
                [f.HTMLInputElement.prototype, "value"],
                [f.HTMLInputElement.prototype, "checked"],
                [f.HTMLSelectElement.prototype, "value"],
                [f.HTMLTextAreaElement.prototype, "value"],
                [f.HTMLSelectElement.prototype, "selectedIndex"],
                [f.HTMLOptionElement.prototype, "selected"]
            ];
        return h && h.set && p.push(...g.map(w => rt(w[0], w[1], {
            set() {
                k(c)({
                    target: this,
                    isTrusted: !1
                })
            }
        }, !1, f))), k(() => {
            p.forEach(w => w())
        })
    }

    function tt(e) {
        let t = [];

        function r(n, i) {
            if (qe("CSSGroupingRule") && n.parentRule instanceof CSSGroupingRule || qe("CSSMediaRule") && n.parentRule instanceof CSSMediaRule || qe("CSSSupportsRule") && n.parentRule instanceof CSSSupportsRule || qe("CSSConditionRule") && n.parentRule instanceof CSSConditionRule) {
                let o = Array.from(n.parentRule.cssRules).indexOf(n);
                return i.unshift(o), r(n.parentRule, i)
            } else if (n.parentStyleSheet) {
                let o = Array.from(n.parentStyleSheet.cssRules).indexOf(n);
                i.unshift(o)
            }
            return i
        }
        return r(e, t)
    }

    function Se(e, t, r) {
        let n, i;
        return e ? (e.ownerNode ? n = t.getId(e.ownerNode) : i = r.getId(e), {
            styleId: i,
            id: n
        }) : {}
    }

    function $n({
        styleSheetRuleCb: e,
        mirror: t,
        stylesheetManager: r
    }, {
        win: n
    }) {
        if (!n.CSSStyleSheet || !n.CSSStyleSheet.prototype) return () => {};
        let i = n.CSSStyleSheet.prototype.insertRule;
        n.CSSStyleSheet.prototype.insertRule = new Proxy(i, {
            apply: k((l, c, m) => {
                let [p, f] = m, {
                    id: h,
                    styleId: g
                } = Se(c, t, r.styleMirror);
                return (h && h !== -1 || g && g !== -1) && e({
                    id: h,
                    styleId: g,
                    adds: [{
                        rule: p,
                        index: f
                    }]
                }), l.apply(c, m)
            })
        }), n.CSSStyleSheet.prototype.addRule = function(l, c, m = this.cssRules.length) {
            let p = `${l} { ${c} }`;
            return n.CSSStyleSheet.prototype.insertRule.apply(this, [p, m])
        };
        let o = n.CSSStyleSheet.prototype.deleteRule;
        n.CSSStyleSheet.prototype.deleteRule = new Proxy(o, {
            apply: k((l, c, m) => {
                let [p] = m, {
                    id: f,
                    styleId: h
                } = Se(c, t, r.styleMirror);
                return (f && f !== -1 || h && h !== -1) && e({
                    id: f,
                    styleId: h,
                    removes: [{
                        index: p
                    }]
                }), l.apply(c, m)
            })
        }), n.CSSStyleSheet.prototype.removeRule = function(l) {
            return n.CSSStyleSheet.prototype.deleteRule.apply(this, [l])
        };
        let s;
        n.CSSStyleSheet.prototype.replace && (s = n.CSSStyleSheet.prototype.replace, n.CSSStyleSheet.prototype.replace = new Proxy(s, {
            apply: k((l, c, m) => {
                let [p] = m, {
                    id: f,
                    styleId: h
                } = Se(c, t, r.styleMirror);
                return (f && f !== -1 || h && h !== -1) && e({
                    id: f,
                    styleId: h,
                    replace: p
                }), l.apply(c, m)
            })
        }));
        let u;
        n.CSSStyleSheet.prototype.replaceSync && (u = n.CSSStyleSheet.prototype.replaceSync, n.CSSStyleSheet.prototype.replaceSync = new Proxy(u, {
            apply: k((l, c, m) => {
                let [p] = m, {
                    id: f,
                    styleId: h
                } = Se(c, t, r.styleMirror);
                return (f && f !== -1 || h && h !== -1) && e({
                    id: f,
                    styleId: h,
                    replaceSync: p
                }), l.apply(c, m)
            })
        }));
        let a = {};
        Ze("CSSGroupingRule") ? a.CSSGroupingRule = n.CSSGroupingRule : (Ze("CSSMediaRule") && (a.CSSMediaRule = n.CSSMediaRule), Ze("CSSConditionRule") && (a.CSSConditionRule = n.CSSConditionRule), Ze("CSSSupportsRule") && (a.CSSSupportsRule = n.CSSSupportsRule));
        let d = {};
        return Object.entries(a).forEach(([l, c]) => {
            d[l] = {
                insertRule: c.prototype.insertRule,
                deleteRule: c.prototype.deleteRule
            }, c.prototype.insertRule = new Proxy(d[l].insertRule, {
                apply: k((m, p, f) => {
                    let [h, g] = f, {
                        id: w,
                        styleId: b
                    } = Se(p.parentStyleSheet, t, r.styleMirror);
                    return (w && w !== -1 || b && b !== -1) && e({
                        id: w,
                        styleId: b,
                        adds: [{
                            rule: h,
                            index: [...tt(p), g || 0]
                        }]
                    }), m.apply(p, f)
                })
            }), c.prototype.deleteRule = new Proxy(d[l].deleteRule, {
                apply: k((m, p, f) => {
                    let [h] = f, {
                        id: g,
                        styleId: w
                    } = Se(p.parentStyleSheet, t, r.styleMirror);
                    return (g && g !== -1 || w && w !== -1) && e({
                        id: g,
                        styleId: w,
                        removes: [{
                            index: [...tt(p), h]
                        }]
                    }), m.apply(p, f)
                })
            })
        }), k(() => {
            n.CSSStyleSheet.prototype.insertRule = i, n.CSSStyleSheet.prototype.deleteRule = o, s && (n.CSSStyleSheet.prototype.replace = s), u && (n.CSSStyleSheet.prototype.replaceSync = u), Object.entries(a).forEach(([l, c]) => {
                c.prototype.insertRule = d[l].insertRule, c.prototype.deleteRule = d[l].deleteRule
            })
        })
    }

    function cr({
        mirror: e,
        stylesheetManager: t
    }, r) {
        var s, u, a;
        let n = null;
        r.nodeName === "#document" ? n = e.getId(r) : n = e.getId(M.host(r));
        let i = r.nodeName === "#document" ? (s = r.defaultView) == null ? void 0 : s.Document : (a = (u = r.ownerDocument) == null ? void 0 : u.defaultView) == null ? void 0 : a.ShadowRoot,
            o = i != null && i.prototype ? Object.getOwnPropertyDescriptor(i == null ? void 0 : i.prototype, "adoptedStyleSheets") : void 0;
        return n === null || n === -1 || !i || !o ? () => {} : (Object.defineProperty(r, "adoptedStyleSheets", {
            configurable: o.configurable,
            enumerable: o.enumerable,
            get() {
                var d;
                return (d = o.get) == null ? void 0 : d.call(this)
            },
            set(d) {
                var c;
                let l = (c = o.set) == null ? void 0 : c.call(this, d);
                if (n !== null && n !== -1) try {
                    t.adoptStyleSheets(d, n)
                } catch {}
                return l
            }
        }), k(() => {
            Object.defineProperty(r, "adoptedStyleSheets", {
                configurable: o.configurable,
                enumerable: o.enumerable,
                get: o.get,
                set: o.set
            })
        }))
    }

    function _n({
        styleDeclarationCb: e,
        mirror: t,
        ignoreCSSAttributes: r,
        stylesheetManager: n
    }, {
        win: i
    }) {
        let o = i.CSSStyleDeclaration.prototype.setProperty;
        i.CSSStyleDeclaration.prototype.setProperty = new Proxy(o, {
            apply: k((u, a, d) => {
                var h;
                let [l, c, m] = d;
                if (r.has(l)) return o.apply(a, [l, c, m]);
                let {
                    id: p,
                    styleId: f
                } = Se((h = a.parentRule) == null ? void 0 : h.parentStyleSheet, t, n.styleMirror);
                return (p && p !== -1 || f && f !== -1) && e({
                    id: p,
                    styleId: f,
                    set: {
                        property: l,
                        value: c,
                        priority: m
                    },
                    index: tt(a.parentRule)
                }), u.apply(a, d)
            })
        });
        let s = i.CSSStyleDeclaration.prototype.removeProperty;
        return i.CSSStyleDeclaration.prototype.removeProperty = new Proxy(s, {
            apply: k((u, a, d) => {
                var p;
                let [l] = d;
                if (r.has(l)) return s.apply(a, [l]);
                let {
                    id: c,
                    styleId: m
                } = Se((p = a.parentRule) == null ? void 0 : p.parentStyleSheet, t, n.styleMirror);
                return (c && c !== -1 || m && m !== -1) && e({
                    id: c,
                    styleId: m,
                    remove: {
                        property: l
                    },
                    index: tt(a.parentRule)
                }), u.apply(a, d)
            })
        }), k(() => {
            i.CSSStyleDeclaration.prototype.setProperty = o, i.CSSStyleDeclaration.prototype.removeProperty = s
        })
    }

    function jn({
        mediaInteractionCb: e,
        blockClass: t,
        blockSelector: r,
        mirror: n,
        sampling: i,
        doc: o
    }) {
        let s = k(a => We(k(d => {
                let l = He(d);
                if (!l || !(l instanceof HTMLMediaElement) || K(l, t, r, !0)) return;
                let {
                    currentTime: c,
                    volume: m,
                    muted: p,
                    playbackRate: f,
                    loop: h
                } = l;
                e({
                    type: a,
                    id: n.getId(l),
                    currentTime: c,
                    volume: m,
                    muted: p,
                    playbackRate: f,
                    loop: h
                })
            }), i.media || 500)),
            u = [Y("play", s(De.Play), o), Y("pause", s(De.Pause), o), Y("seeked", s(De.Seeked), o), Y("volumechange", s(De.VolumeChange), o), Y("ratechange", s(De.RateChange), o)];
        return k(() => {
            u.forEach(a => a())
        })
    }

    function Vn({
        fontCb: e,
        doc: t
    }) {
        let r = t.defaultView;
        if (!r) return () => {};
        let n = [],
            i = new WeakMap,
            o = r.FontFace;
        r.FontFace = function(a, d, l) {
            let c = new o(a, d, l);
            return i.set(c, {
                family: a,
                buffer: typeof d != "string",
                descriptors: l,
                fontSource: typeof d == "string" ? d : JSON.stringify(Array.from(new Uint8Array(d)))
            }), c
        };
        let s = be(t.fonts, "add", function(u) {
            return function(a) {
                return setTimeout(k(() => {
                    let d = i.get(a);
                    d && (e(d), i.delete(a))
                }), 0), u.apply(this, [a])
            }
        });
        return n.push(() => {
            r.FontFace = o
        }), n.push(s), k(() => {
            n.forEach(u => u())
        })
    }

    function qn(e) {
        let {
            doc: t,
            mirror: r,
            blockClass: n,
            blockSelector: i,
            selectionCb: o
        } = e, s = !0, u = k(() => {
            let a = t.getSelection();
            if (!a || s && (a != null && a.isCollapsed)) return;
            s = a.isCollapsed || !1;
            let d = [],
                l = a.rangeCount || 0;
            for (let c = 0; c < l; c++) {
                let {
                    startContainer: m,
                    startOffset: p,
                    endContainer: f,
                    endOffset: h
                } = a.getRangeAt(c);
                K(m, n, i, !0) || K(f, n, i, !0) || d.push({
                    start: r.getId(m),
                    startOffset: p,
                    end: r.getId(f),
                    endOffset: h
                })
            }
            o({
                ranges: d
            })
        });
        return u(), Y("selectionchange", u)
    }

    function Zn({
        doc: e,
        customElementCb: t
    }) {
        let r = e.defaultView;
        return !r || !r.customElements ? () => {} : be(r.customElements, "define", function(n) {
            return function(i, o, s) {
                try {
                    t({
                        define: {
                            name: i
                        }
                    })
                } catch {
                    console.warn(`Custom element callback failed for ${i}`)
                }
                return n.apply(this, [i, o, s])
            }
        })
    }

    function Xn(e, t) {
        let {
            mutationCb: r,
            mousemoveCb: n,
            mouseInteractionCb: i,
            scrollCb: o,
            viewportResizeCb: s,
            inputCb: u,
            mediaInteractionCb: a,
            styleSheetRuleCb: d,
            styleDeclarationCb: l,
            canvasMutationCb: c,
            fontCb: m,
            selectionCb: p,
            customElementCb: f
        } = e;
        e.mutationCb = (...h) => {
            t.mutation && t.mutation(...h), r(...h)
        }, e.mousemoveCb = (...h) => {
            t.mousemove && t.mousemove(...h), n(...h)
        }, e.mouseInteractionCb = (...h) => {
            t.mouseInteraction && t.mouseInteraction(...h), i(...h)
        }, e.scrollCb = (...h) => {
            t.scroll && t.scroll(...h), o(...h)
        }, e.viewportResizeCb = (...h) => {
            t.viewportResize && t.viewportResize(...h), s(...h)
        }, e.inputCb = (...h) => {
            t.input && t.input(...h), u(...h)
        }, e.mediaInteractionCb = (...h) => {
            t.mediaInteaction && t.mediaInteaction(...h), a(...h)
        }, e.styleSheetRuleCb = (...h) => {
            t.styleSheetRule && t.styleSheetRule(...h), d(...h)
        }, e.styleDeclarationCb = (...h) => {
            t.styleDeclaration && t.styleDeclaration(...h), l(...h)
        }, e.canvasMutationCb = (...h) => {
            t.canvasMutation && t.canvasMutation(...h), c(...h)
        }, e.fontCb = (...h) => {
            t.font && t.font(...h), m(...h)
        }, e.selectionCb = (...h) => {
            t.selection && t.selection(...h), p(...h)
        }, e.customElementCb = (...h) => {
            t.customElement && t.customElement(...h), f(...h)
        }
    }

    function Yn(e, t = {}) {
        let r = e.doc.defaultView;
        if (!r) return () => {};
        Xn(e, t);
        let n;
        e.recordDOM && (n = lr(e, e.doc));
        let i = Pn(e),
            o = Wn(e),
            s = ur(e),
            u = Bn(e, {
                win: r
            }),
            a = Gn(e),
            d = jn(e),
            l = () => {},
            c = () => {},
            m = () => {},
            p = () => {};
        e.recordDOM && (l = $n(e, {
            win: r
        }), c = cr(e, e.doc), m = _n(e, {
            win: r
        }), e.collectFonts && (p = Vn(e)));
        let f = qn(e),
            h = Zn(e),
            g = [];
        for (let w of e.plugins) g.push(w.observer(w.callback, r, w.options));
        return k(() => {
            n == null || n(), i(), o(), s(), u(), a(), d(), l(), c(), m(), p(), f(), h(), g.forEach(w => w())
        })
    }

    function qe(e) {
        return typeof window[e] != "undefined"
    }

    function Ze(e) {
        return !!(typeof window[e] != "undefined" && window[e].prototype && "insertRule" in window[e].prototype && "deleteRule" in window[e].prototype)
    }
    var At = class {
            constructor(e) {
                v(this, "generateIdFn");
                v(this, "iframeIdToRemoteIdMap", new WeakMap);
                v(this, "iframeRemoteIdToIdMap", new WeakMap);
                this.generateIdFn = e
            }
            getId(e, t, r, n) {
                let i = r || this.getIdToRemoteIdMap(e),
                    o = n || this.getRemoteIdToIdMap(e),
                    s = i.get(t);
                return s || (s = this.generateIdFn(), i.set(t, s), o.set(s, t)), s
            }
            getIds(e, t) {
                let r = this.getIdToRemoteIdMap(e),
                    n = this.getRemoteIdToIdMap(e);
                return t.map(i => this.getId(e, i, r, n))
            }
            getRemoteId(e, t, r) {
                let n = r || this.getRemoteIdToIdMap(e);
                if (typeof t != "number") return t;
                let i = n.get(t);
                return i || -1
            }
            getRemoteIds(e, t) {
                let r = this.getRemoteIdToIdMap(e);
                return t.map(n => this.getRemoteId(e, n, r))
            }
            reset(e) {
                if (!e) {
                    this.iframeIdToRemoteIdMap = new WeakMap, this.iframeRemoteIdToIdMap = new WeakMap;
                    return
                }
                this.iframeIdToRemoteIdMap.delete(e), this.iframeRemoteIdToIdMap.delete(e)
            }
            getIdToRemoteIdMap(e) {
                let t = this.iframeIdToRemoteIdMap.get(e);
                return t || (t = new Map, this.iframeIdToRemoteIdMap.set(e, t)), t
            }
            getRemoteIdToIdMap(e) {
                let t = this.iframeRemoteIdToIdMap.get(e);
                return t || (t = new Map, this.iframeRemoteIdToIdMap.set(e, t)), t
            }
        },
        Jn = class {
            constructor(e) {
                v(this, "iframes", new WeakMap);
                v(this, "crossOriginIframeMap", new WeakMap);
                v(this, "crossOriginIframeMirror", new At(qt));
                v(this, "crossOriginIframeStyleMirror");
                v(this, "crossOriginIframeRootIdMap", new WeakMap);
                v(this, "mirror");
                v(this, "mutationCb");
                v(this, "wrappedEmit");
                v(this, "loadListener");
                v(this, "unloadListener");
                v(this, "attachedWindows", new Map);
                v(this, "messageHandler", e => this.handleMessage(e));
                v(this, "stylesheetManager");
                v(this, "recordCrossOriginIframes");
                this.mutationCb = e.mutationCb, this.wrappedEmit = e.wrappedEmit, this.stylesheetManager = e.stylesheetManager, this.recordCrossOriginIframes = e.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new At(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = e.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
            }
            addIframe(e) {
                this.iframes.set(e, !0), e.contentWindow && this.crossOriginIframeMap.set(e.contentWindow, e)
            }
            addLoadListener(e) {
                this.loadListener = e
            }
            addUnloadListener(e) {
                this.unloadListener = e
            }
            attachIframe(e, t) {
                var r;
                this.mutationCb({
                    adds: [{
                        parentId: this.mirror.getId(e),
                        nextId: null,
                        node: t
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                }), this.watchIframeWindow(e), (r = this.loadListener) == null || r.call(this, e), e.contentDocument && e.contentDocument.adoptedStyleSheets && e.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(e.contentDocument.adoptedStyleSheets, this.mirror.getId(e.contentDocument))
            }
            destroy() {
                window.removeEventListener("message", this.messageHandler), this.attachedWindows.forEach(e => e())
            }
            watchIframeWindow(e) {
                let t = e.contentWindow;
                if (!t || this.attachedWindows.has(t)) return;
                let r = [],
                    n = () => {
                        this.attachedWindows.delete(t), r.forEach(i => {
                            try {
                                i()
                            } catch {}
                        })
                    };
                this.attachedWindows.set(t, n), this.recordCrossOriginIframes && r.push(Y("message", this.messageHandler, t)), r.push(Y("pagehide", i => {
                    var s;
                    if (i.persisted) return;
                    let o = t.document;
                    n(), (s = this.unloadListener) == null || s.call(this, o)
                }, t))
            }
            handleMessage(e) {
                let t = e;
                if (t.data.type !== "rrweb" || t.origin !== t.data.origin || !e.source) return;
                let r = this.crossOriginIframeMap.get(e.source);
                if (!r) return;
                let n = this.transformCrossOriginEvent(r, t.data.event);
                n && this.wrappedEmit(n, t.data.isCheckout)
            }
            transformCrossOriginEvent(e, t) {
                var r;
                switch (t.type) {
                    case N.FullSnapshot:
                        {
                            this.crossOriginIframeMirror.reset(e),
                            this.crossOriginIframeStyleMirror.reset(e),
                            this.replaceIdOnNode(t.data.node, e);
                            let n = t.data.node.id;
                            return this.crossOriginIframeRootIdMap.set(e, n),
                            this.patchRootIdOnNode(t.data.node, n),
                            {
                                timestamp: t.timestamp,
                                type: N.IncrementalSnapshot,
                                data: {
                                    source: D.Mutation,
                                    adds: [{
                                        parentId: this.mirror.getId(e),
                                        nextId: null,
                                        node: t.data.node
                                    }],
                                    removes: [],
                                    texts: [],
                                    attributes: [],
                                    isAttachIframe: !0
                                }
                            }
                        }
                    case N.Meta:
                    case N.Load:
                    case N.DomContentLoaded:
                        return !1;
                    case N.Annotation:
                    case N.Plugin:
                        return t;
                    case N.Custom:
                        return this.replaceIds(t.data.payload, e, ["id", "parentId", "previousId", "nextId"]), t;
                    case N.IncrementalSnapshot:
                        switch (t.data.source) {
                            case D.Mutation:
                                return t.data.adds.forEach(n => {
                                    this.replaceIds(n, e, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(n.node, e);
                                    let i = this.crossOriginIframeRootIdMap.get(e);
                                    i && this.patchRootIdOnNode(n.node, i)
                                }), t.data.removes.forEach(n => {
                                    this.replaceIds(n, e, ["parentId", "id"])
                                }), t.data.attributes.forEach(n => {
                                    this.replaceIds(n, e, ["id"])
                                }), t.data.texts.forEach(n => {
                                    this.replaceIds(n, e, ["id"])
                                }), t;
                            case D.Drag:
                            case D.TouchMove:
                            case D.MouseMove:
                                return t.data.positions.forEach(n => {
                                    this.replaceIds(n, e, ["id"])
                                }), t;
                            case D.ViewportResize:
                                return !1;
                            case D.MediaInteraction:
                            case D.MouseInteraction:
                            case D.Scroll:
                            case D.CanvasMutation:
                            case D.Input:
                                return this.replaceIds(t.data, e, ["id"]), t;
                            case D.StyleSheetRule:
                            case D.StyleDeclaration:
                                return this.replaceIds(t.data, e, ["id"]), this.replaceStyleIds(t.data, e, ["styleId"]), t;
                            case D.Font:
                                return t;
                            case D.Selection:
                                return t.data.ranges.forEach(n => {
                                    this.replaceIds(n, e, ["start", "end"])
                                }), t;
                            case D.AdoptedStyleSheet:
                                return this.replaceIds(t.data, e, ["id"]), this.replaceStyleIds(t.data, e, ["styleIds"]), (r = t.data.styles) == null || r.forEach(n => {
                                    this.replaceStyleIds(n, e, ["styleId"])
                                }), t
                        }
                }
                return !1
            }
            replace(e, t, r, n) {
                for (let i of n) !Array.isArray(t[i]) && typeof t[i] != "number" || (Array.isArray(t[i]) ? t[i] = e.getIds(r, t[i]) : t[i] = e.getId(r, t[i]));
                return t
            }
            replaceIds(e, t, r) {
                return this.replace(this.crossOriginIframeMirror, e, t, r)
            }
            replaceStyleIds(e, t, r) {
                return this.replace(this.crossOriginIframeStyleMirror, e, t, r)
            }
            replaceIdOnNode(e, t) {
                this.replaceIds(e, t, ["id", "rootId"]), "childNodes" in e && e.childNodes.forEach(r => {
                    this.replaceIdOnNode(r, t)
                })
            }
            patchRootIdOnNode(e, t) {
                e.type !== V.Document && !e.rootId && (e.rootId = t), "childNodes" in e && e.childNodes.forEach(r => {
                    this.patchRootIdOnNode(r, t)
                })
            }
        },
        Kn = class {
            constructor(e) {
                v(this, "shadowDoms", new Map);
                v(this, "mutationCb");
                v(this, "scrollCb");
                v(this, "bypassOptions");
                v(this, "mirror");
                v(this, "restoreHandlers", []);
                this.mutationCb = e.mutationCb, this.scrollCb = e.scrollCb, this.bypassOptions = e.bypassOptions, this.mirror = e.mirror, this.init()
            }
            init() {
                this.reset(), this.patchAttachShadow(Element, document)
            }
            addShadowRoot(e, t) {
                if (!ze(e) || this.shadowDoms.has(e)) return;
                let r = [];
                this.shadowDoms.set(e, r);
                let n = lr({ ...this.bypassOptions,
                    doc: t,
                    mutationCb: this.mutationCb,
                    mirror: this.mirror,
                    shadowDomManager: this
                }, e);
                r.push(n), r.push(ur({ ...this.bypassOptions,
                    scrollCb: this.scrollCb,
                    doc: e,
                    mirror: this.mirror
                })), setTimeout(() => {
                    this.shadowDoms.get(e) === r && (e.adoptedStyleSheets && e.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(e.adoptedStyleSheets, this.mirror.getId(M.host(e))), r.push(cr({
                        mirror: this.mirror,
                        stylesheetManager: this.bypassOptions.stylesheetManager
                    }, e)))
                }, 0)
            }
            removeShadowRootsIn(e) {
                if (this.shadowDoms.size === 0) return;
                let t = M.shadowRoot(e);
                t && (this.shadowDoms.has(t) && this.removeShadowRoot(t), this.removeShadowRootsIn(t)), M.childNodes(e).forEach(r => this.removeShadowRootsIn(r))
            }
            removeShadowRoot(e) {
                let t = this.shadowDoms.get(e);
                this.shadowDoms.delete(e), t == null || t.forEach(at)
            }
            observeAttachShadow(e) {
                !e.contentWindow || !e.contentDocument || this.patchAttachShadow(e.contentWindow.Element, e.contentDocument)
            }
            patchAttachShadow(e, t) {
                let r = this;
                this.restoreHandlers.push(be(e.prototype, "attachShadow", function(n) {
                    return function(i) {
                        let o = n.call(this, i),
                            s = M.shadowRoot(this);
                        return s && ht(this) && r.addShadowRoot(s, t), o
                    }
                }))
            }
            reset() {
                this.restoreHandlers.forEach(at), this.restoreHandlers = [];
                let e = this.shadowDoms;
                this.shadowDoms = new Map, e.forEach(t => t.forEach(at))
            }
        };

    function at(e) {
        try {
            e()
        } catch {}
    }
    var Ee = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
        Qn = typeof Uint8Array == "undefined" ? [] : new Uint8Array(256);
    for (ke = 0; ke < Ee.length; ke++) Qn[Ee.charCodeAt(ke)] = ke;
    var ke, ei = function(e) {
            var t = new Uint8Array(e),
                r, n = t.length,
                i = "";
            for (r = 0; r < n; r += 3) i += Ee[t[r] >> 2], i += Ee[(t[r] & 3) << 4 | t[r + 1] >> 4], i += Ee[(t[r + 1] & 15) << 2 | t[r + 2] >> 6], i += Ee[t[r + 2] & 63];
            return n % 3 === 2 ? i = i.substring(0, i.length - 1) + "=" : n % 3 === 1 && (i = i.substring(0, i.length - 2) + "=="), i
        },
        zt = new Map;

    function ti(e, t) {
        let r = zt.get(e);
        return r || (r = new Map, zt.set(e, r)), r.has(t) || r.set(t, []), r.get(t)
    }
    var fr = (e, t, r) => {
        if (!e || !(dr(e, t) || typeof e == "object")) return;
        let n = e.constructor.name,
            i = ti(r, n),
            o = i.indexOf(e);
        return o === -1 && (o = i.length, i.push(e)), o
    };

    function Xe(e, t, r) {
        if (e instanceof Array) return e.map(n => Xe(n, t, r));
        if (e === null) return e;
        if (e instanceof Float32Array || e instanceof Float64Array || e instanceof Int32Array || e instanceof Uint32Array || e instanceof Uint8Array || e instanceof Uint16Array || e instanceof Int16Array || e instanceof Int8Array || e instanceof Uint8ClampedArray) return {
            rr_type: e.constructor.name,
            args: [Object.values(e)]
        };
        if (e instanceof ArrayBuffer) return {
            rr_type: e.constructor.name,
            base64: ei(e)
        };
        if (e instanceof DataView) return {
            rr_type: e.constructor.name,
            args: [Xe(e.buffer, t, r), e.byteOffset, e.byteLength]
        };
        if (e instanceof HTMLImageElement) {
            let n = e.constructor.name,
                {
                    src: i
                } = e;
            return {
                rr_type: n,
                src: i
            }
        } else {
            if (e instanceof HTMLCanvasElement) return {
                rr_type: "HTMLImageElement",
                src: e.toDataURL()
            };
            if (e instanceof ImageData) return {
                rr_type: e.constructor.name,
                args: [Xe(e.data, t, r), e.width, e.height]
            };
            if (dr(e, t) || typeof e == "object") return {
                rr_type: e.constructor.name,
                index: fr(e, t, r)
            }
        }
        return e
    }
    var hr = (e, t, r) => e.map(n => Xe(n, t, r)),
        dr = (e, t) => !!["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter(n => typeof t[n] == "function").find(n => e instanceof t[n]);

    function ri(e, t, r, n) {
        let i = [],
            o = Object.getOwnPropertyNames(t.CanvasRenderingContext2D.prototype);
        for (let s of o) try {
            if (typeof t.CanvasRenderingContext2D.prototype[s] != "function") continue;
            let u = be(t.CanvasRenderingContext2D.prototype, s, function(a) {
                return function(...d) {
                    return K(this.canvas, r, n, !0) || setTimeout(() => {
                        let l = hr(d, t, this);
                        e(this.canvas, {
                            type: Ue["2D"],
                            property: s,
                            args: l
                        })
                    }, 0), a.apply(this, d)
                }
            });
            i.push(u)
        } catch {
            let u = rt(t.CanvasRenderingContext2D.prototype, s, {
                set(a) {
                    e(this.canvas, {
                        type: Ue["2D"],
                        property: s,
                        args: [a],
                        setter: !0
                    })
                }
            });
            i.push(u)
        }
        return () => {
            i.forEach(s => s())
        }
    }

    function ni(e) {
        return e === "experimental-webgl" ? "webgl" : e
    }

    function Ft(e, t, r, n) {
        let i = [];
        try {
            let o = be(e.HTMLCanvasElement.prototype, "getContext", function(s) {
                return function(u, ...a) {
                    if (!K(this, t, r, !0)) {
                        let d = ni(u);
                        if ("__context" in this || (this.__context = d), n && ["webgl", "webgl2"].includes(d))
                            if (a[0] && typeof a[0] == "object") {
                                let l = a[0];
                                l.preserveDrawingBuffer || (l.preserveDrawingBuffer = !0)
                            } else a.splice(0, 1, {
                                preserveDrawingBuffer: !0
                            })
                    }
                    return s.apply(this, [u, ...a])
                }
            });
            i.push(o)
        } catch {
            console.error("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
            i.forEach(o => o())
        }
    }

    function Ut(e, t, r, n, i, o) {
        let s = [],
            u = Object.getOwnPropertyNames(e);
        for (let a of u)
            if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(a)) try {
                if (typeof e[a] != "function") continue;
                let d = be(e, a, function(l) {
                    return function(...c) {
                        let m = l.apply(this, c);
                        if (fr(m, o, this), "tagName" in this.canvas && !K(this.canvas, n, i, !0)) {
                            let p = hr(c, o, this),
                                f = {
                                    type: t,
                                    property: a,
                                    args: p
                                };
                            r(this.canvas, f)
                        }
                        return m
                    }
                });
                s.push(d)
            } catch {
                let d = rt(e, a, {
                    set(l) {
                        r(this.canvas, {
                            type: t,
                            property: a,
                            args: [l],
                            setter: !0
                        })
                    }
                });
                s.push(d)
            }
        return s
    }

    function ii(e, t, r, n) {
        let i = [];
        return typeof t.WebGLRenderingContext != "undefined" && i.push(...Ut(t.WebGLRenderingContext.prototype, Ue.WebGL, e, r, n, t)), typeof t.WebGL2RenderingContext != "undefined" && i.push(...Ut(t.WebGL2RenderingContext.prototype, Ue.WebGL2, e, r, n, t)), () => {
            i.forEach(o => o())
        }
    }
    var pr = `(function() {
	// ../../node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js
	var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
	var lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);
	for (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;
	var encode = function(arraybuffer) {
		var bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";
		for (i = 0; i < len; i += 3) {
			base64 += chars[bytes[i] >> 2];
			base64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];
			base64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];
			base64 += chars[bytes[i + 2] & 63];
		}
		if (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";
		else if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";
		return base64;
	};
	// ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts
	const lastBlobMap = /* @__PURE__ */ new Map();
	const transparentBlobMap = /* @__PURE__ */ new Map();
	async function getTransparentBlobFor(width, height, dataURLOptions) {
		const id = \`\${width}-\${height}\`;
		if ("OffscreenCanvas" in globalThis) {
			if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);
			const offscreen = new OffscreenCanvas(width, height);
			offscreen.getContext("2d");
			const base64 = encode(await (await offscreen.convertToBlob(dataURLOptions)).arrayBuffer());
			transparentBlobMap.set(id, base64);
			return base64;
		} else return "";
	}
	const worker = self;
	worker.onmessage = async function(e) {
		if ("OffscreenCanvas" in globalThis) {
			const { id, bitmap, width, height, dataURLOptions } = e.data;
			const transparentBase64 = getTransparentBlobFor(width, height, dataURLOptions);
			const offscreen = new OffscreenCanvas(width, height);
			offscreen.getContext("2d").drawImage(bitmap, 0, 0);
			bitmap.close();
			const blob = await offscreen.convertToBlob(dataURLOptions);
			const type = blob.type;
			const base64 = encode(await blob.arrayBuffer());
			if (!lastBlobMap.has(id) && await transparentBase64 === base64) {
				lastBlobMap.set(id, base64);
				return worker.postMessage({ id });
			}
			if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });
			worker.postMessage({
				id,
				type,
				base64,
				width,
				height
			});
			lastBlobMap.set(id, base64);
		} else return worker.postMessage({ id: e.data.id });
	};
})();

//# sourceMappingURL=image-bitmap-data-url-worker-DVcMqE1_.js.map`,
        Pt = typeof self != "undefined" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", pr], {
            type: "text/javascript;charset=utf-8"
        });

    function oi(e) {
        let t;
        try {
            if (t = Pt && (self.URL || self.webkitURL).createObjectURL(Pt), !t) throw "";
            let r = new Worker(t, {
                name: e == null ? void 0 : e.name
            });
            return r.addEventListener("error", () => {
                (self.URL || self.webkitURL).revokeObjectURL(t)
            }), r
        } catch {
            return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(pr), {
                name: e == null ? void 0 : e.name
            })
        }
    }
    var si = class {
            constructor(e) {
                v(this, "pendingCanvasMutations", new Map);
                v(this, "rafStamps", {
                    latestId: 0,
                    invokeId: null
                });
                v(this, "mirror");
                v(this, "mutationCb");
                v(this, "resetObservers");
                v(this, "frozen", !1);
                v(this, "locked", !1);
                v(this, "processMutation", (e, t) => {
                    (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(e) || this.pendingCanvasMutations.set(e, []), this.pendingCanvasMutations.get(e).push(t)
                });
                let {
                    sampling: t = "all",
                    win: r,
                    blockClass: n,
                    blockSelector: i,
                    recordCanvas: o,
                    dataURLOptions: s
                } = e;
                this.mutationCb = e.mutationCb, this.mirror = e.mirror, o && t === "all" && this.initCanvasMutationObserver(r, n, i), o && typeof t == "number" && this.initCanvasFPSObserver(t, r, n, i, {
                    dataURLOptions: s
                })
            }
            reset() {
                this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers()
            }
            freeze() {
                this.frozen = !0
            }
            unfreeze() {
                this.frozen = !1
            }
            lock() {
                this.locked = !0
            }
            unlock() {
                this.locked = !1
            }
            initCanvasFPSObserver(e, t, r, n, i) {
                let o = Ft(t, r, n, !0),
                    s = new Map,
                    u = new oi;
                u.onmessage = p => {
                    let {
                        id: f
                    } = p.data;
                    if (s.set(f, !1), !("base64" in p.data)) return;
                    let {
                        base64: h,
                        type: g,
                        width: w,
                        height: b
                    } = p.data;
                    this.mutationCb({
                        id: f,
                        type: Ue["2D"],
                        commands: [{
                            property: "clearRect",
                            args: [0, 0, w, b]
                        }, {
                            property: "drawImage",
                            args: [{
                                rr_type: "ImageBitmap",
                                args: [{
                                    rr_type: "Blob",
                                    data: [{
                                        rr_type: "ArrayBuffer",
                                        base64: h
                                    }],
                                    type: g
                                }]
                            }, 0, 0]
                        }]
                    })
                };
                let a = 1e3 / e,
                    d = 0,
                    l, c = () => {
                        let p = [];
                        return t.document.querySelectorAll("canvas").forEach(f => {
                            K(f, r, n, !0) || p.push(f)
                        }), p
                    },
                    m = p => {
                        if (d && p - d < a) {
                            l = requestAnimationFrame(m);
                            return
                        }
                        d = p, c().forEach(async f => {
                            var w;
                            let h = this.mirror.getId(f);
                            if (s.get(h) || f.width === 0 || f.height === 0) return;
                            if (s.set(h, !0), ["webgl", "webgl2"].includes(f.__context)) {
                                let b = f.getContext(f.__context);
                                ((w = b == null ? void 0 : b.getContextAttributes()) == null ? void 0 : w.preserveDrawingBuffer) === !1 && b.clear(b.COLOR_BUFFER_BIT)
                            }
                            let g = await createImageBitmap(f);
                            u.postMessage({
                                id: h,
                                bitmap: g,
                                width: f.width,
                                height: f.height,
                                dataURLOptions: i.dataURLOptions
                            }, [g])
                        }), l = requestAnimationFrame(m)
                    };
                l = requestAnimationFrame(m), this.resetObservers = () => {
                    o(), cancelAnimationFrame(l)
                }
            }
            initCanvasMutationObserver(e, t, r) {
                this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
                let n = Ft(e, t, r, !1),
                    i = ri(this.processMutation.bind(this), e, t, r),
                    o = ii(this.processMutation.bind(this), e, t, r);
                this.resetObservers = () => {
                    n(), i(), o()
                }
            }
            startPendingCanvasMutationFlusher() {
                requestAnimationFrame(() => this.flushPendingCanvasMutations())
            }
            startRAFTimestamping() {
                let e = t => {
                    this.rafStamps.latestId = t, requestAnimationFrame(e)
                };
                requestAnimationFrame(e)
            }
            flushPendingCanvasMutations() {
                this.pendingCanvasMutations.forEach((e, t) => {
                    let r = this.mirror.getId(t);
                    this.flushPendingCanvasMutationFor(t, r)
                }), requestAnimationFrame(() => this.flushPendingCanvasMutations())
            }
            flushPendingCanvasMutationFor(e, t) {
                if (this.frozen || this.locked) return;
                let r = this.pendingCanvasMutations.get(e);
                if (!r || t === -1) return;
                let n = r.map(o => {
                        let {
                            type: s,
                            ...u
                        } = o;
                        return u
                    }),
                    {
                        type: i
                    } = r[0];
                this.mutationCb({
                    id: t,
                    type: i,
                    commands: n
                }), this.pendingCanvasMutations.delete(e)
            }
        },
        ai = class {
            constructor(e) {
                v(this, "trackedLinkElements", new WeakSet);
                v(this, "mutationCb");
                v(this, "adoptedStyleSheetCb");
                v(this, "styleMirror", new Dn);
                this.mutationCb = e.mutationCb, this.adoptedStyleSheetCb = e.adoptedStyleSheetCb
            }
            attachLinkElement(e, t) {
                "_cssText" in t.attributes && this.mutationCb({
                    adds: [],
                    removes: [],
                    texts: [],
                    attributes: [{
                        id: t.id,
                        attributes: t.attributes
                    }]
                }), this.trackLinkElement(e)
            }
            trackLinkElement(e) {
                this.trackedLinkElements.has(e) || (this.trackedLinkElements.add(e), this.trackStylesheetInLinkElement(e))
            }
            adoptStyleSheets(e, t) {
                if (e.length === 0) return;
                let r = {
                        id: t,
                        styleIds: []
                    },
                    n = [];
                for (let i of e) {
                    let o;
                    this.styleMirror.has(i) ? o = this.styleMirror.getId(i) : (o = this.styleMirror.add(i), n.push({
                        styleId: o,
                        rules: Array.from(i.rules || CSSRule, (s, u) => ({
                            rule: $t(s, i.href),
                            index: u
                        }))
                    })), r.styleIds.push(o)
                }
                n.length > 0 && (r.styles = n), this.adoptedStyleSheetCb(r)
            }
            reset() {
                this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
            }
            trackStylesheetInLinkElement(e) {}
        },
        li = class {
            constructor() {
                v(this, "nodeMap", new WeakMap);
                v(this, "active", !1)
            }
            inOtherBuffer(e, t) {
                let r = this.nodeMap.get(e);
                return r && Array.from(r).some(n => n !== t)
            }
            add(e, t) {
                this.active || (this.active = !0, requestAnimationFrame(() => {
                    this.nodeMap = new WeakMap, this.active = !1
                })), this.nodeMap.set(e, (this.nodeMap.get(e) || new Set).add(t))
            }
            destroy() {}
        },
        B, Ye, ye, Be = !1,
        Wt;
    try {
        if (Array.from([1], e => e * 2)[0] !== 2) {
            let e = document.createElement("iframe");
            document.body.appendChild(e), Array.from = ((Wt = e.contentWindow) == null ? void 0 : Wt.Array.from) || Array.from, document.body.removeChild(e)
        }
    } catch (e) {
        console.debug("Unable to override Array.from", e)
    }
    var ae = tn();

    function fe(e = {}) {
        let {
            emit: t,
            checkoutEveryNms: r,
            checkoutEveryNth: n,
            blockClass: i = "rr-block",
            blockSelector: o = null,
            ignoreClass: s = "rr-ignore",
            ignoreSelector: u = null,
            maskTextClass: a = "rr-mask",
            maskTextSelector: d = null,
            inlineStylesheet: l = !0,
            maskAllInputs: c,
            maskInputOptions: m,
            slimDOMOptions: p,
            maskInputFn: f,
            maskTextFn: h,
            hooks: g,
            packFn: w,
            sampling: b = {},
            dataURLOptions: y = {},
            mousemoveWait: S,
            recordDOM: I = !0,
            recordCanvas: T = !1,
            recordCrossOriginIframes: R = !1,
            recordAfter: O = e.recordAfter === "DOMContentLoaded" ? e.recordAfter : "load",
            userTriggeredOnInput: H = !1,
            collectFonts: C = !1,
            inlineImages: G = !1,
            plugins: P,
            keepIframeSrcFn: x = () => !1,
            ignoreCSSAttributes: Z = new Set([]),
            errorHandler: X
        } = e;
        Fn(X);
        let F = R ? window.parent === window : !0,
            z = !1;
        if (!F) try {
            window.parent.document && (z = !1)
        } catch {
            z = !0
        }
        if (F && !t) throw new Error("emit function is required");
        if (!F && !z) return () => {};
        S !== void 0 && b.mousemove === void 0 && (b.mousemove = S), ae.reset();
        let $ = c === !0 ? {
                color: !0,
                date: !0,
                "datetime-local": !0,
                email: !0,
                month: !0,
                number: !0,
                range: !0,
                search: !0,
                tel: !0,
                text: !0,
                time: !0,
                url: !0,
                week: !0,
                textarea: !0,
                select: !0,
                password: !0
            } : m !== void 0 ? m : {
                password: !0
            },
            _ = Kt(p);
        Nn();
        let Ce, Q = 0,
            me = L => {
                for (let ee of P || []) ee.eventProcessor && (L = ee.eventProcessor(L));
                return w && !z && (L = w(L)), L
            };
        B = (L, ee) => {
            let E = L;
            if (E.timestamp = Pe(), E.type !== N.FullSnapshot && !(E.type === N.IncrementalSnapshot && E.data.source === D.Mutation)) {
                ye.unfreeze();
                for (let q of Te)
                    if (q.isFrozen()) q.unfreeze();
                    else break
            }
            if (F) t == null || t(me(E), ee);
            else if (z) {
                let q = {
                    type: "rrweb",
                    event: me(E),
                    origin: window.location.origin,
                    isCheckout: ee
                };
                window.parent.postMessage(q, "*")
            }
            if (E.type === N.FullSnapshot) Ce = E, Q = 0;
            else if (E.type === N.IncrementalSnapshot) {
                if (E.data.source === D.Mutation && E.data.isAttachIframe) return;
                Q++;
                let q = n && Q >= n,
                    J = r && E.timestamp - Ce.timestamp > r;
                (q || J) && Ye(!0)
            }
        };
        let le = L => {
                B({
                    type: N.IncrementalSnapshot,
                    data: {
                        source: D.Mutation,
                        ...L
                    }
                })
            },
            re = L => B({
                type: N.IncrementalSnapshot,
                data: {
                    source: D.Scroll,
                    ...L
                }
            }),
            j = L => B({
                type: N.IncrementalSnapshot,
                data: {
                    source: D.CanvasMutation,
                    ...L
                }
            }),
            ge = L => B({
                type: N.IncrementalSnapshot,
                data: {
                    source: D.AdoptedStyleSheet,
                    ...L
                }
            }),
            ce = new ai({
                mutationCb: le,
                adoptedStyleSheetCb: ge
            }),
            ne = new Jn({
                mirror: ae,
                mutationCb: le,
                stylesheetManager: ce,
                recordCrossOriginIframes: R,
                wrappedEmit: B
            });
        for (let L of P || []) L.getMirror && L.getMirror({
            nodeMirror: ae,
            crossOriginIframeMirror: ne.crossOriginIframeMirror,
            crossOriginIframeStyleMirror: ne.crossOriginIframeStyleMirror
        });
        let Ne = new li;
        ye = new si({
            recordCanvas: T,
            mutationCb: j,
            win: window,
            blockClass: i,
            blockSelector: o,
            mirror: ae,
            sampling: b.canvas,
            dataURLOptions: y
        });
        let he = new Kn({
            mutationCb: le,
            scrollCb: re,
            bypassOptions: {
                blockClass: i,
                blockSelector: o,
                maskTextClass: a,
                maskTextSelector: d,
                inlineStylesheet: l,
                maskInputOptions: $,
                dataURLOptions: y,
                maskTextFn: h,
                maskInputFn: f,
                recordCanvas: T,
                inlineImages: G,
                sampling: b,
                slimDOMOptions: _,
                iframeManager: ne,
                stylesheetManager: ce,
                canvasManager: ye,
                keepIframeSrcFn: x,
                processedNodeManager: Ne
            },
            mirror: ae
        });
        Ye = (L = !1) => {
            if (!I) return;
            B({
                type: N.Meta,
                data: {
                    href: window.location.href,
                    width: tr(),
                    height: er()
                }
            }, L), ce.reset(), he.init(), ye.lock(), Te.forEach(E => E.lock());
            let ee = En(document, {
                mirror: ae,
                blockClass: i,
                blockSelector: o,
                maskTextClass: a,
                maskTextSelector: d,
                inlineStylesheet: l,
                maskAllInputs: $,
                maskTextFn: h,
                maskInputFn: f,
                slimDOM: _,
                dataURLOptions: y,
                recordCanvas: T,
                inlineImages: G,
                onSerialize: E => {
                    ir(E, ae) && ne.addIframe(E), or(E, ae) && ce.trackLinkElement(E), ft(E) && he.addShadowRoot(M.shadowRoot(E), document)
                },
                onIframeLoad: (E, q) => {
                    ne.attachIframe(E, q), he.observeAttachShadow(E)
                },
                onStylesheetLoad: (E, q) => {
                    ce.attachLinkElement(E, q)
                },
                keepIframeSrcFn: x
            });
            if (!ee) return console.warn("Failed to snapshot the document");
            B({
                type: N.FullSnapshot,
                data: {
                    node: ee,
                    initialOffset: Qt(window)
                }
            }, L), ye.unlock(), Te.forEach(E => E.unlock()), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && ce.adoptStyleSheets(document.adoptedStyleSheets, ae.getId(document))
        };
        try {
            let L = [],
                ee = J => {
                    var te;
                    return k(Yn)({
                        mutationCb: le,
                        mousemoveCb: (W, it) => B({
                            type: N.IncrementalSnapshot,
                            data: {
                                source: it,
                                positions: W
                            }
                        }),
                        mouseInteractionCb: W => B({
                            type: N.IncrementalSnapshot,
                            data: {
                                source: D.MouseInteraction,
                                ...W
                            }
                        }),
                        scrollCb: re,
                        viewportResizeCb: W => B({
                            type: N.IncrementalSnapshot,
                            data: {
                                source: D.ViewportResize,
                                ...W
                            }
                        }),
                        inputCb: W => B({
                            type: N.IncrementalSnapshot,
                            data: {
                                source: D.Input,
                                ...W
                            }
                        }),
                        mediaInteractionCb: W => B({
                            type: N.IncrementalSnapshot,
                            data: {
                                source: D.MediaInteraction,
                                ...W
                            }
                        }),
                        styleSheetRuleCb: W => B({
                            type: N.IncrementalSnapshot,
                            data: {
                                source: D.StyleSheetRule,
                                ...W
                            }
                        }),
                        styleDeclarationCb: W => B({
                            type: N.IncrementalSnapshot,
                            data: {
                                source: D.StyleDeclaration,
                                ...W
                            }
                        }),
                        canvasMutationCb: j,
                        fontCb: W => B({
                            type: N.IncrementalSnapshot,
                            data: {
                                source: D.Font,
                                ...W
                            }
                        }),
                        selectionCb: W => {
                            B({
                                type: N.IncrementalSnapshot,
                                data: {
                                    source: D.Selection,
                                    ...W
                                }
                            })
                        },
                        customElementCb: W => {
                            B({
                                type: N.IncrementalSnapshot,
                                data: {
                                    source: D.CustomElement,
                                    ...W
                                }
                            })
                        },
                        blockClass: i,
                        ignoreClass: s,
                        ignoreSelector: u,
                        maskTextClass: a,
                        maskTextSelector: d,
                        maskInputOptions: $,
                        inlineStylesheet: l,
                        sampling: b,
                        recordDOM: I,
                        recordCanvas: T,
                        inlineImages: G,
                        userTriggeredOnInput: H,
                        collectFonts: C,
                        doc: J,
                        maskInputFn: f,
                        maskTextFn: h,
                        keepIframeSrcFn: x,
                        blockSelector: o,
                        slimDOMOptions: _,
                        dataURLOptions: y,
                        mirror: ae,
                        iframeManager: ne,
                        stylesheetManager: ce,
                        shadowDomManager: he,
                        processedNodeManager: Ne,
                        canvasManager: ye,
                        ignoreCSSAttributes: Z,
                        plugins: ((te = P == null ? void 0 : P.filter(W => W.observer)) == null ? void 0 : te.map(W => ({
                            observer: W.observer,
                            options: W.options,
                            callback: it => B({
                                type: N.Plugin,
                                data: {
                                    plugin: W.name,
                                    payload: it
                                }
                            })
                        }))) || []
                    }, g)
                },
                E = new Map;
            ne.addLoadListener(J => {
                try {
                    let te = J.contentDocument;
                    if (E.has(te)) return;
                    E.set(te, ee(te))
                } catch (te) {
                    console.warn(te)
                }
            }), ne.addUnloadListener(J => {
                let te = E.get(J);
                te && (E.delete(J), te(), he.removeShadowRootsIn(J), ae.removeNodeFromMap(J))
            });
            let q = () => {
                Ye(), L.push(ee(document)), Be = !0
            };
            return ["interactive", "complete"].includes(document.readyState) ? q() : (L.push(Y("DOMContentLoaded", () => {
                B({
                    type: N.DomContentLoaded,
                    data: {}
                }), O === "DOMContentLoaded" && q()
            })), L.push(Y("load", () => {
                B({
                    type: N.Load,
                    data: {}
                }), O === "load" && q()
            }, window))), () => {
                [...L, ...E.values()].forEach(J => {
                    try {
                        J()
                    } catch (te) {
                        String(te).toLowerCase().includes("cross-origin") || console.warn(te)
                    }
                }), E.clear(), ne.destroy(), Ne.destroy(), he.reset(), ye.reset(), Be = !1, Un()
            }
        } catch (L) {
            console.warn(L)
        }
    }
    fe.addCustomEvent = (e, t) => {
        if (!Be) throw new Error("please add custom event after start recording");
        B({
            type: N.Custom,
            data: {
                tag: e,
                payload: t
            }
        })
    };
    fe.addAnnotation = e => {
        if (!Be) throw new Error("please add annotation after recording started");
        B({
            type: N.Annotation,
            data: e
        })
    };
    fe.freezePage = () => {
        ye.freeze(), Te.forEach(e => e.freeze())
    };
    fe.takeFullSnapshot = e => {
        if (!Be) throw new Error("please take full snapshot after start recording");
        Ye(e)
    };
    fe.mirror = ae;
    var ue = Uint8Array,
        se = Uint16Array,
        bt = Int32Array,
        Mt = new ue([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Ct = new ue([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        mr = new ue([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Sr = function(e, t) {
            for (var r = new se(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
            for (var i = new bt(r[30]), n = 1; n < 30; ++n)
                for (var o = r[n]; o < r[n + 1]; ++o) i[o] = o - r[n] << 5 | n;
            return {
                b: r,
                r: i
            }
        },
        wr = Sr(Mt, 2),
        ui = wr.b,
        vt = wr.r;
    ui[28] = 258, vt[258] = 28;
    var br = Sr(Ct, 0),
        ao = br.b,
        gr = br.r,
        yt = new se(32768);
    for (A = 0; A < 32768; ++A) de = (A & 43690) >> 1 | (A & 21845) << 1, de = (de & 52428) >> 2 | (de & 13107) << 2, de = (de & 61680) >> 4 | (de & 3855) << 4, yt[A] = ((de & 65280) >> 8 | (de & 255) << 8) >> 1;
    var de, A, _e = (function(e, t, r) {
            for (var n = e.length, i = 0, o = new se(t); i < n; ++i) e[i] && ++o[e[i] - 1];
            var s = new se(t);
            for (i = 1; i < t; ++i) s[i] = s[i - 1] + o[i - 1] << 1;
            var u;
            if (r) {
                u = new se(1 << t);
                var a = 15 - t;
                for (i = 0; i < n; ++i)
                    if (e[i])
                        for (var d = i << 4 | e[i], l = t - e[i], c = s[e[i] - 1]++ << l, m = c | (1 << l) - 1; c <= m; ++c) u[yt[c] >> a] = d
            } else
                for (u = new se(n), i = 0; i < n; ++i) e[i] && (u[i] = yt[s[e[i] - 1]++] >> 15 - e[i]);
            return u
        }),
        Me = new ue(288);
    for (A = 0; A < 144; ++A) Me[A] = 8;
    var A;
    for (A = 144; A < 256; ++A) Me[A] = 9;
    var A;
    for (A = 256; A < 280; ++A) Me[A] = 7;
    var A;
    for (A = 280; A < 288; ++A) Me[A] = 8;
    var A, nt = new ue(32);
    for (A = 0; A < 32; ++A) nt[A] = 5;
    var A, ci = _e(Me, 9, 0);
    var fi = _e(nt, 5, 0);
    var Mr = function(e) {
            return (e + 7) / 8 | 0
        },
        hi = function(e, t, r) {
            return (t == null || t < 0) && (t = 0), (r == null || r > e.length) && (r = e.length), new ue(e.subarray(t, r))
        };
    var pe = function(e, t, r) {
            r <<= t & 7;
            var n = t / 8 | 0;
            e[n] |= r, e[n + 1] |= r >> 8
        },
        Ge = function(e, t, r) {
            r <<= t & 7;
            var n = t / 8 | 0;
            e[n] |= r, e[n + 1] |= r >> 8, e[n + 2] |= r >> 16
        },
        gt = function(e, t) {
            for (var r = [], n = 0; n < e.length; ++n) e[n] && r.push({
                s: n,
                f: e[n]
            });
            var i = r.length,
                o = r.slice();
            if (i <= 1) {
                var s = i && r[0].s,
                    u = new ue(s + 1);
                return u[s] = 1, {
                    t: u,
                    l: 1
                }
            }
            r.sort(function(T, R) {
                return T.f - R.f
            }), r.push({
                s: -1,
                f: 25001
            });
            var a = r[0],
                d = r[1],
                l = 0,
                c = 1,
                m = 2;
            for (r[0] = {
                    s: -1,
                    f: a.f + d.f,
                    l: a,
                    r: d
                }; c != i - 1;) a = r[r[l].f < r[m].f ? l++ : m++], d = r[l != c && r[l].f < r[m].f ? l++ : m++], r[c++] = {
                s: -1,
                f: a.f + d.f,
                l: a,
                r: d
            };
            for (var p = o[0].s, n = 1; n < i; ++n) o[n].s > p && (p = o[n].s);
            var f = new se(p + 1),
                h = St(r[c - 1], f, 0);
            if (h > t) {
                var n = 0,
                    g = 0,
                    w = h - t,
                    b = 1 << w;
                for (o.sort(function(R, O) {
                        return f[O.s] - f[R.s] || R.f - O.f
                    }); n < i; ++n) {
                    var y = o[n].s;
                    if (f[y] > t) g += b - (1 << h - f[y]), f[y] = t;
                    else break
                }
                for (g >>= w; g > 0;) {
                    var S = o[n].s;
                    f[S] < t ? g -= 1 << t - f[S]++ - 1 : ++n
                }
                for (; n >= 0 && g; --n) {
                    var I = o[n].s;
                    f[I] == t && (--f[I], ++g)
                }
                h = t
            }
            return {
                t: new ue(f),
                l: h
            }
        },
        St = function(e, t, r) {
            return e.s == -1 ? Math.max(St(e.l, t, r + 1), St(e.r, t, r + 1)) : t[e.s] = r
        },
        vr = function(e) {
            for (var t = e.length; t && !e[--t];);
            for (var r = new se(++t), n = 0, i = e[0], o = 1, s = function(a) {
                    r[n++] = a
                }, u = 1; u <= t; ++u)
                if (e[u] == i && u != t) ++o;
                else {
                    if (!i && o > 2) {
                        for (; o > 138; o -= 138) s(32754);
                        o > 2 && (s(o > 10 ? o - 11 << 5 | 28690 : o - 3 << 5 | 12305), o = 0)
                    } else if (o > 3) {
                        for (s(i), --o; o > 6; o -= 6) s(8304);
                        o > 2 && (s(o - 3 << 5 | 8208), o = 0)
                    }
                    for (; o--;) s(i);
                    o = 1, i = e[u]
                }
            return {
                c: r.subarray(0, n),
                n: t
            }
        },
        $e = function(e, t) {
            for (var r = 0, n = 0; n < t.length; ++n) r += e[n] * t[n];
            return r
        },
        Cr = function(e, t, r) {
            var n = r.length,
                i = Mr(t + 2);
            e[i] = n, e[i + 1] = n >> 8, e[i + 2] = e[i] ^ 255, e[i + 3] = e[i + 1] ^ 255;
            for (var o = 0; o < n; ++o) e[i + o + 4] = r[o];
            return (i + 4 + n) * 8
        },
        yr = function(e, t, r, n, i, o, s, u, a, d, l) {
            pe(t, l++, r), ++i[256];
            for (var c = gt(i, 15), m = c.t, p = c.l, f = gt(o, 15), h = f.t, g = f.l, w = vr(m), b = w.c, y = w.n, S = vr(h), I = S.c, T = S.n, R = new se(19), O = 0; O < b.length; ++O) ++R[b[O] & 31];
            for (var O = 0; O < I.length; ++O) ++R[I[O] & 31];
            for (var H = gt(R, 7), C = H.t, G = H.l, P = 19; P > 4 && !C[mr[P - 1]]; --P);
            var x = d + 5 << 3,
                Z = $e(i, Me) + $e(o, nt) + s,
                X = $e(i, m) + $e(o, h) + s + 14 + 3 * P + $e(R, C) + 2 * R[16] + 3 * R[17] + 7 * R[18];
            if (a >= 0 && x <= Z && x <= X) return Cr(t, l, e.subarray(a, a + d));
            var F, z, $, _;
            if (pe(t, l, 1 + (X < Z)), l += 2, X < Z) {
                F = _e(m, p, 0), z = m, $ = _e(h, g, 0), _ = h;
                var Ce = _e(C, G, 0);
                pe(t, l, y - 257), pe(t, l + 5, T - 1), pe(t, l + 10, P - 4), l += 14;
                for (var O = 0; O < P; ++O) pe(t, l + 3 * O, C[mr[O]]);
                l += 3 * P;
                for (var Q = [b, I], me = 0; me < 2; ++me)
                    for (var le = Q[me], O = 0; O < le.length; ++O) {
                        var re = le[O] & 31;
                        pe(t, l, Ce[re]), l += C[re], re > 15 && (pe(t, l, le[O] >> 5 & 127), l += le[O] >> 12)
                    }
            } else F = ci, z = Me, $ = fi, _ = nt;
            for (var O = 0; O < u; ++O) {
                var j = n[O];
                if (j > 255) {
                    var re = j >> 18 & 31;
                    Ge(t, l, F[re + 257]), l += z[re + 257], re > 7 && (pe(t, l, j >> 23 & 31), l += Mt[re]);
                    var ge = j & 31;
                    Ge(t, l, $[ge]), l += _[ge], ge > 3 && (Ge(t, l, j >> 5 & 8191), l += Ct[ge])
                } else Ge(t, l, F[j]), l += z[j]
            }
            return Ge(t, l, F[256]), l + z[256]
        },
        di = new bt([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        pi = new ue(0),
        mi = function(e, t, r, n, i, o) {
            var s = o.z == null ? e.length : o.z,
                u = new ue(n + s + 5 * (1 + Math.ceil(s / 7e3)) + i),
                a = u.subarray(n, u.length - i),
                d = o.l,
                l = (o.r || 0) & 7,
                c = o.w || 0;
            if (t) {
                l && (a[0] = o.r >> 3);
                for (var m = di[t - 1], p = m >> 13, f = m & 8191, h = (1 << r) - 1, g = o.p || new se(32768), w = o.h || new se(h + 1), b = Math.ceil(r / 3), y = 2 * b, S = function(J) {
                        return (e[J] ^ e[J + 1] << b ^ e[J + 2] << y) & h
                    }, I = new bt(25e3), T = new se(288), R = new se(32), O = 0, H = 0, C = o.i || 0, G = 0, P = c; C + 2 < s; ++C) {
                    var x = S(C),
                        Z = C & 32767,
                        X = w[x];
                    if (g[Z] = X, w[x] = Z, c <= C) {
                        var F = s - C;
                        if ((O > 7e3 || G > 24576) && (F > 423 || !d)) {
                            l = yr(e, a, 0, I, T, R, H, G, P, C - P, l), G = O = H = 0, P = C;
                            for (var z = 0; z < 286; ++z) T[z] = 0;
                            for (var z = 0; z < 30; ++z) R[z] = 0
                        }
                        var $ = 2,
                            _ = 0,
                            Ce = f,
                            Q = Z - X & 32767;
                        if (F > 2 && x == S(C - Q))
                            for (var me = Math.min(p, F) - 1, le = Math.min(32767, C), re = Math.min(258, F); Q <= le && --Ce && Z != X;) {
                                if (e[C + $] == e[C + $ - Q]) {
                                    for (var j = 0; j < re && e[C + j] == e[C + j - Q]; ++j);
                                    if (j > $) {
                                        if ($ = j, _ = Q, j > me) break;
                                        for (var ge = Math.min(Q, j - 2), ce = 0, z = 0; z < ge; ++z) {
                                            var ne = C - Q + z & 32767,
                                                Ne = g[ne],
                                                he = ne - Ne & 32767;
                                            he > ce && (ce = he, X = ne)
                                        }
                                    }
                                }
                                Z = X, X = g[Z], Q += Z - X & 32767
                            }
                        if (_) {
                            I[G++] = 268435456 | vt[$] << 18 | gr[_];
                            var L = vt[$] & 31,
                                ee = gr[_] & 31;
                            H += Mt[L] + Ct[ee], ++T[257 + L], ++R[ee], c = C + $, ++O
                        } else I[G++] = e[C], ++T[e[C]]
                    }
                }
                for (C = Math.max(C, c); C < s; ++C) I[G++] = e[C], ++T[e[C]];
                l = yr(e, a, d, I, T, R, H, G, P, C - P, l), d || (o.r = l & 7 | a[l / 8 | 0] << 3, l -= 7, o.h = w, o.p = g, o.i = C)
            } else {
                for (var E = Math.max(s, c + d), C = c; C < E; C += 65535) {
                    var q = C + 65535;
                    q >= s && (a[l / 8 | 0] = d, q = s), l = Cr(a, l + 1, e.subarray(C, q))
                }
                o.i = s
            }
            return hi(u, 0, n + Mr(l) + i)
        },
        gi = (function() {
            for (var e = new Int32Array(256), t = 0; t < 256; ++t) {
                for (var r = t, n = 9; --n;) r = (r & 1 && -306674912) ^ r >>> 1;
                e[t] = r
            }
            return e
        })(),
        vi = function() {
            var e = -1;
            return {
                p: function(t) {
                    for (var r = e, n = 0; n < t.length; ++n) r = gi[r & 255 ^ t[n]] ^ r >>> 8;
                    e = r
                },
                d: function() {
                    return ~e
                }
            }
        };
    var yi = function(e, t, r, n, i) {
        if (!i && (i = {
                l: 1
            }, t.dictionary)) {
            var o = t.dictionary.subarray(-32768),
                s = new ue(o.length + e.length);
            s.set(o), s.set(e, o.length), e = s, i.w = o.length
        }
        return mi(e, t.level == null ? 6 : t.level, t.mem == null ? i.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5) : 20 : 12 + t.mem, r, n, i)
    };
    var wt = function(e, t, r) {
        for (; r; ++t) e[t] = r, r >>>= 8
    };
    var Si = function(e, t) {
        var r = t.filename;
        if (e[0] = 31, e[1] = 139, e[2] = 8, e[8] = t.level < 2 ? 4 : t.level == 9 ? 2 : 0, e[9] = 3, t.mtime != 0 && wt(e, 4, Math.floor(new Date(t.mtime || Date.now()) / 1e3)), r) {
            e[3] = 8;
            for (var n = 0; n <= r.length; ++n) e[n + 10] = r.charCodeAt(n)
        }
    };
    var wi = function(e) {
        return 10 + (e.filename ? e.filename.length + 1 : 0)
    };

    function Ir(e, t) {
        t || (t = {});
        var r = vi(),
            n = e.length;
        r.p(e);
        var i = yi(e, t, wi(t), 8),
            o = i.length;
        return Si(i, t), wt(i, o - 8, r.d()), wt(i, o - 4, n), i
    }
    var bi = typeof TextDecoder != "undefined" && new TextDecoder,
        Mi = 0;
    try {
        bi.decode(pi, {
            stream: !0
        }), Mi = 1
    } catch {}
    var Ci = [/^Script error\.?$/, /Java object is gone/, /ResizeObserver loop/, /Extension context invalidated/],
        Ii = /^(chrome|moz|safari-web|safari)-extension:/;

    function xr(e, t) {
        return t && Ii.test(t) ? !0 : Ci.some(r => r.test(e))
    }
    var Rr, Or, Er = (Or = (Rr = document.currentScript) == null ? void 0 : Rr.dataset.store) != null ? Or : "https://codeandchill.store",
        xi = new Set([Er, "https://codeandchill.store", "https://www.codeandchill.store", "https://store.hasib.site"]),
        Ri = "cc-rec-parent",
        Oi = 1024 * 1024,
        Ei = 400,
        Ti = 4e4,
        Ni = 3e3,
        Di = 6e4,
        ki = 6e3,
        Li = 30 * 6e4,
        Ai = 30,
        zi = 4,
        Fi = 3,
        Ui = 2,
        Pi = 2,
        Wi = 9,
        Bi = "cc-rec:hello",
        Hi = "cc-rec:record",
        Gi = "cc-rec:stop",
        $i = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        Tr = {
            maskAllInputs: !0,
            slimDOMOptions: "all",
            inlineStylesheet: !0,
            recordCanvas: !1,
            collectFonts: !1,
            sampling: {
                mousemove: 100,
                scroll: 150,
                media: 800,
                input: "last"
            },
            errorHandler: () => !0
        };

    function _i() {
        if (window.parent === window) return null;
        let e = window.location.ancestorOrigins;
        return (e != null && e.length ? e[0] : document.referrer ? new URL(document.referrer).origin : "") || void 0
    }
    var Nr = () => {
        var e, t;
        return (t = (e = window.location.pathname.split("/")[1]) == null ? void 0 : e.toLowerCase()) != null ? t : ""
    };

    function ji() {
        var t;
        if (navigator.globalPrivacyControl || !((t = globalThis.crypto) != null && t.randomUUID) || !/^[a-z0-9][a-z0-9-]{0,59}$/.test(Nr())) return;
        let e = _i();
        e === null ? qi() : e && xi.has(e) && Vi(e)
    }

    function Vi(e) {
        let t;
        window.addEventListener("message", r => {
            var i, o;
            if (r.source !== window.parent || r.origin !== e) return;
            let n = (i = r.data) == null ? void 0 : i.type;
            n === Gi ? (t == null || t(), t = void 0) : n === Hi && (t ? fe.takeFullSnapshot(!0) : t = (o = fe({ ...Tr,
                recordCrossOriginIframes: !0
            })) != null ? o : void 0)
        }), window.parent.postMessage({
            type: Bi
        }, e)
    }

    function qi() {
        var y;
        let e = crypto.randomUUID(),
            t = Date.now(),
            r = window.location.pathname.slice(0, 200),
            n = Nr(),
            i = null;
        try {
            let S = sessionStorage.getItem(Ri);
            i = S && $i.test(S) ? S : null
        } catch {}
        let o = new TextEncoder,
            s = [],
            u = 0,
            a = 0,
            d = 0,
            l = 0,
            c = !1,
            m, p, f = () => {
                clearTimeout(m), p == null || p(), p = void 0, s = []
            },
            h = S => {
                if (!c || !s.length || !p) return;
                let I = s;
                s = [];
                let T = Ir(o.encode(JSON.stringify(I)), {
                    level: 6
                });
                if (T.length > Oi) return f();
                let R = new URLSearchParams({
                    id: e,
                    s: String(u),
                    p: r,
                    d: String(Math.max(0, I[I.length - 1].timestamp - t)),
                    c: String(a),
                    pv: n
                });
                i && R.set("pr", i), d && R.set("m", JSON.stringify({
                    e: d
                })), u === 0 && (document.referrer && R.set("r", document.referrer.slice(0, 500)), R.set("w", String(window.innerWidth)), R.set("h", String(window.innerHeight))), u += 1, a = 0, d = 0, Zi(`${Er}/api/rec?${R}`, T, S), (u >= Ei || Date.now() - t > Li) && f()
            },
            g = () => {
                clearTimeout(m), m = setTimeout(() => {
                    h(!1), p && g()
                }, Ti)
            };
        if (p = (y = fe({ ...Tr,
                emit: S => {
                    if (S.type === zi) {
                        let I = S.data;
                        I.href = window.location.origin + window.location.pathname
                    }
                    if (S.type === Fi) {
                        let I = S.data;
                        I.source === Ui && (I.type === Pi || I.type === Wi) && (a += 1)
                    }
                    s.push(S), !c && s.length > Ni ? f() : c && s.length >= ki && (h(!1), p && g())
                }
            })) != null ? y : void 0, !p) return;
        let w = (S, I) => {
            !p || S === "error" && ++l > Ai || fe.addCustomEvent(S, I)
        };
        w("page", {
            path: r
        });
        let b = () => {
            c || (c = !0, g())
        };
        for (let S of ["pointerdown", "keydown", "wheel", "scroll", "touchstart"]) window.addEventListener(S, b, {
            capture: !0,
            passive: !0,
            once: !0
        });
        document.addEventListener("visibilitychange", () => {
            document.visibilityState === "hidden" && h(!0)
        }), window.addEventListener("pagehide", () => h(!0)), window.addEventListener("error", S => {
            !S.message || xr(S.message, S.filename) || (d += 1, w("error", {
                message: S.message.slice(0, 300)
            }))
        })
    }

    function Zi(e, t, r) {
        var o;
        let n = new Blob([t], {
                type: "text/plain"
            }),
            i = t.length <= Di;
        r && i && ((o = navigator.sendBeacon) != null && o.call(navigator, e, n)) || fetch(e, {
            method: "POST",
            body: n,
            mode: "no-cors",
            credentials: "include",
            keepalive: i
        }).catch(() => {})
    }
    try {
        ji()
    } catch {}
})();