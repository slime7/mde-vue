import { Comment as e, Fragment as t, Teleport as n, cloneVNode as r, computed as i, createBlock as a, createCommentVNode as o, createElementBlock as s, createElementVNode as c, createSlots as l, createTextVNode as u, createVNode as d, getCurrentInstance as f, guardReactiveProps as p, h as m, inject as h, isVNode as g, mergeProps as _, nextTick as v, normalizeClass as y, normalizeProps as b, normalizeStyle as x, onActivated as S, onBeforeUnmount as C, onDeactivated as w, onMounted as T, onUpdated as E, openBlock as D, provide as O, reactive as k, readonly as A, ref as j, render as M, renderList as N, renderSlot as P, resolveDynamicComponent as F, shallowReactive as I, shallowRef as L, toDisplayString as R, unref as z, useAttrs as ee, useId as te, useSlots as B, watch as V, watchEffect as H, withCtx as U, withDirectives as W, withKeys as ne, withModifiers as G } from "vue";
import { Hct as K, SchemeExpressive as q, SchemeNeutral as J, SchemeTonalSpot as re, SchemeVibrant as Y, argbFromHex as X, hexFromArgb as Z, sourceColorFromImageBytes as ie } from "@material/material-color-utilities";
//#region src/anchor-names.js
function ae(e) {
	return e.split(",").map((e) => e.trim()).filter(Boolean);
}
function oe(e, t) {
	let n = ae(e.style.getPropertyValue("anchor-name"));
	n.includes(t) || e.style.setProperty("anchor-name", [...n, t].join(", "));
}
function se(e, t) {
	let n = ae(e.style.getPropertyValue("anchor-name")).filter((e) => e !== t);
	n.length > 0 ? e.style.setProperty("anchor-name", n.join(", ")) : e.style.removeProperty("anchor-name");
}
//#endregion
//#region src/directives/common.js
var ce = "currentcolor", le = /* @__PURE__ */ new Set([
	"AREA",
	"AUDIO",
	"BASE",
	"BR",
	"CANVAS",
	"COL",
	"EMBED",
	"HR",
	"IFRAME",
	"IMG",
	"INPUT",
	"LINK",
	"META",
	"METER",
	"OBJECT",
	"PARAM",
	"PROGRESS",
	"SELECT",
	"SOURCE",
	"TRACK",
	"VIDEO",
	"WBR"
]);
function ue(e) {
	return (e) => {};
}
function de(e, t, n) {
	return e === void 0 ? {} : typeof e != "object" || !e || Array.isArray(e) ? (n("绑定值必须是对象；已使用默认配置。"), {}) : (Object.keys(e).forEach((e) => {
		t.has(e) || n(`未知选项“${e}”已忽略。`);
	}), e);
}
function fe(e, t) {
	return e === void 0 ? ce : typeof e != "string" || typeof CSS < "u" && !CSS.supports("color", e) ? (t("color 必须是有效的 CSS 颜色；已回退为 currentcolor。"), ce) : e;
}
function pe(e) {
	return e.matches(":disabled") || e.getAttribute("aria-disabled") === "true";
}
function me(e) {
	return !le.has(e.tagName) && getComputedStyle(e).display !== "contents";
}
//#endregion
//#region src/directives/ripple/index.js
var he = 75, ge = 225, _e = 150, ve = "cubic-bezier(0.4, 0, 0.2, 1)", ye = 10, be = .3, xe = "--mat-sys-state-pressed-state-layer-opacity", Se = .12, Ce = "circle", we = "dots", Te = "glow", Ee = "rings", De = "burst", Oe = /* @__PURE__ */ new Set([
	Ce,
	we,
	Te,
	Ee,
	De
]), ke = 8, Ae = "radial-gradient(circle, currentcolor 1.5px, transparent 1.5px)", je = `${ke}px ${ke}px`, Me = 28, Ne = 500, Pe = "radial-gradient(circle, currentcolor 0%, currentcolor 30%, transparent 100%)", Fe = 4, Ie = 2, Le = 2, Re = "0.06", ze = .15, Be = 520, Ve = 160, He = 8, Ue = 2, We = .12, Ge = .55, Ke = 22.5, qe = 20, Je = .25, Ye = 460, Xe = "cubic-bezier(0.2, 0, 0, 1)", Ze = /* @__PURE__ */ new Set([
	"color",
	"variant",
	"target",
	"disabled"
]), Qe = ue("v-ripple");
if (typeof CSS < "u" && typeof CSS.registerProperty == "function") try {
	CSS.registerProperty({
		name: "--mat-ripple-dots-radius",
		syntax: "<length>",
		inherits: !1,
		initialValue: "0px"
	});
} catch {}
var $e = /* @__PURE__ */ new WeakMap(), et = 0;
function tt() {
	return globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1;
}
function nt(e) {
	e.forEach((e) => {
		try {
			e.cancel();
		} catch {}
	});
}
function rt(e) {
	let t = e.disabled;
	return t === void 0 ? !1 : typeof t == "boolean" ? t : (Qe("disabled 必须是 boolean；已忽略。"), !1);
}
function it(e) {
	if (e !== void 0) {
		if (typeof HTMLElement < "u" && e instanceof HTMLElement) return e;
		Qe("target 必须是 HTMLElement；已回退为宿主元素。");
	}
}
function at(e) {
	return e === void 0 ? Ce : Oe.has(e) ? e : (Qe(`variant 必须是 '${Ce}'、'${we}'、'${Te}'、'${Ee}' 或 '${De}'；已回退为 '${Ce}'。`), Ce);
}
function ot() {
	return {
		activePointers: null,
		anchorElement: null,
		anchorName: void 0,
		container: null,
		observer: null,
		removeEventListeners: () => {},
		target: null,
		variant: Ce,
		waves: null
	};
}
function st(e, t, n) {
	let r = Math.max(t, e.width - t), i = Math.max(n, e.height - n);
	return Math.hypot(r, i) + ye;
}
function ct(e) {
	return e <= 0 ? ke : e / Math.max(1, Math.round(e / ke));
}
var lt = class {
	constructor(e, t) {
		if (this.record = e, this.startedAt = Date.now(), this.alpha = t, this.variant = e.variant, this.dots = this.variant === we, this.glow = this.variant === Te, this.transient = this.dots || this.variant === Ee || this.variant === De, this.animated = !1, this.opacity = this.glow || this.transient ? Math.min(1, t * Fe) : t, this.enterAnimations = [], this.children = [], this.exitTimer = void 0, this.exiting = !1, this.removed = !1, this.element = document.createElement("span"), this.element.className = "mat-ripple-wave", this.dots && (this.element.style.backgroundColor = "transparent", this.element.style.backgroundImage = Ae, this.element.style.backgroundSize = je, this.element.style.backgroundRepeat = "round", this.element.style.borderRadius = "0"), this.glow && (this.element.style.backgroundColor = "transparent", this.element.style.backgroundImage = Pe), this.variant === Ee) {
			this.element.style.backgroundColor = "transparent";
			for (let e = 0; e < Ie; e += 1) {
				let e = document.createElement("span");
				e.style.position = "absolute", e.style.border = `${Le}px solid currentcolor`, e.style.borderRadius = "50%", e.style.opacity = "0", this.children.push(e), this.element.append(e);
			}
		}
		if (this.variant === De) {
			this.element.style.backgroundColor = "transparent";
			for (let e = 0; e < He; e += 1) {
				let e = document.createElement("span");
				e.style.position = "absolute", e.style.width = `${Ue}px`, e.style.borderRadius = `${Ue}px`, e.style.background = "currentcolor", e.style.transformOrigin = "50% 100%", e.style.opacity = "0", this.children.push(e), this.element.append(e);
			}
		}
		this.transient && (this.element.style.opacity = "1");
	}
	place(e, t, n) {
		let r = e.getBoundingClientRect(), i = Math.max(r.width, r.height) * be, a = Math.hypot(r.width, r.height) / 2 + ye, o = st(r, t, n);
		if (this.animated = !tt() && typeof this.element.animate == "function", this.dots ? (this.element.style.width = "100%", this.element.style.height = "100%", this.element.style.left = "0px", this.element.style.top = "0px", this.element.style.backgroundPosition = `${Math.round(t - ct(r.width) / 2)}px ${Math.round(n - ct(r.height) / 2)}px`, this.element.style.setProperty("--mat-ripple-dots-radius", "0px"), this.element.style.maskImage = `radial-gradient(circle at ${t}px ${n}px, transparent 0, transparent calc(var(--mat-ripple-dots-radius) - ${Me}px), black var(--mat-ripple-dots-radius), transparent calc(var(--mat-ripple-dots-radius) + ${Me}px))`, this.element.style.webkitMaskImage = this.element.style.maskImage) : this.glow ? (this.element.style.width = `${o * 2}px`, this.element.style.height = `${o * 2}px`, this.element.style.left = `${t - o}px`, this.element.style.top = `${n - o}px`) : this.transient ? (this.element.style.width = "100%", this.element.style.height = "100%", this.element.style.left = "0px", this.element.style.top = "0px", this.placeTransient(t, n, r, o)) : (this.element.style.width = `${a * 2}px`, this.element.style.height = `${a * 2}px`, this.element.style.left = `${t - a}px`, this.element.style.top = `${n - a}px`), !this.animated) {
			if (this.transient) if (this.dots) this.element.style.maskImage = "", this.element.style.webkitMaskImage = "", this.element.style.opacity = String(this.opacity);
			else for (let e = 0; e < this.children.length; e += 1) this.children[e].style.opacity = String(this.opacity);
			else this.element.style.opacity = String(this.opacity);
			return;
		}
		if (this.transient) {
			this.playTransient(o);
			return;
		}
		this.enterAnimations.push(this.element.animate([{ opacity: "0" }, { opacity: String(this.opacity) }], {
			duration: he,
			easing: "linear",
			fill: "forwards"
		}));
		let s = this.glow ? o : a;
		this.enterAnimations.push(this.element.animate([{ scale: `${i / s}` }, { scale: "1" }], {
			duration: ge,
			easing: ve,
			fill: "forwards"
		})), this.glow || this.enterAnimations.push(this.element.animate([{ translate: "0px 0px" }, { translate: `${r.width / 2 - t}px ${r.height / 2 - n}px` }], {
			duration: ge,
			easing: "linear",
			fill: "forwards"
		}));
	}
	placeTransient(e, t, n, r) {
		if (this.variant === Ee) {
			for (let n = 0; n < this.children.length; n += 1) {
				let i = this.children[n];
				i.style.width = `${r * 2}px`, i.style.height = `${r * 2}px`, i.style.left = `${e - r}px`, i.style.top = `${t - r}px`;
			}
			return;
		}
		if (this.variant === De) {
			let n = r;
			for (let r = 0; r < this.children.length; r += 1) {
				let i = this.children[r];
				i.style.height = `${n}px`, i.style.left = `${e - Ue / 2}px`, i.style.top = `${t - n}px`, i.style.rotate = `${360 / He * r + Ke}deg`;
			}
		}
	}
	playTransient(e) {
		if (this.variant === we) {
			let t = e + Me;
			this.enterAnimations.push(this.element.animate([
				{
					"--mat-ripple-dots-radius": "0px",
					opacity: "0"
				},
				{
					opacity: String(this.opacity),
					offset: .15
				},
				{
					"--mat-ripple-dots-radius": `${t}px`,
					opacity: "0"
				}
			], {
				duration: Ne,
				easing: Xe,
				fill: "both"
			}));
		} else this.variant === Ee ? this.children.forEach((e, t) => {
			this.enterAnimations.push(e.animate([
				{
					opacity: "0",
					scale: Re
				},
				{
					opacity: String(this.opacity),
					offset: ze
				},
				{
					opacity: "0",
					scale: "1"
				}
			], {
				duration: Be,
				delay: t * Ve,
				easing: Xe,
				fill: "both"
			}));
		}) : this.children.forEach((e, t) => {
			this.enterAnimations.push(e.animate([
				{
					opacity: "0",
					scale: `1 ${We}`
				},
				{
					opacity: String(this.opacity),
					offset: Je,
					scale: `1 ${Ge}`
				},
				{
					opacity: "0",
					scale: "1 1"
				}
			], {
				duration: Ye,
				delay: t * qe,
				easing: Xe,
				fill: "both"
			}));
		});
		this.exitTimer = globalThis.setTimeout(() => {
			this.exitTimer = void 0, this.remove();
		}, this.transientDuration()), this.enterAnimations[this.enterAnimations.length - 1].finished.then(() => this.remove(), () => this.remove());
	}
	transientDuration() {
		return this.variant === we ? Ne : this.variant === Ee ? 680 : 600;
	}
	finish() {
		if (this.exiting || this.transient && this.animated) return;
		this.exiting = !0;
		let [e] = this.enterAnimations;
		if (e && e.playState !== "finished") try {
			e.finish();
		} catch {}
		let t = Math.max(0, ge - (Date.now() - this.startedAt));
		this.exitTimer = globalThis.setTimeout(() => {
			this.exitTimer = void 0, this.startExit();
		}, t);
	}
	abort() {
		if (this.transient) {
			this.remove();
			return;
		}
		this.finish();
	}
	startExit() {
		typeof this.element.animate == "function" && this.element.animate([{ opacity: String(this.transient ? 1 : this.opacity) }, { opacity: "0" }], {
			duration: _e,
			easing: "linear",
			fill: "forwards"
		}).finished.then(() => this.remove(), () => this.remove()), this.exitTimer = globalThis.setTimeout(() => this.remove(), _e);
	}
	remove() {
		this.removed || (this.removed = !0, this.exitTimer !== void 0 && (globalThis.clearTimeout(this.exitTimer), this.exitTimer = void 0), nt(this.enterAnimations), this.element.remove(), this.record.waves.delete(this));
	}
};
function ut(e) {
	let t = Number.parseFloat(getComputedStyle(e).getPropertyValue(xe));
	return !Number.isFinite(t) || t < 0 || t > 1 ? Se : t;
}
function dt(e, t) {
	let n = $e.get(e);
	if (!n || t.button !== 0 || pe(e)) return;
	n.waves.forEach((e) => e.abort()), n.target && (n.container.style.borderRadius = getComputedStyle(n.target).borderRadius);
	let r = n.container.getBoundingClientRect(), i = Number.isFinite(t.clientX) ? t.clientX - r.left : r.width / 2, a = Number.isFinite(t.clientY) ? t.clientY - r.top : r.height / 2, o = new lt(n, ut(e));
	o.place(n.container, i, a), n.container.append(o.element), n.waves.add(o), n.activePointers.set(t.pointerId, o);
}
function ft(e, t) {
	if (rt(t)) {
		$e.set(e, ot());
		return;
	}
	if (!me(e)) {
		Qe(`<${e.tagName.toLowerCase()}> 无法容纳涟漪；指令已跳过。`);
		return;
	}
	et += 1;
	let n = `--mat-ripple-${et}`, r = it(t.target) ?? null, i = r ?? e, a = document.createElement("span");
	a.className = "mat-ripple", a.setAttribute("aria-hidden", "true"), a.style.setProperty("position-anchor", n), a.style.color = fe(t.color, Qe), oe(i, n), e.append(a);
	let o = {
		activePointers: /* @__PURE__ */ new Map(),
		anchorElement: i,
		anchorName: n,
		container: a,
		observer: void 0,
		removeEventListeners: () => {},
		target: r,
		variant: at(t.variant),
		waves: /* @__PURE__ */ new Set()
	}, s = (t) => dt(e, t), c = (e) => {
		let t = o.activePointers.get(e.pointerId);
		t && (o.activePointers.delete(e.pointerId), t.finish());
	}, l = () => {
		o.activePointers.forEach((e) => e.abort()), o.activePointers.clear();
	}, u = new MutationObserver(() => {
		pe(e) && l();
	});
	o.observer = u, $e.set(e, o), e.addEventListener("pointerdown", s), window.addEventListener("pointerup", c), window.addEventListener("pointercancel", c), e.addEventListener("blur", l), e.addEventListener("lostpointercapture", l), u.observe(e, {
		attributeFilter: ["aria-disabled", "disabled"],
		attributes: !0
	}), o.removeEventListeners = () => {
		e.removeEventListener("pointerdown", s), window.removeEventListener("pointerup", c), window.removeEventListener("pointercancel", c), e.removeEventListener("blur", l), e.removeEventListener("lostpointercapture", l);
	};
}
function pt(e) {
	let t = $e.get(e);
	t && (t.container && (t.activePointers.clear(), t.waves.forEach((e) => e.remove()), t.removeEventListeners(), t.observer.disconnect(), t.container.remove(), se(t.anchorElement, t.anchorName)), $e.delete(e));
}
var mt = {
	mounted(e, t) {
		ft(e, de(t.value, Ze, Qe));
	},
	updated(e, t) {
		let n = $e.get(e);
		if (!n) return;
		let r = de(t.value, Ze, Qe);
		if (n.container) {
			if (rt(r)) {
				pt(e), $e.set(e, ot());
				return;
			}
			if (n.target !== (it(r.target) ?? null)) {
				pt(e), ft(e, r);
				return;
			}
			n.container.style.color = fe(r.color, Qe), n.variant = at(r.variant);
			return;
		}
		rt(r) || ft(e, r);
	},
	unmounted: pt
}, ht = "data-mat-state-layer-host", gt = 150, _t = /* @__PURE__ */ new Set(["color"]), vt = ue("v-state-layer"), yt = /* @__PURE__ */ new WeakMap(), bt = 0;
function xt(e, t) {
	let n = e.getAttribute("role"), r = e.tagName === "BUTTON" || n === "button", i = e.tagName === "A" && e.hasAttribute("href") || n === "link";
	return r ? t === " " || t === "Enter" : i && t === "Enter";
}
function St(e) {
	let t = yt.get(e);
	t?.releaseTimer !== void 0 && (globalThis.clearTimeout(t.releaseTimer), t.releaseTimer = void 0);
}
function Ct(e) {
	let t = yt.get(e);
	t && (St(e), t.activePointerId = void 0, t.activeKey = void 0, t.removeGlobalPointerListeners(), e.removeAttribute("data-mat-state-layer-pressed"));
}
function wt(e) {
	let t = yt.get(e);
	!t || pe(e) || (St(e), t.pressStartedAt = Date.now(), e.setAttribute("data-mat-state-layer-pressed", ""));
}
function Tt(e) {
	let t = yt.get(e);
	!t || !e.hasAttribute("data-mat-state-layer-pressed") || (t.activePointerId = void 0, t.activeKey = void 0, t.removeGlobalPointerListeners(), St(e), t.releaseTimer = globalThis.setTimeout(() => {
		e.removeAttribute("data-mat-state-layer-pressed"), t.releaseTimer = void 0;
	}, Math.max(0, gt - (Date.now() - t.pressStartedAt))));
}
function Et(e, t) {
	let n = yt.get(e);
	if (!n || t.button !== 0 || n.activePointerId !== void 0 || (wt(e), !e.hasAttribute("data-mat-state-layer-pressed"))) return;
	n.activePointerId = t.pointerId;
	let r = (t) => {
		t.pointerId === n.activePointerId && Tt(e);
	};
	window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), n.removeGlobalPointerListeners = () => {
		window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), n.removeGlobalPointerListeners = () => {};
	};
}
function Dt(e, t) {
	let n = yt.get(e);
	!n || t.repeat || n.activeKey !== void 0 || !xt(e, t.key) || (wt(e), e.hasAttribute("data-mat-state-layer-pressed") && (n.activeKey = t.key));
}
function Ot(e, t) {
	yt.get(e)?.activeKey === t.key && Tt(e);
}
function kt(e, t) {
	if (!me(e)) {
		vt(`<${e.tagName.toLowerCase()}> 无法容纳状态层；指令已跳过。`);
		return;
	}
	bt += 1;
	let n = `--mat-state-layer-${bt}`, r = document.createElement("span");
	r.className = "mat-state-layer", r.setAttribute("aria-hidden", "true"), r.style.setProperty("position-anchor", n), r.style.backgroundColor = fe(de(t.value, _t, vt).color, vt), oe(e, n), e.setAttribute(ht, ""), e.prepend(r);
	let i = {
		activeKey: void 0,
		activePointerId: void 0,
		anchorName: n,
		layer: r,
		observer: void 0,
		pressStartedAt: 0,
		releaseTimer: void 0,
		removeGlobalPointerListeners: () => {}
	}, a = (t) => Et(e, t), o = (t) => Dt(e, t), s = (t) => Ot(e, t), c = () => Tt(e), l = new MutationObserver(() => {
		pe(e) && Ct(e);
	});
	i.observer = l, yt.set(e, i), e.addEventListener("pointerdown", a), e.addEventListener("keydown", o), e.addEventListener("keyup", s), e.addEventListener("blur", c), e.addEventListener("lostpointercapture", c), l.observe(e, {
		attributeFilter: [
			"aria-disabled",
			"disabled",
			"href",
			"role"
		],
		attributes: !0
	}), i.removeEventListeners = () => {
		e.removeEventListener("pointerdown", a), e.removeEventListener("keydown", o), e.removeEventListener("keyup", s), e.removeEventListener("blur", c), e.removeEventListener("lostpointercapture", c);
	};
}
function At(e) {
	let t = yt.get(e);
	t && (Ct(e), t.removeEventListeners(), t.observer.disconnect(), t.layer.remove(), e.removeAttribute(ht), se(e, t.anchorName), yt.delete(e));
}
var jt = {
	mounted: kt,
	updated(e, t) {
		let n = yt.get(e);
		n && (n.layer.style.backgroundColor = fe(de(t.value, _t, vt).color, vt));
	},
	unmounted: At
}, Mt = Object.freeze({
	openDelay: 0,
	closeDelay: 600
}), Nt = Object.freeze({
	iconClass: "material-symbols-outlined",
	useCursor: !1,
	useRipple: !1,
	defaults: Object.freeze({ tooltip: Mt })
}), Pt = Symbol("mde-vue-options");
function Ft(e) {
	return e.replace(/^Mat/, "").replace(/^./, (e) => e.toLowerCase());
}
//#endregion
//#region \0plugin-vue:export-helper
var Q = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, It = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatActionBase",
	inheritAttrs: !1
}, {
	__name: "MatActionBase",
	props: {
		as: {
			type: String,
			default: "button"
		},
		href: {
			type: String,
			default: void 0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		type: {
			type: String,
			default: "button"
		},
		useCursor: {
			type: Boolean,
			default: !1
		},
		focusRing: {
			type: Boolean,
			default: !0
		},
		rippleDisabled: {
			type: Boolean,
			default: !1
		},
		rippleTarget: {
			type: Object,
			default: void 0
		}
	},
	emits: { click(e) {
		return e instanceof MouseEvent;
	} },
	setup(e, { expose: t, emit: n }) {
		let r = e, o = n, s = h(Pt, Nt), c = i(() => {
			let { useRipple: e } = s;
			if (r.rippleDisabled || !e) return { disabled: !0 };
			let t = e === !0 ? {} : { variant: e.variant };
			return r.rippleTarget && (t.target = r.rippleTarget), Object.keys(t).length > 0 ? t : void 0;
		}), l = i(() => r.href !== void 0), u = i(() => l.value ? "a" : r.as), d = i(() => u.value === "button"), f = j(null);
		function p(e) {
			if (r.disabled) {
				e.preventDefault(), e.stopImmediatePropagation();
				return;
			}
			o("click", e);
		}
		return t({ root: f }), (t, n) => W((D(), a(F(u.value), _({
			ref_key: "root",
			ref: f
		}, t.$attrs, {
			class: ["mat-action-base", {
				"mat-action-base--disabled": e.disabled,
				"mat-action-base--use-cursor": e.useCursor,
				"mat-action-base--focus-ring": e.focusRing
			}],
			"aria-disabled": !d.value && e.disabled ? "true" : t.$attrs["aria-disabled"],
			disabled: d.value ? e.disabled : void 0,
			href: l.value && !e.disabled ? e.href : void 0,
			role: l.value && e.disabled ? "link" : t.$attrs.role,
			tabindex: !d.value && e.disabled ? -1 : t.$attrs.tabindex,
			type: d.value ? e.type : void 0,
			onClick: p
		}), {
			default: U(() => [P(t.$slots, "default", {}, void 0, !0)]),
			_: 3
		}, 16, [
			"class",
			"aria-disabled",
			"disabled",
			"href",
			"role",
			"tabindex",
			"type"
		])), [[z(jt), { color: "var(--mat-action-state-color, currentcolor)" }], [z(mt), c.value]]);
	}
}), [["__scopeId", "data-v-443d3bb6"]]), Lt = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatButtonBase",
	inheritAttrs: !1
}, {
	__name: "MatButtonBase",
	props: {
		block: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		type: {
			type: String,
			default: "button"
		},
		ariaPressed: {
			type: Boolean,
			default: void 0
		},
		useCursor: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["click"],
	setup(e, { emit: t }) {
		let n = t;
		return (t, r) => (D(), a(It, _(t.$attrs, {
			class: ["mat-button-base", {
				"mat-button-base--block": e.block,
				"mat-button-base--use-cursor": e.useCursor
			}],
			"aria-pressed": e.ariaPressed,
			disabled: e.disabled,
			type: e.type,
			onClick: r[0] ||= (e) => n("click", e)
		}), {
			default: U(() => [P(t.$slots, "default", {}, void 0, !0)]),
			_: 3
		}, 16, [
			"class",
			"aria-pressed",
			"disabled",
			"type"
		]));
	}
}), [["__scopeId", "data-v-f2b91585"]]), Rt = [
	"extra-small",
	"small",
	"medium",
	"large",
	"extra-large"
], zt = ["round", "square"], Bt = [
	"button",
	"submit",
	"reset"
], Vt = [
	"primary",
	"secondary",
	"tertiary",
	"error"
], Ht = [
	"primary-container",
	"secondary-container",
	"tertiary-container",
	"error-container",
	"surface",
	"surface-dim",
	"surface-bright",
	"surface-variant",
	"surface-container-lowest",
	"surface-container-low",
	"surface-container",
	"surface-container-high",
	"surface-container-highest"
], Ut = {
	"primary-container": "on-primary-container",
	"secondary-container": "on-secondary-container",
	"tertiary-container": "on-tertiary-container",
	"error-container": "on-error-container",
	surface: "on-surface",
	"surface-dim": "on-surface",
	"surface-bright": "on-surface",
	"surface-variant": "on-surface-variant",
	"surface-container-lowest": "on-surface",
	"surface-container-low": "on-surface",
	"surface-container": "on-surface",
	"surface-container-high": "on-surface",
	"surface-container-highest": "on-surface"
}, Wt = [
	"on-primary",
	"on-secondary",
	"on-tertiary",
	"on-error",
	"on-primary-container",
	"on-secondary-container",
	"on-tertiary-container",
	"on-error-container",
	"on-surface",
	"on-surface-variant"
];
function Gt(e) {
	return typeof e == "string" && Wt.includes(e);
}
function Kt(e) {
	return e === void 0 || Vt.includes(e) || Ht.includes(e) || typeof e == "string" && /^#[\da-f]{6}$/i.test(e);
}
//#endregion
//#region src/components/icon-props.js
var qt = Object.freeze({
	small: {
		fontSize: "20px",
		opticalSize: 20
	},
	medium: {
		fontSize: "24px",
		opticalSize: 24
	},
	large: {
		fontSize: "40px",
		opticalSize: 40
	},
	"extra-large": {
		fontSize: "48px",
		opticalSize: 48
	}
}), Jt = /^(?:(?:\d+(?:\.\d+)?|\.\d+)(?:cap|ch|cm|cqb|cqh|cqi|cqmax|cqmin|cqw|dvb|dvh|dvi|dvw|em|ex|ic|in|lh|lvb|lvh|lvi|lvw|mm|pc|pt|px|q|rem|rlh|svb|svh|svi|svw|vb|vh|vi|vmax|vmin|vw|%)|(?:calc|clamp|max|min|var)\(.+\))$/i;
function Yt(e) {
	return typeof e == "string" && (Object.hasOwn(qt, e) || Jt.test(e));
}
function Xt(e) {
	return typeof e == "string" && /^[a-z][\w-]*$/i.test(e);
}
function Zt(e) {
	return typeof e == "number" && e >= 0 && e <= 1;
}
function Qt(e) {
	return typeof e == "number" && e >= 100 && e <= 700;
}
function $t(e) {
	return typeof e == "number" && e >= -50 && e <= 200;
}
function en(e) {
	return e === void 0 || typeof e == "number" && e >= 20 && e <= 48;
}
//#endregion
//#region src/material-color.js
var tn = [
	"tonal-spot",
	"neutral",
	"vibrant",
	"expressive"
], nn = {
	primary: "primary",
	primaryDim: "primary-dim",
	onPrimary: "on-primary",
	primaryContainer: "primary-container",
	onPrimaryContainer: "on-primary-container",
	primaryFixed: "primary-fixed",
	primaryFixedDim: "primary-fixed-dim",
	onPrimaryFixed: "on-primary-fixed",
	onPrimaryFixedVariant: "on-primary-fixed-variant",
	secondary: "secondary",
	secondaryDim: "secondary-dim",
	onSecondary: "on-secondary",
	secondaryContainer: "secondary-container",
	onSecondaryContainer: "on-secondary-container",
	secondaryFixed: "secondary-fixed",
	secondaryFixedDim: "secondary-fixed-dim",
	onSecondaryFixed: "on-secondary-fixed",
	onSecondaryFixedVariant: "on-secondary-fixed-variant",
	tertiary: "tertiary",
	tertiaryDim: "tertiary-dim",
	onTertiary: "on-tertiary",
	tertiaryContainer: "tertiary-container",
	onTertiaryContainer: "on-tertiary-container",
	tertiaryFixed: "tertiary-fixed",
	tertiaryFixedDim: "tertiary-fixed-dim",
	onTertiaryFixed: "on-tertiary-fixed",
	onTertiaryFixedVariant: "on-tertiary-fixed-variant",
	error: "error",
	errorDim: "error-dim",
	onError: "on-error",
	errorContainer: "error-container",
	onErrorContainer: "on-error-container",
	background: "background",
	onBackground: "on-background",
	surface: "surface",
	surfaceDim: "surface-dim",
	surfaceBright: "surface-bright",
	surfaceContainerLowest: "surface-container-lowest",
	surfaceContainerLow: "surface-container-low",
	surfaceContainer: "surface-container",
	surfaceContainerHigh: "surface-container-high",
	surfaceContainerHighest: "surface-container-highest",
	onSurface: "on-surface",
	surfaceVariant: "surface-variant",
	onSurfaceVariant: "on-surface-variant",
	outline: "outline",
	outlineVariant: "outline-variant",
	inverseSurface: "inverse-surface",
	inverseOnSurface: "inverse-on-surface",
	inversePrimary: "inverse-primary",
	shadow: "shadow",
	scrim: "scrim",
	surfaceTint: "surface-tint"
}, rn = {
	"tonal-spot": re,
	neutral: J,
	vibrant: Y,
	expressive: q
}, an = [
	"primary",
	"onPrimary",
	"primaryContainer",
	"onPrimaryContainer"
], on = 64, sn = /* @__PURE__ */ new Map();
function cn(e) {
	if (typeof e != "string" || !/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(e)) throw TypeError("颜色必须是 #RGB 或 #RRGGBB 格式的十六进制颜色");
	return e.length === 4 ? `#${[...e.slice(1)].map((e) => e.repeat(2)).join("")}`.toLowerCase() : e.toLowerCase();
}
function ln({ seedColor: e, isDark: t, schemeVariant: n, contrastLevel: r }) {
	let i = rn[n];
	if (!i) throw TypeError(`不支持主题配色变体：${String(n)}`);
	let a = new i(K.fromInt(X(cn(e))), t, r, "2025", "phone");
	if (a.specVersion !== "2025" || a.platform !== "phone") throw Error("Material Color Utilities 未生成请求的 2025 phone 配色");
	return a;
}
function un(e, t) {
	return Object.freeze(Object.fromEntries(t.map((t) => [t, Z(e[t])])));
}
function dn(e, t = "tonal-spot", n = 0) {
	let r = cn(e), i = `${r}|${t}|${n}|2025|phone`, a = sn.get(i);
	if (a) return sn.delete(i), sn.set(i, a), a;
	let o = Object.freeze({
		light: un(ln({
			seedColor: r,
			isDark: !1,
			schemeVariant: t,
			contrastLevel: n
		}), an),
		dark: un(ln({
			seedColor: r,
			isDark: !0,
			schemeVariant: t,
			contrastLevel: n
		}), an)
	});
	if (sn.set(i, o), sn.size > on) {
		let e = sn.keys().next().value;
		sn.delete(e);
	}
	return o;
}
function fn(e, t, n) {
	if (!t || !n) throw Error("图片尺寸无效");
	let r = document.createElement("canvas"), i = Math.min(1, 128 / Math.max(t, n));
	r.width = Math.max(1, Math.round(t * i)), r.height = Math.max(1, Math.round(n * i));
	let a = r.getContext?.("2d");
	if (!a) throw Error("无法获取 Canvas 2D 绘图上下文");
	return a.drawImage(e, 0, 0, r.width, r.height), a.getImageData(0, 0, r.width, r.height).data;
}
async function pn(e) {
	return (!e.complete || e.naturalWidth === 0) && await new Promise((t, n) => {
		if (e.complete && e.naturalWidth > 0) {
			t();
			return;
		}
		let r, i = () => {
			r(), t();
		}, a = () => {
			r(), n(/* @__PURE__ */ Error("图片加载失败"));
		};
		r = () => {
			e.removeEventListener("load", i), e.removeEventListener("error", a);
		}, e.addEventListener("load", i), e.addEventListener("error", a);
	}), fn(e, e.naturalWidth || e.width, e.naturalHeight || e.height);
}
async function mn(e) {
	return new Promise((t, n) => {
		let r = new Image();
		r.crossOrigin = "anonymous", r.onload = () => {
			try {
				t(pn(r));
			} catch (e) {
				n(e);
			}
		}, r.onerror = () => {
			n(/* @__PURE__ */ Error("图片加载失败"));
		}, r.src = e;
	});
}
async function hn(e) {
	if (!e) throw TypeError("image 必须是 HTMLImageElement、HTMLCanvasElement、ImageData、Blob、File、图片 URL 或像素数据");
	if (e instanceof Uint8ClampedArray) {
		if (e.length < 4 || e.length % 4 != 0) throw TypeError("像素数据长度必须是 4 的正整数倍");
		return e;
	}
	if (ArrayBuffer.isView(e)) {
		if (e.byteLength < 4 || e.byteLength % 4 != 0) throw TypeError("像素数据长度必须是 4 的正整数倍");
		return new Uint8ClampedArray(e.buffer, e.byteOffset, e.byteLength);
	}
	if (typeof ImageData < "u" && e instanceof ImageData || typeof e == "object" && e && e.data instanceof Uint8ClampedArray) return e.data;
	if (typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement) {
		let t = e.getContext?.("2d");
		if (!t) throw Error("无法获取 Canvas 2D 绘图上下文");
		return t.getImageData(0, 0, e.width, e.height).data;
	}
	if (typeof Blob < "u" && e instanceof Blob) {
		let t = URL.createObjectURL(e);
		try {
			return await mn(t);
		} finally {
			URL.revokeObjectURL(t);
		}
	}
	if (typeof e == "string") {
		if (!e.trim()) throw TypeError("图片地址不能为空");
		return mn(e);
	}
	if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement) return pn(e);
	if (typeof ImageBitmap < "u" && e instanceof ImageBitmap) return fn(e, e.width, e.height);
	throw TypeError("不支持的图片或像素源类型");
}
async function gn(e) {
	return cn(Z(ie(await hn(e))));
}
//#endregion
//#region src/theme-context.js
var _n = Symbol("mde-vue-theme"), vn = "tonal-spot", yn = 0;
function bn(e) {
	let t = h(_n, null), n = i(() => z(e) !== void 0);
	return {
		colorStyle: i(() => {
			let n = z(e);
			if (!n || !Kt(n) && !Gt(n)) return {};
			if (Vt.includes(n)) return {
				"--mat-accent-color": `var(--mat-sys-color-${n})`,
				"--mat-on-accent-color": `var(--mat-sys-color-on-${n})`,
				"--mat-accent-container-color": `var(--mat-sys-color-${n}-container)`,
				"--mat-on-accent-container-color": `var(--mat-sys-color-on-${n}-container)`
			};
			if (Ht.includes(n)) {
				let e = Ut[n];
				return {
					"--mat-accent-color": `var(--mat-sys-color-${n})`,
					"--mat-on-accent-color": `var(--mat-sys-color-${e})`,
					"--mat-accent-container-color": `var(--mat-sys-color-${n})`,
					"--mat-on-accent-container-color": `var(--mat-sys-color-${e})`
				};
			}
			if (Gt(n)) return {
				"--mat-accent-color": `var(--mat-sys-color-${n})`,
				"--mat-on-accent-color": `var(--mat-sys-color-${n})`
			};
			let r = dn(n, t?.schemeVariant.value ?? vn, t?.contrastLevel.value ?? yn);
			return {
				"--mat-accent-color": `light-dark(${r.light.primary}, ${r.dark.primary})`,
				"--mat-on-accent-color": `light-dark(${r.light.onPrimary}, ${r.dark.onPrimary})`,
				"--mat-accent-container-color": `light-dark(${r.light.primaryContainer}, ${r.dark.primaryContainer})`,
				"--mat-on-accent-container-color": `light-dark(${r.light.onPrimaryContainer}, ${r.dark.onPrimaryContainer})`
			};
		}),
		hasExplicitColor: n
	};
}
//#endregion
//#region src/components/use-mat-props.js
var xn = Object.freeze({});
function Sn(e) {
	return e.replace(/\B([A-Z])/g, "-$1").toLowerCase();
}
function $(e, t) {
	let n = f();
	if (!n) throw Error("useMatProps() 必须在组件 setup 中调用");
	let r = h(Pt, Nt).defaults?.[e] ?? xn, a = [.../* @__PURE__ */ new Set([...Object.keys(t), ...Object.keys(r)])], o = {};
	return a.forEach((e) => {
		o[e] = i(() => {
			let i = n.vnode.props ?? xn;
			return [e, Sn(e)].some((e) => e in i && i[e] !== void 0) ? t[e] : r[e] ?? t[e];
		});
	}), k(o);
}
//#endregion
//#region src/components/mat-icon/MatIcon.vue
var Cn = ["src"], wn = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatIcon",
	inheritAttrs: !1
}, {
	__name: "MatIcon",
	props: {
		icon: {
			type: String,
			default: void 0
		},
		src: {
			type: String,
			default: void 0,
			validator(e) {
				return e === void 0 || e.length > 0;
			}
		},
		size: {
			type: String,
			default: "medium",
			validator: Yt
		},
		fill: {
			type: Number,
			default: 0,
			validator: Zt
		},
		weight: {
			type: Number,
			default: 400,
			validator: Qt
		},
		grade: {
			type: Number,
			default: 0,
			validator: $t
		},
		opticalSize: {
			type: Number,
			default: void 0,
			validator: en
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		fontColor: {
			type: String,
			default: void 0
		},
		as: {
			type: String,
			default: "i",
			validator: Xt
		},
		iconClass: {
			type: String,
			default: void 0
		}
	},
	setup(e) {
		let n = $("icon", e), r = h(Pt, Nt), { colorStyle: o, hasExplicitColor: c } = bn(i(() => n.color)), l = i(() => n.iconClass ?? r.iconClass), d = i(() => n.icon !== void 0), f = i(() => qt[n.size]?.fontSize ?? n.size), p = i(() => n.opticalSize ?? qt[n.size]?.opticalSize ?? 24), m = i(() => ({
			...o.value,
			"--mat-icon-size": f.value,
			display: "inline-flex",
			fontSize: f.value,
			color: n.fontColor ?? (c.value ? "var(--mat-accent-color)" : "currentColor"),
			fontVariationSettings: `'FILL' ${n.fill}, 'wght' ${n.weight}, 'GRAD' ${n.grade}, 'opsz' ${p.value}`
		}));
		return (e, r) => (D(), a(F(z(n).as), _(e.$attrs, {
			class: ["mat-icon", l.value],
			style: m.value
		}), {
			default: U(() => [z(n).src === void 0 ? d.value ? (D(), s(t, { key: 1 }, [u(R(z(n).icon), 1)], 64)) : P(e.$slots, "default", { key: 2 }, void 0, !0) : (D(), s("img", {
				key: 0,
				class: "mat-icon__image",
				src: z(n).src,
				alt: ""
			}, null, 8, Cn))]),
			_: 3
		}, 16, ["class", "style"]));
	}
}), [["__scopeId", "data-v-b3defc6b"]]), Tn = Object.freeze({
	circle: "shape(from 100% 50%, curve to 97.573% 65.326% with 100% 55.173% / 99.191% 60.345%, curve to 79.556% 90.124% with 94.336% 75.287% / 88.029% 83.967%, curve to 50.405% 99.595% with 71.083% 96.28% / 60.878% 99.595%, curve to 21.253% 90.124% with 39.931% 99.595% / 29.726% 96.28%, curve to 3.236% 65.326% with 12.78% 83.967% / 6.473% 75.287%, curve to 3.236% 34.674% with 0% 55.365% / 0% 44.635%, curve to 21.253% 9.876% with 6.473% 24.713% / 12.78% 16.033%, curve to 50.405% 0.405% with 29.726% 3.72% / 39.931% 0.405%, curve to 79.556% 9.876% with 60.878% 0.405% / 71.083% 3.72%, curve to 97.573% 34.674% with 88.029% 16.033% / 94.336% 24.713%, curve to 100% 50% with 99.191% 39.655% / 100% 44.827%, close)",
	square: "shape(from 91.213% 91.213%, curve to 70% 100% with 85.784% 96.642% / 78.284% 100%, curve to 30% 100% with 56.667% 100% / 43.333% 100%, curve to 0% 70% with 13.431% 100% / 0% 86.569%, curve to 0% 30% with 0% 56.667% / 0% 43.333%, curve to 30% 0% with 0% 13.431% / 13.431% 0%, curve to 70% 0% with 43.333% 0% / 56.667% 0%, curve to 100% 30% with 86.569% 0% / 100% 13.431%, curve to 100% 70% with 100% 43.333% / 100% 56.667%, curve to 91.213% 91.213% with 100% 78.284% / 96.642% 85.784%, close)",
	slanted: "shape(from 87.553% 91.402%, curve to 85.041% 93.306% with 86.773% 92.106% / 85.933% 92.742%, curve to 61.38% 96.138% with 80.464% 96.198% / 74.103% 96.178%, curve to 20.195% 96.007% with 47.652% 96.094% / 33.923% 96.051%, curve to 18.5% 95.994% with 19.245% 96.004% / 18.769% 96.003%, curve to 0.749% 76.289% with 8.063% 95.655% / 0% 86.705%, curve to 0.912% 74.602% with 0.768% 76.021% / 0.816% 75.548%, curve to 5.015% 34.136% with 2.28% 61.113% / 3.647% 47.625%, curve to 10.293% 10.898% with 6.298% 21.478% / 6.94% 15.149%, curve to 14.959% 6.694% with 11.598% 9.242% / 13.176% 7.821%, curve to 38.62% 3.862% with 19.536% 3.802% / 25.897% 3.822%, curve to 79.805% 3.993% with 52.348% 3.906% / 66.077% 3.949%, curve to 81.5% 4.006% with 80.755% 3.996% / 81.231% 3.997%, curve to 99.251% 23.711% with 91.937% 4.345% / 100% 13.295%, curve to 99.088% 25.398% with 99.232% 23.979% / 99.184% 24.452%, curve to 94.985% 65.864% with 97.72% 38.887% / 96.353% 52.375%, curve to 89.707% 89.102% with 93.702% 78.522% / 93.06% 84.851%, curve to 87.553% 91.402% with 89.054% 89.93% / 88.334% 90.699%, close)",
	arch: "shape(from 14.645% 14.645%, curve to 50% 0% with 23.693% 5.596% / 36.193% 0%, curve to 100% 50% with 77.614% 0% / 100% 22.386%, curve to 100% 85.858% with 100% 61.953% / 100% 73.905%, curve to 85.858% 100% with 100% 93.668% / 93.668% 100%, curve to 14.142% 100% with 61.953% 100% / 38.047% 100%, curve to 0% 85.858% with 6.332% 100% / 0% 93.668%, curve to 0% 50% with 0% 73.905% / 0% 61.953%, curve to 14.645% 14.645% with 0% 36.193% / 5.596% 23.693%, close)",
	semicircle: "shape(from 96.949% 78.199%, curve to 89.583% 81.25% with 95.064% 80.084% / 92.46% 81.25%, curve to 10.417% 81.25% with 63.194% 81.25% / 36.806% 81.25%, curve to 0% 70.833% with 4.664% 81.25% / 0% 76.586%, curve to 0% 68.75% with 0% 70.139% / 0% 69.444%, curve to 50% 18.75% with 0% 41.136% / 22.386% 18.75%, curve to 100% 68.75% with 77.614% 18.75% / 100% 41.136%, curve to 100% 70.833% with 100% 69.444% / 100% 70.139%, curve to 96.949% 78.199% with 100% 73.71% / 98.834% 76.314%, close)",
	oval: "shape(from 90.846% 9.154%, curve to 97.74% 22.267% with 94.246% 12.555% / 96.61% 16.992%, curve to 89.782% 58.52% with 100% 32.818% / 97.137% 45.859%, curve to 58.52% 89.782% with 82.427% 71.182% / 71.182% 82.427%, curve to 22.267% 97.74% with 45.859% 97.137% / 32.818% 100%, curve to 2.26% 77.733% with 11.716% 95.481% / 4.519% 88.284%, curve to 10.218% 41.48% with 0% 67.182% / 2.863% 54.141%, curve to 41.48% 10.218% with 17.573% 28.818% / 28.818% 17.573%, curve to 77.733% 2.26% with 54.141% 2.863% / 67.182% 0%, curve to 90.846% 9.154% with 83.008% 3.39% / 87.445% 5.754%, close)",
	pill: "shape(from 87.316% 12.684%, curve to 99.546% 38.397% with 94.04% 19.407% / 98.515% 28.377%, curve to 100% 42.814% with 99.697% 39.87% / 99.849% 41.342%, curve to 87.127% 73.652% with 99.936% 54.387% / 95.31% 65.468%, curve to 73.652% 87.127% with 82.635% 78.143% / 78.143% 82.635%, curve to 42.814% 100% with 65.468% 95.31% / 54.387% 99.936%, curve to 38.397% 99.546% with 41.342% 99.849% / 39.87% 99.697%, curve to 0.454% 61.603% with 18.357% 97.485% / 2.515% 81.643%, curve to 0% 57.186% with 0.303% 60.13% / 0.151% 58.658%, curve to 12.873% 26.348% with 0.064% 45.613% / 4.69% 34.532%, curve to 26.348% 12.873% with 17.365% 21.857% / 21.857% 17.365%, curve to 57.186% 0% with 34.532% 4.69% / 45.613% 0.064%, curve to 61.603% 0.454% with 58.658% 0.151% / 60.13% 0.303%, curve to 87.316% 12.684% with 71.623% 1.485% / 80.593% 5.96%, close)",
	triangle: "shape(from 50% 7.781%, curve to 61.25% 14.276% with 54.375% 7.781% / 58.75% 9.946%, curve to 95% 72.733% with 72.5% 33.762% / 83.75% 53.248%, curve to 83.75% 92.219% with 100% 81.393% / 93.75% 92.219%, curve to 16.25% 92.219% with 61.25% 92.219% / 38.75% 92.219%, curve to 5% 72.733% with 6.25% 92.219% / 0% 81.393%, curve to 38.75% 14.276% with 16.25% 53.248% / 27.5% 33.762%, curve to 50% 7.781% with 41.25% 9.946% / 45.625% 7.781%, close)",
	arrow: "shape(from 49.939% 83.686%, curve to 43.839% 84.335% with 47.894% 83.676% / 45.848% 83.892%, curve to 27.798% 87.875% with 38.492% 85.515% / 33.145% 86.695%, curve to 8.128% 60.735% with 12.196% 91.318% / 0% 74.49%, curve to 17.289% 45.232% with 11.182% 55.567% / 14.236% 50.399%, curve to 49.882% 8.353% with 31.811% 20.657% / 39.072% 8.369%, curve to 82.589% 45.131% with 60.693% 8.336% / 67.992% 20.601%, curve to 91.61% 60.29% with 85.596% 50.184% / 88.603% 55.237%, curve to 71.398% 87.96% with 100% 74.389% / 87.382% 91.664%, curve to 56.031% 84.399% with 66.276% 86.773% / 61.153% 85.586%, curve to 49.939% 83.686% with 54.027% 83.935% / 51.983% 83.697%, close)",
	fan: "shape(from 95.718% 95.532%, curve to 88.918% 99.506% with 93.885% 97.414% / 91.55% 98.808%, curve to 78.801% 100% with 87.056% 100% / 84.304% 100%, curve to 15.124% 100% with 57.575% 100% / 36.35% 100%, curve to 0.045% 84.921% with 6.797% 100% / 0.045% 93.249%, curve to 0.045% 14.97% with 0.045% 61.604% / 0.045% 38.287%, curve to 15.172% 0.195% with 0.045% 6.672% / 6.876% 0%, curve to 21.458% 0.343% with 17.267% 0.244% / 19.362% 0.294%, curve to 99.732% 78.382% with 64.174% 1.347% / 98.599% 35.67%, curve to 99.736% 78.502% with 99.733% 78.422% / 99.735% 78.462%, curve to 99.51% 88.629% with 99.882% 84.004% / 99.955% 86.754%, curve to 95.718% 95.532% with 98.882% 91.279% / 97.55% 93.649%, close)",
	diamond: "shape(from 50% 100%, curve to 42.13% 97.768% with 47.271% 100% / 44.543% 99.256%, curve to 31.913% 86.111% with 39.803% 96.333% / 37.173% 92.925%, curve to 11.774% 60.017% with 25.2% 77.413% / 18.487% 68.715%, curve to 11.774% 40.727% with 7.388% 54.335% / 7.388% 46.409%, curve to 31.913% 14.633% with 18.487% 32.029% / 25.2% 23.331%, curve to 42.13% 2.975% with 37.173% 7.818% / 39.803% 4.411%, curve to 57.87% 2.975% with 46.955% 0% / 53.045% 0%, curve to 68.087% 14.633% with 60.197% 4.411% / 62.827% 7.818%, curve to 88.226% 40.727% with 74.8% 23.331% / 81.513% 32.029%, curve to 88.226% 60.017% with 92.612% 46.409% / 92.612% 54.335%, curve to 68.087% 86.111% with 81.513% 68.715% / 74.8% 77.413%, curve to 57.87% 97.768% with 62.827% 92.925% / 60.197% 96.333%, curve to 50% 100% with 55.457% 99.256% / 52.729% 100%, close)",
	clamshell: "shape(from 18.729% 81.565%, curve to 12.96% 75.683% with 16.358% 80.175% / 14.351% 78.165%, curve to 2.355% 56.748% with 9.425% 69.371% / 5.89% 63.06%, curve to 2.34% 43.243% with 0.006% 52.554% / 0% 47.442%, curve to 12.868% 24.348% with 5.849% 36.945% / 9.359% 30.646%, curve to 26.604% 16.277% with 15.644% 19.365% / 20.9% 16.277%, curve to 73.321% 16.277% with 42.176% 16.277% / 57.749% 16.277%, curve to 87.04% 24.317% with 79.012% 16.277% / 84.259% 19.352%, curve to 97.645% 43.252% with 90.575% 30.629% / 94.11% 36.94%, curve to 97.66% 56.757% with 99.994% 47.446% / 100% 52.558%, curve to 87.132% 75.652% with 94.151% 63.055% / 90.641% 69.354%, curve to 73.396% 83.723% with 84.356% 80.635% / 79.1% 83.723%, curve to 26.679% 83.723% with 57.824% 83.723% / 42.251% 83.723%, curve to 18.729% 81.565% with 23.834% 83.723% / 21.099% 82.954%, close)",
	pentagon: "shape(from 50% 4.284%, curve to 59.641% 7.343% with 53.375% 4.284% / 56.751% 5.304%, curve to 91.841% 30.066% with 70.374% 14.917% / 81.108% 22.491%, curve to 97.772% 48.142% with 97.59% 34.122% / 100% 41.468%, curve to 85.636% 84.489% with 93.726% 60.258% / 89.681% 72.374%, curve to 70.052% 95.716% with 83.397% 91.195% / 77.121% 95.716%, curve to 29.948% 95.716% with 56.684% 95.716% / 43.316% 95.716%, curve to 14.364% 84.489% with 22.879% 95.716% / 16.603% 91.195%, curve to 2.228% 48.142% with 10.319% 72.374% / 6.274% 60.258%, curve to 8.159% 30.066% with 0% 41.468% / 2.41% 34.122%, curve to 40.359% 7.343% with 18.892% 22.491% / 29.626% 14.917%, curve to 50% 4.284% with 43.249% 5.304% / 46.625% 4.284%, close)",
	gem: "shape(from 49.949% 99.998%, curve to 47.519% 99.871% with 49.138% 99.997% / 48.327% 99.954%, curve to 32.164% 94.239% with 43.561% 99.463% / 39.762% 97.722%, curve to 13.679% 85.767% with 26.002% 91.415% / 19.841% 88.591%, curve to 1.753% 63.832% with 5.274% 81.914% / 0.417% 72.981%, curve to 5.903% 35.418% with 3.136% 54.361% / 4.52% 44.89%, curve to 15.191% 20.168% with 6.799% 29.284% / 10.152% 23.779%, curve to 37.809% 3.958% with 22.73% 14.764% / 30.27% 9.361%, curve to 50.14% 0.008% with 41.404% 1.381% / 45.717% 0%, curve to 62.455% 4.005% with 54.562% 0.017% / 58.87% 1.415%, curve to 85.011% 20.301% with 69.974% 9.437% / 77.492% 14.869%, curve to 94.241% 35.587% with 90.036% 23.931% / 93.368% 29.45%, curve to 98.282% 64.017% with 95.588% 45.064% / 96.935% 54.54%, curve to 86.272% 85.905% with 99.583% 73.17% / 94.692% 82.085%, curve to 67.755% 94.307% with 80.1% 88.706% / 73.927% 91.507%, curve to 52.378% 99.88% with 60.143% 97.761% / 56.338% 99.487%, curve to 49.949% 99.998% with 51.57% 99.961% / 50.759% 100%, close)",
	"very-sunny": "shape(from 50.001% 99.329%, curve to 42.902% 95.306% with 47.255% 99.329% / 44.509% 97.988%, curve to 39.327% 89.339% with 41.71% 93.317% / 40.519% 91.328%, curve to 30.216% 85.564% with 37.453% 86.212% / 33.753% 84.678%, curve to 23.458% 87.256% with 27.963% 86.128% / 25.711% 86.692%, curve to 13.419% 77.213% with 17.393% 88.774% / 11.899% 83.278%, curve to 15.11% 70.466% with 13.982% 74.964% / 14.546% 72.715%, curve to 11.337% 61.355% with 15.996% 66.93% / 14.464% 63.229%, curve to 5.362% 57.772% with 9.346% 60.16% / 7.354% 58.966%, curve to 5.365% 43.572% with 0% 54.557% / 0.001% 46.786%, curve to 11.331% 39.997% with 7.353% 42.381% / 9.342% 41.189%, curve to 15.107% 30.886% with 14.459% 38.123% / 15.992% 34.423%, curve to 13.415% 24.129% with 14.543% 28.634% / 13.979% 26.381%, curve to 23.457% 14.089% with 11.896% 18.063% / 17.392% 12.569%, curve to 30.204% 15.78% with 25.706% 14.653% / 27.955% 15.217%, curve to 39.316% 12.008% with 33.741% 16.667% / 37.441% 15.135%, curve to 42.898% 6.033% with 40.51% 10.016% / 41.704% 8.024%, curve to 57.098% 6.035% with 46.113% 0.67% / 53.885% 0.672%, curve to 60.673% 12.002% with 58.29% 8.024% / 59.481% 10.013%, curve to 69.784% 15.777% with 62.547% 15.129% / 66.247% 16.662%, curve to 76.542% 14.085% with 72.037% 15.213% / 74.289% 14.649%, curve to 86.581% 24.128% with 82.607% 12.567% / 88.101% 18.063%, curve to 84.89% 30.874% with 86.018% 26.377% / 85.454% 28.625%, curve to 88.663% 39.986% with 84.004% 34.411% / 85.536% 38.111%, curve to 94.638% 43.569% with 90.654% 41.18% / 92.646% 42.375%, curve to 94.635% 57.769% with 100% 46.784% / 99.999% 54.555%, curve to 88.669% 61.344% with 92.647% 58.96% / 90.658% 60.152%, curve to 84.893% 70.454% with 85.541% 63.218% / 84.008% 66.917%, curve to 86.585% 77.212% with 85.457% 72.707% / 86.021% 74.96%, curve to 76.543% 87.252% with 88.104% 83.277% / 82.608% 88.772%, curve to 69.796% 85.561% with 74.294% 86.688% / 72.045% 86.124%, curve to 60.684% 89.333% with 66.259% 84.674% / 62.559% 86.206%, curve to 57.102% 95.308% with 59.49% 91.325% / 58.296% 93.316%, curve to 50.001% 99.329% with 55.494% 97.989% / 52.748% 99.33%, close)",
	sunny: "shape(from 99.691% 50%, curve to 97.834% 55.042% with 99.691% 51.795% / 99.072% 53.589%, curve to 90.242% 63.95% with 95.303% 58.011% / 92.773% 60.98%, curve to 88.41% 68.373% with 89.181% 65.195% / 88.54% 66.742%, curve to 87.479% 80.04% with 88.1% 72.262% / 87.79% 76.151%, curve to 80.349% 87.17% with 87.176% 83.845% / 84.154% 86.866%, curve to 68.683% 88.101% with 76.46% 87.48% / 72.571% 87.79%, curve to 64.259% 89.933% with 67.052% 88.231% / 65.504% 88.872%, curve to 55.351% 97.524% with 61.29% 92.463% / 58.321% 94.994%, curve to 45.268% 97.524% with 52.446% 100% / 48.173% 100%, curve to 36.36% 89.933% with 42.298% 94.994% / 39.329% 92.463%, curve to 31.936% 88.101% with 35.115% 88.872% / 33.567% 88.231%, curve to 20.27% 87.17% with 28.048% 87.79% / 24.159% 87.48%, curve to 13.14% 80.04% with 16.465% 86.866% / 13.443% 83.845%, curve to 12.209% 68.373% with 12.829% 76.151% / 12.519% 72.262%, curve to 10.377% 63.95% with 12.079% 66.742% / 11.437% 65.195%, curve to 2.785% 55.042% with 7.846% 60.98% / 5.316% 58.011%, curve to 2.785% 44.958% with 0.309% 52.137% / 0.309% 47.863%, curve to 10.377% 36.05% with 5.316% 41.989% / 7.846% 39.02%, curve to 12.209% 31.627% with 11.437% 34.805% / 12.079% 33.258%, curve to 13.14% 19.96% with 12.519% 27.738% / 12.829% 23.849%, curve to 20.27% 12.83% with 13.443% 16.155% / 16.465% 13.134%, curve to 31.936% 11.899% with 24.159% 12.52% / 28.048% 12.21%, curve to 36.36% 10.067% with 33.567% 11.769% / 35.115% 11.128%, curve to 45.268% 2.476% with 39.329% 7.537% / 42.298% 5.006%, curve to 55.351% 2.476% with 48.173% 0% / 52.446% 0%, curve to 64.259% 10.067% with 58.321% 5.006% / 61.29% 7.537%, curve to 68.683% 11.899% with 65.504% 11.128% / 67.052% 11.769%, curve to 80.349% 12.83% with 72.571% 12.21% / 76.46% 12.52%, curve to 87.479% 19.96% with 84.154% 13.134% / 87.176% 16.155%, curve to 88.41% 31.627% with 87.79% 23.849% / 88.1% 27.738%, curve to 90.242% 36.05% with 88.54% 33.258% / 89.181% 34.805%, curve to 97.834% 44.958% with 92.773% 39.02% / 95.303% 41.989%, curve to 99.691% 50% with 99.072% 46.411% / 99.691% 48.205%, close)",
	"4-sided-cookie": "shape(from 87.137% 87.078%, curve to 62.198% 91.859% with 81.048% 93.176% / 71.594% 95.913%, curve to 58.118% 90.099% with 60.838% 91.272% / 59.478% 90.686%, curve to 41.921% 90.112% with 52.948% 87.868% / 47.087% 87.873%, curve to 37.885% 91.861% with 40.576% 90.695% / 39.23% 91.278%, curve to 8.157% 62.181% with 19.107% 100% / 0.049% 80.973%, curve to 9.918% 58.101% with 8.744% 60.821% / 9.331% 59.461%, curve to 9.904% 41.904% with 12.148% 52.932% / 12.143% 47.07%, curve to 8.155% 37.869% with 9.321% 40.559% / 8.738% 39.214%, curve to 37.835% 8.141% with 0.016% 19.091% / 19.043% 0.033%, curve to 41.915% 9.901% with 39.195% 8.728% / 40.555% 9.314%, curve to 58.112% 9.888% with 47.084% 12.132% / 52.946% 12.127%, curve to 62.147% 8.139% with 59.457% 9.305% / 60.802% 8.722%, curve to 91.875% 37.819% with 80.926% 0% / 99.984% 19.027%, curve to 90.115% 41.899% with 91.289% 39.179% / 90.702% 40.539%, curve to 90.128% 58.096% with 87.884% 47.068% / 87.889% 52.93%, curve to 91.877% 62.131% with 90.711% 59.441% / 91.294% 60.786%, curve to 87.137% 87.078% with 95.947% 71.52% / 93.225% 80.979%, close)",
	"6-sided-cookie": "shape(from 71.652% 87.29%, curve to 66.983% 90.803% with 69.965% 88.262% / 68.396% 89.441%, curve to 66.833% 90.947% with 66.933% 90.851% / 66.883% 90.899%, curve to 33.196% 90.917% with 57.443% 100% / 42.569% 99.987%, curve to 23.155% 85.109% with 30.375% 88.188% / 26.927% 86.194%, curve to 22.955% 85.051% with 23.089% 85.09% / 23.022% 85.071%, curve to 6.162% 55.906% with 10.42% 81.446% / 2.995% 68.558%, curve to 6.172% 44.306% with 7.115% 52.098% / 7.119% 48.115%, curve to 6.122% 44.104% with 6.156% 44.239% / 6.139% 44.172%, curve to 22.967% 14.988% with 2.977% 31.446% / 10.425% 18.571%, curve to 33.017% 9.197% with 26.74% 13.91% / 30.192% 11.922%, curve to 33.167% 9.053% with 33.067% 9.149% / 33.117% 9.101%, curve to 66.804% 9.083% with 42.557% 0% / 57.431% 0.013%, curve to 76.845% 14.891% with 69.625% 11.812% / 73.073% 13.806%, curve to 77.045% 14.949% with 76.911% 14.91% / 76.978% 14.929%, curve to 93.838% 44.094% with 89.58% 18.554% / 97.005% 31.442%, curve to 93.828% 55.694% with 92.885% 47.902% / 92.881% 51.885%, curve to 93.878% 55.896% with 93.844% 55.761% / 93.861% 55.828%, curve to 77.033% 85.012% with 97.023% 68.554% / 89.575% 81.429%, curve to 71.652% 87.29% with 75.146% 85.551% / 73.34% 86.318%, close)",
	"7-sided-cookie": "shape(from 50% 2.182%, curve to 63.487% 7.755% with 54.88% 2.182% / 59.759% 4.04%, curve to 74.802% 13.204% with 66.537% 10.794% / 70.524% 12.715%, curve to 91.621% 34.294% with 85.261% 14.401% / 92.781% 23.831%, curve to 94.415% 46.537% with 91.146% 38.573% / 92.131% 42.888%, curve to 88.413% 72.836% with 100% 55.46% / 97.316% 67.22%, curve to 80.583% 82.654% with 84.771% 75.133% / 82.012% 78.593%, curve to 56.279% 94.358% with 77.088% 92.584% / 66.221% 97.818%, curve to 43.721% 94.358% with 52.213% 92.943% / 47.787% 92.943%, curve to 19.417% 82.654% with 33.779% 97.818% / 22.912% 92.584%, curve to 11.587% 72.836% with 17.988% 78.593% / 15.229% 75.133%, curve to 5.585% 46.537% with 2.684% 67.22% / 0% 55.46%, curve to 8.379% 34.294% with 7.869% 42.888% / 8.854% 38.573%, curve to 25.198% 13.204% with 7.219% 23.831% / 14.739% 14.401%, curve to 36.513% 7.755% with 29.476% 12.715% / 33.463% 10.794%, curve to 50% 2.182% with 40.241% 4.04% / 45.12% 2.182%, close)",
	"9-sided-cookie": "shape(from 50% 1.415%, curve to 60.187% 5.348% with 53.649% 1.415% / 57.298% 2.726%, curve to 70.961% 9.269% with 63.127% 8.015% / 66.995% 9.423%, curve to 86.569% 22.366% with 78.759% 8.967% / 85.512% 14.634%, curve to 92.302% 32.295% with 87.107% 26.298% / 89.165% 29.863%, curve to 95.84% 52.36% with 98.469% 37.076% / 100% 45.758%, curve to 93.849% 63.651% with 93.724% 55.718% / 93.009% 59.772%, curve to 83.661% 81.296% with 95.5% 71.278% / 91.092% 78.913%, curve to 74.879% 88.666% with 79.882% 82.508% / 76.729% 85.154%, curve to 55.733% 95.634% with 71.241% 95.57% / 62.957% 98.585%, curve to 44.267% 95.634% with 52.058% 94.134% / 47.942% 94.134%, curve to 25.121% 88.666% with 37.043% 98.585% / 28.759% 95.57%, curve to 16.339% 81.296% with 23.271% 85.154% / 20.118% 82.508%, curve to 6.151% 63.651% with 8.908% 78.913% / 4.5% 71.278%, curve to 4.16% 52.36% with 6.991% 59.772% / 6.276% 55.718%, curve to 7.698% 32.295% with 0% 45.758% / 1.531% 37.076%, curve to 13.431% 22.366% with 10.835% 29.863% / 12.893% 26.298%, curve to 29.039% 9.269% with 14.488% 14.634% / 21.241% 8.967%, curve to 39.813% 5.348% with 33.005% 9.423% / 36.873% 8.015%, curve to 50% 1.415% with 42.702% 2.726% / 46.351% 1.415%, close)",
	"12-sided-cookie": "shape(from 50% 0.515%, curve to 57.001% 3.608% with 52.561% 0.515% / 55.123% 1.546%, curve to 66.875% 6.254% with 59.493% 6.343% / 63.35% 7.376%, curve to 79.001% 13.255% with 72.19% 4.561% / 77.81% 7.805%, curve to 86.23% 20.483% with 79.792% 16.869% / 82.615% 19.693%, curve to 93.231% 32.609% with 91.679% 21.675% / 94.923% 27.294%, curve to 95.877% 42.484% with 92.108% 36.135% / 93.142% 39.992%, curve to 95.877% 56.485% with 100% 46.24% / 100% 52.729%, curve to 93.231% 66.36% with 93.142% 58.978% / 92.108% 62.834%, curve to 86.23% 78.486% with 94.923% 71.675% / 91.679% 77.294%, curve to 79.001% 85.715% with 82.615% 79.277% / 79.792% 82.1%, curve to 66.875% 92.716% with 77.81% 91.164% / 72.19% 94.408%, curve to 57.001% 95.361% with 63.35% 91.593% / 59.493% 92.626%, curve to 42.999% 95.361% with 53.244% 99.485% / 46.756% 99.485%, curve to 33.125% 92.716% with 40.507% 92.626% / 36.65% 91.593%, curve to 20.999% 85.715% with 27.81% 94.408% / 22.19% 91.164%, curve to 13.77% 78.486% with 20.208% 82.1% / 17.385% 79.277%, curve to 6.769% 66.36% with 8.321% 77.294% / 5.077% 71.675%, curve to 4.123% 56.485% with 7.892% 62.834% / 6.858% 58.978%, curve to 4.123% 42.484% with 0% 52.729% / 0% 46.24%, curve to 6.769% 32.609% with 6.858% 39.992% / 7.892% 36.135%, curve to 13.77% 20.483% with 5.077% 27.294% / 8.321% 21.675%, curve to 20.999% 13.255% with 17.385% 19.693% / 20.208% 16.869%, curve to 33.125% 6.254% with 22.19% 7.805% / 27.81% 4.561%, curve to 42.999% 3.608% with 36.65% 7.376% / 40.507% 6.343%, curve to 50% 0.515% with 44.877% 1.546% / 47.439% 0.515%, close)",
	"soft-burst": "shape(from 18.664% 27.242%, curve to 19.633% 23.807% with 19.362% 26.276% / 19.729% 25.07%, curve to 18.945% 14.826% with 19.403% 20.813% / 19.174% 17.82%, curve to 26.069% 9.629% with 18.651% 10.985% / 22.501% 8.176%, curve to 34.459% 13.043% with 28.866% 10.767% / 31.662% 11.905%, curve to 40.828% 10.96% with 36.806% 13.999% / 39.5% 13.118%, curve to 45.55% 3.29% with 42.402% 8.403% / 43.976% 5.847%, curve to 54.369% 3.273% with 47.57% 0.01% / 52.336% 0%, curve to 59.149% 10.967% with 55.963% 5.837% / 57.556% 8.402%, curve to 65.527% 13.025% with 60.487% 13.119% / 63.184% 13.99%, curve to 73.855% 9.596% with 68.303% 11.882% / 71.079% 10.739%, curve to 81.001% 14.765% with 77.418% 8.129% / 81.279% 10.922%, curve to 80.345% 23.799% with 80.782% 17.776% / 80.564% 20.788%, curve to 84.295% 29.213% with 80.162% 26.327% / 81.833% 28.616%, curve to 93.049% 31.334% with 87.213% 29.92% / 90.131% 30.627%, curve to 95.791% 39.716% with 96.793% 32.241% / 98.275% 36.771%, curve to 89.95% 46.64% with 93.844% 42.024% / 91.897% 44.332%, curve to 89.964% 53.341% with 88.316% 48.577% / 88.322% 51.411%, curve to 95.799% 60.202% with 91.909% 55.628% / 93.854% 57.915%, curve to 93.09% 68.595% with 98.295% 63.137% / 96.831% 67.673%, curve to 84.296% 70.764% with 90.159% 69.318% / 87.227% 70.041%, curve to 80.367% 76.193% with 81.835% 71.37% / 80.174% 73.667%, curve to 81.055% 85.174% with 80.597% 79.187% / 80.826% 82.18%, curve to 73.931% 90.371% with 81.349% 89.015% / 77.499% 91.824%, curve to 65.541% 86.957% with 71.134% 89.233% / 68.338% 88.095%, curve to 59.172% 89.04% with 63.194% 86.001% / 60.5% 86.882%, curve to 54.45% 96.71% with 57.598% 91.597% / 56.024% 94.153%, curve to 45.631% 96.727% with 52.43% 99.99% / 47.664% 100%, curve to 40.851% 89.033% with 44.037% 94.163% / 42.444% 91.598%, curve to 34.473% 86.975% with 39.513% 86.881% / 36.816% 86.01%, curve to 26.145% 90.404% with 31.697% 88.118% / 28.921% 89.261%, curve to 18.999% 85.235% with 22.582% 91.871% / 18.721% 89.078%, curve to 19.655% 76.201% with 19.218% 82.224% / 19.436% 79.212%, curve to 15.705% 70.787% with 19.838% 73.673% / 18.167% 71.384%, curve to 6.951% 68.666% with 12.787% 70.08% / 9.869% 69.373%, curve to 4.209% 60.284% with 3.207% 67.759% / 1.725% 63.229%, curve to 10.05% 53.36% with 6.156% 57.976% / 8.103% 55.668%, curve to 10.036% 46.659% with 11.684% 51.423% / 11.678% 48.589%, curve to 4.201% 39.798% with 8.091% 44.372% / 6.146% 42.085%, curve to 6.91% 31.405% with 1.705% 36.863% / 3.169% 32.327%, curve to 15.704% 29.236% with 9.841% 30.682% / 12.773% 29.959%, curve to 18.664% 27.242% with 16.934% 28.933% / 17.965% 28.207%, close)",
	boom: "shape(from 45.414% 28.743%, curve to 45.961% 28.146% with 45.683% 28.685% / 45.92% 28.475%, curve to 49.314% 1.089% with 47.078% 19.127% / 48.196% 10.108%, curve to 50.699% 1.088% with 49.415% 0.274% / 50.596% 0.273%, curve to 54.106% 28.161% with 51.835% 10.113% / 52.971% 19.137%, curve to 55.397% 28.434% with 54.189% 28.819% / 55.055% 29.002%, curve to 69.465% 5.081% with 60.086% 20.65% / 64.775% 12.865%, curve to 70.731% 5.643% with 69.889% 4.377% / 70.969% 4.856%, curve to 62.832% 31.761% with 68.098% 14.349% / 65.465% 23.055%, curve to 63.9% 32.536% with 62.64% 32.395% / 63.357% 32.915%, curve to 86.25% 16.923% with 71.35% 27.331% / 78.8% 22.127%, curve to 87.178% 17.951% with 86.924% 16.452% / 87.716% 17.33%, curve to 69.339% 38.599% with 81.232% 24.834% / 75.286% 31.716%, curve to 70% 39.741% with 68.906% 39.1% / 69.349% 39.866%, curve to 96.768% 34.568% with 78.923% 38.017% / 87.845% 36.293%, curve to 97.198% 35.886% with 97.575% 34.413% / 97.941% 35.536%, curve to 72.502% 47.492% with 88.966% 39.754% / 80.734% 43.623%, curve to 72.642% 48.804% with 71.903% 47.774% / 71.996% 48.654%, curve to 99.2% 54.967% with 81.494% 50.858% / 90.347% 52.912%, curve to 99.056% 56.344% with 100% 55.152% / 99.878% 56.328%, curve to 71.775% 56.903% with 89.962% 56.531% / 80.869% 56.717%, curve to 71.369% 58.158% with 71.113% 56.917% / 70.84% 57.759%, curve to 93.124% 74.59% with 78.62% 63.635% / 85.872% 69.113%, curve to 92.433% 75.791% with 93.78% 75.085% / 93.19% 76.109%, curve to 67.283% 65.205% with 84.049% 72.262% / 75.666% 68.733%, curve to 66.401% 66.186% with 66.672% 64.948% / 66.081% 65.606%, curve to 79.592% 90.046% with 70.798% 74.139% / 75.195% 82.093%, curve to 78.472% 90.861% with 79.99% 90.765% / 79.034% 91.461%, curve to 59.802% 70.961% with 72.249% 84.228% / 66.026% 77.595%, curve to 58.598% 71.499% with 59.349% 70.478% / 58.541% 70.839%, curve to 60.944% 98.662% with 59.38% 80.553% / 60.162% 89.608%, curve to 59.589% 98.951% with 61.014% 99.48% / 59.859% 99.727%, curve to 50.627% 73.178% with 56.602% 90.36% / 53.614% 81.769%, curve to 49.308% 73.179% with 50.41% 72.552% / 49.524% 72.553%, curve to 40.403% 98.948% with 46.34% 81.769% / 43.371% 90.358%, curve to 39.048% 98.661% with 40.135% 99.724% / 38.979% 99.48%, curve to 41.344% 71.471% with 39.813% 89.597% / 40.578% 80.534%, curve to 40.138% 70.935% with 41.399% 70.811% / 40.59% 70.451%, curve to 21.522% 90.854% with 33.933% 77.575% / 27.727% 84.214%, curve to 20.401% 90.041% with 20.961% 91.454% / 20.004% 90.761%, curve to 33.557% 66.135% with 24.786% 82.072% / 29.172% 74.104%, curve to 32.674% 65.156% with 33.877% 65.555% / 33.284% 64.898%, curve to 7.565% 75.781% with 24.304% 68.698% / 15.935% 72.239%, curve to 6.872% 74.582% with 6.809% 76.101% / 6.217% 75.078%, curve to 28.614% 58.094% with 14.119% 69.086% / 21.367% 63.59%, curve to 28.205% 56.84% with 29.142% 57.694% / 28.867% 56.852%, curve to 0.946% 56.334% with 19.119% 56.671% / 10.033% 56.503%, curve to 0.8% 54.956% with 0.125% 56.318% / 0% 55.143%, curve to 27.369% 48.738% with 9.656% 52.883% / 18.513% 50.81%, curve to 27.505% 47.426% with 28.014% 48.587% / 28.105% 47.706%, curve to 2.809% 35.876% with 19.273% 43.576% / 11.041% 39.726%, curve to 3.236% 34.558% with 2.065% 35.528% / 2.429% 34.404%, curve to 30.037% 39.683% with 12.17% 36.266% / 21.103% 37.975%, curve to 30.695% 38.54% with 30.688% 39.808% / 31.129% 39.041%, curve to 12.832% 17.944% with 24.741% 31.675% / 18.786% 24.81%, curve to 13.758% 16.914% with 12.293% 17.324% / 13.083% 16.445%, curve to 36.157% 32.497% with 21.224% 22.108% / 28.691% 27.303%, curve to 37.223% 31.721% with 36.701% 32.876% / 37.416% 32.355%, curve to 29.281% 5.64% with 34.576% 23.027% / 31.929% 14.333%, curve to 30.546% 5.075% with 29.042% 4.854% / 30.121% 4.372%, curve to 44.671% 28.422% with 35.255% 12.857% / 39.963% 20.639%, curve to 45.414% 28.743% with 44.842% 28.705% / 45.144% 28.801%, close)",
	"soft-boom": "shape(from 73.394% 45.381%, curve to 79.318% 44.431% with 75.369% 45.065% / 77.343% 44.748%, curve to 88.788% 44.193% with 82.45% 43.929% / 85.635% 43.849%, curve to 92.306% 44.577% with 89.961% 44.321% / 91.133% 44.449%, curve to 97.484% 46.302% with 94.135% 44.776% / 95.901% 45.364%, curve to 98.039% 46.63% with 97.669% 46.411% / 97.854% 46.52%, curve to 99.998% 50.072% with 99.255% 47.349% / 100% 48.658%, curve to 98.029% 53.508% with 99.996% 51.485% / 99.247% 52.792%, curve to 97.474% 53.834% with 97.844% 53.617% / 97.659% 53.725%, curve to 92.29% 55.545% with 95.887% 54.767% / 94.12% 55.35%, curve to 88.771% 55.918% with 91.117% 55.669% / 89.944% 55.794%, curve to 79.302% 55.653% with 85.617% 56.253% / 82.432% 56.164%, curve to 73.381% 54.686% with 77.328% 55.33% / 75.355% 55.008%, curve to 79.217% 56.075% with 75.326% 55.149% / 77.272% 55.612%, curve to 88.058% 59.478% with 82.303% 56.809% / 85.276% 57.954%, curve to 91.161% 61.179% with 89.092% 60.045% / 90.126% 60.612%, curve to 95.285% 64.755% with 92.775% 62.064% / 94.181% 63.283%, curve to 95.672% 65.27% with 95.414% 64.926% / 95.543% 65.098%, curve to 96.165% 69.2% with 96.52% 66.4% / 96.707% 67.895%, curve to 93.031% 71.621% with 95.622% 70.504% / 94.43% 71.425%, curve to 92.393% 71.71% with 92.818% 71.65% / 92.605% 71.68%, curve to 86.949% 71.306% with 90.57% 71.965% / 88.714% 71.827%, curve to 83.555% 70.305% with 85.818% 70.972% / 84.686% 70.639%, curve to 74.908% 66.436% with 80.513% 69.407% / 77.605% 68.106%, curve to 69.808% 63.276% with 73.208% 65.383% / 71.508% 64.329%, curve to 74.669% 66.793% with 71.428% 64.449% / 73.048% 65.621%, curve to 81.534% 73.321% with 77.238% 68.653% / 79.547% 70.848%, curve to 83.749% 76.08% with 82.272% 74.241% / 83.011% 75.16%, curve to 86.192% 80.961% with 84.902% 77.514% / 85.735% 79.179%, curve to 86.352% 81.585% with 86.245% 81.169% / 86.298% 81.377%, curve to 85.303% 85.405% with 86.703% 82.954% / 86.304% 84.407%, curve to 81.481% 86.442% with 84.303% 86.402% / 82.849% 86.797%, curve to 80.858% 86.28% with 81.273% 86.388% / 81.066% 86.334%, curve to 75.983% 83.824% with 79.076% 85.818% / 77.414% 84.981%, curve to 73.231% 81.6% with 75.065% 83.083% / 74.148% 82.341%, curve to 66.723% 74.717% with 70.764% 79.607% / 68.575% 77.292%, curve to 63.22% 69.846% with 65.555% 73.093% / 64.387% 71.469%, curve to 66.364% 74.955% with 64.268% 71.549% / 65.316% 73.252%, curve to 70.209% 83.613% with 68.027% 77.657% / 69.32% 80.568%, curve to 71.2% 87.01% with 70.539% 84.745% / 70.87% 85.878%, curve to 71.588% 92.455% with 71.716% 88.776% / 71.848% 90.633%, curve to 71.497% 93.092% with 71.558% 92.667% / 71.528% 92.88%, curve to 69.067% 96.219% with 71.298% 94.491% / 70.374% 95.681%, curve to 65.139% 95.715% with 67.761% 96.758% / 66.267% 96.567%, curve to 64.625% 95.327% with 64.968% 95.586% / 64.796% 95.457%, curve to 61.061% 91.193% with 63.156% 94.219% / 61.941% 92.809%, curve to 59.369% 88.085% with 60.497% 90.157% / 59.933% 89.121%, curve to 55.991% 79.235% with 57.853% 85.299% / 56.717% 82.322%, curve to 54.619% 73.394% with 55.534% 77.288% / 55.076% 75.341%, curve to 55.569% 79.318% with 54.935% 75.369% / 55.252% 77.343%, curve to 55.807% 88.788% with 56.071% 82.45% / 56.151% 85.635%, curve to 55.423% 92.306% with 55.679% 89.961% / 55.551% 91.133%, curve to 53.698% 97.484% with 55.224% 94.135% / 54.636% 95.901%, curve to 53.37% 98.039% with 53.589% 97.669% / 53.48% 97.854%, curve to 49.928% 99.998% with 52.651% 99.255% / 51.342% 100%, curve to 46.492% 98.029% with 48.515% 99.996% / 47.208% 99.247%, curve to 46.166% 97.474% with 46.383% 97.844% / 46.275% 97.659%, curve to 44.455% 92.29% with 45.233% 95.887% / 44.65% 94.12%, curve to 44.082% 88.771% with 44.331% 91.117% / 44.206% 89.944%, curve to 44.347% 79.302% with 43.747% 85.617% / 43.836% 82.432%, curve to 45.314% 73.381% with 44.67% 77.328% / 44.992% 75.355%, curve to 43.925% 79.217% with 44.851% 75.326% / 44.388% 77.272%, curve to 40.522% 88.058% with 43.191% 82.303% / 42.046% 85.276%, curve to 38.821% 91.161% with 39.955% 89.092% / 39.388% 90.126%, curve to 35.245% 95.285% with 37.936% 92.775% / 36.717% 94.181%, curve to 34.73% 95.672% with 35.074% 95.414% / 34.902% 95.543%, curve to 30.8% 96.165% with 33.6% 96.52% / 32.105% 96.707%, curve to 28.379% 93.031% with 29.496% 95.622% / 28.575% 94.43%, curve to 28.29% 92.393% with 28.35% 92.818% / 28.32% 92.605%, curve to 28.694% 86.949% with 28.035% 90.57% / 28.173% 88.714%, curve to 29.695% 83.555% with 29.028% 85.818% / 29.361% 84.686%, curve to 33.564% 74.908% with 30.593% 80.513% / 31.894% 77.605%, curve to 36.724% 69.808% with 34.617% 73.208% / 35.671% 71.508%, curve to 33.207% 74.669% with 35.551% 71.428% / 34.379% 73.048%, curve to 26.679% 81.534% with 31.347% 77.238% / 29.152% 79.547%, curve to 23.92% 83.749% with 25.759% 82.272% / 24.84% 83.011%, curve to 19.039% 86.192% with 22.486% 84.902% / 20.821% 85.735%, curve to 18.415% 86.352% with 18.831% 86.245% / 18.623% 86.298%, curve to 14.595% 85.303% with 17.046% 86.703% / 15.593% 86.304%, curve to 13.558% 81.481% with 13.598% 84.303% / 13.203% 82.849%, curve to 13.72% 80.858% with 13.612% 81.273% / 13.666% 81.066%, curve to 16.176% 75.983% with 14.182% 79.076% / 15.019% 77.414%, curve to 18.4% 73.231% with 16.917% 75.065% / 17.659% 74.148%, curve to 25.283% 66.723% with 20.393% 70.764% / 22.708% 68.575%, curve to 30.154% 63.22% with 26.907% 65.555% / 28.531% 64.387%, curve to 25.045% 66.364% with 28.451% 64.268% / 26.748% 65.316%, curve to 16.387% 70.209% with 22.343% 68.027% / 19.432% 69.32%, curve to 12.99% 71.2% with 15.255% 70.539% / 14.122% 70.87%, curve to 7.545% 71.588% with 11.224% 71.716% / 9.367% 71.848%, curve to 6.908% 71.497% with 7.333% 71.558% / 7.12% 71.528%, curve to 3.781% 69.067% with 5.509% 71.298% / 4.319% 70.374%, curve to 4.285% 65.139% with 3.242% 67.761% / 3.433% 66.267%, curve to 4.673% 64.625% with 4.414% 64.968% / 4.543% 64.796%, curve to 8.807% 61.061% with 5.781% 63.156% / 7.191% 61.941%, curve to 11.915% 59.369% with 9.843% 60.497% / 10.879% 59.933%, curve to 20.765% 55.991% with 14.701% 57.853% / 17.678% 56.717%, curve to 26.606% 54.619% with 22.712% 55.534% / 24.659% 55.076%, curve to 20.682% 55.569% with 24.631% 54.935% / 22.657% 55.252%, curve to 11.212% 55.807% with 17.55% 56.071% / 14.365% 56.151%, curve to 7.694% 55.423% with 10.039% 55.679% / 8.867% 55.551%, curve to 2.516% 53.698% with 5.865% 55.224% / 4.099% 54.636%, curve to 1.961% 53.37% with 2.331% 53.589% / 2.146% 53.48%, curve to 0.002% 49.928% with 0.745% 52.651% / 0% 51.342%, curve to 1.971% 46.492% with 0.004% 48.515% / 0.753% 47.208%, curve to 2.526% 46.166% with 2.156% 46.383% / 2.341% 46.275%, curve to 7.71% 44.455% with 4.113% 45.233% / 5.88% 44.65%, curve to 11.229% 44.082% with 8.883% 44.331% / 10.056% 44.206%, curve to 20.698% 44.347% with 14.383% 43.747% / 17.568% 43.836%, curve to 26.619% 45.314% with 22.672% 44.67% / 24.645% 44.992%, curve to 20.783% 43.925% with 24.674% 44.851% / 22.728% 44.388%, curve to 11.942% 40.522% with 17.697% 43.191% / 14.724% 42.046%, curve to 8.839% 38.821% with 10.908% 39.955% / 9.874% 39.388%, curve to 4.715% 35.245% with 7.225% 37.936% / 5.819% 36.717%, curve to 4.328% 34.73% with 4.586% 35.074% / 4.457% 34.902%, curve to 3.835% 30.8% with 3.48% 33.6% / 3.293% 32.105%, curve to 6.969% 28.379% with 4.378% 29.496% / 5.57% 28.575%, curve to 7.607% 28.29% with 7.182% 28.35% / 7.395% 28.32%, curve to 13.051% 28.694% with 9.43% 28.035% / 11.286% 28.173%, curve to 16.445% 29.695% with 14.182% 29.028% / 15.314% 29.361%, curve to 25.092% 33.564% with 19.487% 30.593% / 22.395% 31.894%, curve to 30.192% 36.724% with 26.792% 34.617% / 28.492% 35.671%, curve to 25.331% 33.207% with 28.572% 35.551% / 26.952% 34.379%, curve to 18.466% 26.679% with 22.762% 31.347% / 20.453% 29.152%, curve to 16.251% 23.92% with 17.728% 25.759% / 16.989% 24.84%, curve to 13.808% 19.039% with 15.098% 22.486% / 14.265% 20.821%, curve to 13.648% 18.415% with 13.755% 18.831% / 13.702% 18.623%, curve to 14.697% 14.595% with 13.297% 17.046% / 13.696% 15.593%, curve to 18.519% 13.558% with 15.697% 13.598% / 17.151% 13.203%, curve to 19.142% 13.72% with 18.727% 13.612% / 18.934% 13.666%, curve to 24.017% 16.176% with 20.924% 14.182% / 22.586% 15.019%, curve to 26.769% 18.4% with 24.935% 16.917% / 25.852% 17.659%, curve to 33.277% 25.283% with 29.236% 20.393% / 31.425% 22.708%, curve to 36.78% 30.154% with 34.445% 26.907% / 35.613% 28.531%, curve to 33.636% 25.045% with 35.732% 28.451% / 34.684% 26.748%, curve to 29.791% 16.387% with 31.973% 22.343% / 30.68% 19.432%, curve to 28.8% 12.99% with 29.461% 15.255% / 29.13% 14.122%, curve to 28.412% 7.545% with 28.284% 11.224% / 28.152% 9.367%, curve to 28.503% 6.908% with 28.442% 7.333% / 28.472% 7.12%, curve to 30.933% 3.781% with 28.702% 5.509% / 29.626% 4.319%, curve to 34.861% 4.285% with 32.239% 3.242% / 33.733% 3.433%, curve to 35.375% 4.673% with 35.032% 4.414% / 35.204% 4.543%, curve to 38.939% 8.807% with 36.844% 5.781% / 38.059% 7.191%, curve to 40.631% 11.915% with 39.503% 9.843% / 40.067% 10.879%, curve to 44.009% 20.765% with 42.147% 14.701% / 43.283% 17.678%, curve to 45.381% 26.606% with 44.466% 22.712% / 44.924% 24.659%, curve to 44.431% 20.682% with 45.065% 24.631% / 44.748% 22.657%, curve to 44.193% 11.212% with 43.929% 17.55% / 43.849% 14.365%, curve to 44.577% 7.694% with 44.321% 10.039% / 44.449% 8.867%, curve to 46.302% 2.516% with 44.776% 5.865% / 45.364% 4.099%, curve to 46.63% 1.961% with 46.411% 2.331% / 46.52% 2.146%, curve to 50.072% 0.002% with 47.349% 0.745% / 48.658% 0%, curve to 53.508% 1.971% with 51.485% 0.004% / 52.792% 0.753%, curve to 53.834% 2.526% with 53.617% 2.156% / 53.725% 2.341%, curve to 55.545% 7.71% with 54.767% 4.113% / 55.35% 5.88%, curve to 55.918% 11.229% with 55.669% 8.883% / 55.794% 10.056%, curve to 55.653% 20.698% with 56.253% 14.383% / 56.164% 17.568%, curve to 54.686% 26.619% with 55.33% 22.672% / 55.008% 24.645%, curve to 56.075% 20.783% with 55.149% 24.674% / 55.612% 22.728%, curve to 59.478% 11.942% with 56.809% 17.697% / 57.954% 14.724%, curve to 61.179% 8.839% with 60.045% 10.908% / 60.612% 9.874%, curve to 64.755% 4.715% with 62.064% 7.225% / 63.283% 5.819%, curve to 65.27% 4.328% with 64.926% 4.586% / 65.098% 4.457%, curve to 69.2% 3.835% with 66.4% 3.48% / 67.895% 3.293%, curve to 71.621% 6.969% with 70.504% 4.378% / 71.425% 5.57%, curve to 71.71% 7.607% with 71.65% 7.182% / 71.68% 7.395%, curve to 71.306% 13.051% with 71.965% 9.43% / 71.827% 11.286%, curve to 70.305% 16.445% with 70.972% 14.182% / 70.639% 15.314%, curve to 66.436% 25.092% with 69.407% 19.487% / 68.106% 22.395%, curve to 63.276% 30.192% with 65.383% 26.792% / 64.329% 28.492%, curve to 66.793% 25.331% with 64.449% 28.572% / 65.621% 26.952%, curve to 73.321% 18.466% with 68.653% 22.762% / 70.848% 20.453%, curve to 76.08% 16.251% with 74.241% 17.728% / 75.16% 16.989%, curve to 80.961% 13.808% with 77.514% 15.098% / 79.179% 14.265%, curve to 81.585% 13.648% with 81.169% 13.755% / 81.377% 13.702%, curve to 85.405% 14.697% with 82.954% 13.297% / 84.407% 13.696%, curve to 86.442% 18.519% with 86.402% 15.697% / 86.797% 17.151%, curve to 86.28% 19.142% with 86.388% 18.727% / 86.334% 18.934%, curve to 83.824% 24.017% with 85.818% 20.924% / 84.981% 22.586%, curve to 81.6% 26.769% with 83.083% 24.935% / 82.341% 25.852%, curve to 74.717% 33.277% with 79.607% 29.236% / 77.292% 31.425%, curve to 69.846% 36.78% with 73.093% 34.445% / 71.469% 35.613%, curve to 74.955% 33.636% with 71.549% 35.732% / 73.252% 34.684%, curve to 83.613% 29.791% with 77.657% 31.973% / 80.568% 30.68%, curve to 87.01% 28.8% with 84.745% 29.461% / 85.878% 29.13%, curve to 92.455% 28.412% with 88.776% 28.284% / 90.633% 28.152%, curve to 93.092% 28.503% with 92.667% 28.442% / 92.88% 28.472%, curve to 96.219% 30.933% with 94.491% 28.702% / 95.681% 29.626%, curve to 95.715% 34.861% with 96.758% 32.239% / 96.567% 33.733%, curve to 95.327% 35.375% with 95.586% 35.032% / 95.457% 35.204%, curve to 91.193% 38.939% with 94.219% 36.844% / 92.809% 38.059%, curve to 88.085% 40.631% with 90.157% 39.503% / 89.121% 40.067%, curve to 79.235% 44.009% with 85.299% 42.147% / 82.322% 43.283%, curve to 73.394% 45.381% with 77.288% 44.466% / 75.341% 44.924%, close)",
	"4-leaf-clover": "shape(from 50% 9.813%, curve to 51.448% 8.7% with 50.483% 9.442% / 50.965% 9.071%, curve to 88.866% 11.134% with 62.763% 0% / 78.774% 1.042%, curve to 91.3% 48.552% with 98.958% 21.226% / 100% 37.237%, curve to 90.187% 50% with 90.929% 49.035% / 90.558% 49.517%, curve to 91.3% 51.448% with 90.558% 50.483% / 90.929% 50.965%, curve to 88.866% 88.866% with 100% 62.763% / 98.958% 78.774%, curve to 51.448% 91.3% with 78.774% 98.958% / 62.763% 100%, curve to 50% 90.187% with 50.965% 90.929% / 50.483% 90.558%, curve to 48.552% 91.3% with 49.517% 90.558% / 49.035% 90.929%, curve to 11.134% 88.866% with 37.237% 100% / 21.226% 98.958%, curve to 8.7% 51.448% with 1.042% 78.774% / 0% 62.763%, curve to 9.813% 50% with 9.071% 50.965% / 9.442% 50.483%, curve to 8.7% 48.552% with 9.442% 49.517% / 9.071% 49.035%, curve to 11.134% 11.134% with 0% 37.237% / 1.042% 21.226%, curve to 48.552% 8.7% with 21.226% 1.042% / 37.237% 0%, curve to 50% 9.813% with 49.035% 9.071% / 49.517% 9.442%, close)",
	"8-leaf-clover": "shape(from 50% 7.129%, curve to 52.179% 5.972% with 50.726% 6.743% / 51.453% 6.358%, curve to 79.939% 18.223% with 63.216% 0.111% / 76.83% 6.119%, curve to 80.314% 19.686% with 80.064% 18.711% / 80.189% 19.198%, curve to 82.673% 20.408% with 81.101% 19.927% / 81.887% 20.167%, curve to 93.64% 48.7% with 94.622% 24.069% / 100% 37.943%, curve to 92.871% 50% with 93.383% 49.133% / 93.127% 49.567%, curve to 94.028% 52.179% with 93.257% 50.726% / 93.642% 51.453%, curve to 81.777% 79.939% with 99.889% 63.216% / 93.881% 76.83%, curve to 80.314% 80.314% with 81.289% 80.064% / 80.802% 80.189%, curve to 79.592% 82.673% with 80.073% 81.101% / 79.833% 81.887%, curve to 51.3% 93.64% with 75.931% 94.622% / 62.057% 100%, curve to 50% 92.871% with 50.867% 93.383% / 50.433% 93.127%, curve to 47.821% 94.028% with 49.274% 93.257% / 48.547% 93.642%, curve to 20.061% 81.777% with 36.784% 99.889% / 23.17% 93.881%, curve to 19.686% 80.314% with 19.936% 81.289% / 19.811% 80.802%, curve to 17.327% 79.592% with 18.899% 80.073% / 18.113% 79.833%, curve to 6.36% 51.3% with 5.378% 75.931% / 0% 62.057%, curve to 7.129% 50% with 6.617% 50.867% / 6.873% 50.433%, curve to 5.972% 47.821% with 6.743% 49.274% / 6.358% 48.547%, curve to 18.223% 20.061% with 0.111% 36.784% / 6.119% 23.17%, curve to 19.686% 19.686% with 18.711% 19.936% / 19.198% 19.811%, curve to 20.408% 17.327% with 19.927% 18.899% / 20.167% 18.113%, curve to 48.7% 6.36% with 24.069% 5.378% / 37.943% 0%, curve to 50% 7.129% with 49.133% 6.617% / 49.567% 6.873%, close)",
	burst: "shape(from 50.001% 0.051%, curve to 50.524% 0.357% with 50.205% 0.051% / 50.41% 0.153%, curve to 58.885% 15.262% with 53.311% 5.326% / 56.098% 10.294%, curve to 59.715% 15.483% with 59.05% 15.556% / 59.426% 15.656%, curve to 74.343% 6.742% with 64.591% 12.569% / 69.467% 9.656%, curve to 75.25% 7.264% with 74.745% 6.501% / 75.255% 6.795%, curve to 75.038% 24.352% with 75.179% 12.96% / 75.109% 18.656%, curve to 75.646% 24.958% with 75.034% 24.689% / 75.309% 24.963%, curve to 92.685% 24.702% with 81.326% 24.873% / 87.006% 24.787%, curve to 93.209% 25.607% with 93.154% 24.695% / 93.449% 25.204%, curve to 84.482% 40.3% with 90.3% 30.505% / 87.391% 35.403%, curve to 84.706% 41.129% with 84.31% 40.59% / 84.411% 40.965%, curve to 99.59% 49.427% with 89.667% 43.895% / 94.629% 46.661%, curve to 99.591% 50.473% with 99.999% 49.655% / 100% 50.244%, curve to 84.687% 58.834% with 94.623% 53.26% / 89.655% 56.047%, curve to 84.466% 59.664% with 84.393% 58.999% / 84.293% 59.374%, curve to 93.207% 74.292% with 87.379% 64.54% / 90.293% 69.416%, curve to 92.685% 75.198% with 93.447% 74.694% / 93.154% 75.204%, curve to 75.597% 74.987% with 86.989% 75.128% / 81.293% 75.058%, curve to 74.991% 75.595% with 75.26% 74.983% / 74.986% 75.258%, curve to 75.247% 92.634% with 75.076% 81.275% / 75.161% 86.955%, curve to 74.342% 93.158% with 75.254% 93.103% / 74.745% 93.398%, curve to 59.649% 84.431% with 69.444% 90.249% / 64.546% 87.34%, curve to 58.819% 84.655% with 59.359% 84.259% / 58.984% 84.36%, curve to 50.522% 99.539% with 56.053% 89.616% / 53.288% 94.577%, curve to 49.476% 99.54% with 50.294% 99.948% / 49.705% 99.949%, curve to 41.115% 84.636% with 46.689% 94.572% / 43.902% 89.604%, curve to 40.285% 84.414% with 40.95% 84.341% / 40.574% 84.241%, curve to 25.657% 93.156% with 35.409% 87.328% / 30.533% 90.242%, curve to 24.75% 92.634% with 25.255% 93.396% / 24.745% 93.103%, curve to 24.962% 75.546% with 24.821% 86.938% / 24.891% 81.242%, curve to 24.354% 74.939% with 24.966% 75.209% / 24.691% 74.934%, curve to 7.315% 75.196% with 18.674% 75.025% / 12.994% 75.11%, curve to 6.791% 74.291% with 6.846% 75.203% / 6.551% 74.693%, curve to 15.518% 59.597% with 9.7% 69.393% / 12.609% 64.495%, curve to 15.294% 58.768% with 15.69% 59.307% / 15.589% 58.932%, curve to 0.41% 50.47% with 10.333% 56.002% / 5.371% 53.236%, curve to 0.409% 49.425% with 0.001% 50.242% / 0% 49.654%, curve to 15.313% 41.064% with 5.377% 46.638% / 10.345% 43.851%, curve to 15.534% 40.234% with 15.607% 40.899% / 15.707% 40.523%, curve to 6.793% 25.606% with 12.621% 35.358% / 9.707% 30.482%, curve to 7.315% 24.699% with 6.553% 25.203% / 6.846% 24.693%, curve to 24.403% 24.911% with 13.011% 24.77% / 18.707% 24.84%, curve to 25.009% 24.302% with 24.74% 24.915% / 25.014% 24.64%, curve to 24.753% 7.263% with 24.924% 18.623% / 24.839% 12.943%, curve to 25.658% 6.739% with 24.746% 6.795% / 25.255% 6.5%, curve to 40.351% 15.467% with 30.556% 9.648% / 35.454% 12.557%, curve to 41.181% 15.243% with 40.641% 15.639% / 41.016% 15.538%, curve to 49.478% 0.359% with 43.947% 10.282% / 46.712% 5.32%, curve to 50.001% 0.051% with 49.592% 0.154% / 49.797% 0.052%, close)",
	flower: "shape(from 36.975% 18.639%, curve to 39.612% 10.728% with 37.854% 16.002% / 38.733% 13.365%, curve to 46.544% 1.034% with 40.897% 6.874% / 43.312% 3.496%, curve to 49.596% 0.002% with 47.421% 0.365% / 48.493% 0.003%, curve to 50.308% 0.001% with 49.833% 0.002% / 50.071% 0.001%, curve to 53.363% 1.027% with 51.411% 0% / 52.484% 0.36%, curve to 60.313% 10.708% with 56.599% 3.483% / 59.021% 6.857%, curve to 62.965% 18.615% with 61.197% 13.344% / 62.081% 15.979%, curve to 70.424% 14.885% with 65.451% 17.371% / 67.938% 16.128%, curve to 82.18% 12.932% with 74.058% 13.068% / 78.154% 12.388%, curve to 85.068% 14.36% with 83.273% 13.079% / 84.288% 13.581%, curve to 85.573% 14.863% with 85.236% 14.528% / 85.405% 14.696%, curve to 87.007% 17.749% with 86.353% 15.643% / 86.857% 16.656%, curve to 85.076% 29.509% with 87.559% 21.774% / 86.886% 25.872%, curve to 81.361% 36.975% with 83.837% 31.998% / 82.599% 34.486%, curve to 89.272% 39.612% with 83.998% 37.854% / 86.635% 38.733%, curve to 98.966% 46.544% with 93.126% 40.897% / 96.504% 43.312%, curve to 99.998% 49.596% with 99.635% 47.421% / 99.997% 48.493%, curve to 99.999% 50.308% with 99.998% 49.833% / 99.999% 50.071%, curve to 98.973% 53.363% with 100% 51.411% / 99.64% 52.484%, curve to 89.292% 60.313% with 96.517% 56.599% / 93.143% 59.021%, curve to 81.385% 62.965% with 86.656% 61.197% / 84.021% 62.081%, curve to 85.115% 70.424% with 82.629% 65.451% / 83.872% 67.938%, curve to 87.068% 82.18% with 86.932% 74.058% / 87.612% 78.154%, curve to 85.64% 85.068% with 86.921% 83.273% / 86.419% 84.288%, curve to 85.137% 85.573% with 85.472% 85.236% / 85.304% 85.405%, curve to 82.251% 87.007% with 84.357% 86.353% / 83.344% 86.857%, curve to 70.491% 85.076% with 78.226% 87.559% / 74.128% 86.886%, curve to 63.025% 81.361% with 68.002% 83.837% / 65.514% 82.599%, curve to 60.388% 89.272% with 62.146% 83.998% / 61.267% 86.635%, curve to 53.456% 98.966% with 59.103% 93.126% / 56.688% 96.504%, curve to 50.404% 99.998% with 52.579% 99.635% / 51.507% 99.997%, curve to 49.692% 99.999% with 50.167% 99.998% / 49.929% 99.999%, curve to 46.637% 98.973% with 48.589% 100% / 47.516% 99.64%, curve to 39.687% 89.292% with 43.401% 96.517% / 40.979% 93.143%, curve to 37.035% 81.385% with 38.803% 86.656% / 37.919% 84.021%, curve to 29.576% 85.115% with 34.549% 82.629% / 32.062% 83.872%, curve to 17.82% 87.068% with 25.942% 86.932% / 21.846% 87.612%, curve to 14.932% 85.64% with 16.727% 86.921% / 15.712% 86.419%, curve to 14.427% 85.137% with 14.764% 85.472% / 14.595% 85.304%, curve to 12.993% 82.251% with 13.647% 84.357% / 13.143% 83.344%, curve to 14.924% 70.491% with 12.441% 78.226% / 13.114% 74.128%, curve to 18.639% 63.025% with 16.163% 68.002% / 17.401% 65.514%, curve to 10.728% 60.388% with 16.002% 62.146% / 13.365% 61.267%, curve to 1.034% 53.456% with 6.874% 59.103% / 3.496% 56.688%, curve to 0.002% 50.404% with 0.365% 52.579% / 0.003% 51.507%, curve to 0.001% 49.692% with 0.002% 50.167% / 0.001% 49.929%, curve to 1.027% 46.637% with 0% 48.589% / 0.36% 47.516%, curve to 10.708% 39.687% with 3.483% 43.401% / 6.857% 40.979%, curve to 18.615% 37.035% with 13.344% 38.803% / 15.979% 37.919%, curve to 14.885% 29.576% with 17.371% 34.549% / 16.128% 32.062%, curve to 12.932% 17.82% with 13.068% 25.942% / 12.388% 21.846%, curve to 14.36% 14.932% with 13.079% 16.727% / 13.581% 15.712%, curve to 14.863% 14.427% with 14.528% 14.764% / 14.696% 14.595%, curve to 17.749% 12.993% with 15.643% 13.647% / 16.656% 13.143%, curve to 29.509% 14.924% with 21.774% 12.441% / 25.872% 13.114%, curve to 36.975% 18.639% with 31.998% 16.163% / 34.486% 17.401%, close)",
	puffy: "shape(from 50% 17.03%, curve to 51.736% 14.368% with 50.579% 16.143% / 51.157% 15.255%, curve to 60.752% 10.357% with 53.398% 11.819% / 56.939% 10.244%, curve to 69.494% 14.678% with 64.526% 10.469% / 67.9% 12.137%, curve to 70.244% 15.874% with 69.744% 15.077% / 69.994% 15.476%, curve to 71.823% 20.314% with 71.121% 17.273% / 71.656% 18.777%, curve to 72.068% 22.562% with 71.905% 21.064% / 71.986% 21.813%, curve to 86.852% 20.687% with 74.65% 18.172% / 82.45% 17.182%, curve to 87.156% 20.929% with 86.954% 20.768% / 87.055% 20.848%, curve to 91.654% 28.445% with 89.746% 22.991% / 91.329% 25.637%, curve to 91.729% 29.1% with 91.679% 28.663% / 91.704% 28.882%, curve to 87.873% 38.641% with 92.125% 32.529% / 90.746% 35.941%, curve to 88.484% 38.626% with 88.077% 38.636% / 88.28% 38.631%, curve to 96.686% 41.723% with 91.754% 38.544% / 94.851% 39.713%, curve to 100% 49.738% with 98.846% 44.089% / 100% 46.881%, curve to 100% 50.262% with 100% 49.913% / 100% 50.087%, curve to 96.686% 58.277% with 100% 53.119% / 98.846% 55.911%, curve to 88.484% 61.374% with 94.851% 60.287% / 91.754% 61.456%, curve to 87.873% 61.359% with 88.28% 61.369% / 88.077% 61.364%, curve to 91.729% 70.9% with 90.746% 64.059% / 92.125% 67.471%, curve to 91.654% 71.555% with 91.704% 71.118% / 91.679% 71.337%, curve to 87.156% 79.071% with 91.329% 74.363% / 89.746% 77.009%, curve to 86.852% 79.313% with 87.055% 79.152% / 86.954% 79.232%, curve to 72.068% 77.438% with 82.45% 82.818% / 74.65% 81.828%, curve to 71.823% 79.686% with 71.986% 78.187% / 71.905% 78.936%, curve to 70.244% 84.126% with 71.656% 81.223% / 71.121% 82.727%, curve to 69.494% 85.322% with 69.994% 84.524% / 69.744% 84.923%, curve to 60.752% 89.643% with 67.9% 87.863% / 64.526% 89.531%, curve to 51.736% 85.632% with 56.939% 89.756% / 53.398% 88.181%, curve to 50% 82.97% with 51.157% 84.745% / 50.579% 83.857%, curve to 48.264% 85.632% with 49.421% 83.857% / 48.843% 84.745%, curve to 39.248% 89.643% with 46.602% 88.181% / 43.061% 89.756%, curve to 30.506% 85.322% with 35.474% 89.531% / 32.1% 87.863%, curve to 29.756% 84.126% with 30.256% 84.923% / 30.006% 84.524%, curve to 28.177% 79.686% with 28.879% 82.727% / 28.344% 81.223%, curve to 27.932% 77.438% with 28.095% 78.936% / 28.014% 78.187%, curve to 13.148% 79.313% with 25.35% 81.828% / 17.55% 82.818%, curve to 12.844% 79.071% with 13.046% 79.232% / 12.945% 79.152%, curve to 8.346% 71.555% with 10.254% 77.009% / 8.671% 74.363%, curve to 8.271% 70.9% with 8.321% 71.337% / 8.296% 71.118%, curve to 12.127% 61.359% with 7.875% 67.471% / 9.254% 64.059%, curve to 11.516% 61.374% with 11.923% 61.364% / 11.72% 61.369%, curve to 3.314% 58.277% with 8.246% 61.456% / 5.149% 60.287%, curve to 0% 50.262% with 1.154% 55.911% / 0% 53.119%, curve to 0% 49.738% with 0% 50.087% / 0% 49.913%, curve to 3.314% 41.723% with 0% 46.881% / 1.154% 44.089%, curve to 11.516% 38.626% with 5.149% 39.713% / 8.246% 38.544%, curve to 12.127% 38.641% with 11.72% 38.631% / 11.923% 38.636%, curve to 8.271% 29.1% with 9.254% 35.941% / 7.875% 32.529%, curve to 8.346% 28.445% with 8.296% 28.882% / 8.321% 28.663%, curve to 12.844% 20.929% with 8.671% 25.637% / 10.254% 22.991%, curve to 13.148% 20.687% with 12.945% 20.848% / 13.046% 20.768%, curve to 27.932% 22.562% with 17.55% 17.182% / 25.35% 18.172%, curve to 28.177% 20.314% with 28.014% 21.813% / 28.095% 21.064%, curve to 29.756% 15.874% with 28.344% 18.777% / 28.879% 17.273%, curve to 30.506% 14.678% with 30.006% 15.476% / 30.256% 15.077%, curve to 39.248% 10.357% with 32.1% 12.137% / 35.474% 10.469%, curve to 48.264% 14.368% with 43.061% 10.244% / 46.602% 11.819%, curve to 50% 17.03% with 48.843% 15.255% / 49.421% 16.143%, close)",
	"puffy-diamond": "shape(from 77.895% 22.105%, curve to 81.803% 35.689% with 81.256% 25.466% / 83.005% 30.44%, curve to 81.8% 35.7% with 81.802% 35.693% / 81.801% 35.696%, curve to 83.356% 35.486% with 82.319% 35.629% / 82.838% 35.557%, curve to 100% 50% with 92.157% 34.277% / 100% 41.116%, curve to 83.356% 64.514% with 100% 58.884% / 92.157% 65.723%, curve to 81.8% 64.3% with 82.838% 64.443% / 82.319% 64.371%, curve to 81.803% 64.311% with 81.801% 64.304% / 81.802% 64.307%, curve to 64.311% 81.803% with 84.207% 74.808% / 74.808% 84.207%, curve to 64.3% 81.8% with 64.307% 81.802% / 64.304% 81.801%, curve to 64.514% 83.356% with 64.371% 82.319% / 64.443% 82.838%, curve to 50% 100% with 65.723% 92.157% / 58.884% 100%, curve to 35.486% 83.356% with 41.116% 100% / 34.277% 92.157%, curve to 35.7% 81.8% with 35.557% 82.838% / 35.629% 82.319%, curve to 35.689% 81.803% with 35.696% 81.801% / 35.693% 81.802%, curve to 18.197% 64.311% with 25.192% 84.207% / 15.793% 74.808%, curve to 18.2% 64.3% with 18.198% 64.307% / 18.199% 64.304%, curve to 16.644% 64.514% with 17.681% 64.371% / 17.162% 64.443%, curve to 0% 50% with 7.843% 65.723% / 0% 58.884%, curve to 16.644% 35.486% with 0% 41.116% / 7.843% 34.277%, curve to 18.2% 35.7% with 17.162% 35.557% / 17.681% 35.629%, curve to 18.197% 35.689% with 18.199% 35.696% / 18.198% 35.693%, curve to 35.689% 18.197% with 15.793% 25.192% / 25.192% 15.793%, curve to 35.7% 18.2% with 35.693% 18.198% / 35.696% 18.199%, curve to 35.486% 16.644% with 35.629% 17.681% / 35.557% 17.162%, curve to 50% 0% with 34.277% 7.843% / 41.116% 0%, curve to 64.514% 16.644% with 58.884% 0% / 65.723% 7.843%, curve to 64.3% 18.2% with 64.443% 17.162% / 64.371% 17.681%, curve to 64.311% 18.197% with 64.304% 18.199% / 64.307% 18.198%, curve to 77.895% 22.105% with 69.56% 16.995% / 74.534% 18.744%, close)",
	"ghost-ish": "shape(from 50% 0%, curve to 97.663% 47.663% with 76.324% 0% / 97.663% 21.339%, curve to 97.663% 76.005% with 97.663% 57.11% / 97.663% 66.558%, curve to 69.047% 92.916% with 97.663% 90.692% / 81.913% 100%, curve to 62.475% 89.298% with 66.856% 91.71% / 64.665% 90.504%, curve to 51.07% 86.366% with 58.981% 87.374% / 55.058% 86.366%, curve to 48.93% 86.366% with 50.357% 86.366% / 49.643% 86.366%, curve to 37.525% 89.298% with 44.942% 86.366% / 41.019% 87.374%, curve to 30.953% 92.916% with 35.335% 90.504% / 33.144% 91.71%, curve to 2.337% 76.005% with 18.087% 100% / 2.337% 90.692%, curve to 2.337% 47.663% with 2.337% 66.558% / 2.337% 57.11%, curve to 50% 0% with 2.337% 21.339% / 23.676% 0%, close)",
	"pixel-circle": "shape(from 50% 0%, curve to 70.4% 0% with 56.8% 0% / 63.6% 0%, curve to 70.4% 6.5% with 70.4% 2.167% / 70.4% 4.333%, curve to 84.3% 6.5% with 75.033% 6.5% / 79.667% 6.5%, curve to 84.3% 14.8% with 84.3% 9.267% / 84.3% 12.033%, curve to 92.6% 14.8% with 87.067% 14.8% / 89.833% 14.8%, curve to 92.6% 29.6% with 92.6% 19.733% / 92.6% 24.667%, curve to 100% 29.6% with 95.067% 29.6% / 97.533% 29.6%, curve to 100% 70.4% with 100% 43.2% / 100% 56.8%, curve to 92.6% 70.4% with 97.533% 70.4% / 95.067% 70.4%, curve to 92.6% 85.2% with 92.6% 75.333% / 92.6% 80.267%, curve to 84.3% 85.2% with 89.833% 85.2% / 87.067% 85.2%, curve to 84.3% 93.5% with 84.3% 87.967% / 84.3% 90.733%, curve to 70.4% 93.5% with 79.667% 93.5% / 75.033% 93.5%, curve to 70.4% 100% with 70.4% 95.667% / 70.4% 97.833%, curve to 50% 100% with 63.6% 100% / 56.8% 100%, curve to 29.6% 100% with 43.2% 100% / 36.4% 100%, curve to 29.6% 93.5% with 29.6% 97.833% / 29.6% 95.667%, curve to 15.7% 93.5% with 24.967% 93.5% / 20.333% 93.5%, curve to 15.7% 85.2% with 15.7% 90.733% / 15.7% 87.967%, curve to 7.4% 85.2% with 12.933% 85.2% / 10.167% 85.2%, curve to 7.4% 70.4% with 7.4% 80.267% / 7.4% 75.333%, curve to 0% 70.4% with 4.933% 70.4% / 2.467% 70.4%, curve to 0% 29.6% with 0% 56.8% / 0% 43.2%, curve to 7.4% 29.6% with 2.467% 29.6% / 4.933% 29.6%, curve to 7.4% 14.8% with 7.4% 24.667% / 7.4% 19.733%, curve to 15.7% 14.8% with 10.167% 14.8% / 12.933% 14.8%, curve to 15.7% 6.5% with 15.7% 12.033% / 15.7% 9.267%, curve to 29.6% 6.5% with 20.333% 6.5% / 24.967% 6.5%, curve to 29.6% 0% with 29.6% 4.333% / 29.6% 2.167%, curve to 50% 0% with 36.4% 0% / 43.2% 0%, close)",
	"pixel-triangle": "shape(from 11.1% 50%, curve to 11.4% 0% with 11.2% 33.333% / 11.3% 16.667%, curve to 28.8% 0% with 17.2% 0% / 23% 0%, curve to 28.8% 8.7% with 28.8% 2.9% / 28.8% 5.8%, curve to 42.2% 8.7% with 33.267% 8.7% / 37.733% 8.7%, curve to 42.2% 17% with 42.2% 11.467% / 42.2% 14.233%, curve to 56.1% 17% with 46.833% 17% / 51.467% 17%, curve to 56.1% 26.5% with 56.1% 20.167% / 56.1% 23.333%, curve to 67.5% 26.5% with 59.9% 26.5% / 63.7% 26.5%, curve to 67.6% 34.4% with 67.533% 29.133% / 67.567% 31.767%, curve to 79% 34.4% with 71.4% 34.4% / 75.2% 34.4%, curve to 79% 43.9% with 79% 37.567% / 79% 40.733%, curve to 88.9% 43.9% with 82.3% 43.9% / 85.6% 43.9%, curve to 88.9% 56.1% with 88.9% 47.967% / 88.9% 52.033%, curve to 79% 56.1% with 85.6% 56.1% / 82.3% 56.1%, curve to 79% 65.6% with 79% 59.267% / 79% 62.433%, curve to 67.6% 65.6% with 75.2% 65.6% / 71.4% 65.6%, curve to 67.5% 73.5% with 67.567% 68.233% / 67.533% 70.867%, curve to 56.1% 73.5% with 63.7% 73.5% / 59.9% 73.5%, curve to 56.1% 83% with 56.1% 76.667% / 56.1% 79.833%, curve to 42.2% 83% with 51.467% 83% / 46.833% 83%, curve to 42.2% 91.3% with 42.2% 85.767% / 42.2% 88.533%, curve to 28.8% 91.3% with 37.733% 91.3% / 33.267% 91.3%, curve to 28.8% 100% with 28.8% 94.2% / 28.8% 97.1%, curve to 11.4% 100% with 23% 100% / 17.2% 100%, curve to 11.1% 50% with 11.3% 83.333% / 11.2% 66.667%, close)",
	bun: "shape(from 79.6% 50%, curve to 80.694% 50.345% with 79.965% 50.115% / 80.329% 50.23%, curve to 89.048% 54.847% with 83.737% 51.306% / 86.572% 52.834%, curve to 98.351% 76.156% with 95.417% 60.024% / 98.884% 67.965%, curve to 98.347% 76.208% with 98.35% 76.173% / 98.349% 76.191%, curve to 72.958% 100% with 97.477% 89.591% / 86.369% 100%, curve to 27.042% 100% with 57.653% 100% / 42.347% 100%, curve to 1.653% 76.208% with 13.631% 100% / 2.523% 89.591%, curve to 1.649% 76.156% with 1.651% 76.191% / 1.65% 76.173%, curve to 10.952% 54.847% with 1.116% 67.965% / 4.583% 60.024%, curve to 19.306% 50.345% with 13.428% 52.834% / 16.263% 51.306%, curve to 20.4% 50% with 19.671% 50.23% / 20.035% 50.115%, curve to 19.306% 49.655% with 20.035% 49.885% / 19.671% 49.77%, curve to 10.952% 45.153% with 16.263% 48.694% / 13.428% 47.166%, curve to 1.649% 23.844% with 4.583% 39.976% / 1.116% 32.035%, curve to 1.653% 23.792% with 1.65% 23.827% / 1.651% 23.809%, curve to 27.042% 0% with 2.523% 10.409% / 13.631% 0%, curve to 72.958% 0% with 42.347% 0% / 57.653% 0%, curve to 98.347% 23.792% with 86.369% 0% / 97.477% 10.409%, curve to 98.351% 23.844% with 98.349% 23.809% / 98.35% 23.827%, curve to 89.048% 45.153% with 98.884% 32.035% / 95.417% 39.976%, curve to 80.694% 49.655% with 86.572% 47.166% / 83.737% 48.694%, curve to 79.6% 50% with 80.329% 49.77% / 79.965% 49.885%, close)",
	heart: "shape(from 50% 28.592%, curve to 50.443% 28.391% with 50.163% 28.592% / 50.326% 28.525%, curve to 61.997% 15.175% with 54.294% 23.986% / 58.146% 19.581%, curve to 93.632% 15.911% with 70.461% 5.494% / 85.628% 5.847%, curve to 93.266% 43.133% with 100% 23.918% / 99.847% 35.301%, curve to 50.159% 94.432% with 78.897% 60.233% / 64.528% 77.332%, curve to 50% 94.506% with 50.12% 94.479% / 50.061% 94.506%, curve to 49.841% 94.432% with 49.939% 94.506% / 49.88% 94.479%, curve to 6.734% 43.133% with 35.472% 77.332% / 21.103% 60.233%, curve to 6.368% 15.911% with 0.153% 35.301% / 0% 23.918%, curve to 38.003% 15.175% with 14.372% 5.847% / 29.539% 5.494%, curve to 49.557% 28.391% with 41.854% 19.581% / 45.706% 23.986%, curve to 50% 28.592% with 49.674% 28.525% / 49.837% 28.592%, close)"
});
Object.freeze(Object.keys(Tn));
function En(e) {
	return typeof e == "string" && Object.hasOwn(Tn, e);
}
var Dn = Object.freeze([
	"soft-burst",
	"9-sided-cookie",
	"pentagon",
	"pill",
	"sunny",
	"4-sided-cookie",
	"oval"
]), On = 48, kn = "[-+]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][-+]?\\d+)?", An = RegExp(`^shape\\(from\\s+(${kn})%\\s+(${kn})%`), jn = RegExp(`curve\\s+to\\s+(${kn})%\\s+(${kn})%\\s+with\\s+(${kn})%\\s+(${kn})%\\s*/\\s*(${kn})%\\s+(${kn})%`, "g");
function Mn(e, t) {
	if (!Number.isFinite(e)) throw Error(`Shape outline sampling produced a non-finite value: ${t}`);
	return e;
}
function Nn(e, t) {
	return [Mn(e[0], `${t}.x`), Mn(e[1], `${t}.y`)];
}
function Pn(e) {
	let t = An.exec(e);
	if (t === null) throw Error(`Shape outline path has an invalid start point: ${e}`);
	let n = Nn([Number(t[1]), Number(t[2])], "start"), r = [], i = n, a = new RegExp(jn.source, "g"), o = a.exec(e);
	for (; o !== null;) {
		let t = Nn([Number(o[3]), Number(o[4])], "controlStart"), n = Nn([Number(o[5]), Number(o[6])], "controlEnd"), s = Nn([Number(o[1]), Number(o[2])], "to");
		r.push({
			from: i,
			controlStart: t,
			controlEnd: n,
			to: s
		}), i = s, o = a.exec(e);
	}
	if (r.length === 0) throw Error(`Shape outline path has no curves: ${e}`);
	return {
		start: n,
		curves: r
	};
}
function Fn(e, t) {
	let n = [];
	for (let r = 0; r <= t; r += 1) {
		let i = r / t, a = 1 - i, o = a ** 3 * e.from[0] + 3 * a * a * i * e.controlStart[0] + 3 * a * i * i * e.controlEnd[0] + i ** 3 * e.to[0], s = a ** 3 * e.from[1] + 3 * a * a * i * e.controlStart[1] + 3 * a * i * i * e.controlEnd[1] + i ** 3 * e.to[1];
		n.push(Nn([o, s], `curve point ${r}`));
	}
	return n;
}
function In(e, t) {
	return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function Ln(e, t) {
	if (e.length < 2) throw Error("Shape outline path needs at least two points");
	let n = [...e, e[0]], r = [0];
	for (let e = 1; e < n.length; e += 1) r.push(Mn(r[e - 1] + In(n[e - 1], n[e]), `path length ${e}`));
	let i = r.at(-1);
	if (!Number.isFinite(i) || i <= 0) throw Error("Shape outline path has no measurable perimeter");
	let a = [], o = 0;
	for (let s = 0; s < t; s += 1) {
		let c = i * s / t;
		for (; o < e.length - 1 && r[o + 1] < c;) o += 1;
		let l = r[o], u = r[o + 1], d = u === l ? 0 : (c - l) / (u - l), f = n[o], p = n[o + 1];
		a.push(Nn([f[0] + (p[0] - f[0]) * d, f[1] + (p[1] - f[1]) * d], `resampled point ${s}`));
	}
	return a;
}
function Rn(e, t) {
	return Math.abs(e[0] - t[0]) < 1e-6 && Math.abs(e[1] - t[1]) < 1e-6;
}
function zn(e, t = 96) {
	let { start: n, curves: r } = Pn(e), i = [n];
	return r.forEach((e) => {
		i.push(...Fn(e, On).slice(1));
	}), Rn(i[0], i.at(-1)) && i.pop(), Object.freeze(Ln(i, t).map((e) => Object.freeze(e)));
}
function Bn(e, t) {
	return Object.freeze(e.map((n, r) => e[(r + t) % e.length]));
}
function Vn(e) {
	let t = Mn(e[0], "formatted point x"), n = Mn(e[1], "formatted point y"), r = (e) => {
		let t = Number(e.toFixed(3)).toString();
		return t.startsWith("-0.") ? `-${t.slice(2)}` : t.startsWith("0.") ? t.slice(1) : t;
	};
	return `${r(t)}% ${r(n)}%`;
}
function Hn(e, t = 96) {
	if (e.length !== t) throw Error(`Shape outline frame must contain ${t} points`);
	return `polygon(${e.map(Vn).join(", ")})`;
}
function Un(e) {
	let t = 0, n = Infinity;
	return e.forEach((e, r) => {
		let [, i] = e;
		i < n && (n = i, t = r);
	}), Bn(e, t);
}
var Wn = /* @__PURE__ */ new Map();
function Gn(e) {
	if (En(e)) return Wn.has(e) || Wn.set(e, Hn(Un(zn(Tn[e])))), Wn.get(e);
}
//#endregion
//#region src/components/value-utils.js
var Kn = /^-?\d+(\.\d+)?$/, qn = /* @__PURE__ */ new Set([
	"auto",
	"contain",
	"fit-content",
	"inherit",
	"initial",
	"max-content",
	"min-content",
	"revert",
	"revert-layer",
	"stretch",
	"unset"
]), Jn = /^[-+]?(?:\d+\.?(?:\d*)?|\.\d+)(?:%|cap|ch|cm|cqb|cqh|cqi|cqw|cqmax|cqmin|dvb|dvh|dvi|dvw|em|ex|ic|in|lh|lvb|lvh|lvi|lvw|mm|pc|pt|px|q|rem|rlh|svb|svh|svi|svw|vb|vh|vi|vmax|vmin|vw)$/i, Yn = /^(?:anchor-size|calc|calc-size|clamp|env|fit-content|max|min|var)\(.+\)$/i;
function Xn(e) {
	if (typeof e == "number") return Number.isFinite(e) ? e : NaN;
	if (typeof e == "string") {
		let t = e.trim();
		return t && Kn.test(t) ? Number(t) : NaN;
	}
	return NaN;
}
function Zn(e, { positive: t = !1, max: n } = {}) {
	let r = Xn(e);
	return !Number.isFinite(r) || (t ? r <= 0 : r < 0) ? !1 : n === void 0 || r <= n;
}
function Qn(e, t) {
	if (typeof e != "string") return !1;
	let n = e.trim();
	return !n || /[;{}]/.test(n) ? !1 : typeof CSS > "u" || typeof CSS.supports != "function" || CSS.supports(t, n);
}
function $n(e, { property: t, positive: n = !1, max: r, allowUndefined: i = !0, allowNegative: a = !1 } = {}) {
	if (e === void 0) return i;
	if (typeof e == "number" || typeof e == "string" && Kn.test(e.trim())) {
		if (a) {
			let t = Xn(e);
			return Number.isFinite(t) && (r === void 0 || t <= r);
		}
		return Zn(e, {
			positive: n,
			max: r
		});
	}
	return typeof e != "string" || !t ? !1 : Qn(e, t);
}
function er(e, { allowNegative: t = !1 } = {}) {
	let n = $n(e, {
		allowNegative: t,
		allowUndefined: !1,
		property: "block-size"
	});
	if (!n || typeof e != "string") return n;
	if (typeof CSS < "u" && typeof CSS.supports == "function") return !0;
	let r = e.trim().toLowerCase();
	return Kn.test(r) ? !0 : qn.has(r) || Jn.test(r) || Yn.test(r);
}
function tr(e, { property: t, positive: n = !1, max: r, fallback: i, allowNegative: a = !1 } = {}) {
	if ($n(e, {
		property: t,
		positive: n,
		max: r,
		allowUndefined: !1,
		allowNegative: a
	})) {
		let t = Xn(e);
		return Number.isFinite(t) ? t === 0 ? "0" : `${t}px` : e.trim();
	}
	return i;
}
function nr(e, { property: t, positive: n = !1, fallback: r } = {}) {
	if ($n(e, {
		property: t,
		positive: n,
		allowUndefined: !1
	})) {
		let t = Xn(e);
		return Number.isFinite(t) ? String(t) : e.trim();
	}
	return r;
}
function rr(e, { allowUndefined: t = !0 } = {}) {
	return e === void 0 ? t : typeof e == "number" || typeof e == "string" && Kn.test(e.trim()) ? Zn(e) : !e || Array.isArray(e) ? !1 : ["start", "end"].every((t) => e[t] === void 0 || Zn(e[t]));
}
function ir(e, t) {
	let n = Xn(e);
	if (Number.isFinite(n)) return {
		start: n,
		end: n
	};
	function r(e) {
		let n = Xn(e);
		return Number.isFinite(n) ? n : t;
	}
	return {
		start: r(e?.start ?? t),
		end: r(e?.end ?? t)
	};
}
function ar(e, { allowUndefined: t = !0 } = {}) {
	return e === void 0 ? t : Zn(e);
}
function or(e, t = 0) {
	return Zn(e) ? Xn(e) : t;
}
function sr(e, { positive: t = !1, fallback: n, allowNegative: r = !1 } = {}) {
	let i = Xn(e);
	return !Number.isFinite(i) || (t ? i <= 0 : !r && i < 0) ? n : i;
}
var cr = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatShape",
	inheritAttrs: !1
}, {
	__name: "MatShape",
	props: {
		name: {
			type: String,
			default: "circle",
			validator: En
		},
		size: {
			type: [Number, String],
			default: 48,
			validator: (e) => $n(e, {
				property: "width",
				positive: !0
			})
		},
		color: {
			type: String,
			default: "primary",
			validator: Kt
		},
		as: {
			type: String,
			default: "div",
			validator: Xt
		},
		morph: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = $("shape", e), { colorStyle: n } = bn(i(() => t.color)), r = j(null), o, s = i(() => tr(t.size, {
			property: "width",
			positive: !0,
			fallback: "48px"
		})), c = i(() => En(t.name) ? t.name : "circle"), l = i(() => ({
			...n.value,
			inlineSize: s.value,
			blockSize: s.value,
			clipPath: Tn[c.value]
		}));
		function u() {
			return globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1;
		}
		function d() {
			o?.cancel(), o = void 0;
		}
		function f(e) {
			let t = globalThis.getComputedStyle?.(e).getPropertyValue("--mat-sys-motion-spring-default-spatial").trim(), n = /^(\d+(?:\.\d+)?)ms\s+(.+)$/.exec(t ?? "");
			return n ? {
				duration: Number(n[1]),
				easing: n[2]
			} : {
				duration: 500,
				easing: "cubic-bezier(.38, 1.21, .22, 1)"
			};
		}
		function p(e, t) {
			let n = r.value, i = Gn(t), a = Gn(e);
			if (!n || !i || !a) {
				d();
				return;
			}
			if (typeof n.animate != "function" || u()) {
				d();
				return;
			}
			let s = a;
			if (o?.playState === "running") {
				let e = globalThis.getComputedStyle?.(n).clipPath;
				e && (s = e);
			}
			d();
			let c = f(n);
			o = n.animate([{ clipPath: s }, { clipPath: i }], {
				duration: c.duration,
				easing: c.easing
			});
		}
		return V(c, (e, n) => {
			!t.morph || n === void 0 || p(n, e);
		}), C(() => {
			d();
		}), (e, n) => (D(), a(F(z(t).as), _({
			ref_key: "root",
			ref: r
		}, e.$attrs, {
			class: "mat-shape",
			style: l.value
		}), {
			default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
			_: 3
		}, 16, ["style"]));
	}
}), [["__scopeId", "data-v-a4bfa041"]]), lr = Symbol("mat-loading-compact");
function ur(e) {
	O(lr, e);
}
function dr() {
	return h(lr, null);
}
//#endregion
//#region src/components/mat-loading/MatLoading.vue
var fr = ["aria-valuenow"], pr = 48, mr = 24, hr = 240, gr = 650, _r = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatLoading",
	inheritAttrs: !1
}, {
	__name: "MatLoading",
	props: {
		containment: {
			type: Boolean,
			default: !1
		},
		size: {
			type: [Number, String],
			default: 48,
			validator: (e) => !(typeof e != "number" && (typeof e != "string" || !/^\s*\d+(\.\d+)?\s*$/.test(e)))
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		progress: {
			type: Number,
			default: void 0,
			validator: (e) => e === void 0 || Number.isFinite(e)
		}
	},
	setup(e) {
		let t = $("loading", e), { colorStyle: n } = bn(i(() => t.color)), r = dr(), a = j(0), o, c = 0, l, u, f = i(() => {
			let e = r?.value;
			if (typeof e == "number" && Number.isFinite(e) && e > 0) return Math.min(e, hr);
			let n = sr(t.size, {
				positive: !0,
				fallback: pr
			});
			return Math.min(Math.max(n, mr), hr);
		}), p = i(() => ({ "--mat-loading-size": `${f.value}px` })), m = i(() => Number.isFinite(t.progress)), h = i(() => m.value ? Math.max(t.progress, 0) : 0), g = i(() => Math.min(h.value, 1)), v = i(() => m.value ? { "--mat-loading-determinate-morph-progress": `${g.value}` } : {}), y = i(() => ({
			...n.value,
			...p.value,
			...v.value
		})), b = i(() => f.value * (38 / 48)), S = i(() => m.value ? g.value >= 1 ? "soft-burst" : "circle" : Dn[a.value]), w = i(() => {
			if (m.value) return { rotate: String(-h.value * 180) + "deg" };
		});
		function E() {
			return u ? u.matches : typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
		}
		function O() {
			o !== void 0 && (globalThis.cancelAnimationFrame?.(o), o = void 0);
		}
		function k() {
			a.value = 0, c = 0, l = void 0;
		}
		function A(e) {
			if (o = void 0, m.value) return;
			l !== void 0 && (c += e - l), l = e;
			let t = Math.floor(c / gr) % Dn.length;
			t !== a.value && (a.value = t), E() || (o = globalThis.requestAnimationFrame(A));
		}
		function M() {
			O(), k(), !(m.value || typeof globalThis.requestAnimationFrame != "function" || E()) && (o = globalThis.requestAnimationFrame(A));
		}
		return V(() => t.progress, () => {
			if (m.value) {
				O(), k();
				return;
			}
			M();
		}), T(() => {
			typeof globalThis.matchMedia == "function" && (u = globalThis.matchMedia("(prefers-reduced-motion: reduce)"), u.addEventListener?.("change", M)), M();
		}), C(() => {
			O(), u?.removeEventListener?.("change", M);
		}), (e, n) => (D(), s("div", _(e.$attrs, {
			class: ["mat-loading", {
				"mat-loading--contained": z(t).containment,
				"mat-loading--determinate": m.value
			}],
			style: y.value,
			role: "progressbar",
			"aria-valuemin": "0",
			"aria-valuemax": "1",
			"aria-valuenow": m.value ? g.value : void 0
		}), [d(cr, {
			class: "mat-loading__active-indicator",
			name: S.value,
			size: b.value,
			color: z(t).color || "primary",
			style: x(w.value),
			"aria-hidden": "true"
		}, null, 8, [
			"name",
			"size",
			"color",
			"style"
		])], 16, fr));
	}
}), [["__scopeId", "data-v-b810f3e1"]]), vr = /*@__PURE__*/ Object.assign({
	name: "MatHover",
	inheritAttrs: !1
}, {
	__name: "MatHover",
	props: {
		disabled: {
			type: Boolean,
			default: !1
		},
		modelValue: {
			type: Boolean,
			default: null
		},
		closeDelay: {
			type: [Number, String],
			default: 0,
			validator: (e) => ar(e, { allowUndefined: !1 })
		},
		openDelay: {
			type: [Number, String],
			default: 0,
			validator: (e) => ar(e, { allowUndefined: !1 })
		},
		target: {
			type: [String, Object],
			default: void 0
		}
	},
	emits: { "update:modelValue": (e) => typeof e == "boolean" },
	setup(e, { emit: t }) {
		let n = $("hover", e), r = t, a = B(), s = f()?.vnode.props ?? {}, c = Object.prototype.hasOwnProperty.call(s, "modelValue") || Object.prototype.hasOwnProperty.call(s, "model-value"), l = j(!1), u = j(null), d = L(null), p = i(() => c ? n.modelValue : u.value), m, h = null;
		function g() {
			m !== void 0 && (window.clearTimeout(m), m = void 0);
		}
		function _(e) {
			l.value = e, !n.disabled && (r("update:modelValue", e), !c && (u.value = e));
		}
		function v(e, t) {
			g();
			let n = or(t, 0);
			if (n === 0) {
				_(e);
				return;
			}
			m = window.setTimeout(() => {
				m = void 0, _(e);
			}, n);
		}
		function y() {
			v(!0, n.openDelay);
		}
		function b() {
			v(!1, n.closeDelay);
		}
		function x(e) {
			return !e || typeof HTMLElement > "u" ? null : e instanceof HTMLElement && e.ownerDocument === document ? e : typeof e == "object" ? "value" in e ? x(e.value) : "$el" in e ? x(e.$el) : null : null;
		}
		function S() {
			if (typeof n.target != "string") return x(n.target);
			try {
				return x(document.querySelector(n.target));
			} catch {
				return null;
			}
		}
		function w() {
			h &&= (h(), null);
		}
		function D() {
			let e = S();
			e !== d.value && (w(), d.value = e, e && (e.addEventListener("mouseenter", y), e.addEventListener("mouseleave", b), h = () => {
				e.removeEventListener("mouseenter", y), e.removeEventListener("mouseleave", b);
			}));
		}
		let O = {
			onMouseenter: y,
			onMouseleave: b
		};
		return V(() => n.disabled, (e, t) => {
			if (t && !e) {
				if (c) {
					r("update:modelValue", l.value);
					return;
				}
				u.value = l.value, r("update:modelValue", l.value);
			}
		}), V(S, D, { flush: "sync" }), T(D), E(D), C(() => {
			g(), w();
		}), (e, t) => z(a).default ? P(e.$slots, "default", {
			key: 0,
			isHovering: p.value,
			props: O
		}) : o("", !0);
	}
});
//#endregion
//#region src/components/motion-controller.js
function yr() {
	return globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1;
}
function br(e) {
	return (Array.isArray(e) ? e : [e]).filter((e) => !!e);
}
function xr() {
	let e = 0, t;
	function n() {
		e += 1, t !== void 0 && (globalThis.clearTimeout(t), t = void 0);
	}
	function r(n, r, i) {
		t = globalThis.setTimeout(() => {
			t = void 0, e === n && i();
		}, r);
	}
	function i(t, i, a, { fallbackWhenIdle: o = !1, subtree: s = !1 } = {}) {
		n();
		let c = e;
		if (yr()) {
			a();
			return;
		}
		let l = br(t);
		if (l.length > 0 && l.every((e) => typeof e.getAnimations == "function")) {
			let t = l.flatMap((e) => e.getAnimations({ subtree: s }).filter((e) => e.playState !== "finished"));
			if (t.length === 0) {
				o ? r(c, i, a) : a();
				return;
			}
			Promise.allSettled(t.map((e) => e.finished)).then(() => {
				e === c && a();
			});
			return;
		}
		r(c, i, a);
	}
	return Object.freeze({
		cancel: n,
		wait: i
	});
}
//#endregion
//#region src/components/close-motion.js
function Sr({ motion: e = xr() } = {}) {
	async function t({ canStart: t = !0, duration: n, getElement: r, isActive: i, onFinish: a, onStart: o, subtree: s = !1 }) {
		(typeof t == "function" ? t() : t) && (e.cancel(), o(), await v(), i() && e.wait(r(), n, () => {
			i() && a();
		}, {
			fallbackWhenIdle: !0,
			subtree: s
		}));
	}
	return Object.freeze({
		cancel: e.cancel,
		start: t
	});
}
//#endregion
//#region src/components/mat-app-root/mat-app-root-context.js
var Cr = Symbol("mat-app-root"), wr = /* @__PURE__ */ new WeakMap();
function Tr(e, t) {
	wr.set(e, t);
}
function Er(e) {
	wr.delete(e);
}
function Dr(e) {
	return wr.get(e) ?? null;
}
function Or() {
	let e = h(Cr, null);
	if (!e) throw Error("useMatApp() 必须在 MatAppRoot 内调用");
	return e.publicContext;
}
//#endregion
//#region src/components/tooltip-position.js
var kr = [
	"top",
	"top-start",
	"top-end",
	"right",
	"right-start",
	"right-end",
	"bottom",
	"bottom-start",
	"bottom-end",
	"left",
	"left-start",
	"left-end"
], Ar = {
	bottom: "top",
	left: "right",
	right: "left",
	top: "bottom"
};
function jr(e) {
	let t = Number(e.left) || 0, n = Number(e.top) || 0, r = Number.isFinite(Number(e.width)) ? Number(e.width) : Math.max(0, (Number(e.right) || t) - t), i = Number.isFinite(Number(e.height)) ? Number(e.height) : Math.max(0, (Number(e.bottom) || n) - n);
	return {
		bottom: Number.isFinite(Number(e.bottom)) ? Number(e.bottom) : n + i,
		height: i,
		left: t,
		right: Number.isFinite(Number(e.right)) ? Number(e.right) : t + r,
		top: n,
		width: r
	};
}
function Mr(e, t, n) {
	return e === "start" ? t.left : e === "end" ? t.right - n.width : t.left + (t.width - n.width) / 2;
}
function Nr(e, t, n) {
	return e === "start" ? t.top : e === "end" ? t.bottom - n.height : t.top + (t.height - n.height) / 2;
}
function Pr(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function Fr(e, t, n, r, i) {
	return e === "top" ? t.top - r - i : e === "bottom" ? n.height - t.bottom - r - i : e === "left" ? t.left - r - i : n.width - t.right - r - i;
}
function Ir(e, t, n, r, i) {
	return e === "top" || e === "bottom" ? {
		left: Mr(t, n, r),
		top: e === "top" ? n.top - r.height - i : n.bottom + i
	} : {
		left: e === "left" ? n.left - r.width - i : n.right + i,
		top: Nr(t, n, r)
	};
}
function Lr(e) {
	return [
		e,
		Ar[e],
		...[
			"top",
			"right",
			"bottom",
			"left"
		].filter((t) => t !== e && t !== Ar[e])
	];
}
function Rr(e, t) {
	return {
		bottom: e.top + t.height,
		left: e.left,
		right: e.left + t.width,
		top: e.top
	};
}
function zr(e, t) {
	return e.left < t.right && e.right > t.left && e.top < t.bottom && e.bottom > t.top;
}
function Br(e, t, n, r, i, a, o, s) {
	let c = Ir(e, t, n, r, o), l = Math.max(a, i.width - r.width - a), u = Math.max(a, i.height - r.height - a), d = {
		left: Pr(c.left, a, l),
		top: Pr(c.top, a, u)
	}, f = Rr(d, r);
	return zr(f, n) || s.some((e) => zr(f, jr(e))) ? null : d;
}
function Vr({ avoidRects: e = [], gap: t = 4, location: n = "top", margin: r = 8, targetRect: i, tooltipRect: a, viewport: o = {
	height: window.innerHeight,
	width: window.innerWidth
} }) {
	let s = jr(i), c = jr(a), [l, u = "center"] = (kr.includes(n) ? n : "top").split("-"), d = u === "start" || u === "end" ? u : "center", f = l === "top" || l === "bottom" ? c.height : c.width, p = Fr(l, s, o, r, t), m = Ar[l], h = Fr(m, s, o, r, t), g = f > p && h > p ? m : l, _ = Math.max(r, o.width - c.width - r), v = Math.max(r, o.height - c.height - r), y = Lr(g), b = e.map((e) => jr(e)), x = y.find((e) => Fr(e, s, o, r, t) >= f && Br(e, d, s, c, o, r, t, b)) ?? y.find((e) => Br(e, d, s, c, o, r, t, b)) ?? g, S = d === "center" ? x : `${x}-${d}`, C = Ir(x, d, s, c, t);
	return {
		left: Math.round(Pr(C.left, r, _)),
		location: S,
		top: Math.round(Pr(C.top, r, v))
	};
}
//#endregion
//#region src/components/tooltip-stack.js
var Hr = null, Ur = "pointer";
typeof window < "u" && (window.addEventListener("keydown", () => {
	Ur = "keyboard";
}, !0), window.addEventListener("pointerdown", () => {
	Ur = "pointer";
}, !0));
function Wr() {
	return Ur === "keyboard";
}
function Gr(e) {
	Hr && Hr !== e && Hr.close(), Hr = e;
}
function Kr(e) {
	Hr === e && (Hr = null);
}
function qr() {
	return Hr !== null;
}
//#endregion
//#region src/components/toolbar-overlay.js
var Jr = /* @__PURE__ */ new Map(), Yr = /* @__PURE__ */ new Set(), Xr = 0;
function Zr(e) {
	let t = Number(e?.left) || 0, n = Number(e?.top) || 0, r = Number.isFinite(Number(e?.width)) ? Number(e.width) : Math.max(0, (Number(e?.right) || t) - t), i = Number.isFinite(Number(e?.height)) ? Number(e.height) : Math.max(0, (Number(e?.bottom) || n) - n);
	return {
		bottom: Number.isFinite(Number(e?.bottom)) ? Number(e.bottom) : n + i,
		height: i,
		left: t,
		right: Number.isFinite(Number(e?.right)) ? Number(e.right) : t + r,
		top: n,
		width: r
	};
}
function Qr() {
	Yr.forEach((e) => e());
}
function $r() {
	Jr.forEach((e, t) => {
		e.element.isConnected || Jr.delete(t);
	});
}
function ei(e, t = {}) {
	if (!(e instanceof HTMLElement)) throw TypeError("registerToolbar element 必须是 HTMLElement");
	let n = Xr;
	Xr += 1;
	let r = {
		element: e,
		getRect: t.getRect ?? (() => e.getBoundingClientRect()),
		isBottom: t.isBottom ?? (() => !1)
	}, i = !0;
	return Jr.set(n, r), Qr(), {
		unregister() {
			i && (i = !1, Jr.delete(n), Qr());
		},
		update() {
			i && Qr();
		}
	};
}
function ti() {
	return $r(), [...Jr.values()].flatMap((e) => {
		try {
			return [Zr(e.getRect())];
		} catch {
			return [];
		}
	});
}
function ni(e = window.innerHeight) {
	$r();
	let t = Number.isFinite(Number(e)) ? Number(e) : 0;
	return Math.max(0, ...[...Jr.values()].filter((e) => e.isBottom()).flatMap((e) => {
		try {
			return [Math.max(0, t - Zr(e.getRect()).top)];
		} catch {
			return [];
		}
	}));
}
function ri(e) {
	if (typeof e != "function") throw TypeError("subscribeToolbarOverlay callback 必须是函数");
	return Yr.add(e), e(), () => {
		Yr.delete(e);
	};
}
//#endregion
//#region src/components/mat-tooltip/MatTooltip.vue
var ii = ["id", "data-location"], ai = {
	key: 0,
	class: "mat-tooltip__subhead mat-sys-typescale-title-small"
}, oi = { class: "mat-tooltip__content mat-sys-typescale-body-medium" }, si = {
	key: 1,
	class: "mat-tooltip__actions"
}, ci = 600, li = 150, ui = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatTooltip",
	inheritAttrs: !1
}, {
	__name: "MatTooltip",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		content: {
			type: String,
			default: void 0
		},
		rich: {
			type: Boolean,
			default: !1
		},
		subhead: {
			type: String,
			default: void 0
		},
		target: {
			type: [String, Object],
			default: void 0
		},
		attach: {
			type: [String, Object],
			default: "body"
		},
		location: {
			type: String,
			default: "top",
			validator(e) {
				return kr.includes(e);
			}
		},
		openDelay: {
			type: [Number, String],
			default: void 0,
			validator: (e) => ar(e)
		},
		closeDelay: {
			type: [Number, String],
			default: void 0,
			validator: (e) => ar(e)
		}
	},
	emits: { "update:modelValue": (e) => typeof e == "boolean" },
	setup(e, { emit: r }) {
		let l = e, d = r, p = $("tooltip", l), m = ee(), g = B(), y = f(), b = h(Cr, null), x = j(null), O = L(null), k = { value: O }, A = L(null), M = j(!1), N = j(null), F = j(!1), I = j(!1), H = j(!1), U = j("closed"), W = j("top"), ne = j({}), G = j(!1), K = `${te().replace(/[^\w-]/g, "-")}-tooltip`, q = i(() => typeof m.id == "string" ? m.id : K), J = i(() => p.content === void 0 ? !!g.default : p.content.length > 0), re = i(() => p.subhead === void 0 ? !!g.subhead : p.subhead.length > 0), Y = i(() => p.rich || re.value || !!g.action), X = i(() => !!g.activator), Z = y?.vnode.props ?? {}, ie = Object.prototype.hasOwnProperty.call(Z, "modelValue") || Object.prototype.hasOwnProperty.call(Z, "model-value"), ae, oe, se = xr(), ce = Sr({ motion: se }), le, ue = !1, de, fe, pe = null, me = null, he = null, ge = null, _e = null, ve = !1, ye = !0, be = !1, xe = !1, Se = !1, Ce = { close: Xe };
		function we(e) {
			return !e || typeof HTMLElement > "u" ? null : e instanceof HTMLElement && e.ownerDocument === document ? e : typeof e == "object" ? "value" in e ? we(e.value) : "$el" in e ? we(e.$el) : null : null;
		}
		function Te(e) {
			try {
				return we(document.querySelector(e));
			} catch {
				return null;
			}
		}
		function Ee() {
			return typeof p.target == "string" ? Te(p.target) : we(p.target);
		}
		function De() {
			let e = x.value ? [...x.value.children] : [];
			return e.length === 1 ? e[0] : null;
		}
		function Oe() {
			return X.value ? De() : Ee();
		}
		function ke() {
			return Ae() ? typeof p.attach == "string" ? Te(p.attach) : we(p.attach) : Ne() || (b?.rootElement.value?.contains(O.value) && b.freeLayer.value ? b.freeLayer.value : document.body);
		}
		function Ae() {
			let e = y?.vnode.props ?? {};
			return Object.prototype.hasOwnProperty.call(e, "attach");
		}
		function je(e) {
			if (!e.hasAttribute("popover")) return !1;
			try {
				return e.matches(":popover-open") || e.hasAttribute("data-popover-open");
			} catch {
				return e.hasAttribute("data-popover-open");
			}
		}
		function Me(e) {
			return e.localName === "dialog" && e.hasAttribute("open") || je(e);
		}
		function Ne() {
			let e = O.value;
			for (; e;) {
				if (Me(e)) return e;
				e = e.parentElement;
			}
			return null;
		}
		function Pe() {
			let e = p.openDelay;
			return or(e, 0);
		}
		function Fe() {
			let e = p.closeDelay;
			return or(e, ci);
		}
		function Ie() {
			oe !== void 0 && (window.clearTimeout(oe), oe = void 0);
		}
		function Le() {
			ae !== void 0 && (window.clearTimeout(ae), ae = void 0);
		}
		function Re() {
			se.cancel();
		}
		function ze() {
			de !== void 0 && (window.cancelAnimationFrame(de), de = void 0);
		}
		function Be() {
			ze(), I.value && (de = window.requestAnimationFrame(() => {
				if (de = void 0, I.value) {
					if (O.value && !O.value.isConnected) {
						Ye({ immediate: !0 });
						return;
					}
					Be();
				}
			}));
		}
		function Ve() {
			le !== void 0 && (ue ? window.cancelAnimationFrame(le) : window.clearTimeout(le), le = void 0, ue = !1);
		}
		function He() {
			ge && (_e === null ? ge.removeAttribute("aria-describedby") : ge.setAttribute("aria-describedby", _e), ge = null, _e = null);
		}
		function Ue() {
			let e = O.value;
			if (!I.value || !e || ge === e) return;
			He(), ge = e, _e = e.getAttribute("aria-describedby");
			let t = (_e ?? "").split(/\s+/).filter(Boolean);
			t.includes(q.value) || t.push(q.value), e.setAttribute("aria-describedby", t.join(" "));
		}
		function We() {
			Ve(), fe?.disconnect(), fe = void 0, me &&= (me(), null), he &&= (he(), null);
		}
		function Ge() {
			if (!I.value || !O.value || !N.value) return;
			let e = M.value ? b.getLayoutRect() : null, t = O.value.getBoundingClientRect(), n = e ? {
				bottom: t.bottom - e.top,
				height: t.height,
				left: t.left - e.left,
				right: t.right - e.left,
				top: t.top - e.top,
				width: t.width
			} : t, r = b?.publicContext.layout, i = e ? [
				{
					top: 0,
					bottom: r.padding.top,
					left: 0,
					right: r.size.width
				},
				{
					top: r.size.height - r.padding.bottom,
					bottom: r.size.height,
					left: 0,
					right: r.size.width
				},
				{
					top: 0,
					bottom: r.size.height,
					left: 0,
					right: r.padding.start
				},
				{
					top: 0,
					bottom: r.size.height,
					left: r.size.width - r.padding.end,
					right: r.size.width
				}
			] : ti(), a = Vr({
				location: p.location,
				targetRect: n,
				tooltipRect: N.value.getBoundingClientRect(),
				avoidRects: i,
				viewport: e ? {
					height: r.size.height,
					width: r.size.width
				} : {
					height: window.innerHeight,
					width: window.innerWidth
				}
			});
			W.value = a.location;
			let o = 0, s = 0;
			if (!M.value && A.value && A.value !== document.body) {
				let e = A.value.getBoundingClientRect();
				o = e.left, s = e.top;
			}
			ne.value = {
				left: `${a.left - o}px`,
				top: `${a.top - s}px`
			}, H.value = !0;
		}
		function Ke() {
			if (!I.value || le !== void 0) return;
			let e = () => {
				le = void 0, ue = !1, Ge();
			};
			if (typeof window.requestAnimationFrame == "function") {
				ue = !0, le = window.requestAnimationFrame(e);
				return;
			}
			le = window.setTimeout(e, 0);
		}
		function qe() {
			me || (window.addEventListener("resize", Ke), document.addEventListener("scroll", Ke, !0), me = () => {
				window.removeEventListener("resize", Ke), document.removeEventListener("scroll", Ke, !0);
			}, he = ri(Ke), typeof ResizeObserver < "u" && (fe = new ResizeObserver(Ke), fe.observe(O.value), fe.observe(N.value)));
		}
		function Je() {
			F.value = !1, U.value = "closed", I.value = !1, H.value = !1, A.value = null, M.value = !1;
		}
		function Ye({ immediate: e = !1 } = {}) {
			if (Ie(), Le(), ze(), We(), He(), Kr(Ce), !F.value) {
				Je();
				return;
			}
			if (!(!e && U.value === "closing")) {
				if (e) {
					Re(), Je();
					return;
				}
				ce.start({
					canStart: () => F.value && U.value !== "closing",
					duration: li,
					getElement: () => N.value,
					isActive: () => ve && F.value && U.value === "closing" && !!N.value,
					onFinish: Je,
					onStart: () => {
						I.value = !1, U.value = "closing";
					}
				});
			}
		}
		function Xe() {
			ie && (G.value = !0, d("update:modelValue", !1)), Ye();
		}
		function Ze() {
			Se || (Se = !0, console.warn(X.value ? "MatTooltip: activator Slot 必须只渲染一个当前 document 中的 HTMLElement 根节点" : "MatTooltip: target 必须指向当前 document 中存在的 HTMLElement"));
		}
		function Qe({ warn: e = !0 } = {}) {
			let t = Oe();
			if (!t && I.value && Ye({ immediate: !0 }), t === O.value) {
				!t && J.value && e && Ze();
				return;
			}
			let n = O.value !== null;
			He(), lt(), O.value = t, Se = !1, !t && J.value && e && Ze(), ut(), n && I.value && Xe();
		}
		function $e() {
			if (Le(), ie || I.value || G.value || !J.value) return;
			let e = qr() ? 0 : Pe();
			if (e === 0) {
				dt();
				return;
			}
			oe === void 0 && (oe = window.setTimeout(() => {
				oe = void 0, dt();
			}, e));
		}
		function et() {
			Ie(), !(ie || !I.value || be || xe) && ae === void 0 && (ae = window.setTimeout(() => {
				ae = void 0, Xe();
			}, Fe()));
		}
		function tt() {
			if (be || xe) {
				$e();
				return;
			}
			et();
		}
		function nt(e) {
			be = e, tt();
		}
		function rt() {
			Wr() && (xe = !0, tt());
		}
		function it(e) {
			O.value?.contains(e.relatedTarget) || Y.value && N.value?.contains(e.relatedTarget) || (xe = !1, tt());
		}
		function at() {
			Y.value && (be = !0, tt());
		}
		function ot() {
			Y.value && (be = !1, tt());
		}
		function st() {
			Y.value && (xe = !0, tt());
		}
		function ct(e) {
			e.key === "Escape" && (e.preventDefault(), Xe());
		}
		function lt() {
			pe && (pe(), pe = null, be = !1, xe = !1);
		}
		function ut() {
			let e = O.value;
			e && (e.addEventListener("keydown", ct), !ie && J.value && (e.addEventListener("focusin", rt), e.addEventListener("focusout", it)), pe = () => {
				e.removeEventListener("keydown", ct), e.removeEventListener("focusin", rt), e.removeEventListener("focusout", it);
			});
		}
		async function dt() {
			if (!ve || !ye || G.value || !J.value) return;
			if (Qe({ warn: !0 }), !O.value) {
				Xe();
				return;
			}
			let e = ke();
			if (!e) {
				console.warn("MatTooltip: attach 必须指向当前 document 中存在的 HTMLElement"), Xe();
				return;
			}
			Ie(), Le(), Re(), Gr(Ce), A.value = e, M.value = e === b?.freeLayer.value, W.value = p.location, ne.value = {
				left: "0px",
				top: "0px"
			}, H.value = !1, U.value = "opening", F.value = !0, I.value = !0, await v(), !(!ve || !ye || !I.value) && (Ue(), Ge(), qe(), Be());
		}
		return T(async () => {
			ve = !0, Qe({ warn: !1 }), await v(), ve && (Qe({ warn: !1 }), ie && p.modelValue && dt());
		}), E(() => {
			Qe({ warn: !1 }), I.value && Ke();
		}), S(() => {
			ye || (ye = !0, Qe({ warn: !1 }), ie && p.modelValue && dt());
		}), w(() => {
			ye = !1, Re(), ze(), lt(), Ye({ immediate: !0 });
		}), C(() => {
			ve = !1, Re(), ze(), lt(), I.value && Ye({ immediate: !0 });
		}), V(() => p.modelValue, (e) => {
			if (!(!ve || !ye || !ie)) {
				if (e) {
					G.value = !1, dt();
					return;
				}
				G.value = !1, Ye();
			}
		}), V([() => p.content, () => p.target], async () => {
			await v();
			let e = O.value;
			Qe({ warn: !1 }), O.value === e && (lt(), ut()), J.value || Xe();
		}), V(() => p.attach, async () => {
			if (!I.value) return;
			let e = ke();
			if (!e) {
				console.warn("MatTooltip: attach 必须指向当前 document 中存在的 HTMLElement"), Xe();
				return;
			}
			A.value = e, M.value = e === b?.freeLayer.value, await v(), Ke();
		}), V(() => p.location, () => {
			I.value && Ke();
		}), V(q, () => {
			!I.value || !ge || (He(), Ue());
		}), b && V(b.publicContext.layout, Ke), (r, i) => (D(), s(t, null, [
			!z(ie) && J.value ? (D(), a(vr, {
				key: 0,
				target: k,
				"onUpdate:modelValue": nt
			})) : o("", !0),
			X.value || !e.target ? (D(), s("span", {
				key: 1,
				ref_key: "activatorHost",
				ref: x,
				class: "mat-tooltip__activator"
			}, [P(r.$slots, "activator", {}, void 0, !0)], 512)) : o("", !0),
			F.value && A.value ? (D(), a(n, {
				key: 2,
				to: A.value
			}, [c("span", _(r.$attrs, {
				id: q.value,
				ref_key: "tooltipElement",
				ref: N,
				class: ["mat-tooltip mat-sys-typescale-label-large", [`mat-tooltip--${U.value}`, {
					"mat-tooltip--app-root": M.value,
					"mat-tooltip--positioned": H.value,
					"mat-tooltip--rich": Y.value
				}]],
				"data-location": W.value,
				style: [ne.value, r.$attrs.style],
				role: "tooltip",
				onFocusin: st,
				onFocusout: it,
				onMouseenter: at,
				onMouseleave: ot
			}), [Y.value ? (D(), s(t, { key: 0 }, [
				re.value ? (D(), s("span", ai, [z(p).subhead === void 0 ? P(r.$slots, "subhead", { key: 1 }, void 0, !0) : (D(), s(t, { key: 0 }, [u(R(z(p).subhead), 1)], 64))])) : o("", !0),
				c("span", oi, [z(p).content === void 0 ? P(r.$slots, "default", { key: 1 }, void 0, !0) : (D(), s(t, { key: 0 }, [u(R(z(p).content), 1)], 64))]),
				r.$slots.action ? (D(), s("span", si, [P(r.$slots, "action", {}, void 0, !0)])) : o("", !0)
			], 64)) : z(p).content === void 0 ? P(r.$slots, "default", { key: 2 }, void 0, !0) : (D(), s(t, { key: 1 }, [u(R(z(p).content), 1)], 64))], 16, ii)], 8, ["to"])) : o("", !0)
		], 64));
	}
}), [["__scopeId", "data-v-cc34425b"]]), di = Symbol("mde-vue-button-group"), fi = Symbol("mde-vue-split-button");
//#endregion
//#region src/components/use-button.js
function pi(e, t) {
	let n = h(Pt, Nt), r = h(di, null), a = h(fi, null), o = i(() => a?.size.value ?? e.size ?? r?.size.value ?? "small"), s = i(() => a ? "round" : e.shape ?? r?.shape.value ?? "round"), c = i(() => a?.variant.value ?? e.variant), l = i(() => a?.color.value ?? e.color ?? r?.color.value), u = i(() => e.disabled || !!a?.disabled.value || !!r?.disabled.value), d = i(() => !!(r && r.selection.value !== "none")), f = i(() => a?.role === "trailing" ? a.expanded.value : d.value ? r.isSelected(e.value) : e.selected), p = i(() => a?.role === "trailing" || d.value || e.toggle), { colorStyle: m, hasExplicitColor: g } = bn(l);
	function _(n) {
		d.value && r.requestSelection(e.value, n), t("click", n);
	}
	return {
		colorStyle: m,
		effectiveColor: l,
		effectiveDisabled: u,
		effectiveSelected: f,
		effectiveShape: s,
		effectiveSize: o,
		effectiveToggle: p,
		effectiveVariant: c,
		group: r,
		handleClick: _,
		hasExplicitColor: g,
		split: a,
		useCursor: n.useCursor
	};
}
//#endregion
//#region src/components/typography.js
var mi = Object.freeze([
	"display",
	"headline",
	"title",
	"body",
	"label"
]), hi = Object.freeze([
	"large",
	"medium",
	"small"
]), gi = Object.freeze({
	L: "large",
	M: "medium",
	S: "small"
});
function _i(e) {
	return mi.includes(e);
}
function vi(e) {
	return hi.includes(e) || Object.hasOwn(gi, e);
}
function yi(e) {
	return gi[e] ?? e;
}
function bi(e, t, n = !1) {
	return [
		"mat-sys-typescale",
		n ? "emphasized" : void 0,
		e,
		yi(t)
	].filter(Boolean).join("-");
}
//#endregion
//#region src/components/mat-btn/MatBtn.vue
var xi = {
	key: 2,
	class: "mat-btn__label"
}, Si = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatBtn",
	inheritAttrs: !1
}, {
	__name: "MatBtn",
	props: {
		block: {
			type: Boolean,
			default: !1
		},
		variant: {
			type: String,
			default: "filled",
			validator(e) {
				return [
					"elevated",
					"filled",
					"filled-tonal",
					"outlined",
					"text",
					"standard"
				].includes(e);
			}
		},
		size: {
			type: String,
			default: void 0,
			validator(e) {
				return Rt.includes(e);
			}
		},
		shape: {
			type: String,
			default: void 0,
			validator(e) {
				return zt.includes(e);
			}
		},
		width: {
			type: String,
			default: "uniform",
			validator(e) {
				return [
					"narrow",
					"uniform",
					"wide"
				].includes(e);
			}
		},
		icon: {
			type: [Boolean, String],
			default: void 0,
			validator(e) {
				return e === void 0 || typeof e == "boolean" || e.trim().length > 0;
			}
		},
		fill: {
			type: Number,
			default: void 0
		},
		prefix: {
			type: String,
			default: void 0
		},
		suffix: {
			type: String,
			default: void 0
		},
		label: {
			type: String,
			default: void 0
		},
		color: {
			type: String,
			default: void 0,
			validator(e) {
				return Kt(e) || Gt(e);
			}
		},
		toggle: {
			type: Boolean,
			default: !1
		},
		selected: {
			type: Boolean,
			default: !1
		},
		value: {
			type: [
				String,
				Number,
				Boolean
			],
			default: void 0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		loading: {
			type: Boolean,
			default: !1
		},
		type: {
			type: String,
			default: "button",
			validator(e) {
				return Bt.includes(e);
			}
		},
		morph: {
			type: Boolean,
			default: !0
		}
	},
	emits: { click(e) {
		return e instanceof MouseEvent;
	} },
	setup(e, { emit: n }) {
		let r = $("btn", e), c = n, l = ee(), f = B(), p = j(null), m = te(), { colorStyle: h, effectiveColor: v, effectiveDisabled: y, effectiveSelected: b, effectiveShape: x, effectiveSize: S, effectiveToggle: C, effectiveVariant: w, handleClick: E, hasExplicitColor: O, split: k, useCursor: A } = pi(r, c), M = i(() => Gt(v.value)), N = i(() => !M.value || w.value === "text"), F = i(() => N.value ? h.value : {}), I = i(() => N.value && O.value), L = i(() => C.value && w.value !== "text"), V = i(() => L.value && b.value), W = i(() => r.icon === !0 || typeof r.icon == "string" && r.icon.trim().length > 0), ne = i(() => r.fill === void 0 ? +!!V.value : r.fill), G = i(() => r.loading);
		function K(e) {
			return e.flatMap((e) => typeof e == "string" || typeof e == "number" ? [String(e)] : g(e) ? e.type === t && Array.isArray(e.children) ? K(e.children) : typeof e.children == "string" || typeof e.children == "number" ? [String(e.children)] : Array.isArray(e.children) ? K(e.children) : [] : []).join("").trim();
		}
		let q = i(() => r.icon === !0 ? K(f.default?.() ?? []) : ""), J = i(() => typeof r.icon == "string" ? r.icon.trim() : q.value), re = i(() => l["aria-label"] ?? r.label), Y = i(() => W.value ? l.title ?? r.label : void 0), X = i(() => !W.value && (r.prefix !== void 0 || !!f.prefix)), Z = i(() => !W.value && (r.suffix !== void 0 || !!f.suffix)), ie = i(() => V.value && !!f.selected), ae = i(() => ({
			"extra-small": 20,
			small: W.value ? 24 : 20,
			medium: 24,
			large: 32,
			"extra-large": 40
		})[S.value]);
		ur(i(() => G.value ? ae.value : null));
		let oe = i(() => {
			let [e, t] = {
				"extra-small": ["label", "large"],
				small: ["label", "large"],
				medium: ["title", "medium"],
				large: ["headline", "small"],
				"extra-large": ["headline", "large"]
			}[S.value];
			return bi(e, t, !0);
		});
		return T(() => {
			r.icon === !0 && !q.value && console.warn("MatBtn: icon=true 必须在默认 Slot 提供非空 Material Symbols 文本");
		}), H(() => {
			r.toggle && r.variant === "text" && console.warn("MatBtn: text 形态不支持 toggle，当前按普通文本按钮处理"), M.value && w.value !== "text" && console.warn("MatBtn: on-* 内容色只支持 text 形态，当前按默认配色处理"), W.value && (!re.value || re.value.trim().length === 0) && console.warn("MatBtn: 图标模式必须提供非空 label 或 aria-label");
		}), (e, n) => (D(), a(Lt, _({
			ref_key: "buttonElement",
			ref: p
		}, z(l), {
			class: ["mat-btn", [
				`mat-btn--${z(w)}`,
				`mat-btn--size-${z(S)}`,
				`mat-btn--shape-${z(x)}`,
				oe.value,
				{
					"mat-button--explicit-color": I.value,
					"mat-btn--icon": W.value,
					[`mat-btn--width-${z(r).width}`]: W.value,
					"mat-btn--toggle": L.value,
					"mat-btn--selected": V.value,
					"mat-btn--split-leading": z(k)?.role === "leading",
					"mat-btn--no-morph": !z(r).morph
				}
			]],
			style: F.value,
			"aria-label": W.value ? re.value : z(l)["aria-label"],
			"aria-busy": G.value ? "true" : void 0,
			"aria-controls": z(k)?.role === "trailing" ? z(k).controls.value : void 0,
			"aria-expanded": z(k)?.role === "trailing" ? z(k).expanded.value : void 0,
			"aria-haspopup": z(k)?.role === "trailing" ? "menu" : void 0,
			"aria-pressed": L.value ? V.value : void 0,
			block: z(r).block,
			disabled: z(y),
			title: W.value ? void 0 : z(l).title,
			type: z(r).type,
			"use-cursor": z(A),
			onClick: z(E)
		}), {
			default: U(() => [
				W.value ? (D(), s(t, { key: 0 }, [G.value ? P(e.$slots, "loading", { key: 0 }, () => [d(_r, {
					class: "mat-btn__loading",
					"aria-hidden": "true"
				})], !0) : (D(), a(wn, {
					key: 1,
					as: "span",
					class: "mat-btn__icon mat-btn__icon--only",
					fill: ne.value,
					"optical-size": ae.value,
					size: "var(--mat-btn-icon-size)",
					"aria-hidden": "true"
				}, {
					default: U(() => [u(R(J.value), 1)]),
					_: 1
				}, 8, ["fill", "optical-size"]))], 64)) : o("", !0),
				W.value ? o("", !0) : (D(), s(t, { key: 1 }, [G.value ? P(e.$slots, "loading", { key: 0 }, () => [d(_r, {
					class: "mat-btn__loading",
					"aria-hidden": "true"
				})], !0) : X.value ? (D(), a(wn, {
					key: 1,
					as: "span",
					class: "mat-btn__icon mat-btn__icon--prefix",
					fill: ne.value,
					"optical-size": ae.value,
					size: "var(--mat-btn-icon-size)",
					"aria-hidden": "true"
				}, {
					default: U(() => [z(r).prefix === void 0 ? P(e.$slots, "prefix", { key: 1 }, void 0, !0) : (D(), s(t, { key: 0 }, [u(R(z(r).prefix), 1)], 64))]),
					_: 3
				}, 8, ["fill", "optical-size"])) : o("", !0)], 64)),
				W.value ? o("", !0) : (D(), s("span", xi, [ie.value ? P(e.$slots, "selected", { key: 0 }, void 0, !0) : P(e.$slots, "default", { key: 1 }, void 0, !0)])),
				Z.value ? (D(), a(wn, {
					key: 3,
					as: "span",
					class: "mat-btn__icon mat-btn__icon--suffix",
					fill: ne.value,
					"optical-size": ae.value,
					size: "var(--mat-btn-icon-size)",
					"aria-hidden": "true"
				}, {
					default: U(() => [z(r).suffix === void 0 ? P(e.$slots, "suffix", { key: 1 }, void 0, !0) : (D(), s(t, { key: 0 }, [u(R(z(r).suffix), 1)], 64))]),
					_: 3
				}, 8, ["fill", "optical-size"])) : o("", !0),
				W.value && Y.value ? (D(), a(ui, {
					key: 4,
					content: Y.value,
					id: `${z(m)}-tooltip`,
					target: p.value
				}, null, 8, [
					"content",
					"id",
					"target"
				])) : o("", !0)
			]),
			_: 3
		}, 16, [
			"class",
			"style",
			"aria-label",
			"aria-busy",
			"aria-controls",
			"aria-expanded",
			"aria-haspopup",
			"aria-pressed",
			"block",
			"disabled",
			"title",
			"type",
			"use-cursor",
			"onClick"
		]));
	}
}), [["__scopeId", "data-v-fbf1fe10"]]), Ci = Object.freeze([
	"top",
	"bottom",
	"left",
	"right",
	"start",
	"end"
]), wi = Object.freeze({
	idle: "idle",
	enter: "enter",
	exit: "exit",
	instant: "instant"
}), Ti = Object.freeze({
	idle: "var(--mat-sys-motion-duration-long2) var(--mat-sys-motion-easing-emphasized)",
	enter: "var(--mat-sys-motion-duration-medium4) var(--mat-sys-motion-easing-emphasized-decelerate)",
	exit: "var(--mat-sys-motion-duration-short4) var(--mat-sys-motion-easing-emphasized-accelerate)",
	instant: "0s"
}), Ei = Object.freeze({
	enter: 400,
	exit: 200
});
function Di(e) {
	return Ti[e] ?? Ti.idle;
}
function Oi(e, t) {
	let n = Number(e[t]);
	if (n) return Math.max(0, n);
	let r = t === "height" ? e.top : e.left, i = t === "height" ? e.bottom : e.right;
	return Math.max(0, (Number(i) || 0) - (Number(r) || 0));
}
function ki(e = {}) {
	return {
		top: Math.max(0, Number(e.top) || 0),
		bottom: Math.max(0, Number(e.bottom) || 0),
		left: Math.max(0, Number(e.left) || 0),
		right: Math.max(0, Number(e.right) || 0),
		start: Math.max(0, Number(e.start) || 0),
		end: Math.max(0, Number(e.end) || 0)
	};
}
function Ai(e, t) {
	return Math.floor(e / t) % 2 == 1;
}
function ji(e, t, n) {
	if (t.element === n.element) return 0;
	if (t.element.isConnected && n.element.isConnected) {
		let e = t.element.compareDocumentPosition(n.element);
		if (Ai(e, Node.DOCUMENT_POSITION_FOLLOWING)) return -1;
		if (Ai(e, Node.DOCUMENT_POSITION_PRECEDING)) return 1;
	}
	return e.indexOf(t) - e.indexOf(n);
}
function Mi({ scheduleMeasure: e } = {}) {
	let t = [], n = k({
		block: wi.idle,
		inline: wi.idle
	}), r = {
		block: void 0,
		inline: void 0
	}, i;
	function a(e) {
		i = e, t.forEach((e) => {
			e.active && i?.observe?.(e.element);
		});
	}
	function o(e) {
		r[e] !== void 0 && (globalThis.clearTimeout(r[e]), r[e] = void 0);
	}
	function s(e) {
		return e === "top" || e === "bottom" ? "block" : "inline";
	}
	function c(e, t) {
		if (!wi[t]) return;
		let i = s(e), a = Ei[t];
		o(i), n[i] = t, a !== void 0 && (r[i] = globalThis.setTimeout(() => {
			r[i] = void 0, n[i] === t && (n[i] = wi.idle);
		}, a));
	}
	function l() {
		v(() => {
			n.block === wi.instant && (n.block = wi.idle), n.inline === wi.instant && (n.inline = wi.idle);
		});
	}
	function u() {
		o("block"), o("inline"), n.block = wi.idle, n.inline = wi.idle;
	}
	function d({ baseInsets: e, width: n = 0, height: r = 0 } = {}) {
		let i = ki(e), a = Object.fromEntries(Ci.map((e) => [e, {
			startInset: 0,
			endInset: 0
		}]));
		t.filter((e) => e.active).sort((e, n) => ji(t, e, n)).forEach((e) => {
			let t = e.element.getBoundingClientRect(), { edge: n, getSize: r } = e, o = e.insets, s = r?.(), c = Math.max(0, Number.isFinite(s) ? s : Oi(t, n === "top" || n === "bottom" ? "height" : "width"));
			n === "top" ? (o.top = i.top, o.bottom = 0, o.left = i.left, o.right = i.right, o.start = i.start, o.end = i.end, o.offset = i.top, a.top.startInset = Math.max(a.top.startInset, i.start), a.top.endInset = Math.max(a.top.endInset, i.end), i.top += c) : n === "bottom" ? (o.top = 0, o.bottom = i.bottom, o.left = i.left, o.right = i.right, o.start = i.start, o.end = i.end, o.offset = i.bottom, a.bottom.startInset = Math.max(a.bottom.startInset, i.start), a.bottom.endInset = Math.max(a.bottom.endInset, i.end), i.bottom += c) : n === "left" || n === "start" ? (o.top = i.top, o.bottom = i.bottom, o.left = i.left, o.right = 0, o.start = i.start, o.end = 0, o.offset = i.left, a[n].startInset = Math.max(a[n].startInset, i.top), a[n].endInset = Math.max(a[n].endInset, i.bottom), i.left += c, i.start += c) : (n === "right" || n === "end") && (o.top = i.top, o.bottom = i.bottom, o.left = 0, o.right = i.right, o.start = 0, o.end = i.end, o.offset = i.right, a[n].startInset = Math.max(a[n].startInset, i.top), a[n].endInset = Math.max(a[n].endInset, i.bottom), i.right += c, i.end += c);
		});
		let o = Object.fromEntries(Ci.map((e) => [e, {
			size: i[e],
			...a[e]
		}]));
		return {
			size: {
				width: Math.max(0, Number(n) || 0),
				height: Math.max(0, Number(r) || 0)
			},
			padding: i,
			edges: o
		};
	}
	function f({ edge: n, element: r, getSize: a } = {}) {
		if (!Ci.includes(n)) throw TypeError("registerEdge() 的 edge 必须是 top、bottom、left、right、start 或 end");
		if (!(r instanceof HTMLElement) || r.ownerDocument !== document) throw TypeError("registerEdge() 的 element 必须是当前 document 中的 HTMLElement");
		let o = k({
			bottom: 0,
			end: 0,
			left: 0,
			offset: 0,
			right: 0,
			start: 0,
			top: 0
		}), s = {
			active: !0,
			edge: n,
			element: r,
			getSize: typeof a == "function" ? a : void 0,
			insets: o
		};
		return t.push(s), i?.observe?.(r), e?.(), Object.freeze({
			insets: A(o),
			unregister: () => {
				s.active && (s.active = !1, i?.unobserve?.(r), e?.());
			},
			update: () => {
				s.active && e?.();
			}
		});
	}
	return {
		measure: d,
		registerEdge: f,
		setResizeObserver: a,
		motion: A(n),
		markMotion: c,
		completeMotion: l,
		dispose: u
	};
}
//#endregion
//#region src/components/layout/edge-layout-context.js
var Ni = Symbol("mat-edge-layout"), Pi = { class: "mat-app-root__overlay" }, Fi = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatAppRoot",
	inheritAttrs: !1
}, {
	__name: "MatAppRoot",
	props: {
		as: {
			type: String,
			default: "div"
		},
		fillViewport: {
			type: Boolean,
			default: !0
		},
		scrollable: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = [
			{
				max: 599,
				min: 0,
				name: "compact"
			},
			{
				max: 839,
				min: 600,
				name: "medium"
			},
			{
				max: 1199,
				min: 840,
				name: "expanded"
			},
			{
				max: 1599,
				min: 1200,
				name: "large"
			},
			{
				max: Infinity,
				min: 1600,
				name: "extra-large"
			}
		], n = $("appRoot", e);
		if (h(Cr, null)) throw Error("MatAppRoot 不允许嵌套");
		let r = ee(), o = j(null), s = j(null), l = j(null), u = j(null), d = j(null), f = j(null), p = j(null), m = j(null), g = j(null), y = k({
			size: {
				width: 0,
				height: 0
			},
			padding: {
				top: 0,
				bottom: 0,
				left: 0,
				right: 0,
				start: 0,
				end: 0
			},
			content: {
				width: 0,
				height: 0
			},
			floating: { height: 0 },
			breakpoint: "compact",
			breakpointRange: {
				min: 0,
				max: 599
			},
			edges: {
				top: {
					size: 0,
					startInset: 0,
					endInset: 0
				},
				bottom: {
					size: 0,
					startInset: 0,
					endInset: 0
				},
				left: {
					size: 0,
					startInset: 0,
					endInset: 0
				},
				right: {
					size: 0,
					startInset: 0,
					endInset: 0
				},
				start: {
					size: 0,
					startInset: 0,
					endInset: 0
				},
				end: {
					size: 0,
					startInset: 0,
					endInset: 0
				}
			}
		}), b = A(y), x = k({
			top: 0,
			bottom: 0,
			start: 0,
			end: 0
		}), S = i(() => ({
			"mat-app-root--document": n.fillViewport && !n.scrollable,
			"mat-app-root--fill-viewport": n.fillViewport,
			"mat-app-root--scrollable": n.scrollable
		})), w = !1, E, M, N = !1;
		function I(e) {
			let t = Number.parseFloat(e);
			return Number.isFinite(t) ? Math.max(0, t) : 0;
		}
		function L() {
			if (!g.value) return {
				top: 0,
				bottom: 0,
				start: 0,
				end: 0
			};
			let e = window.getComputedStyle(g.value), t = window.getComputedStyle(o.value).direction, n = I(e.paddingLeft), r = I(e.paddingRight);
			return {
				top: I(e.paddingTop),
				bottom: I(e.paddingBottom),
				start: t === "rtl" ? r : n,
				end: t === "rtl" ? n : r
			};
		}
		function R(e) {
			let t = m.value, n = p.value;
			if (!t || !n) return 0;
			let r = n.getBoundingClientRect(), i = Math.max(0, Number(r.height) || 0);
			if (!i) return 0;
			let a = t.getBoundingClientRect();
			return i + Math.max(0, (Number(a.bottom) || 0) - (Number(r.bottom) || 0) - e);
		}
		function te() {
			if (!w || !o.value) return;
			let e = o.value.getBoundingClientRect(), r = Math.max(0, Number(e.width) || 0), i = Math.max(0, Number(e.height) || 0), a = n.fillViewport && !n.scrollable ? Math.max(0, Number(window.innerHeight) || i) : i, s = t.find((e) => r <= e.max) ?? t.at(-1), c = L(), l = H.measure({
				width: r,
				height: a,
				baseInsets: {
					top: c.top,
					bottom: c.bottom,
					left: c.start,
					right: c.end,
					start: c.start,
					end: c.end
				}
			});
			Object.assign(x, c), Object.assign(y.size, l.size), Object.assign(y.padding, l.padding), H.completeMotion(), Object.assign(y.content, {
				width: Math.max(0, r - l.padding.start - l.padding.end),
				height: Math.max(0, a - l.padding.top - l.padding.bottom)
			}), Object.assign(y.floating, { height: R(l.padding.bottom) }), y.breakpoint = s.name, Object.assign(y.breakpointRange, {
				min: s.min,
				max: s.max
			}), Ci.forEach((e) => {
				Object.assign(y.edges[e], l.edges[e]);
			});
		}
		function B() {
			if (!w || N) return;
			N = !0;
			let e = () => {
				N = !1, M = void 0, te();
			};
			if (typeof window.requestAnimationFrame == "function") {
				M = window.requestAnimationFrame(e);
				return;
			}
			M = window.setTimeout(e, 0);
		}
		let H = Mi({ scheduleMeasure: B }), W = i(() => [r.style, {
			"--mat-app-root-padding-top": `${y.padding.top}px`,
			"--mat-app-root-padding-bottom": `${y.padding.bottom}px`,
			"--mat-app-root-padding-left": `${y.padding.left}px`,
			"--mat-app-root-padding-right": `${y.padding.right}px`,
			"--mat-app-root-padding-start": `${y.padding.start}px`,
			"--mat-app-root-padding-end": `${y.padding.end}px`,
			"--mat-app-root-safe-area-top": `${x.top}px`,
			"--mat-app-root-safe-area-bottom": `${x.bottom}px`,
			"--mat-app-root-safe-area-start": `${x.start}px`,
			"--mat-app-root-safe-area-end": `${x.end}px`,
			"--mat-edge-motion-block": Di(H.motion.block),
			"--mat-edge-motion-inline": Di(H.motion.inline)
		}]), ne = H.registerEdge, G = Object.freeze({
			layout: b,
			registerEdge: ne
		});
		function K() {
			let e = o.value?.getBoundingClientRect() ?? {
				top: 0,
				bottom: 0,
				left: 0,
				right: 0
			};
			return n.fillViewport && !n.scrollable ? {
				top: 0,
				bottom: y.size.height,
				left: e.left,
				right: e.left + y.size.width,
				width: y.size.width,
				height: y.size.height
			} : {
				top: e.top,
				bottom: e.bottom,
				left: e.left,
				right: e.right,
				width: y.size.width,
				height: y.size.height
			};
		}
		let q = {
			publicContext: G,
			rootElement: A(o),
			contentElement: A(s),
			edgeLayer: A(l),
			freeLayer: A(u),
			modalLayer: A(d),
			snackbarLayer: A(f),
			floatingLayer: A(p),
			documentMode: i(() => n.fillViewport && !n.scrollable),
			getLayoutRect: K
		};
		O(Cr, q), O(Ni, {
			kind: "app-root",
			publicContext: G,
			rootElement: q.rootElement,
			contentElement: q.contentElement,
			motion: H.motion,
			markMotion: H.markMotion
		});
		function J() {
			window.addEventListener("resize", B), document.addEventListener("scroll", B, !0), window.visualViewport?.addEventListener("resize", B), window.visualViewport?.addEventListener("scroll", B);
		}
		function re() {
			window.removeEventListener("resize", B), document.removeEventListener("scroll", B, !0), window.visualViewport?.removeEventListener("resize", B), window.visualViewport?.removeEventListener("scroll", B);
		}
		return T(async () => {
			w = !0, Tr(o.value, q), E = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(B), E?.observe(o.value), E?.observe(p.value), H.setResizeObserver(E), J(), await v(), B();
		}), C(() => {
			w = !1, H.dispose(), H.setResizeObserver(void 0), Er(o.value), E?.disconnect(), E = void 0, re(), M !== void 0 && (typeof window.cancelAnimationFrame == "function" ? window.cancelAnimationFrame(M) : window.clearTimeout(M));
		}), V([() => n.fillViewport, () => n.scrollable], B), (e, t) => (D(), a(F(z(n).as), _({
			ref_key: "rootElement",
			ref: o
		}, e.$attrs, {
			class: ["mat-app-root", S.value],
			"data-scrollable": String(z(n).scrollable),
			style: W.value
		}), {
			default: U(() => [
				c("div", {
					ref_key: "contentElement",
					ref: s,
					class: "mat-app-root__content mat-edge-layout__content"
				}, [P(e.$slots, "default", {}, void 0, !0)], 512),
				c("div", Pi, [
					c("div", {
						ref_key: "freeLayer",
						ref: u,
						class: "mat-app-root__free-layer"
					}, null, 512),
					c("div", {
						ref_key: "bottomStack",
						ref: m,
						class: "mat-app-root__bottom-stack"
					}, [
						t[0] ||= c("span", {
							class: "mat-app-root__stack-spacer",
							"aria-hidden": "true"
						}, null, -1),
						c("div", {
							ref_key: "snackbarLayer",
							ref: f,
							class: "mat-app-root__snackbar-layer"
						}, null, 512),
						c("div", {
							ref_key: "floatingLayer",
							ref: p,
							class: "mat-app-root__floating-layer"
						}, null, 512)
					], 512),
					c("div", {
						ref_key: "modalLayer",
						ref: d,
						class: "mat-app-root__modal-layer"
					}, null, 512)
				]),
				c("span", {
					ref_key: "safeAreaProbe",
					ref: g,
					class: "mat-app-root__safe-area-probe",
					"aria-hidden": "true"
				}, null, 512)
			]),
			_: 3
		}, 16, [
			"class",
			"data-scrollable",
			"style"
		]));
	}
}), [["__scopeId", "data-v-a8a93484"]]), Ii = Symbol("mat-layout");
function Li() {
	let e = h(Ii, null);
	if (!e) throw Error("useLayout() 必须在 MatLayout 内调用");
	return e.publicContext;
}
//#endregion
//#region src/components/dialog-stack.js
var Ri = L([]), zi = L(0), Bi = Symbol("mat-dialog-document-scope"), Vi = /* @__PURE__ */ new WeakMap(), Hi = /* @__PURE__ */ new Map();
function Ui(e) {
	return Hi.has(e) || Hi.set(e, {
		count: 0,
		inert: !1,
		inertElement: null,
		lockedScrollbarGutter: null,
		overflow: "",
		scrollbarGutter: ""
	}), Hi.get(e);
}
function Wi(e, t) {
	let n = Ui(e);
	!t || t === n.inertElement || (n.inertElement && !n.inert && n.inertElement.removeAttribute("inert"), Hi.set(e, {
		...n,
		inert: t.hasAttribute("inert"),
		inertElement: t
	}), t.setAttribute("inert", ""));
}
function Gi(e) {
	let t = Hi.get(e);
	t?.inertElement && (t.inert || t.inertElement.removeAttribute("inert"), Hi.set(e, {
		...t,
		inert: !1,
		inertElement: null
	}));
}
function Ki(e) {
	let t = Ui(e), n = document.documentElement, r = n.clientWidth > 0 ? Math.max(0, window.innerWidth - n.clientWidth) : 0, i = getComputedStyle(n).scrollbarGutter, a = r > 0 && !i.includes("stable") ? "stable" : null;
	Hi.set(e, {
		...t,
		lockedScrollbarGutter: a,
		overflow: n.style.overflow,
		scrollbarGutter: n.style.scrollbarGutter
	}), a && (n.style.scrollbarGutter = a, zi.value = r), n.style.overflow = "hidden";
}
function qi(e) {
	let t = Hi.get(e);
	if (!t) return;
	let n = document.documentElement;
	n.style.overflow === "hidden" && (n.style.overflow = t.overflow), t.lockedScrollbarGutter !== null && n.style.scrollbarGutter === t.lockedScrollbarGutter && (n.style.scrollbarGutter = t.scrollbarGutter), t.lockedScrollbarGutter !== null && (zi.value = 0);
}
function Ji(e) {
	let t = e, n = Ui(e), r = getComputedStyle(t), i = (Number.parseFloat(r.borderLeftWidth) || 0) + (Number.parseFloat(r.borderRightWidth) || 0), a = Math.max(0, t.offsetWidth - t.clientWidth - i) > 0 && !r.scrollbarGutter.includes("stable") ? "stable" : null;
	Hi.set(e, {
		...n,
		lockedScrollbarGutter: a,
		overflow: t.style.overflow,
		scrollbarGutter: t.style.scrollbarGutter
	}), a && (t.style.scrollbarGutter = a), t.style.overflow = "hidden";
}
function Yi(e) {
	let t = e, n = Hi.get(e);
	n && (t.style.overflow === "hidden" && (t.style.overflow = n.overflow), n.lockedScrollbarGutter !== null && t.style.scrollbarGutter === n.lockedScrollbarGutter && (t.style.scrollbarGutter = n.scrollbarGutter));
}
function Xi(e) {
	let t = Hi.get(e);
	!t || t.count > 0 || (e === Bi ? qi(e) : Yi(e), Gi(e), Hi.delete(e));
}
function Zi() {
	[...Hi.keys()].forEach((e) => {
		e === Bi ? qi(e) : Yi(e), Gi(e);
	}), Hi.clear();
}
function Qi({ inertElement: e = null, scrollElement: t } = {}) {
	let n = t instanceof HTMLElement ? t : Bi, r = Ui(n);
	r.count === 0 ? (n === Bi ? Ki(n) : Ji(n), Wi(n, e)) : e && r.inertElement !== e && Wi(n, e);
	let i = Ui(n);
	Hi.set(n, {
		...i,
		count: i.count + 1
	});
}
function $i(e) {
	let t = e?.scrollElement instanceof HTMLElement ? e.scrollElement : Bi, n = Hi.get(t);
	n && (Hi.set(t, {
		...n,
		count: Math.max(0, n.count - 1)
	}), Xi(t));
}
function ea(e, t) {
	let n = Ri.value.filter((e) => e.isConnected);
	if (n.length === 0 && Zi(), n.includes(e)) {
		Ri.value = n;
		return;
	}
	Vi.set(e, t), Ri.value = [...n, e], Qi(t);
}
function ta(e) {
	let t = Vi.get(e);
	Vi.delete(e), Ri.value = Ri.value.filter((t) => t !== e && t.isConnected), t && $i(t), Ri.value.length === 0 && Zi();
}
//#endregion
//#region src/components/use-focus-trap.js
var na = [
	"a[href]",
	"button:not([disabled])",
	"input:not([disabled])",
	"select:not([disabled])",
	"textarea:not([disabled])",
	"[tabindex]:not([tabindex=\"-1\"])"
].join(",");
function ra(e, t) {
	let n = null, r = !1;
	function i() {
		let t = e.value;
		return t ? [...t.querySelectorAll(na)].filter((e) => e instanceof HTMLElement) : [];
	}
	function a(t) {
		if (t.key !== "Tab") return;
		let n = i(), r = e.value;
		if (!r) return;
		if (n.length === 0) {
			t.preventDefault(), r.focus({ preventScroll: !0 });
			return;
		}
		let a = n[0], o = n[n.length - 1], s = document.activeElement, c = s instanceof Node && r.contains(s);
		t.shiftKey && (!c || s === a) ? (t.preventDefault(), o.focus()) : !t.shiftKey && (!c || s === o) && (t.preventDefault(), a.focus());
	}
	function o(r) {
		let i = e.value, { target: a } = r;
		if (t.value) {
			if (!i || a instanceof Node && i.contains(a)) {
				a instanceof HTMLElement && (n = a);
				return;
			}
			(n instanceof HTMLElement && n.isConnected ? n : i).focus({ preventScroll: !0 });
		}
	}
	function s() {
		r ||= (e.value?.addEventListener("keydown", a), document.addEventListener("focusin", o, !0), !0);
	}
	function c() {
		r && (e.value?.removeEventListener("keydown", a), document.removeEventListener("focusin", o, !0), r = !1, n = null);
	}
	V(t, (e) => {
		e ? s() : c();
	}, { immediate: !0 }), C(c);
}
var ia = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatAside",
	inheritAttrs: !1
}, {
	__name: "MatAside",
	props: {
		as: {
			type: String,
			default: "aside"
		},
		location: {
			type: String,
			default: "start",
			validator(e) {
				return [
					"top",
					"bottom",
					"start",
					"end",
					"left",
					"right"
				].includes(e);
			}
		},
		app: {
			type: Boolean,
			default: !1
		},
		mode: {
			type: String,
			default: "docked",
			validator(e) {
				return [
					"docked",
					"flow",
					"sticky",
					"fixed"
				].includes(e);
			}
		},
		blockSize: {
			type: [Number, String],
			default: void 0,
			validator: (e) => e === void 0 || e === "auto" || $n(e, { property: "block-size" })
		},
		safeArea: {
			type: [
				Boolean,
				Number,
				String
			],
			default: !0,
			validator: (e) => typeof e == "boolean" || $n(e, {
				property: "block-size",
				allowUndefined: !1
			})
		},
		safeAreaSize: {
			type: [Number, String],
			default: void 0,
			validator: (e) => e === void 0 || $n(e, {
				property: "block-size",
				allowUndefined: !1
			})
		},
		placeholder: {
			type: Boolean,
			default: !1
		},
		placeholderSize: {
			type: [Number, String],
			default: void 0
		},
		bordered: {
			type: Boolean,
			default: !1
		},
		zIndex: {
			type: [Number, String],
			default: void 0
		},
		open: {
			type: Boolean,
			default: void 0
		},
		modelValue: {
			type: Boolean,
			default: void 0
		},
		unmountOnClose: {
			type: Boolean,
			default: !1
		},
		modal: {
			type: Boolean,
			default: !1
		},
		attach: {
			type: [String, Object],
			default: void 0
		},
		transition: {
			type: Boolean,
			default: !0
		},
		scrimClass: {
			type: String,
			default: void 0
		},
		closeOnBack: {
			type: Boolean,
			default: !0
		}
	},
	emits: {
		"update:open": (e) => typeof e == "boolean",
		"update:modelValue": (e) => typeof e == "boolean",
		opened: () => !0,
		closed: () => !0
	},
	setup(e, { expose: r, emit: l }) {
		let u = Ei.enter, d = Ei.exit;
		function p(e) {
			if (typeof e == "number") return Number.isFinite(e) ? e : null;
			if (typeof e == "string") {
				let t = e.trim();
				if (/^-?\d+(?:\.\d+)?(?:px)?$/.test(t)) {
					let e = Number.parseFloat(t);
					return Number.isFinite(e) ? e : null;
				}
			}
			return null;
		}
		let m = $("aside", e), g = l, b = ee(), S = f(), w = j(null), E = L(null);
		function O() {
			let e = /* @__PURE__ */ new Set(), t = S;
			for (; t;) {
				let n = t.vnode;
				t.type?.__scopeId && e.add(t.type.__scopeId), n?.scopeId && e.add(n.scopeId), n?.slotScopeIds?.forEach((t) => e.add(t)), t = t.parent;
			}
			return Object.fromEntries([...e].map((e) => [e, ""]));
		}
		let k = O(), A = i(() => ({
			...b,
			...k
		})), M = i(() => m.open === void 0 ? m.modelValue === void 0 || !!m.modelValue : !!m.open), N = j(!m.unmountOnClose || M.value), I = j(M.value ? "open" : "closed"), R = xr(), te = Sr({ motion: R }), B = !1, H, W = null;
		function ne() {
			W?.isConnected && W.focus({ preventScroll: !0 }), W = null;
		}
		let G = h(Ii, null), K = h(Cr, null), q = h(Ni, null), J = S?.vnode.props ?? {}, re = i(() => Object.prototype.hasOwnProperty.call(J, "attach") && J.attach !== void 0);
		function Y() {
			let e = S?.vnode.props ?? {};
			return Object.prototype.hasOwnProperty.call(e, "mode") && e.mode !== void 0;
		}
		let X = i(() => m.app && !!K && !re.value), Z = i(() => Y() ? m.mode : m.app ? X.value ? "docked" : "fixed" : m.mode), ie = i(() => {
			let e = m.location;
			return e === "left" ? "start" : e === "right" ? "end" : [
				"top",
				"bottom",
				"start",
				"end"
			].includes(e) ? e : "start";
		});
		function ae(e) {
			q?.markMotion?.(ie.value, e);
		}
		function oe(e = wi.exit) {
			E.value &&= (ae(m.transition ? e : wi.instant), E.value.unregister(), null);
		}
		let se = i(() => m.blockSize === void 0 || m.blockSize === "auto"), ce = j({
			blockSize: 0,
			inlineSize: 0
		}), le = i(() => !!m.modal), ue = i(() => le.value && m.placeholder), de = i(() => le.value && Ri.value.at(-1) === w.value);
		ra(w, i(() => le.value && N.value && de.value));
		let fe = i(() => {
			if (se.value) return "auto";
			let e = tr(m.blockSize, {
				property: "block-size",
				fallback: "0px"
			});
			return e === "0" ? "0px" : e;
		}), pe = i(() => {
			if (m.safeArea === !1) return "0px";
			if (m.safeAreaSize !== void 0) {
				let e = tr(m.safeAreaSize, {
					property: "block-size",
					fallback: "0px"
				});
				return e === "0" ? "0px" : e;
			}
			if (typeof m.safeArea == "number" || typeof m.safeArea == "string" && m.safeArea !== "auto") {
				let e = tr(m.safeArea, {
					property: "block-size",
					fallback: "0px"
				});
				return e === "0" ? "0px" : e;
			}
			let e = ie.value;
			return e === "top" ? "var(--mat-app-root-safe-area-top, env(safe-area-inset-top, 0px))" : e === "bottom" ? "var(--mat-app-root-safe-area-bottom, env(safe-area-inset-bottom, 0px))" : e === "start" ? "var(--mat-app-root-safe-area-start, env(safe-area-inset-left, 0px))" : "var(--mat-app-root-safe-area-end, env(safe-area-inset-right, 0px))";
		}), me = i(() => {
			if (se.value) return "auto";
			let e = p(m.blockSize), t = p(m.safeAreaSize === void 0 ? m.safeArea : m.safeAreaSize);
			return e !== null && t !== null ? `${e + t}px` : `calc(${fe.value} + ${pe.value})`;
		}), he = i(() => ie.value === "top" || ie.value === "bottom" ? "8" : "7"), ge = j({
			top: 0,
			bottom: 0,
			left: 0,
			right: 0,
			offset: 0
		});
		V(() => E.value?.insets, (e) => {
			e && (ge.value = {
				top: e.top ?? 0,
				bottom: e.bottom ?? 0,
				left: e.left ?? e.start ?? 0,
				right: e.right ?? e.end ?? 0,
				offset: e.offset ?? 0
			});
		}, {
			deep: !0,
			immediate: !0
		});
		let _e = i(() => [
			"mat-aside",
			`mat-aside--${ie.value}`,
			ie.value === "start" ? "mat-aside--left" : null,
			ie.value === "end" ? "mat-aside--right" : null,
			`mat-aside--mode-${Z.value}`,
			`mat-aside--${I.value}`,
			{
				"mat-aside--bordered": m.bordered,
				"mat-aside--auto-size": se.value,
				"mat-aside--modal": le.value,
				"mat-aside--modal-scoped": le.value && be.value,
				"mat-aside--top-scrim": de.value,
				"mat-aside--no-transition": !m.transition,
				"mat-aside--app": m.app
			}
		]), ve = i(() => [b.style, {
			"--mat-aside-block-size": se.value ? "auto" : fe.value,
			"--mat-aside-safe-area-size": pe.value,
			"--mat-aside-total-block-size": se.value ? "auto" : me.value,
			"--mat-aside-insets-top": `${ge.value.top}px`,
			"--mat-aside-insets-bottom": `${ge.value.bottom}px`,
			"--mat-aside-insets-left": `${ge.value.left}px`,
			"--mat-aside-insets-right": `${ge.value.right}px`,
			"--mat-aside-insets-offset": `${ge.value.offset}px`,
			"--mat-aside-motion-block": Di(q?.motion?.block ?? wi.idle),
			"--mat-aside-motion-inline": Di(q?.motion?.inline ?? wi.idle),
			zIndex: m.zIndex === void 0 ? le.value ? "calc(var(--mat-sys-z-index-dialog) + 1)" : he.value : String(m.zIndex)
		}]), ye = i(() => !!(q?.rootElement?.value && (q.kind !== "app-root" || !re.value))), be = i(() => Z.value !== "fixed" && ye.value), xe = i(() => le.value && ye.value && (Z.value !== "fixed" || !re.value)), Se = i(() => Z.value === "fixed" && re.value), Ce = i(() => {
			if (re.value && m.attach) {
				if (m.attach instanceof HTMLElement && m.attach.ownerDocument === document) return m.attach;
				if (typeof m.attach == "string") try {
					return document.querySelector(m.attach);
				} catch {
					return null;
				}
			}
			return Z.value !== "fixed" && q?.rootElement?.value ? q.rootElement.value : Z.value === "fixed" ? null : "body";
		}), we = i(() => xe.value ? Z.value === "fixed" ? q?.rootElement?.value ?? Ce.value : q?.contentElement?.value ?? Ce.value : Ce.value ?? (typeof document > "u" ? null : document.body)), Te = i(() => m.transition ? I.value === "opening" ? wi.enter : I.value === "closing" ? wi.exit : wi.idle : wi.instant), Ee = i(() => {
			let e = ie.value === "start" || ie.value === "end", t = M.value && I.value !== "closed", n = Di(Te.value), r;
			return r = t ? m.placeholderSize === void 0 ? se.value ? e ? `${ce.value.inlineSize}px` : `${ce.value.blockSize}px` : me.value : tr(m.placeholderSize, {
				property: e ? "inline-size" : "block-size",
				fallback: "0px"
			}) : "0px", e ? {
				"--mat-aside-placeholder-motion": n,
				inlineSize: r,
				minBlockSize: "100%",
				flexShrink: 0
			} : {
				"--mat-aside-placeholder-motion": n,
				blockSize: r,
				inlineSize: "100%",
				flexShrink: 0
			};
		});
		function De() {
			let e = re.value ? G : q ?? G ?? K;
			if (!e) return {
				inertElement: null,
				scrollElement: null
			};
			if (e.kind === "app-root" || e === K) {
				let t = e.contentElement?.value ?? null;
				return {
					inertElement: w.value && t?.contains(w.value) ? null : t,
					scrollElement: e.documentMode?.value ? null : t
				};
			}
			let t = e.contentElement?.value ?? null;
			return {
				inertElement: w.value && t?.contains(w.value) ? null : t,
				scrollElement: e.rootElement?.value ?? null
			};
		}
		function Oe() {
			if (!B || !w.value || !N.value || !le.value || !M.value || I.value === "closed") {
				w.value && ta(w.value);
				return;
			}
			ea(w.value, De());
		}
		function ke() {
			w.value && ta(w.value);
		}
		function Ae() {
			g("update:open", !1), g("update:modelValue", !1);
		}
		function je() {
			!le.value || !m.closeOnBack || Ae();
		}
		function Me(e) {
			!le.value || !de.value || e.key !== "Escape" || m.closeOnBack && (e.preventDefault(), Ae());
		}
		let Ne = {
			block: ["height", "blockSize"],
			inline: ["width", "inlineSize"]
		}, Pe = /^-?(?:\d+(?:\.\d+)?|\.\d+)px$/;
		function Fe(e) {
			let t = w.value;
			if (!t || typeof t.getAnimations != "function") return;
			let n;
			return t.getAnimations().forEach((t) => {
				t.playState !== "finished" && (t.effect?.getKeyframes?.() ?? []).forEach((t) => {
					Ne[e].forEach((e) => {
						let r = t[e];
						typeof r == "string" && Pe.test(r.trim()) && (n = Number.parseFloat(r));
					});
				});
			}), n;
		}
		function Ie() {
			return Fe(ie.value === "start" || ie.value === "end" ? "inline" : "block");
		}
		function Le() {
			if (!B || !w.value) return;
			let e = w.value.getBoundingClientRect(), t = Math.max(0, Math.ceil(Fe("block") ?? (Number(e.height) || 0))), n = Math.max(0, Math.ceil(Fe("inline") ?? (Number(e.width) || 0)));
			ce.value.blockSize === t && ce.value.inlineSize === n || (ce.value = {
				blockSize: t,
				inlineSize: n
			}, E.value?.update());
		}
		function Re() {
			B && v().then(() => {
				B && Le();
			});
		}
		function ze() {
			if (!B || !w.value || !N.value || !M.value || I.value === "closed") {
				oe();
				return;
			}
			oe(), !(Z.value === "flow" || Z.value === "sticky" || m.modal) && q && (ae(m.transition ? wi.enter : wi.instant), E.value = q.publicContext.registerEdge({
				edge: ie.value,
				element: w.value,
				getSize: Ie
			}));
		}
		function Be() {
			if (R.cancel(), N.value = !0, le.value && typeof document < "u" && document.activeElement instanceof HTMLElement && (W = document.activeElement), !m.transition) {
				I.value = "open", v().then(() => {
					ze(), Oe(), g("opened");
				});
				return;
			}
			I.value = "opening", v().then(() => {
				ze(), Oe(), !(!B || !N.value || !M.value) && R.wait(w.value, u, () => {
					N.value && M.value && (I.value = "open", g("opened"));
				});
			});
		}
		function Ve() {
			if (!N.value || I.value === "closed") {
				I.value = "closed";
				return;
			}
			if (!m.transition) {
				I.value = "closed", m.unmountOnClose && (N.value = !1), oe(wi.instant), ke(), ne(), g("closed");
				return;
			}
			te.start({
				canStart: () => N.value && I.value !== "closing",
				duration: d,
				getElement: () => w.value,
				isActive: () => B && !M.value && N.value,
				onStart: () => {
					I.value = "closing", oe();
				},
				onFinish: () => {
					m.unmountOnClose && (N.value = !1), I.value = "closed", ke(), ne(), g("closed");
				}
			});
		}
		return V(M, (e) => {
			e ? Be() : Ve(), Re();
		}), V(ie, () => {
			ze(), Le();
		}), V([
			Z,
			() => m.app,
			() => m.modal
		], () => {
			ze(), Oe();
		}), V([fe, pe], Re, { flush: "post" }), T(async () => {
			B = !0, typeof window < "u" && window.addEventListener("keydown", Me), N.value && (await v(), ze(), Oe(), H = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(Le), w.value && (H?.observe(w.value), Le()));
		}), C(() => {
			B = !1, typeof window < "u" && window.removeEventListener("keydown", Me), H?.disconnect(), H = void 0, oe(), ke();
		}), r({
			hostElement: w,
			activeInsets: ge,
			phase: I
		}), (e, r) => ue.value && (N.value || !z(m).unmountOnClose) ? (D(), s(t, { key: 0 }, [P(e.$slots, "placeholder", { style: x(Ee.value) }, () => [c("span", {
			class: "mat-aside__placeholder",
			"aria-hidden": "true",
			style: x(Ee.value)
		}, null, 4)], !0), Se.value ? (D(), a(n, {
			key: 0,
			to: Ce.value,
			disabled: !Ce.value
		}, [le.value && N.value && I.value !== "closed" ? (D(), s("div", {
			key: 0,
			class: y(["mat-aside__scrim", [z(m).scrimClass, {
				"mat-aside__scrim--top": de.value,
				"mat-aside__scrim--closing": I.value === "closing",
				"mat-aside__scrim--docked": xe.value
			}]]),
			"aria-hidden": "true",
			onClick: je
		}, null, 2)) : o("", !0), N.value ? (D(), a(F(z(m).as), _({
			key: 1,
			ref_key: "hostElement",
			ref: w
		}, A.value, {
			hidden: I.value === "closed" && !z(m).unmountOnClose || void 0,
			class: _e.value,
			style: ve.value
		}), {
			default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
			_: 3
		}, 16, [
			"hidden",
			"class",
			"style"
		])) : o("", !0)], 8, ["to", "disabled"])) : N.value ? (D(), a(F(z(m).as), _({
			key: 1,
			ref_key: "hostElement",
			ref: w
		}, A.value, {
			hidden: I.value === "closed" && !z(m).unmountOnClose || void 0,
			class: _e.value,
			style: ve.value
		}), {
			default: U(() => [le.value && N.value && I.value !== "closed" ? (D(), a(n, {
				key: 0,
				to: we.value,
				disabled: !we.value
			}, [c("div", {
				class: y(["mat-aside__scrim", [z(m).scrimClass, {
					"mat-aside__scrim--top": de.value,
					"mat-aside__scrim--closing": I.value === "closing",
					"mat-aside__scrim--docked": xe.value
				}]]),
				"aria-hidden": "true",
				onClick: je
			}, null, 2)], 8, ["to", "disabled"])) : o("", !0), P(e.$slots, "default", {}, void 0, !0)]),
			_: 3
		}, 16, [
			"hidden",
			"class",
			"style"
		])) : o("", !0)], 64)) : Se.value ? (D(), a(n, {
			key: 1,
			to: Ce.value,
			disabled: !Ce.value
		}, [le.value && N.value && I.value !== "closed" ? (D(), s("div", {
			key: 0,
			class: y(["mat-aside__scrim", [z(m).scrimClass, {
				"mat-aside__scrim--top": de.value,
				"mat-aside__scrim--closing": I.value === "closing",
				"mat-aside__scrim--docked": xe.value
			}]]),
			"aria-hidden": "true",
			onClick: je
		}, null, 2)) : o("", !0), N.value ? (D(), a(F(z(m).as), _({
			key: 1,
			ref_key: "hostElement",
			ref: w
		}, A.value, {
			hidden: I.value === "closed" && !z(m).unmountOnClose || void 0,
			class: _e.value,
			style: ve.value
		}), {
			default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
			_: 3
		}, 16, [
			"hidden",
			"class",
			"style"
		])) : o("", !0)], 8, ["to", "disabled"])) : N.value ? (D(), a(F(z(m).as), _({
			key: 2,
			ref_key: "hostElement",
			ref: w
		}, A.value, {
			hidden: I.value === "closed" && !z(m).unmountOnClose || void 0,
			class: _e.value,
			style: ve.value
		}), {
			default: U(() => [le.value && N.value && I.value !== "closed" ? (D(), a(n, {
				key: 0,
				to: we.value,
				disabled: !we.value
			}, [c("div", {
				class: y(["mat-aside__scrim", [z(m).scrimClass, {
					"mat-aside__scrim--top": de.value,
					"mat-aside__scrim--closing": I.value === "closing",
					"mat-aside__scrim--docked": xe.value
				}]]),
				"aria-hidden": "true",
				onClick: je
			}, null, 2)], 8, ["to", "disabled"])) : o("", !0), P(e.$slots, "default", {}, void 0, !0)]),
			_: 3
		}, 16, [
			"hidden",
			"class",
			"style"
		])) : o("", !0);
	}
}), [["__scopeId", "data-v-6ab954a5"]]);
//#endregion
//#region src/components/mat-app-bar/app-bar-scroll.js
function aa(e) {
	let t = e.parentElement;
	for (; t;) {
		let e = window.getComputedStyle(t).overflowY;
		if (/(auto|scroll|overlay)/.test(e)) return t;
		t = t.parentElement;
	}
	return document.scrollingElement instanceof HTMLElement ? document.scrollingElement : document.documentElement;
}
//#endregion
//#region src/components/frame-scheduler.js
function oa(e) {
	let t, n = !1, r;
	function i() {
		t !== void 0 && (globalThis.cancelAnimationFrame(t), t = void 0);
	}
	function a() {
		if (i(), !n) return !1;
		let t = r;
		return n = !1, r = void 0, e(t), !0;
	}
	function o() {
		i(), n = !1, r = void 0;
	}
	function s(e) {
		r = e, n = !0, t === void 0 && (t = globalThis.requestAnimationFrame(() => {
			t = void 0, a();
		}));
	}
	return Object.freeze({
		cancel: o,
		flush: a,
		schedule: s
	});
}
//#endregion
//#region src/components/mat-app-bar/MatAppBar.vue
var sa = {
	key: 0,
	class: "mat-app-bar__leading"
}, ca = { class: "mat-app-bar__main" }, la = {
	key: 0,
	class: "mat-app-bar__subtitle mat-sys-typescale-body-medium"
}, ua = {
	key: 1,
	class: "mat-app-bar__trailing"
}, da = 16, fa = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatAppBar",
	inheritAttrs: !1
}, {
	__name: "MatAppBar",
	props: {
		variant: {
			type: String,
			default: "small",
			validator(e) {
				return [
					"search",
					"small",
					"medium-flexible",
					"large-flexible"
				].includes(e);
			}
		},
		content: {
			type: String,
			default: "headline",
			validator(e) {
				return [
					"headline",
					"image",
					"search"
				].includes(e);
			}
		},
		align: {
			type: String,
			default: "start",
			validator(e) {
				return ["start", "center"].includes(e);
			}
		},
		app: {
			type: Boolean,
			default: !1
		},
		attach: {
			type: [String, Object],
			default: "body"
		},
		scrollTarget: {
			type: [String, Object],
			default: void 0
		},
		scrollTimeline: {
			type: Boolean,
			default: !1
		},
		placeholder: {
			type: Boolean,
			default: !1
		},
		safeArea: {
			type: [
				Boolean,
				Number,
				String
			],
			default: !0
		},
		safeAreaSize: {
			type: [Number, String],
			default: void 0
		},
		open: {
			type: Boolean,
			default: void 0
		},
		modelValue: {
			type: Boolean,
			default: void 0
		},
		bordered: {
			type: Boolean,
			default: !1
		},
		mode: {
			type: String,
			default: void 0,
			validator(e) {
				return e === void 0 || [
					"docked",
					"flow",
					"sticky",
					"fixed"
				].includes(e);
			}
		},
		zIndex: {
			type: [Number, String],
			default: void 0
		},
		transition: {
			type: Boolean,
			default: !0
		}
	},
	emits: {
		"update:open": (e) => typeof e == "boolean",
		"update:modelValue": (e) => typeof e == "boolean"
	},
	setup(e, { expose: n, emit: r }) {
		let a = [
			"search",
			"small",
			"medium-flexible",
			"large-flexible"
		], l = [
			"headline",
			"image",
			"search"
		], u = ["start", "center"], p = $("appBar", e), m = r, g = f(), b = h(Cr, null), S = g?.vnode.props ?? {}, w = i(() => Object.prototype.hasOwnProperty.call(S, "attach") && S.attach !== void 0), E = i(() => w.value ? p.attach : void 0), O = j(null), k = j(null), A = i(() => {
			if (p.mode !== void 0) return p.mode;
			if (!p.app) return "sticky";
		}), M = i(() => a.includes(p.variant) ? p.variant : "small"), N = i(() => M.value === "search" ? "search" : l.includes(p.content) ? p.content : "headline"), F = i(() => u.includes(p.align) ? p.align : "start"), I = i(() => M.value === "medium-flexible" ? 112 : M.value === "large-flexible" ? 120 : 64), L = i(() => p.app && !!b && !w.value), R = i(() => {
			let e = Math.max(0, I.value - 64);
			return e > 0 ? e : p.placeholder ? 64 : 0;
		}), ee = i(() => [
			`mat-app-bar--${M.value}`,
			`mat-app-bar--content-${N.value}`,
			`mat-app-bar--align-${F.value}`
		]), te = i(() => M.value === "medium-flexible" ? bi("headline", "small") : M.value === "large-flexible" ? bi("headline", "medium") : bi("title", "large")), B = !1, H, W;
		function ne(e) {
			if (e instanceof HTMLElement && e.ownerDocument === document) return e;
			if (e?.$el instanceof HTMLElement && e.$el.ownerDocument === document) return e.$el;
			if (typeof e == "string") try {
				return document.querySelector(e);
			} catch {
				return null;
			}
			return null;
		}
		function G() {
			W?.disconnect(), W = void 0, H?.(), H = void 0;
			let e = O.value?.hostElement;
			e?.removeAttribute("data-continuous"), e?.style.removeProperty("--mat-app-bar-scroll-progress"), e?.style.removeProperty("--mat-app-bar-subtitle-progress"), e?.removeAttribute("data-scrolled"), e?.removeAttribute("data-collapsed");
		}
		function K(e, t, n) {
			if (!e) return;
			let r = e.hasAttribute(t);
			n && !r ? e.setAttribute(t, "") : !n && r && e.removeAttribute(t);
		}
		function q(e, t) {
			K(e, "data-collapsed", t);
		}
		function J(e, t, n) {
			let r = k.value;
			if (typeof IntersectionObserver > "u" || !r || !n && !t.contains(r)) return !1;
			let i = n ? 0 : t.getBoundingClientRect().top, a = n ? window.scrollY : t.scrollTop, o = Math.max(0, Math.round(r.getBoundingClientRect().top - i + a));
			if (o >= (n ? window.innerHeight : t.clientHeight)) return !1;
			let s = new IntersectionObserver((t) => {
				!B || W !== s || q(e, !(t.at(-1)?.isIntersecting ?? !1));
			}, {
				root: n ? null : t,
				rootMargin: `-${o}px 0px 0px 0px`,
				threshold: 0
			});
			return W = s, s.observe(r), !0;
		}
		async function re() {
			await v();
			let e = O.value?.hostElement;
			if (!B || !e) return;
			G();
			let t = ne(p.scrollTarget), n = L.value && b.rootElement.value?.dataset.scrollable === "true" ? b.contentElement.value : null, r = t ?? n ?? aa(e);
			if (!r) return;
			let i = r === document.documentElement || r === document.body || document.scrollingElement !== void 0 && r === document.scrollingElement, a = i ? window : r;
			function o() {
				return i ? window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0 : r.scrollTop || 0;
			}
			let s = p.scrollTimeline, c = Math.max(da, I.value - 64), l = M.value === "medium-flexible" ? 34 : 39, u, d = oa((t) => {
				let n = Math.min(c, Math.max(0, t));
				n !== u && (u = n, e.style.setProperty("--mat-app-bar-scroll-progress", String(n / c)), e.style.setProperty("--mat-app-bar-subtitle-progress", String(Math.min(1, n / l))));
			});
			s ? e.dataset.continuous = "" : (q(e, o() > da), J(e, r, i));
			function f() {
				let t = o();
				K(e, "data-scrolled", t > 0), s ? d.schedule(t) : W || q(e, t > da);
			}
			a.addEventListener("scroll", f, { passive: !0 }), f(), d.flush(), H = () => {
				a.removeEventListener("scroll", f), d.cancel();
			};
		}
		return T(() => {
			B = !0, re();
		}), C(() => {
			B = !1, G();
		}), V([
			() => p.app,
			() => p.attach,
			() => p.scrollTarget,
			() => p.scrollTimeline,
			M
		], re), n({
			asideRef: O,
			hostElement: i(() => O.value?.hostElement)
		}), (e, n) => (D(), s(t, null, [d(ia, _({
			ref_key: "asideRef",
			ref: O,
			as: "header",
			location: "top",
			app: z(p).app,
			attach: E.value,
			"block-size": 64,
			"safe-area": z(p).safeArea,
			"safe-area-size": z(p).safeAreaSize,
			open: z(p).open,
			"model-value": z(p).modelValue,
			bordered: z(p).bordered,
			mode: A.value,
			"z-index": z(p).zIndex,
			transition: z(p).transition,
			class: ["mat-app-bar", ee.value]
		}, e.$attrs, {
			"onUpdate:open": n[0] ||= (e) => m("update:open", e),
			"onUpdate:modelValue": n[1] ||= (e) => m("update:modelValue", e)
		}), {
			default: U(() => [
				e.$slots.leading ? (D(), s("div", sa, [P(e.$slots, "leading", {}, void 0, !0)])) : o("", !0),
				c("div", ca, [c("div", { class: y(["mat-app-bar__primary", te.value]) }, [P(e.$slots, "default", {}, void 0, !0)], 2), e.$slots.subtitle ? (D(), s("div", la, [P(e.$slots, "subtitle", {}, void 0, !0)])) : o("", !0)]),
				n[2] ||= c("span", {
					class: "mat-app-bar__spacer",
					"aria-hidden": "true"
				}, null, -1),
				e.$slots.trailing ? (D(), s("div", ua, [P(e.$slots, "trailing", {}, void 0, !0)])) : o("", !0)
			]),
			_: 3
		}, 16, [
			"app",
			"attach",
			"safe-area",
			"safe-area-size",
			"open",
			"model-value",
			"bordered",
			"mode",
			"z-index",
			"transition",
			"class"
		]), R.value > 0 ? (D(), s("span", {
			key: 0,
			"aria-hidden": "true",
			class: "mat-app-bar__placeholder",
			style: x({ blockSize: `${R.value}px` })
		}, [c("span", {
			ref_key: "scrollSentinelRef",
			ref: k,
			class: "mat-app-bar__scroll-sentinel"
		}, null, 512)], 4)) : o("", !0)], 64));
	}
}), [["__scopeId", "data-v-7cc83713"]]), pa = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatInputBase",
	inheritAttrs: !1
}, {
	__name: "MatInputBase",
	props: {
		control: {
			type: String,
			required: !0,
			validator(e) {
				return ["input", "textarea"].includes(e);
			}
		},
		modelValue: {
			type: String,
			required: !0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		maxLength: {
			type: Number,
			default: void 0
		},
		readonly: {
			type: Boolean,
			default: !1
		},
		required: {
			type: Boolean,
			default: !1
		},
		rows: {
			type: Number,
			default: void 0
		},
		type: {
			type: String,
			default: void 0
		}
	},
	emits: { "update:modelValue": (e) => typeof e == "string" },
	setup(e, { expose: t, emit: n }) {
		let r = $("inputBase", e), i = n, o = j(null);
		function s(e) {
			i("update:modelValue", e.target.value);
		}
		function c() {
			o.value?.focus();
		}
		function l() {
			return o.value;
		}
		return t({
			focusInput: c,
			getInput: l
		}), (e, t) => (D(), a(F(z(r).control), _({
			ref_key: "input",
			ref: o
		}, e.$attrs, {
			class: "mat-input-base",
			disabled: z(r).disabled,
			maxlength: z(r).maxLength,
			readonly: z(r).readonly,
			required: z(r).required,
			rows: z(r).control === "textarea" ? z(r).rows : void 0,
			type: z(r).control === "input" ? z(r).type : void 0,
			value: z(r).modelValue,
			onInput: s
		}), null, 16, [
			"disabled",
			"maxlength",
			"readonly",
			"required",
			"rows",
			"type",
			"value"
		]));
	}
}), [["__scopeId", "data-v-ace9bd51"]]), ma = { class: "mat-search__leading" }, ha = {
	key: 0,
	class: "mat-search__trailing"
}, ga = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatSearch",
	inheritAttrs: !1
}, {
	__name: "MatSearch",
	props: {
		modelValue: {
			type: String,
			default: ""
		},
		label: {
			type: String,
			default: "Search"
		},
		placeholder: {
			type: String,
			default: "Search"
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		readonly: {
			type: Boolean,
			default: !1
		},
		maxLength: {
			type: Number,
			default: void 0
		}
	},
	emits: {
		"update:modelValue": (e) => typeof e == "string",
		search: (e) => typeof e == "string"
	},
	setup(e, { expose: t, emit: n }) {
		let r = $("search", e), a = n, l = ee(), u = j(null), f = i(() => ({
			class: l.class,
			style: l.style
		})), p = i(() => {
			let e = { ...l };
			return delete e.class, delete e.style, e;
		});
		function m() {
			r.disabled || a("search", r.modelValue);
		}
		function h() {
			u.value?.focusInput();
		}
		function g() {
			return u.value?.getInput() ?? null;
		}
		return t({
			focusInput: h,
			getInput: g
		}), (e, t) => (D(), s("form", _(f.value, {
			class: "mat-search mat-sys-typescale-body-large",
			role: "search",
			onSubmit: G(m, ["prevent"])
		}), [
			c("span", ma, [P(e.$slots, "leading", {}, () => [d(Si, {
				disabled: z(r).disabled,
				icon: "search",
				label: z(r).label,
				size: "small",
				type: "button",
				variant: "standard",
				onClick: m
			}, null, 8, ["disabled", "label"])], !0)]),
			d(pa, _({
				ref_key: "inputBase",
				ref: u
			}, p.value, {
				"aria-label": z(r).label,
				control: "input",
				disabled: z(r).disabled,
				"max-length": z(r).maxLength,
				"model-value": z(r).modelValue,
				placeholder: z(r).placeholder,
				readonly: z(r).readonly,
				type: "search",
				onKeydown: ne(G(m, ["prevent"]), ["enter"]),
				"onUpdate:modelValue": t[0] ||= (e) => a("update:modelValue", e)
			}), null, 16, [
				"aria-label",
				"disabled",
				"max-length",
				"model-value",
				"placeholder",
				"readonly",
				"onKeydown"
			]),
			e.$slots.trailing ? (D(), s("span", ha, [P(e.$slots, "trailing", {}, void 0, !0)])) : o("", !0)
		], 16));
	}
}), [["__scopeId", "data-v-7c60e904"]]), _a = 150, va = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatBtnGroup",
	inheritAttrs: !1
}, {
	__name: "MatBtnGroup",
	props: {
		block: {
			type: Boolean,
			default: !1
		},
		variant: {
			type: String,
			default: "standard",
			validator(e) {
				return ["standard", "connected"].includes(e);
			}
		},
		size: {
			type: String,
			default: "small",
			validator(e) {
				return Rt.includes(e);
			}
		},
		shape: {
			type: String,
			default: "round",
			validator(e) {
				return zt.includes(e);
			}
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		selection: {
			type: String,
			default: "none",
			validator(e) {
				return [
					"none",
					"single",
					"multiple"
				].includes(e);
			}
		},
		selected: {
			type: [
				String,
				Number,
				Boolean,
				Array
			],
			default: null
		},
		required: {
			type: Boolean,
			default: !1
		},
		fullWidth: {
			type: Boolean,
			default: !1
		}
	},
	emits: { select(e) {
		return e && Object.hasOwn(e, "value") && Object.hasOwn(e, "nextSelected") && e.originalEvent instanceof MouseEvent;
	} },
	setup(e, { emit: t }) {
		let n = $("btnGroup", e), r = t, a = j(null), o = j(null), c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap(), u = /* @__PURE__ */ new WeakMap(), d = /* @__PURE__ */ new Set(), f, p, m, h = _a, g = !0, y = !1, { colorStyle: b } = bn(i(() => n.color));
		function x(e) {
			return n.selection === "multiple" ? Array.isArray(n.selected) && n.selected.some((t) => Object.is(t, e)) : n.selection === "single" && Object.is(n.selected, e);
		}
		function S(e, t) {
			if (e === void 0) {
				console.warn("MatBtnGroup: selection 不为 none 时，子按钮必须提供 value");
				return;
			}
			let i = x(e);
			if (n.selection === "single") {
				if (i && n.required) return;
				r("select", {
					value: e,
					selected: !i,
					nextSelected: i ? null : e,
					originalEvent: t
				});
				return;
			}
			if (n.selection === "multiple") {
				let a = Array.isArray(n.selected) ? n.selected : [];
				if (i && n.required && a.length === 1) return;
				r("select", {
					value: e,
					selected: !i,
					nextSelected: i ? a.filter((t) => !Object.is(t, e)) : [...a, e],
					originalEvent: t
				});
			}
		}
		O(di, {
			color: i(() => n.color),
			disabled: i(() => n.disabled),
			isSelected: x,
			requestSelection: S,
			selection: i(() => n.selection),
			shape: i(() => n.shape),
			size: i(() => n.size),
			variant: i(() => n.variant)
		});
		function w(e) {
			return e instanceof Element ? e.closest(".mat-button-base") : null;
		}
		function k(e) {
			let t = e.trim().match(/^(\d*\.?\d+)(ms|s)$/);
			if (!t) return null;
			let n = Number.parseFloat(t[1]);
			return t[2] === "s" ? n * 1e3 : n;
		}
		function A() {
			return k(getComputedStyle(a.value).getPropertyValue("--mat-btn-group-size-animation-duration")) ?? _a;
		}
		function M() {
			return typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		}
		function N() {
			f !== void 0 && (globalThis.cancelAnimationFrame(f), f = void 0);
		}
		function F(e, t) {
			let n = e;
			n.style.inlineSize = t.inlineSize, n.style.paddingInlineStart = t.paddingInlineStart, n.style.paddingInlineEnd = t.paddingInlineEnd;
		}
		function I(e) {
			return new Map([...e].map(([e, t]) => [e, {
				inlineSize: Number.parseFloat(t.inlineSize) || 0,
				paddingInlineStart: Number.parseFloat(t.paddingInlineStart) || 0,
				paddingInlineEnd: Number.parseFloat(t.paddingInlineEnd) || 0
			}]));
		}
		function L(e, t, n, r) {
			N();
			let i = performance.now(), a = [...t.keys()], o = Math.round(a.reduce((e, n) => e + t.get(n).inlineSize, 0) * 64);
			if (M() || n === 0) {
				t.forEach((e, t) => {
					F(t, {
						inlineSize: `${e.inlineSize}px`,
						paddingInlineStart: `${e.paddingInlineStart}px`,
						paddingInlineEnd: `${e.paddingInlineEnd}px`
					});
				}), r();
				return;
			}
			let s = (c) => {
				let l = Math.min(1, Math.max(0, (c - i) / n)), u = 1 - (1 - l) ** 3, d = 0;
				if (a.forEach((n, r) => {
					let i = t.get(n), s = e.get(n), c = (e, t) => e + (t - e) * u, l = r === a.length - 1 ? o - d : Math.round(c(s.inlineSize, i.inlineSize) * 64);
					d += l, F(n, {
						inlineSize: `${l / 64}px`,
						paddingInlineStart: `${c(s.paddingInlineStart, i.paddingInlineStart)}px`,
						paddingInlineEnd: `${c(s.paddingInlineEnd, i.paddingInlineEnd)}px`
					});
				}), l < 1) {
					f = globalThis.requestAnimationFrame(s);
					return;
				}
				f = void 0, r();
			};
			f = globalThis.requestAnimationFrame(s);
		}
		function R() {
			N(), d.forEach((e) => {
				let t = e;
				F(t, c.get(t) ?? {
					inlineSize: "",
					paddingInlineStart: "",
					paddingInlineEnd: ""
				}), c.delete(t), l.delete(t);
			}), d.clear(), o.value && delete o.value.dataset.matGroupPressed, m &&= (m.style.removeProperty("--mat-button-visual-scale"), void 0), o.value = null, h = _a, g = !0, y = !1;
		}
		function ee() {
			if (!o.value) return;
			let e = new Map([...d].map((e) => {
				let t = getComputedStyle(e);
				return [e, {
					inlineSize: Number.parseFloat(t.inlineSize) || 0,
					paddingInlineStart: Number.parseFloat(t.paddingInlineStart) || 0,
					paddingInlineEnd: Number.parseFloat(t.paddingInlineEnd) || 0
				}];
			})), t = I(new Map([...d].map((e) => [e, l.get(e)])));
			delete o.value.dataset.matGroupPressed, o.value.style.setProperty("--mat-button-visual-scale", "1"), o.value = null, g = !0, y = !1, L(e, t, h, R);
		}
		function te() {
			if (o.value) {
				if (g) {
					ee();
					return;
				}
				y = !0;
			}
		}
		function B(e, t, n, r) {
			g = !1, y = !1, h = r, L(I(t), I(n), r, () => {
				o.value === e && (g = !0, y && ee());
			}), (M() || r === 0) && (g = !0);
		}
		function H(e) {
			if (n.variant !== "standard" || e.disabled || o.value === e) return;
			let t = e;
			R();
			let r = [...a.value.querySelectorAll(".mat-button-base")], i = r.indexOf(t);
			if (r.length < 2 || i === -1) return;
			let s = Number.parseFloat(getComputedStyle(a.value).getPropertyValue("--mat-btn-group-standard-pressed-width-factor")) || 1.15, f = A(), p = new Map(r.map((e) => {
				let t = getComputedStyle(e);
				return [e, {
					icon: e.classList.contains("mat-btn--icon"),
					inlineSize: u.get(e) ?? e.getBoundingClientRect().width,
					paddingInlineStart: Number.parseFloat(t.paddingInlineStart) || 0,
					paddingInlineEnd: Number.parseFloat(t.paddingInlineEnd) || 0
				}];
			})), h = i === 0 ? [r[1]] : i === r.length - 1 ? [r[i - 1]] : [r[i - 1], r[i + 1]], g = p.get(t).inlineSize * (s - 1), _ = h.reduce((e, t) => {
				let n = p.get(t);
				return e + (n.icon ? n.inlineSize * (s - 1) : n.paddingInlineStart + n.paddingInlineEnd);
			}, 0), v = Math.min(g, _), y = /* @__PURE__ */ new Map(), b = p.get(t);
			y.set(t, {
				inlineSize: `${b.inlineSize + v}px`,
				paddingInlineStart: `${b.paddingInlineStart}px`,
				paddingInlineEnd: `${b.paddingInlineEnd}px`
			}), h.forEach((e) => {
				let t = p.get(e), n = t.paddingInlineStart + t.paddingInlineEnd, r = t.icon ? t.inlineSize * (s - 1) : n, i = _ > 0 ? v * r / _ : 0, a = n > 0 ? i * t.paddingInlineStart / n : 0, o = i - a;
				y.set(e, {
					inlineSize: `${t.inlineSize - i}px`,
					paddingInlineStart: `${t.paddingInlineStart - a}px`,
					paddingInlineEnd: `${t.paddingInlineEnd - o}px`
				});
			}), y.forEach((e, t) => {
				let n = t, r = p.get(n), i = {
					inlineSize: `${r.inlineSize}px`,
					paddingInlineStart: `${r.paddingInlineStart}px`,
					paddingInlineEnd: `${r.paddingInlineEnd}px`
				};
				c.set(n, {
					inlineSize: n.style.inlineSize,
					paddingInlineStart: n.style.paddingInlineStart,
					paddingInlineEnd: n.style.paddingInlineEnd
				}), l.set(n, i), F(n, i), d.add(n);
			}), t.dataset.matGroupPressed = "", t.style.setProperty("--mat-button-visual-scale", ".96"), m = t, o.value = t, B(t, new Map([...d].map((e) => [e, l.get(e)])), y, f);
		}
		function U() {
			p?.disconnect(), !(!a.value || typeof ResizeObserver != "function") && (p ??= new ResizeObserver((e) => {
				e.forEach((e) => {
					let t = (Array.isArray(e.borderBoxSize) ? e.borderBoxSize[0] : e.borderBoxSize)?.inlineSize ?? e.contentRect.width;
					!d.has(e.target) && t > 0 && u.set(e.target, t);
				});
			}), a.value.querySelectorAll(".mat-button-base").forEach((e) => {
				p.observe(e, { box: "border-box" });
			}));
		}
		async function W(e) {
			let t = w(e.target);
			t && (await v(), H(t));
		}
		function ne(e) {
			e.relatedTarget instanceof Node && a.value?.contains(e.relatedTarget) || te();
		}
		async function G(e) {
			if (e.repeat || ![" ", "Enter"].includes(e.key)) return;
			let t = w(e.target);
			t && (await v(), H(t));
		}
		function K() {
			if (n.variant !== "connected" || !a.value) return;
			n.selection === "none" && console.warn("MatBtnGroup: connected 形态应配合 single 或 multiple 选择模式使用");
			let e = [...a.value.querySelectorAll(".mat-button-base")], t = e.some((e) => e.classList.contains("mat-btn--text") || e.classList.contains("mat-btn--standard")), r = new Set(e.flatMap((e) => [...e.classList].filter((e) => /^mat-btn--(?:elevated|filled|filled-tonal|outlined)$/.test(e)).map((e) => e.slice(e.lastIndexOf("--") + 2))));
			t && console.warn("MatBtnGroup: connected 形态不支持 text 或 standard 按钮"), r.size > 1 && console.warn("MatBtnGroup: connected 形态中的子按钮应使用相同视觉层级"), new Set(e.map((e) => e.style.getPropertyValue("--mat-accent-color"))).size > 1 && console.warn("MatBtnGroup: connected 形态中的子按钮应使用相同颜色");
		}
		return T(() => {
			K(), U();
		}), E(U), C(() => {
			p?.disconnect(), R();
		}), V(() => [n.variant, n.selection], async () => {
			R(), await v(), K();
		}), (e, t) => (D(), s("div", _({
			ref_key: "root",
			ref: a
		}, e.$attrs, {
			class: ["mat-btn-group", [
				`mat-btn-group--${z(n).variant}`,
				`mat-btn-group--size-${z(n).size}`,
				`mat-btn-group--shape-${z(n).shape}`,
				{
					"mat-btn-group--block": z(n).block,
					"mat-btn-group--full-width": z(n).variant === "connected" && z(n).fullWidth
				}
			]],
			style: z(b),
			role: "group",
			onFocusout: ne,
			onKeydown: G,
			onKeyupCapture: te,
			onLostpointercaptureCapture: te,
			onPointercancelCapture: te,
			onPointerdown: W,
			onPointerupCapture: te
		}), [P(e.$slots, "default", {}, void 0, !0)], 16));
	}
}), [["__scopeId", "data-v-05cf7ce9"]]), ya = [
	"small",
	"medium",
	"large"
], ba = [
	"primary",
	"secondary",
	"tertiary",
	"primary-container",
	"secondary-container",
	"tertiary-container",
	"error",
	"error-container"
], xa = [
	"button",
	"submit",
	"reset"
];
function Sa(e) {
	return typeof e == "string" && ba.includes(e);
}
//#endregion
//#region src/components/mat-fab/MatFab.vue
var Ca = ["aria-hidden"], wa = ["aria-hidden"], Ta = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatFab",
	inheritAttrs: !1
}, {
	__name: "MatFab",
	props: {
		size: {
			type: String,
			default: "medium",
			validator(e) {
				return ya.includes(e);
			}
		},
		icon: {
			type: String,
			default: void 0,
			validator(e) {
				return e === void 0 || e.trim().length > 0;
			}
		},
		label: {
			type: String,
			default: void 0
		},
		expanded: {
			type: Boolean,
			default: !0
		},
		color: {
			type: String,
			default: "primary-container",
			validator: Sa
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		type: {
			type: String,
			default: "button",
			validator(e) {
				return xa.includes(e);
			}
		},
		app: {
			type: Boolean,
			default: !1
		},
		position: {
			type: String,
			default: "end",
			validator(e) {
				return [
					"start",
					"center",
					"end"
				].includes(e);
			}
		}
	},
	emits: { click(e) {
		return e instanceof MouseEvent;
	} },
	setup(t, { emit: r }) {
		let c = $("fab", t), l = r, f = ee(), p = B(), m = h(Pt, Nt), g = h(Cr, null), v = j(null), y = te(), b = i(() => (p.default?.() ?? []).some((t) => t.type === e ? !1 : typeof t.children != "string" || t.children.trim().length > 0)), x = i(() => c.expanded && b.value), S = i(() => typeof c.icon == "string" && c.icon.trim().length > 0), C = i(() => !x.value), w = i(() => C.value ? f.title ?? c.label : void 0), T = i(() => C.value ? c.label : f["aria-label"]), E = i(() => ({
			small: 24,
			medium: 28,
			large: 36
		})[c.size]), O = i(() => {
			let [e, t] = {
				small: ["title", "medium"],
				medium: ["title", "large"],
				large: ["headline", "small"]
			}[c.size];
			return bi(e, t);
		}), k = i(() => ({
			"--mat-fab-container-color": `var(--mat-sys-color-${c.color})`,
			"--mat-fab-content-color": `var(--mat-sys-color-on-${c.color})`,
			"--mat-fab-state-color": `var(--mat-sys-color-on-${c.color})`
		})), A = i(() => c.app && !!g), M = i(() => A.value ? g.floatingLayer.value : null);
		return H(() => {
			C.value && (!S.value || !c.label || c.label.trim().length === 0) && console.warn("MatFab: 图标模式必须提供非空 label");
		}), (e, t) => A.value ? M.value ? (D(), a(n, {
			key: 1,
			to: M.value
		}, [d(Lt, _({
			ref_key: "buttonElement",
			ref: v
		}, e.$attrs, {
			class: ["mat-fab", [
				`mat-fab--size-${z(c).size}`,
				`mat-fab--position-${z(c).position}`,
				O.value,
				{
					"mat-fab--app-root": !0,
					"mat-fab--extended": x.value,
					"mat-fab--icon-only": C.value
				}
			]],
			style: k.value,
			"aria-label": T.value,
			disabled: z(c).disabled,
			title: C.value ? void 0 : z(f).title,
			type: z(c).type,
			"use-cursor": z(m).useCursor,
			onClick: t[1] ||= (e) => l("click", e)
		}), {
			default: U(() => [
				S.value ? (D(), a(wn, {
					key: 0,
					as: "span",
					class: "mat-fab__icon",
					fill: 1,
					"optical-size": E.value,
					size: "var(--mat-fab-icon-size)",
					"aria-hidden": "true"
				}, {
					default: U(() => [u(R(z(c).icon), 1)]),
					_: 1
				}, 8, ["optical-size"])) : o("", !0),
				b.value ? (D(), s("span", {
					key: 1,
					class: "mat-fab__label",
					"aria-hidden": x.value ? void 0 : "true"
				}, [P(e.$slots, "default", {}, void 0, !0)], 8, wa)) : o("", !0),
				C.value && w.value ? (D(), a(ui, {
					key: 2,
					content: w.value,
					id: `${z(y)}-tooltip`,
					target: v.value
				}, null, 8, [
					"content",
					"id",
					"target"
				])) : o("", !0)
			]),
			_: 3
		}, 16, [
			"class",
			"style",
			"aria-label",
			"disabled",
			"title",
			"type",
			"use-cursor"
		])], 8, ["to"])) : o("", !0) : (D(), a(Lt, _({
			key: 0,
			ref_key: "buttonElement",
			ref: v
		}, e.$attrs, {
			class: ["mat-fab", [
				`mat-fab--size-${z(c).size}`,
				O.value,
				{
					"mat-fab--extended": x.value,
					"mat-fab--icon-only": C.value
				}
			]],
			style: k.value,
			"aria-label": T.value,
			disabled: z(c).disabled,
			title: C.value ? void 0 : z(f).title,
			type: z(c).type,
			"use-cursor": z(m).useCursor,
			onClick: t[0] ||= (e) => l("click", e)
		}), {
			default: U(() => [
				S.value ? (D(), a(wn, {
					key: 0,
					as: "span",
					class: "mat-fab__icon",
					fill: 1,
					"optical-size": E.value,
					size: "var(--mat-fab-icon-size)",
					"aria-hidden": "true"
				}, {
					default: U(() => [u(R(z(c).icon), 1)]),
					_: 1
				}, 8, ["optical-size"])) : o("", !0),
				b.value ? (D(), s("span", {
					key: 1,
					class: "mat-fab__label",
					"aria-hidden": x.value ? void 0 : "true"
				}, [P(e.$slots, "default", {}, void 0, !0)], 8, Ca)) : o("", !0),
				C.value && w.value ? (D(), a(ui, {
					key: 2,
					content: w.value,
					id: `${z(y)}-tooltip`,
					target: v.value
				}, null, 8, [
					"content",
					"id",
					"target"
				])) : o("", !0)
			]),
			_: 3
		}, 16, [
			"class",
			"style",
			"aria-label",
			"disabled",
			"title",
			"type",
			"use-cursor"
		]));
	}
}), [["__scopeId", "data-v-01889ab8"]]), Ea = ["aria-hidden"], Da = { class: "mat-fab-menu__trigger-box" }, Oa = ["aria-hidden"], ka = { class: "mat-fab-menu__trigger-box" }, Aa = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatFabMenu",
	inheritAttrs: !1
}, {
	__name: "MatFabMenu",
	props: {
		size: {
			type: String,
			default: "medium",
			validator(e) {
				return ya.includes(e);
			}
		},
		icon: {
			type: String,
			default: void 0,
			validator(e) {
				return e === void 0 || e.trim().length > 0;
			}
		},
		label: {
			type: String,
			default: void 0
		},
		closeIcon: {
			type: String,
			default: "close"
		},
		closeLabel: {
			type: String,
			default: void 0
		},
		color: {
			type: String,
			default: "primary-container",
			validator: Sa
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		type: {
			type: String,
			default: "button",
			validator(e) {
				return xa.includes(e);
			}
		},
		modelValue: {
			type: Boolean,
			default: void 0
		},
		closeOnClick: {
			type: Boolean,
			default: !0
		},
		closeOnEsc: {
			type: Boolean,
			default: !0
		},
		closeOnClickOutside: {
			type: Boolean,
			default: !0
		}
	},
	emits: {
		"update:modelValue"(e) {
			return typeof e == "boolean";
		},
		open() {
			return !0;
		},
		close() {
			return !0;
		}
	},
	setup(e, { emit: t }) {
		let r = $("fabMenu", e), l = t, f = h(Pt, Nt), p = h(Cr, null), m = j(null), g = j(null), v = j(!1), y = te(), b = i(() => r.modelValue !== void 0), x = i(() => b.value ? !!r.modelValue : v.value), S = i(() => r.closeLabel || "关闭"), w = i(() => r.color.replace(/-container$/, "")), E = i(() => `${w.value}-container`), O = i(() => ({
			"--mat-fab-menu-close-container-color": `var(--mat-sys-color-${w.value})`,
			"--mat-fab-menu-close-content-color": `var(--mat-sys-color-on-${w.value})`,
			"--mat-fab-menu-state-color": `var(--mat-sys-color-on-${w.value})`
		})), k = i(() => !!p), A = i(() => k.value ? p.floatingLayer.value : null);
		function M(e) {
			r.disabled || e !== x.value && (b.value || (v.value = e), l("update:modelValue", e), l(e ? "open" : "close"));
		}
		function N() {
			M(!x.value);
		}
		function F(e) {
			if (!r.closeOnClick) return;
			let t = e.target;
			t instanceof Element && t.closest("button, [role=\"button\"], a") && M(!1);
		}
		function I(e) {
			r.closeOnEsc && x.value && e.key === "Escape" && M(!1);
		}
		function L(e) {
			r.closeOnClickOutside && x.value && m.value && (m.value.contains(e.target) || M(!1));
		}
		return T(() => {
			window.addEventListener("keydown", I), window.addEventListener("pointerdown", L);
		}), C(() => {
			window.removeEventListener("keydown", I), window.removeEventListener("pointerdown", L);
		}), (e, t) => A.value ? (D(), a(n, {
			key: 0,
			to: A.value
		}, [c("div", _({
			ref_key: "rootElement",
			ref: m
		}, e.$attrs, {
			class: ["mat-fab-menu", [`mat-fab-menu--size-${z(r).size}`, {
				"mat-fab-menu--app-root": !0,
				"mat-fab-menu--open": x.value,
				"mat-fab-menu--disabled": z(r).disabled
			}]],
			style: O.value
		}), [c("div", {
			class: "mat-fab-menu__items",
			"aria-hidden": x.value ? void 0 : "true",
			onClick: F
		}, [P(e.$slots, "default", {}, void 0, !0)], 8, Ea), c("div", Da, [P(e.$slots, "trigger", {
			open: x.value,
			toggle: N,
			size: z(r).size,
			color: z(r).color
		}, () => [d(Ta, {
			class: "mat-fab-menu__trigger-fab",
			color: E.value,
			disabled: z(r).disabled,
			icon: z(r).icon,
			label: z(r).label,
			size: z(r).size,
			type: z(r).type,
			"aria-haspopup": "true",
			"aria-expanded": String(x.value),
			onClick: t[0] ||= (e) => M(!0)
		}, null, 8, [
			"color",
			"disabled",
			"icon",
			"label",
			"size",
			"type",
			"aria-expanded"
		]), d(Lt, {
			ref_key: "closeButtonElement",
			ref: g,
			class: "mat-fab-menu__close-btn",
			"aria-label": S.value,
			disabled: z(r).disabled,
			type: z(r).type,
			"use-cursor": z(f).useCursor,
			onClick: t[1] ||= (e) => M(!1)
		}, {
			default: U(() => [d(wn, {
				as: "span",
				class: "mat-fab-menu__close-icon",
				fill: 1,
				"optical-size": 24,
				size: "24px",
				"aria-hidden": "true"
			}, {
				default: U(() => [u(R(z(r).closeIcon || "close"), 1)]),
				_: 1
			}), S.value ? (D(), a(ui, {
				key: 0,
				content: S.value,
				id: `${z(y)}-close-tooltip`,
				target: g.value
			}, null, 8, [
				"content",
				"id",
				"target"
			])) : o("", !0)]),
			_: 1
		}, 8, [
			"aria-label",
			"disabled",
			"type",
			"use-cursor"
		])], !0)])], 16)], 8, ["to"])) : (D(), s("div", _({
			key: 1,
			ref_key: "rootElement",
			ref: m
		}, e.$attrs, {
			class: ["mat-fab-menu", [`mat-fab-menu--size-${z(r).size}`, {
				"mat-fab-menu--open": x.value,
				"mat-fab-menu--disabled": z(r).disabled
			}]],
			style: O.value
		}), [c("div", {
			class: "mat-fab-menu__items",
			"aria-hidden": x.value ? void 0 : "true",
			onClick: F
		}, [P(e.$slots, "default", {}, void 0, !0)], 8, Oa), c("div", ka, [P(e.$slots, "trigger", {
			open: x.value,
			toggle: N,
			size: z(r).size,
			color: z(r).color
		}, () => [d(Ta, {
			class: "mat-fab-menu__trigger-fab",
			color: E.value,
			disabled: z(r).disabled,
			icon: z(r).icon,
			label: z(r).label,
			size: z(r).size,
			type: z(r).type,
			"aria-haspopup": "true",
			"aria-expanded": String(x.value),
			onClick: t[2] ||= (e) => M(!0)
		}, null, 8, [
			"color",
			"disabled",
			"icon",
			"label",
			"size",
			"type",
			"aria-expanded"
		]), d(Lt, {
			ref_key: "closeButtonElement",
			ref: g,
			class: "mat-fab-menu__close-btn",
			"aria-label": S.value,
			disabled: z(r).disabled,
			type: z(r).type,
			"use-cursor": z(f).useCursor,
			onClick: t[3] ||= (e) => M(!1)
		}, {
			default: U(() => [d(wn, {
				as: "span",
				class: "mat-fab-menu__close-icon",
				fill: 1,
				"optical-size": 24,
				size: "24px",
				"aria-hidden": "true"
			}, {
				default: U(() => [u(R(z(r).closeIcon || "close"), 1)]),
				_: 1
			}), S.value ? (D(), a(ui, {
				key: 0,
				content: S.value,
				id: `${z(y)}-close-tooltip`,
				target: g.value
			}, null, 8, [
				"content",
				"id",
				"target"
			])) : o("", !0)]),
			_: 1
		}, 8, [
			"aria-label",
			"disabled",
			"type",
			"use-cursor"
		])], !0)])], 16));
	}
}), [["__scopeId", "data-v-76aa1a6c"]]), ja = ["src"], Ma = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatImage",
	inheritAttrs: !1
}, {
	__name: "MatImage",
	props: {
		src: {
			type: String,
			required: !0,
			validator(e) {
				return e === void 0 || e.length > 0;
			}
		},
		radius: {
			type: [Number, String],
			default: void 0,
			validator: (e) => $n(e, { property: "border-radius" })
		},
		fit: {
			type: String,
			default: "cover",
			validator(e) {
				return ["cover", "contain"].includes(e);
			}
		},
		outline: {
			type: Boolean,
			default: !0
		},
		aspectRatio: {
			type: [Number, String],
			default: void 0,
			validator: (e) => $n(e, {
				property: "aspect-ratio",
				positive: !0
			})
		},
		imgClass: {
			type: [
				String,
				Array,
				Object
			],
			default: void 0
		},
		imgStyle: {
			type: [
				String,
				Array,
				Object
			],
			default: void 0
		}
	},
	setup(e) {
		let t = $("image", e), n = ee(), r = i(() => ({
			class: n.class,
			style: n.style
		})), a = i(() => Object.fromEntries(Object.entries(n).filter(([e]) => !["class", "style"].includes(e)))), o = i(() => ({
			aspectRatio: nr(t.aspectRatio, {
				property: "aspect-ratio",
				positive: !0
			}),
			borderRadius: t.radius === void 0 ? "var(--mat-sys-shape-corner-extra-large)" : tr(t.radius, {
				property: "border-radius",
				fallback: "var(--mat-sys-shape-corner-extra-large)"
			}),
			outline: t.outline ? "1px solid var(--mat-sys-color-outline)" : void 0
		})), l = i(() => {
			let e = { objectFit: t.fit };
			return typeof t.imgStyle == "string" ? [e, t.imgStyle] : Array.isArray(t.imgStyle) ? [e, ...t.imgStyle] : {
				...e,
				...t.imgStyle
			};
		});
		return (e, n) => (D(), s("div", _(r.value, {
			class: "mat-image",
			style: o.value
		}), [c("img", _(a.value, {
			class: ["mat-image__img", z(t).imgClass],
			style: l.value,
			src: z(t).src
		}), null, 16, ja)], 16));
	}
}), [["__scopeId", "data-v-d5f3cb83"]]), Na = Symbol("mat-carousel-context");
function Pa(e) {
	O(Na, e);
}
function Fa() {
	return h(Na, null);
}
//#endregion
//#region src/components/mat-carousel/carousel-variants.js
var Ia = Object.freeze([
	"multi-browse",
	"uncontained",
	"uncontained-multi-aspect",
	"hero",
	"hero-center-aligned",
	"full-screen"
]);
function La(e) {
	return typeof e == "string" && Ia.includes(e);
}
//#endregion
//#region src/components/mat-carousel/MatCarousel.vue
var Ra = ["aria-label"], za = { class: "mat-carousel__canvas" }, Ba = 56, Va = 16, Ha = 8, Ua = 8, Wa = 140, Ga = 560, Ka = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatCarousel",
	inheritAttrs: !1
}, {
	__name: "MatCarousel",
	props: {
		variant: {
			type: String,
			default: "multi-browse",
			validator: La
		},
		switchOnClick: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let n = $("carousel", e), r = ee(), a = j(null), l = [], u = /* @__PURE__ */ new WeakMap(), d, f, p, m, h, g, v, y, b, S = "", w = 64, E = j([]), O = i(() => n.variant === "full-screen"), k = i(() => [
			"multi-browse",
			"hero",
			"hero-center-aligned"
		].includes(n.variant)), A = i(() => {
			let e = r["aria-label"];
			return typeof e == "string" && e.length > 0 ? e : void 0;
		});
		Pa({
			registerItem(e) {
				l.push(e), Y();
			},
			unregisterItem(e) {
				let t = l.indexOf(e);
				t >= 0 && l.splice(t, 1), Y();
			}
		});
		function M(e) {
			let t = e.getBoundingClientRect(), n = k.value ? Va : 0;
			return Math.max(t.width - Va - n, 0);
		}
		function F(e, t) {
			let n, r = !0;
			if (e === "multi-browse") n = t / 2;
			else if (e === "hero" || e === "hero-center-aligned") {
				r = !1;
				let i = e === "hero-center-aligned", a = t >= 1400 ? 3 : t >= 840 ? 2 : 1;
				if (a === 1) n = t - 128;
				else {
					let e = i ? 2 : 1, r = a + e - 1, o = t - e * Ba - r * Ha;
					n = Math.max(o / a, Ba);
				}
			} else r = !1, n = t - 64;
			return r ? Math.min(Math.max(n, 0), Ga) : Math.max(n, 0);
		}
		function I(e, t) {
			return 50 + Math.min(Math.max(e / Math.max(t, 1), -1), 1) * 50;
		}
		function L(e) {
			return globalThis.getComputedStyle?.(e).direction === "rtl";
		}
		function R() {
			let e = a.value;
			if (!e || l.length === 0) return;
			let t = O.value, r = !t && L(e), i = e.getBoundingClientRect();
			if (t) {
				let e = i.top;
				l.forEach(({ element: t }) => {
					if (!t) return;
					let n = t.getBoundingClientRect(), r = Math.max(n.height, 1), i = n.top - e;
					t.style.setProperty("--mat-carousel-object-position", `50% ${I(-i, r)}%`);
				}), E.value.length > 0 && (E.value = []);
				return;
			}
			let o = M(e), s = n.variant === "hero-center-aligned", c = (i.width - Va) / 2, d = l.map((e) => {
				let { element: t, getWidth: r } = e;
				if (r() !== void 0) return r();
				if (n.variant === "uncontained-multi-aspect") {
					if (t) {
						if (!u.has(t)) {
							let e = t.getBoundingClientRect().width;
							e && e > 0 && u.set(t, e);
						}
						return u.get(t) ?? (t.getBoundingClientRect().width || 0);
					}
					return 0;
				}
				return F(n.variant, o);
			}), f = Math.max(...d, 0), p = f + Ha;
			w = p;
			let m = s ? Math.max(c - f / 2, 0) : 0, h = i.width - Va, g = d.reduce((e, t) => e + t, 0) + Math.max(d.length - 1, 0) * Ha, _ = k.value && !s && g <= h, v = Math.max(d.length - 1, 0), y = s ? m + v * p + f / 2 - c : v * p, b = _ || !k.value ? m + g + (k.value ? 0 : Va) : y + h;
			e.style.setProperty("--mat-carousel-canvas-size", `${b}px`);
			let x = l.map((e, t) => {
				let n = d[t];
				return !k.value || _ ? d.slice(0, t).reduce((e, t) => e + t + Ha, 0) : s ? m + t * p + n / 2 - c : t * p;
			}), C = x.join(",");
			C !== S && (S = C, E.value = x);
			let T = r ? -e.scrollLeft : e.scrollLeft, D = k.value && !_ ? (e) => {
				let t = Array(d.length).fill(0), r = Array(d.length).fill(0), a = d.length - 1, c = !s && e === a, l = e > 0;
				t[e] = s ? i.width / 2 - d[e] / 2 : c ? h - d[e] : l ? 80 : Va, r[e] = d[e];
				let u = (e, n, i) => {
					for (let a = e; a <= n; a += 1) t[a] = i, r[a] = 0;
				};
				if (s) {
					let n = o >= 1400 ? 3 : o >= 840 ? 2 : 1, s = n * d[e] + (n - 1) * Ha, c = (i.width - s) / 2;
					l && (t[e - 1] = c - Ha - Ba, r[e - 1] = Ba, u(0, e - 2, t[e - 1]));
					let f = c;
					for (let i = e; i < e + n && i <= a; i += 1) t[i] = f, r[i] = d[i], f += d[i] + Ha;
					let p = e + n;
					p <= a && (t[p] = f, r[p] = Ba, u(p + 1, a, h));
				} else if (n.variant === "multi-browse") {
					let n = l ? 80 : Va, i = h - Ba, o = Math.max(i - Ha - (n + d[e]), 0), s = Math.max(o - Ha, 0), c = (f + Ba) / 2, p = Math.min(Math.round((s + Ha) / (c + Ha)), 4);
					for (; p > 0 && (s - (p - 1) * Ha) / p <= 64;) --p;
					let m = p === 0 && o > 0 ? d[e] + o : d[e], g = p + 1, _ = a - e, v, y = !1;
					if (e === a) p === 0 && l && m < h - n ? (v = n, m = h - n) : v = h - m, y = !0;
					else if (d.length > 3 && _ < g) {
						let e = Math.max(_ - 1, 0) * ((p > 0 ? (s - (p - 1) * Ha) / p : c) + Ha) + Ba;
						v = h - e - Ha - m, y = !0;
					} else v = n;
					if (t[e] = v, r[e] = m, y) {
						let n = v + m + Ha, o = Math.max(_ - 1, 0), s = Math.max(i - Ha - n, 0), l = o > 0 ? (s - (o - 1) * Ha) / o : 0;
						for (let i = e + 1; i <= e + o; i += 1) r[i] = l, t[i] = n, n += l + Ha;
						e < a && (t[a] = i, r[a] = Ba);
						let d = Math.max(v - Ha - Va, 0), f = e;
						if (f > 1 && d > 0) {
							let n = Math.max(d - Ba - Ha, 0), i = Math.min(Math.round((n + Ha) / (c + Ha)), f - 1);
							for (; i > 0 && (n - (i - 1) * Ha) / i <= 64;) --i;
							if (i > 0) {
								let a = (n - (i - 1) * Ha) / i, o = v - Ha;
								for (let n = e - 1; n >= e - i; --n) o -= a, r[n] = a, t[n] = o, o -= Ha;
								let s = e - i - 1;
								t[s] = Va, r[s] = Ba, u(0, s - 1, Va);
							} else t[e - 1] = Va, r[e - 1] = Ba, u(0, e - 2, Va);
						} else if (f > 0) {
							let n = d > 0 ? Va : v - Ha - Ba;
							t[e - 1] = n, r[e - 1] = Ba, u(0, e - 2, n);
						}
					} else if (l && (t[e - 1] = Va, r[e - 1] = Ba, u(0, e - 2, Va)), e + 1 <= a) {
						let n = v + m + Ha, o = Math.min(e + p, a - 1), c = Math.max(o - e, 0) > 0 ? (s - (p - 1) * Ha) / p : 0;
						for (let i = e + 1; i <= o; i += 1) r[i] = c, t[i] = n, n += c + Ha;
						let l = o + 1;
						l <= a && (t[l] = i, r[l] = Ba, u(l + 1, a, h));
					}
				} else if (!c) {
					let n = o >= 1400 ? 3 : o >= 840 ? 2 : 1, i = l ? 80 : Va;
					if (l && (t[e - 1] = Va, r[e - 1] = Ba, u(0, e - 2, Va)), n === 1) t[e] = i, r[e] = d[e], e === 0 ? (t[1] = i + d[0] + Ha, r[1] = Ba, 2 <= a && (t[2] = t[1] + Ba + Ha, r[2] = Ba), u(3, a, h)) : e + 1 <= a && (t[e + 1] = h - Ba, r[e + 1] = Ba, u(e + 2, a, h));
					else {
						let o = i;
						for (let i = e; i < e + n && i <= a; i += 1) t[i] = o, r[i] = d[i], o += d[i] + Ha;
						let s = e + n;
						s <= a && (o <= h - Ba ? (t[s] = o, r[s] = Ba, u(s + 1, a, h)) : u(s, a, h));
					}
				} else if (l) {
					let n = o >= 1400 ? 3 : o >= 840 ? 2 : 1;
					if (n === 1) t[e] = h - d[e], r[e] = d[e], t[e - 1] = Va, r[e - 1] = Ba, u(0, e - 2, Va);
					else {
						let i = h;
						for (let a = e; a > e - n && a >= 0; --a) i -= d[a], t[a] = i, r[a] = d[a], i -= Ha;
						let a = e - n;
						a >= 0 && (t[a] = Va, r[a] = Ba, u(0, a - 1, Va));
					}
				}
				return {
					positions: t,
					widths: r
				};
			} : null, A = 0, j = 0, N, P, R = 0;
			if (D) {
				for (; A < d.length - 1 && x[A + 1] <= T;) A += 1;
				j = Math.min(A + 1, d.length - 1);
				let e = Math.max(x[j] - x[A], 1);
				R = Math.min(Math.max((T - x[A]) / e, 0), 1), N = D(A), P = D(j);
			}
			let z = m;
			l.forEach((e, t) => {
				let { element: r } = e;
				if (!r) return;
				let i = n.variant === "uncontained-multi-aspect" && e.getWidth() === void 0, a = d[t], o = z, s = i && (r.getBoundingClientRect().width || Number.parseFloat(r.style.inlineSize)) || a;
				if (!k.value || _) {
					z += s + Ha, r.style.insetInlineStart = `${o}px`, r.style.inlineSize = `${s}px`;
					let e = o - T;
					r.style.setProperty("--mat-carousel-object-position", _ ? "50% 50%" : `${I(e, s)}% 50%`);
					return;
				}
				let c = x[t] - T, l = N.positions[t] + (P.positions[t] - N.positions[t]) * R + T - Va, u = N.widths[t] + (P.widths[t] - N.widths[t]) * R;
				r.style.insetInlineStart = `${l}px`, r.style.inlineSize = `${Math.max(u, 0)}px`, r.style.zIndex = t === A || t === j ? "1" : "", r.style.setProperty("--mat-carousel-object-position", `${I(c, p)}% 50%`);
			});
		}
		function te() {
			b !== void 0 && (globalThis.cancelAnimationFrame?.(b), b = void 0);
		}
		function B() {
			let e = v ?? [];
			if (e.length < 2) return;
			let t = e[e.length - 1], n = e[e.length - 2];
			for (let r = e.length - 3; r >= 0 && !(t.time - e[r].time > 120); --r) n = e[r];
			let r = t.time - n.time;
			if (!(r < 1)) return Math.abs(t.x - n.x) / r * 1e3;
		}
		function H(e, t = {}) {
			let n = a.value;
			if (!n) return;
			te();
			let r = n.scrollLeft, i = e - r;
			if (Math.abs(i) < 1) {
				n.scrollLeft = e;
				return;
			}
			if (globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? !1) {
				n.scrollLeft = e;
				return;
			}
			n.classList.add("mat-carousel__scroller--settling");
			let o = t.releaseSpeed, s = Math.min(Math.max(Number.isFinite(o) && o > 0 ? Math.abs(i) * 2e3 / o : 120 + Math.abs(i) * .75, 180), 420), c = performance.now(), l = (e) => {
				let t = Math.min(Math.max((e - c) / s, 0), 1), a = 1 - (1 - t) ** 2;
				n.scrollLeft = r + i * a, t < 1 ? b = globalThis.requestAnimationFrame?.(l) : (b = void 0, n.classList.remove("mat-carousel__scroller--settling"));
			};
			b = globalThis.requestAnimationFrame?.(l);
		}
		function U(e) {
			let t = a.value;
			if (!n.switchOnClick || !t || O.value || g) return;
			let r = e.target;
			if (!(r instanceof Element)) return;
			let i = r.closest(".mat-carousel-item");
			if (!i) return;
			let o = l.findIndex((e) => e.element === i);
			if (o < 0) return;
			let s = E.value[o];
			s != null && H(L(t) ? -s : s);
		}
		function W(e) {
			if (O.value || e.pointerType !== "mouse" && e.pointerType !== "touch" || e.button !== 0) return;
			let t = a.value;
			t && (globalThis.clearTimeout(y), y = void 0, te(), t.scrollTo?.({
				left: t.scrollLeft,
				behavior: "instant"
			}), p = e.pointerId, m = e.clientX, h = t.scrollLeft, g = !1, v = [{
				x: e.clientX,
				time: performance.now()
			}]);
		}
		function ne(e) {
			if (e.pointerId !== p) return;
			let t = a.value;
			if (!t) return;
			v?.push({
				x: e.clientX,
				time: performance.now()
			}), v !== void 0 && v.length > 6 && v.shift();
			let n = e.clientX - m;
			!g && Math.abs(n) < Ua || (g || (g = !0, t.setPointerCapture?.(e.pointerId), t.classList.add("mat-carousel__scroller--dragging"), t.classList.remove("mat-carousel__scroller--settling")), e.preventDefault(), t.scrollLeft = h - (L(t) ? -n : n));
		}
		function K(e) {
			let t = a.value;
			if (!t || O.value || p !== void 0) return;
			let n = L(t), r = n ? -t.scrollLeft : t.scrollLeft, i = E.value.filter((e) => e != null), o = i.length > 0 ? i : l.map(({ element: e }) => Number.parseFloat(e?.style.insetInlineStart) || 0);
			if (o.length === 0) return;
			let s = o[0];
			o.forEach((e) => {
				Math.abs(e - r) < Math.abs(s - r) && (s = e);
			}), H(n ? -s : s, { releaseSpeed: e });
		}
		function q(e) {
			if (e.pointerId !== p) return;
			let t = B();
			if (p = void 0, v = void 0, e.type === "pointercancel") {
				te(), a.value?.classList.remove("mat-carousel__scroller--dragging", "mat-carousel__scroller--settling");
				return;
			}
			K(g ? t : void 0), a.value?.classList.remove("mat-carousel__scroller--dragging"), globalThis.setTimeout(() => {
				g = !1;
			}, 0);
		}
		function J(e) {
			if (O.value || e.ctrlKey) return;
			let t = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : 0, n = a.value;
			t === 0 || !n || n.scrollWidth - n.clientWidth <= 0 || (e.preventDefault(), globalThis.clearTimeout(y), te(), n.classList.add("mat-carousel__scroller--dragging"), n.classList.remove("mat-carousel__scroller--settling"), n.scrollLeft += t, y = globalThis.setTimeout(() => {
				y = void 0, K(), n.classList.remove("mat-carousel__scroller--dragging");
			}, Wa));
		}
		function re(e) {
			if (O.value) return;
			let t = a.value;
			if (!t) return;
			let n = L(t), r = e.key === "ArrowRight" !== n;
			if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
			e.preventDefault();
			let i = t.scrollWidth - t.clientWidth;
			if (e.key === "Home") {
				t.scrollTo({
					left: n ? -i : 0,
					behavior: "smooth"
				});
				return;
			}
			if (e.key === "End") {
				t.scrollTo({
					left: n ? 0 : i,
					behavior: "smooth"
				});
				return;
			}
			let o = w * (r ? 1 : -1);
			t.scrollBy({
				left: o,
				behavior: "smooth"
			});
		}
		function Y() {
			if (typeof globalThis.requestAnimationFrame != "function") {
				R();
				return;
			}
			globalThis.requestAnimationFrame(() => {
				R();
			});
		}
		return V(() => n.variant, Y), T(() => {
			typeof ResizeObserver < "u" && a.value && (d = new ResizeObserver(() => {
				u = /* @__PURE__ */ new WeakMap(), Y();
			}), d.observe(a.value)), typeof MutationObserver < "u" && a.value && (f = new MutationObserver(Y), f.observe(a.value, {
				childList: !0,
				subtree: !0
			})), R(), Y(), globalThis.requestAnimationFrame?.(() => {
				a.value?.classList.add("mat-carousel__scroller--snapping");
			});
		}), C(() => {
			globalThis.clearTimeout(y), te(), d?.disconnect(), f?.disconnect();
		}), (e, i) => (D(), s("div", _(z(r), { class: ["mat-carousel", `mat-carousel--${z(n).variant}`] }), [c("div", {
			ref_key: "scroller",
			ref: a,
			class: "mat-carousel__scroller",
			role: "group",
			tabindex: "0",
			"aria-label": A.value,
			onScroll: Y,
			onClickCapture: U,
			onDragstart: i[0] ||= G(() => {}, ["prevent"]),
			onKeydown: re,
			onPointerdown: W,
			onPointermove: ne,
			onPointerup: q,
			onPointercancel: q,
			onWheel: J
		}, [c("div", za, [P(e.$slots, "default", {}, void 0, !0), (D(!0), s(t, null, N(E.value, (e, n) => (D(), s(t, { key: `mark-${n}` }, [e === null ? o("", !0) : (D(), s("span", {
			key: 0,
			class: "mat-carousel__snap-mark",
			style: x({ insetInlineStart: `${e}px` }),
			"aria-hidden": "true"
		}, null, 4))], 64))), 128))])], 40, Ra)], 16));
	}
}), [["__scopeId", "data-v-6e3a2b25"]]), qa = {
	key: 0,
	class: "mat-carousel-item__content"
}, Ja = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatCarouselItem",
	inheritAttrs: !1
}, {
	__name: "MatCarouselItem",
	props: {
		src: {
			type: String,
			required: !0,
			validator(e) {
				return e === void 0 || e.length > 0;
			}
		},
		alt: {
			type: String,
			default: void 0
		},
		aspectRatio: {
			type: [Number, String],
			default: void 0,
			validator: (e) => $n(e, {
				property: "aspect-ratio",
				positive: !0
			})
		},
		width: {
			type: Number,
			default: void 0,
			validator: (e) => e === void 0 || Number.isFinite(e) && e > 0
		}
	},
	setup(e) {
		let t = $("carouselItem", e), n = ee(), r = B(), a = j(null), c = Fa(), l = {
			element: void 0,
			getWidth: () => t.width
		}, u = i(() => ({ aspectRatio: nr(t.aspectRatio, {
			property: "aspect-ratio",
			positive: !0
		}) }));
		return T(() => {
			l.element = a.value, c?.registerItem(l);
		}), C(() => {
			c?.unregisterItem(l);
		}), (e, i) => (D(), s("div", _({
			ref_key: "root",
			ref: a
		}, z(n), {
			class: "mat-carousel-item",
			style: u.value
		}), [d(Ma, {
			class: "mat-carousel-item__visual",
			src: z(t).src,
			alt: z(t).alt,
			radius: 0,
			outline: !1,
			fit: "cover",
			"img-style": "object-position: var(--mat-carousel-object-position, 50% 50%);"
		}, null, 8, ["src", "alt"]), z(r).default ? (D(), s("div", qa, [P(e.$slots, "default", {}, void 0, !0)])) : o("", !0)], 16));
	}
}), [["__scopeId", "data-v-0025efeb"]]), Ya = 8, Xa = 6;
function Za(e, t) {
	return e && globalThis.getComputedStyle(e).direction === "rtl" ? t > 0 ? "start" : "end" : t > 0 ? "end" : "start";
}
function Qa(e) {
	let t = null, n, r = 0, i = 0, a = !1, o = null, s = [], c;
	function l(e) {
		t?.releasePointerCapture?.(e.pointerId), a = !1, o = null, s = [], n = void 0;
	}
	function u() {
		if (s.length < 2) return 0;
		let e = s[0], t = s[s.length - 1], n = t.time - e.time;
		return n < 32 ? 0 : (t.x - e.x) / n;
	}
	function d() {
		c = (e) => {
			e.stopPropagation(), e.preventDefault(), t?.removeEventListener("click", c, !0), c = void 0;
		}, t?.addEventListener("click", c, !0);
	}
	function f(e) {
		a || e.pointerType === "mouse" || !e.isPrimary || (n = e.pointerId, r = e.clientX, i = e.clientY, a = !0, s = [{
			x: e.clientX,
			time: performance.now()
		}], t?.setPointerCapture?.(e.pointerId));
	}
	function p(c) {
		if (!a || c.pointerId !== n) return;
		let u = c.clientX - r, d = c.clientY - i;
		if (!(!o && Math.abs(u) < Ya)) {
			if (!o) {
				if (Math.abs(u) <= Math.abs(d)) {
					l(c);
					return;
				}
				o = Za(t, u), e.onStart?.({
					direction: o,
					deltaX: u,
					deltaY: d
				});
			}
			s.push({
				x: c.clientX,
				time: performance.now()
			}), s.length > Xa && s.shift(), e.onMove?.({
				direction: o,
				deltaX: u,
				deltaY: d
			});
		}
	}
	function m(i) {
		if (!a || i.pointerId !== n) return;
		let s = i.clientX - r, c = i.type === "pointercancel", f = o ?? Za(t, s), p = u(), m = o !== null;
		l(i), d(), m && e.onEnd?.({
			direction: f,
			deltaX: s,
			velocity: p,
			cancelled: c
		});
	}
	function h() {
		t && (c &&= (t.removeEventListener("click", c, !0), void 0), t.removeEventListener("pointerdown", f), t.removeEventListener("pointermove", p), t.removeEventListener("pointerup", m), t.removeEventListener("pointercancel", m), t = null, a = !1, o = null, s = [], n = void 0);
	}
	function g(e) {
		t !== e && (h(), e instanceof HTMLElement && (t = e, t.addEventListener("pointerdown", f), t.addEventListener("pointermove", p), t.addEventListener("pointerup", m), t.addEventListener("pointercancel", m)));
	}
	return {
		bind: g,
		destroy: h
	};
}
//#endregion
//#region src/components/use-roving-focus.js
function $a(e) {
	let t = /* @__PURE__ */ new Map(), n = null, r, i = !1;
	function a() {
		return e.root.value ? [...e.root.value.querySelectorAll(e.selector)].filter((e) => e instanceof HTMLElement).filter((n) => {
			let r = t.has(n) ? t.get(n) : n.getAttribute("tabindex");
			return r !== null && Number(r) < 0 ? !1 : e.isAvailable?.(n) ?? !0;
		}) : [];
	}
	function o(e) {
		t.has(e) || t.set(e, e.getAttribute("tabindex"));
	}
	function s(e) {
		let n = t.get(e);
		n === null ? e.removeAttribute("tabindex") : n !== void 0 && e.setAttribute("tabindex", n), t.delete(e);
	}
	function c() {
		[...t.keys()].forEach(s), n = null, r?.disconnect(), r = void 0;
	}
	function l() {
		i = !1;
		let r = a(), c = new Set(r);
		[...t.keys()].forEach((e) => {
			c.has(e) || s(e);
		}), (!n || !c.has(n)) && (n = e.findInitial?.(r) ?? r[0] ?? null), r.forEach((e) => {
			o(e), e.setAttribute("tabindex", e === n ? "0" : "-1");
		});
	}
	function u() {
		i || (i = !0, queueMicrotask(l));
	}
	function d(e) {
		e && (n = e, l(), e.focus());
	}
	function f() {
		d(a()[0] ?? null);
	}
	function p() {
		d(a().at(-1) ?? null);
	}
	function m(e, t) {
		let n = a(), r = n.indexOf(e);
		r === -1 || n.length === 0 || d(n[(r + t + n.length) % n.length]);
	}
	function h(e) {
		let t = a();
		e.target instanceof HTMLElement && t.includes(e.target) && (n = e.target, l());
	}
	function g() {
		r?.disconnect(), r = void 0, e.root.value && (r = new MutationObserver(u), r.observe(e.root.value, {
			attributes: !0,
			attributeFilter: e.observedAttributes ?? ["aria-disabled", "disabled"],
			childList: !0,
			subtree: !0
		}), u());
	}
	function _() {
		n = null;
	}
	return C(c), {
		collect: a,
		focusFirst: f,
		focusLast: p,
		handleFocusIn: h,
		move: m,
		observe: g,
		queueRefresh: u,
		refresh: l,
		resetActive: _,
		restore: c
	};
}
//#endregion
//#region src/components/mat-tabs/tabs-context.js
var eo = Symbol("mat-tabs"), to = ["inert", "aria-hidden"], no = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({ name: "MatTabContent" }, {
	__name: "MatTabContent",
	props: { value: {
		type: [
			String,
			Number,
			Boolean
		],
		default: void 0
	} },
	setup(e) {
		let t = $("tabContent", e), n = h(eo, null), r = i(() => n?.isSelected(t.value) ?? !1);
		return (e, t) => (D(), s("div", {
			class: "mat-tab-content",
			role: "tabpanel",
			inert: r.value ? void 0 : "",
			"aria-hidden": r.value ? void 0 : "true"
		}, [P(e.$slots, "default", {}, void 0, !0)], 8, to));
	}
}), [["__scopeId", "data-v-ec8f040a"]]), ro = [
	"top-start",
	"top",
	"top-end",
	"end",
	"bottom-end",
	"bottom",
	"bottom-start",
	"start",
	"inline"
];
function io(e) {
	return !e || typeof e != "object" || Array.isArray(e) || Object.keys(e).some((e) => !["inline", "block"].includes(e)) ? !1 : ["inline", "block"].every((t) => $n(e[t], {
		property: "margin",
		allowNegative: !0
	}));
}
//#endregion
//#region src/components/mat-badge/MatBadge.vue
var ao = ["data-dot", "data-border"], oo = ["data-dot", "data-border"], so = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatBadge",
	inheritAttrs: !1
}, {
	__name: "MatBadge",
	props: {
		content: {
			type: [String, Number],
			default: void 0
		},
		dot: {
			type: Boolean,
			default: !1
		},
		location: {
			type: String,
			default: "top-end",
			validator: (e) => ro.includes(e)
		},
		offset: {
			type: Object,
			default: () => ({
				inline: 0,
				block: 0
			}),
			validator: io
		},
		color: {
			type: String,
			default: "error",
			validator: Kt
		},
		border: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = $("badge", e), n = ee(), { colorStyle: r } = bn(i(() => t.color)), a = i(() => t.location === "inline"), c = i(() => t.content !== void 0 && String(t.content).length > 0), l = i(() => t.dot || c.value), u = i(() => t.dot ? void 0 : t.content);
		function d(e) {
			let t = tr(e ?? 0, {
				property: "margin",
				allowNegative: !0,
				fallback: "0px"
			});
			return t === "0" ? "0px" : t;
		}
		let f = i(() => ({
			...r.value,
			"--mat-badge-offset-inline": a.value ? void 0 : d(t.offset?.inline),
			"--mat-badge-offset-block": a.value ? void 0 : d(t.offset?.block)
		}));
		return (e, r) => a.value && l.value ? (D(), s("span", _({ key: 0 }, z(n), {
			class: ["mat-badge__indicator mat-badge__indicator--inline", {
				"mat-badge__indicator--dot": z(t).dot,
				"mat-badge__indicator--border": z(t).border
			}],
			style: f.value,
			"aria-hidden": "true",
			"data-dot": z(t).dot ? "" : void 0,
			"data-border": z(t).border ? "" : void 0
		}), R(u.value), 17, ao)) : a.value ? o("", !0) : (D(), s("span", _({ key: 1 }, z(n), { class: "mat-badge" }), [P(e.$slots, "default", {}, void 0, !0), l.value ? (D(), s("span", {
			key: 0,
			class: y(["mat-badge__indicator", [`mat-badge__indicator--${z(t).location}`, {
				"mat-badge__indicator--dot": z(t).dot,
				"mat-badge__indicator--border": z(t).border
			}]]),
			style: x(f.value),
			"aria-hidden": "true",
			"data-dot": z(t).dot ? "" : void 0,
			"data-border": z(t).border ? "" : void 0
		}, R(u.value), 15, oo)) : o("", !0)], 16));
	}
}), [["__scopeId", "data-v-a4190aa1"]]), co = { class: "mat-tab-item__content" }, lo = {
	key: 0,
	class: "mat-tab-item__icon-wrap"
}, uo = {
	key: 1,
	class: "mat-tab-item__label-wrap"
}, fo = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({ name: "MatTabItem" }, {
	__name: "MatTabItem",
	props: {
		value: {
			type: [
				String,
				Number,
				Boolean
			],
			default: void 0
		},
		label: {
			type: String,
			default: void 0
		},
		icon: {
			type: String,
			default: void 0
		},
		badge: {
			type: Object,
			default: void 0
		},
		disabled: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let n = $("tabItem", e), r = B(), l = h(Pt, Nt), d = h(eo, null), f = i(() => d?.isSelected(n.value) ?? !1), p = i(() => d?.variant.value === "secondary"), m = i(() => !!(r.icon || n.icon && n.icon.trim())), g = i(() => !!(r.default || n.label && n.label.trim())), v = i(() => m.value && !p.value), b = i(() => m.value && p.value), x = i(() => bi("label", "large")), S = i(() => ({
			"mat-tab-item": !0,
			"mat-tab-item--selected": f.value,
			"mat-tab-item--disabled": n.disabled,
			"mat-tab-item--secondary": p.value,
			"mat-tab-item--primary": !p.value,
			"mat-tab-item--stacked": v.value,
			"mat-tab-item--with-icon": m.value
		})), C = i(() => ({
			inline: 6,
			block: 0
		}));
		function w(e) {
			n.disabled || d?.requestSelection(n.value), n.disabled && e.preventDefault();
		}
		return (i, d) => (D(), a(It, _(i.$attrs, {
			class: ["mat-tab-item", S.value],
			role: "tab",
			"aria-selected": f.value ? "true" : "false",
			disabled: z(n).disabled,
			"focus-ring": !1,
			type: "button",
			"use-cursor": z(l).useCursor,
			onClick: w
		}), {
			default: U(() => [c("span", co, [v.value ? (D(), s(t, { key: 0 }, [e.badge ? (D(), a(so, {
				key: 0,
				class: "mat-tab-item__icon-badge",
				color: e.badge.color,
				content: e.badge.content,
				dot: e.badge.dot,
				offset: C.value,
				location: "top-end"
			}, {
				default: U(() => [z(r).icon ? P(i.$slots, "icon", {
					key: 0,
					selected: f.value
				}, void 0, !0) : (D(), a(wn, {
					key: 1,
					fill: +!!f.value,
					icon: z(n).icon,
					class: "mat-tab-item__icon",
					"aria-hidden": "true"
				}, null, 8, ["fill", "icon"]))]),
				_: 3
			}, 8, [
				"color",
				"content",
				"dot",
				"offset"
			])) : (D(), s(t, { key: 1 }, [z(r).icon ? P(i.$slots, "icon", {
				key: 0,
				selected: f.value
			}, void 0, !0) : (D(), a(wn, {
				key: 1,
				fill: +!!f.value,
				icon: z(n).icon,
				class: "mat-tab-item__icon",
				"aria-hidden": "true"
			}, null, 8, ["fill", "icon"]))], 64)), g.value ? (D(), s("span", {
				key: 2,
				class: y(["mat-tab-item__label", x.value])
			}, [P(i.$slots, "default", {}, () => [u(R(z(n).label), 1)], !0)], 2)) : o("", !0)], 64)) : (D(), s(t, { key: 1 }, [b.value ? (D(), s("span", lo, [z(r).icon ? P(i.$slots, "icon", {
				key: 0,
				selected: f.value
			}, void 0, !0) : (D(), a(wn, {
				key: 1,
				fill: +!!f.value,
				icon: z(n).icon,
				class: "mat-tab-item__icon",
				"aria-hidden": "true"
			}, null, 8, ["fill", "icon"]))])) : o("", !0), g.value ? (D(), s("span", uo, [c("span", { class: y(["mat-tab-item__label", x.value]) }, [P(i.$slots, "default", {}, () => [u(R(z(n).label), 1)], !0)], 2), e.badge ? (D(), a(so, {
				key: 0,
				class: "mat-tab-item__inline-badge",
				color: e.badge.color,
				content: e.badge.content,
				dot: e.badge.dot,
				location: "inline"
			}, null, 8, [
				"color",
				"content",
				"dot"
			])) : o("", !0)])) : e.badge ? (D(), a(so, {
				key: 2,
				class: "mat-tab-item__inline-badge",
				color: e.badge.color,
				content: e.badge.content,
				dot: e.badge.dot,
				location: "inline"
			}, null, 8, [
				"color",
				"content",
				"dot"
			])) : o("", !0)], 64))])]),
			_: 3
		}, 16, [
			"class",
			"aria-selected",
			"disabled",
			"use-cursor"
		]));
	}
}), [["__scopeId", "data-v-7be58f5a"]]), po = { class: "mat-tabs__header" }, mo = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({ name: "MatTabs" }, {
	__name: "MatTabs",
	props: {
		modelValue: {
			type: [
				String,
				Number,
				Boolean
			],
			default: null
		},
		variant: {
			type: String,
			default: "primary",
			validator(e) {
				return ["primary", "secondary"].includes(e);
			}
		},
		swipeable: {
			type: Boolean,
			default: !0
		},
		scrollable: {
			type: Boolean,
			default: !1
		},
		align: {
			type: String,
			default: "start",
			validator(e) {
				return [
					"start",
					"center",
					"end"
				].includes(e);
			}
		},
		color: {
			type: String,
			default: void 0
		},
		scrollButtons: {
			type: Boolean,
			default: !1
		}
	},
	emits: { "update:modelValue": (e) => [
		"string",
		"number",
		"boolean"
	].includes(typeof e) },
	setup(e, { emit: n }) {
		let l = $("tabs", e), u = n, d = B(), p = `mat-tabs-${f()?.uid ?? "0"}`, { colorStyle: m } = bn(() => l.color), h = j(null), g = j(null), _ = j(null), b = j(0), S = j(!1), w = j(!1), k = j(!1), A = j({}), M = j(!1), P = j(null), I = j(!1), L = j(!1), R = [], ee = [], te = null, H = 0, U, W = xr(), ne = Qa({
			onStart: () => {
				W.cancel(), P.value = null, H = b.value, te = null, S.value = !0;
			},
			onMove: ({ deltaX: e }) => {
				let t = ie();
				if (!t) return;
				let n = M.value ? H + e / t : H - e / t;
				b.value = ae(n);
			},
			onEnd: ({ velocity: e, cancelled: t }) => {
				if (S.value = !1, t) {
					ce();
					return;
				}
				let n = ie();
				if (!n) return;
				let r = Math.round(H), i = (M.value ? e : -e) / n, a = Math.round(b.value);
				a === r && Math.abs(i) > .5 && (a = r + Math.sign(i)), a = Math.min(Math.max(a, 0), Math.max(0, ee.length - 1));
				let o = ee[a]?.props?.value;
				o !== void 0 && !Object.is(l.modelValue, o) && u("update:modelValue", o), ce();
			}
		}), G = $a({
			root: h,
			selector: "[role=\"tab\"]",
			isAvailable: (e) => !(e instanceof HTMLButtonElement && e.disabled) && e.getAttribute("aria-disabled") !== "true"
		});
		function K() {
			let e = q(d.default?.() ?? []), t = e.filter((e) => e.type === fo), n = e.filter((e) => e.type === no);
			return R = t, ee = n, {
				items: t,
				contents: n
			};
		}
		function q(e, n = []) {
			return e.forEach((e) => {
				Array.isArray(e) ? q(e, n) : e && e.type === t ? q(e.children, n) : e && (e.type === fo || e.type === no) && n.push(e);
			}), n;
		}
		function J() {
			return ee.findIndex((e) => Object.is(e.props?.value, l.modelValue));
		}
		let re = i(() => J()), Y = i(() => ({
			"mat-tabs": !0,
			"mat-tabs--primary": l.variant === "primary",
			"mat-tabs--secondary": l.variant === "secondary",
			"mat-tabs--scrollable": l.scrollable,
			"mat-tabs--scroll-start": I.value,
			"mat-tabs--scroll-end": L.value,
			[`mat-tabs--align-${l.align}`]: l.scrollable,
			"mat-tabs--rtl": M.value
		})), X = i(() => ({
			...m.value,
			"--mat-tabs-offset": String(b.value)
		})), Z = i(() => ({
			"mat-tabs__track": !0,
			"mat-tabs__track--dragging": S.value,
			"mat-tabs__track--suppress": w.value
		}));
		function ie() {
			return g.value?.clientWidth ?? 0;
		}
		function ae(e) {
			let t = Math.max(0, ee.length - 1);
			return e < 0 ? e * .3 : e > t ? t + (e - t) * .3 : e;
		}
		function oe(e) {
			te = null, P.value = null, w.value = !0, b.value = e, requestAnimationFrame(() => {
				requestAnimationFrame(() => {
					w.value = !1;
				});
			});
		}
		function se(e) {
			if (e < 0 || te === e) return;
			let t = b.value;
			if (Math.abs(t - e) < .001) {
				te = null;
				return;
			}
			let n = Math.round(t);
			if (Math.abs(e - n) <= 1) {
				P.value = null, te = e, b.value = e, v(() => {
					W.wait(_.value, 700, () => {
						te === e && (te = null);
					});
				});
				return;
			}
			let r = n + (Math.sign(e - n) || 1), i = ee[e]?.props?.value, a = Math.min(n, e), o = Math.max(n, e), s = ee.filter((e, t) => t > a && t < o).map((e) => e?.props?.value), c = r - e, l = M.value ? -c * 100 : c * 100;
			P.value = {
				targetValue: i,
				targetShift: l,
				hiddenValues: s
			}, te = e, b.value = r, v(() => {
				W.wait(_.value, 700, () => {
					te === e && oe(e);
				});
			});
		}
		function ce() {
			se(re.value);
		}
		function le() {
			let e = h.value?.querySelector("[role=\"tab\"][aria-selected=\"true\"]");
			if (!e) {
				(k.value || A.value.width) && (k.value = !1, A.value = {});
				return;
			}
			let t, n;
			if (l.variant === "primary") {
				let r = e.querySelector(".mat-tab-item__content"), i = r?.offsetWidth ?? e.offsetWidth, a = r ? e.offsetLeft + r.offsetLeft : e.offsetLeft, o = Math.max(i - 4, 24);
				t = `translateX(${a + (i - o) / 2}px)`, n = `${o}px`;
			} else t = `translateX(${e.offsetLeft}px)`, n = `${e.offsetWidth}px`;
			(A.value.transform !== t || A.value.width !== n) && (A.value = {
				transform: t,
				width: n
			}), k.value ||= !0, ue();
		}
		function ue() {
			let e = h.value;
			if (!e || !l.scrollable) {
				I.value = !1, L.value = !1;
				return;
			}
			let t = e.scrollWidth - e.clientWidth;
			if (t <= 1) {
				I.value = !1, L.value = !1;
				return;
			}
			I.value = e.scrollLeft > 1, L.value = e.scrollLeft < t - 1;
		}
		function de() {
			ue();
		}
		function fe(e) {
			if (!l.scrollable) return;
			let t = h.value;
			if (!t) return;
			let n = t.scrollWidth - t.clientWidth;
			if (!(n <= 0) && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
				let r = t.scrollLeft <= 0 && e.deltaY < 0, i = t.scrollLeft >= n - 1 && e.deltaY > 0;
				!r && !i && (e.preventDefault(), t.scrollLeft += e.deltaY, ue(), le());
			}
		}
		function pe() {
			let e = h.value;
			if (!e) return;
			let t = e.clientWidth * .7;
			e.scrollBy({
				left: -t,
				behavior: "smooth"
			});
		}
		function me() {
			let e = h.value;
			if (!e) return;
			let t = e.clientWidth * .7;
			e.scrollBy({
				left: t,
				behavior: "smooth"
			});
		}
		function he(e = !0) {
			if (!l.scrollable) return;
			let t = h.value, n = t?.querySelector("[role=\"tab\"][aria-selected=\"true\"]");
			if (!t || !n) return;
			let r = t.clientWidth, i = t.scrollWidth - r;
			if (i <= 0) return;
			let a = r / 2, o = n.offsetLeft + n.offsetWidth / 2 - a, s = Math.min(Math.max(0, o), i);
			t.scrollTo({
				left: s,
				behavior: e ? "smooth" : "instant"
			});
		}
		function ge() {
			let e = h.value;
			M.value = !!(e && globalThis.getComputedStyle(e).direction === "rtl");
		}
		function _e(e) {
			return !(e instanceof HTMLButtonElement && e.disabled) && e.getAttribute("aria-disabled") !== "true";
		}
		function ve(e) {
			let t = h.value, n = e.target instanceof HTMLElement ? e.target.closest("[role=\"tab\"]") : null;
			if (!t || !n || !t.contains(n)) return;
			let r = [...t.querySelectorAll("[role=\"tab\"]")], i = r.indexOf(n);
			if (i === -1) return;
			let a = null;
			if (e.key === "Home") a = r.find(_e) ?? null;
			else if (e.key === "End") a = r.findLast(_e) ?? null;
			else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
				let t = e.key === "ArrowRight" === M.value ? -1 : 1, n = i;
				for (let e = 0; e < r.length; e += 1) if (n = (n + t + r.length) % r.length, _e(r[n])) {
					a = r[n];
					break;
				}
			} else return;
			if (e.preventDefault(), !a) return;
			if (e.key === "Home") G.focusFirst();
			else if (e.key === "End") G.focusLast();
			else {
				let t = e.key === "ArrowRight" === M.value ? -1 : 1;
				G.move(n, t);
			}
			a.scrollIntoView?.({
				inline: "nearest",
				block: "nearest"
			});
			let o = R[r.indexOf(a)]?.props?.value;
			o !== void 0 && !Object.is(l.modelValue, o) && u("update:modelValue", o);
		}
		function ye(e, t) {
			let n = e.props?.value, i = ee.findIndex((e) => Object.is(e.props?.value, n));
			return r(e, {
				id: `${p}-tab-${t}`,
				"aria-controls": i >= 0 ? `${p}-panel-${i}` : void 0
			});
		}
		function be(e, t) {
			let n = e.props?.value, i = R.findIndex((e) => Object.is(e.props?.value, n)), a = P.value, o;
			return a && (Object.is(n, a.targetValue) ? o = { transform: `translateX(${a.targetShift}%)` } : a.hiddenValues?.includes(n) && (o = { visibility: "hidden" })), r(e, {
				id: `${p}-panel-${t}`,
				"aria-labelledby": i >= 0 ? `${p}-tab-${i}` : void 0,
				style: o
			});
		}
		function xe() {
			ne.bind(l.swipeable ? g.value : null);
		}
		return V(() => l.modelValue, () => {
			ce(), v(() => {
				he(!0);
			});
		}), V(() => l.variant, async () => {
			await v(), le();
		}), V(() => l.swipeable, () => {
			xe();
		}), V(g, () => {
			xe();
		}), T(async () => {
			b.value = Math.max(0, re.value), ge(), G.observe(), G.refresh(), await v(), le(), he(!1), ue(), h.value && typeof ResizeObserver == "function" && (U = new ResizeObserver(() => {
				le(), ue();
			}), U.observe(h.value)), globalThis.document?.fonts?.ready?.then(() => {
				le(), ue();
			}), xe();
		}), E(() => {
			le(), ue();
		}), C(() => {
			ne.destroy(), W.cancel(), U?.disconnect(), U = void 0;
		}), O(eo, {
			variant: i(() => l.variant),
			isSelected: (e) => e !== void 0 && Object.is(l.modelValue, e),
			requestSelection: (e) => {
				e !== void 0 && !Object.is(l.modelValue, e) && u("update:modelValue", e);
			}
		}), (e, n) => (D(), s("div", {
			class: y(["mat-tabs", Y.value]),
			style: x(X.value)
		}, [c("div", po, [
			z(l).scrollable && z(l).scrollButtons && I.value ? (D(), a(Si, {
				key: 0,
				class: "mat-tabs__scroll-btn mat-tabs__scroll-btn--start",
				icon: "chevron_left",
				variant: "standard",
				size: "small",
				"aria-label": "向左滚动",
				onClick: pe
			})) : o("", !0),
			c("div", {
				ref_key: "tablistRef",
				ref: h,
				class: "mat-tabs__tab-list",
				role: "tablist",
				onKeydown: ve,
				onFocusin: n[0] ||= (...e) => z(G).handleFocusIn && z(G).handleFocusIn(...e),
				onScroll: de,
				onWheel: fe
			}, [(D(!0), s(t, null, N(K().items, (e, t) => (D(), a(F(ye(e, t)), { key: e.key ?? t }))), 128)), c("span", {
				class: y(["mat-tabs__indicator", { "mat-tabs__indicator--visible": k.value }]),
				style: x(A.value),
				"aria-hidden": "true"
			}, null, 6)], 544),
			z(l).scrollable && z(l).scrollButtons && L.value ? (D(), a(Si, {
				key: 1,
				class: "mat-tabs__scroll-btn mat-tabs__scroll-btn--end",
				icon: "chevron_right",
				variant: "standard",
				size: "small",
				"aria-label": "向右滚动",
				onClick: me
			})) : o("", !0)
		]), c("div", {
			ref_key: "viewportRef",
			ref: g,
			class: "mat-tabs__viewport"
		}, [c("div", {
			ref_key: "trackRef",
			ref: _,
			class: y(["mat-tabs__track", Z.value])
		}, [(D(!0), s(t, null, N(K().contents, (e, t) => (D(), a(F(be(e, t)), { key: e.key ?? t }))), 128))], 2)], 512)], 6));
	}
}), [["__scopeId", "data-v-8c699650"]]), ho = { class: "mat-date-picker__header" }, go = {
	key: 0,
	class: "mat-date-picker__calendar"
}, _o = { class: "mat-date-picker__toolbar" }, vo = ["aria-label"], yo = { class: "mat-date-picker__nav" }, bo = {
	class: "mat-date-picker__weekdays",
	"aria-hidden": "true"
}, xo = ["aria-label"], So = [
	"tabindex",
	"aria-label",
	"aria-pressed",
	"aria-current",
	"data-mat-date",
	"onClick"
], Co = {
	key: 1,
	class: "mat-date-picker__years"
}, wo = [
	"aria-pressed",
	"data-mat-year",
	"onClick"
], To = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatDatePicker",
	inheritAttrs: !1
}, {
	__name: "MatDatePicker",
	props: {
		modelValue: {
			type: Date,
			default: null,
			validator: (e) => e === null || e instanceof Date
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		}
	},
	emits: { "update:modelValue"(e) {
		return e === null || e instanceof Date;
	} },
	setup(e, { emit: n }) {
		let r = $("datePicker", e), l = n, u = ee(), { colorStyle: f } = bn(i(() => r.color)), p = j(null), m = j("day"), h = j(g(r.modelValue ?? /* @__PURE__ */ new Date()));
		V(() => r.modelValue, (e) => {
			e !== null && (h.value = g(e));
		});
		function g(e) {
			return new Date(e.getFullYear(), e.getMonth(), 1);
		}
		function v(e, t) {
			let n = new Date(e);
			return n.setDate(n.getDate() + t), n;
		}
		function b(e, t) {
			return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
		}
		function x(e) {
			let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
			return `${e.getFullYear()}-${t}-${n}`;
		}
		let S = new Intl.DateTimeFormat(void 0, {
			year: "numeric",
			month: "long"
		}), C = new Intl.DateTimeFormat(void 0, {
			weekday: "short",
			month: "short",
			day: "numeric"
		}), w = new Intl.DateTimeFormat(void 0, { weekday: "narrow" }), T = new Intl.DateTimeFormat(void 0, { dateStyle: "full" }), E = i(() => S.format(h.value)), O = i(() => C.format(r.modelValue ?? /* @__PURE__ */ new Date())), k = i(() => Array.from({ length: 7 }, (e, t) => w.format(new Date(2023, 0, 1 + t)))), A = i(() => {
			let e = h.value.getFullYear(), t = h.value.getMonth(), n = new Date(e, t, 1), i = v(n, -n.getDay()), a = /* @__PURE__ */ new Date(), o = r.modelValue, s = Array.from({ length: 42 }, (e, n) => {
				let r = v(i, n);
				return {
					iso: x(r),
					label: String(r.getDate()),
					outside: r.getMonth() !== t,
					today: b(r, a),
					selected: o !== null && b(r, o)
				};
			});
			return Array.from({ length: 6 }, (e, t) => s.slice(t * 7, t * 7 + 7));
		}), M = i(() => A.value.some((e) => e.some((e) => e.selected))), P = i(() => {
			let e = h.value.getFullYear();
			return Array.from({ length: 25 }, (t, n) => e - 12 + n);
		}), F = i(() => r.modelValue?.getFullYear() ?? null);
		function I(e) {
			return e.selected || e.today && !M.value ? 0 : -1;
		}
		function L(e) {
			let [t, n, r] = e.iso.split("-").map(Number);
			l("update:modelValue", new Date(t, n - 1, r)), h.value = new Date(t, n - 1, 1);
		}
		function te(e) {
			h.value = new Date(e, h.value.getMonth(), 1), m.value = "day";
		}
		function B(e) {
			h.value = new Date(h.value.getFullYear(), h.value.getMonth() + e, 1);
		}
		function H(e) {
			let t = {
				ArrowLeft: -1,
				ArrowRight: 1,
				ArrowUp: -7,
				ArrowDown: 7
			}[e.key];
			if (t === void 0 || !p.value) return;
			let n = e.target.closest?.("[data-mat-date]");
			if (!n) return;
			e.preventDefault();
			let r = [...p.value.querySelectorAll("[data-mat-date]")];
			r[Math.min(Math.max(r.indexOf(n) + t, 0), r.length - 1)]?.focus();
		}
		return (e, n) => (D(), s("div", _(z(u), {
			class: "mat-date-picker",
			style: z(f)
		}), [c("header", ho, R(O.value), 1), m.value === "day" ? (D(), s("div", go, [
			c("div", _o, [c("button", {
				type: "button",
				class: "mat-date-picker__headline",
				"data-mat-calendar-action": "toggle-year",
				"aria-label": m.value === "day" ? "选择年份" : "返回日历",
				onClick: n[0] ||= (e) => m.value = m.value === "day" ? "year" : "day"
			}, [c("span", null, R(E.value), 1), m.value === "day" ? (D(), a(wn, {
				key: 0,
				"aria-hidden": "true",
				icon: "expand_more",
				size: "20px"
			})) : o("", !0)], 8, vo), c("div", yo, [c("button", {
				type: "button",
				class: "mat-date-picker__action",
				"data-mat-calendar-action": "previous",
				"aria-label": "上一个月",
				onClick: n[1] ||= (e) => B(-1)
			}, [d(wn, {
				"aria-hidden": "true",
				icon: "chevron_left",
				size: "20px"
			})]), c("button", {
				type: "button",
				class: "mat-date-picker__action",
				"data-mat-calendar-action": "next",
				"aria-label": "下一个月",
				onClick: n[2] ||= (e) => B(1)
			}, [d(wn, {
				"aria-hidden": "true",
				icon: "chevron_right",
				size: "20px"
			})])])]),
			c("div", bo, [(D(!0), s(t, null, N(k.value, (e) => (D(), s("span", {
				key: e,
				class: "mat-date-picker__weekday"
			}, R(e), 1))), 128))]),
			c("div", {
				ref_key: "gridElement",
				ref: p,
				class: "mat-date-picker__grid",
				role: "grid",
				"aria-label": E.value,
				onKeydown: H
			}, [(D(!0), s(t, null, N(A.value, (e, n) => (D(), s("div", {
				key: n,
				role: "row",
				class: "mat-date-picker__row"
			}, [(D(!0), s(t, null, N(e, (e) => (D(), s("div", {
				key: e.iso,
				role: "gridcell",
				class: "mat-date-picker__cell"
			}, [c("button", {
				type: "button",
				class: y(["mat-date-picker__day", {
					"mat-date-picker__day--outside": e.outside,
					"mat-date-picker__day--selected": e.selected,
					"mat-date-picker__day--today": e.today
				}]),
				tabindex: I(e),
				"aria-label": z(T).format(new Date(e.iso.replace(/-/g, "/"))),
				"aria-pressed": e.selected ? "true" : "false",
				"aria-current": e.today ? "date" : void 0,
				"data-mat-date": e.iso,
				onClick: (t) => L(e)
			}, R(e.label), 11, So)]))), 128))]))), 128))], 40, xo)
		])) : (D(), s("div", Co, [(D(!0), s(t, null, N(P.value, (e) => (D(), s("button", {
			key: e,
			type: "button",
			class: y(["mat-date-picker__year", { "mat-date-picker__year--selected": e === F.value }]),
			"aria-pressed": e === F.value ? "true" : "false",
			"data-mat-year": e,
			onClick: (t) => te(e)
		}, R(e), 11, wo))), 128))]))], 16));
	}
}), [["__scopeId", "data-v-b84c2ede"]]), Eo = {
	class: "mat-time-picker__readout",
	role: "group",
	"aria-label": "当前时间"
}, Do = ["aria-pressed"], Oo = ["aria-pressed"], ko = {
	key: 0,
	class: "mat-time-picker__period",
	role: "radiogroup",
	"aria-label": "时段"
}, Ao = ["aria-checked"], jo = ["aria-checked"], Mo = [
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], No = ["onClick"], Po = {
	key: 1,
	class: "mat-time-picker__input"
}, Fo = {
	key: 2,
	class: "mat-time-picker__actions"
}, Io = ["aria-label"], Lo = /^([01]\d|2[0-3]):[0-5]\d$/, Ro = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatTimePicker",
	inheritAttrs: !1
}, {
	__name: "MatTimePicker",
	props: {
		modelValue: {
			type: String,
			default: null,
			validator: (e) => e === null || typeof e == "string" && Lo.test(e)
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		format: {
			type: String,
			default: "24h",
			validator: (e) => ["24h", "12h"].includes(e)
		},
		is24Hour: {
			type: Boolean,
			default: void 0
		},
		mode: {
			type: String,
			default: "dial",
			validator: (e) => ["dial", "input"].includes(e)
		},
		showModeToggle: {
			type: Boolean,
			default: !1
		}
	},
	emits: {
		"update:modelValue"(e) {
			return typeof e == "string" && Lo.test(e);
		},
		"update:mode"(e) {
			return ["dial", "input"].includes(e);
		}
	},
	setup(e, { emit: n }) {
		let r = $("timePicker", e), a = n, l = ee(), { colorStyle: u } = bn(i(() => r.color)), f = j(null), p = j("hour"), m = j(r.mode), h = !1;
		V(() => r.mode, (e) => {
			m.value = e;
		});
		let g = i(() => r.is24Hour === void 0 ? r.format === "24h" : r.is24Hour), v = i(() => r.modelValue === null ? 0 : Number(r.modelValue.slice(0, 2))), b = i(() => r.modelValue === null ? 0 : Number(r.modelValue.slice(3, 5))), S = i(() => v.value >= 12), C = i(() => {
			if (g.value) return v.value;
			let e = v.value % 12;
			return e === 0 ? 12 : e;
		}), w = i(() => p.value === "hour" ? C.value : b.value), T = i(() => +(p.value === "hour" && !g.value)), E = i(() => p.value === "hour" ? g.value ? 23 : 12 : 59);
		function O(e) {
			return String(e).padStart(2, "0");
		}
		function k(e, t) {
			a("update:modelValue", `${O(e)}:${O(t)}`);
		}
		function A(e) {
			e === "PM" && !S.value ? k(v.value + 12, b.value) : e === "AM" && S.value && k(v.value - 12, b.value);
		}
		function M() {
			let e = m.value === "dial" ? "input" : "dial";
			m.value = e, a("update:mode", e);
		}
		function F(e) {
			if (p.value === "hour") {
				if (!g.value) {
					let t = (C.value - 1 + e + 12) % 12 + 1, n = t === 12 ? 0 : t;
					S.value && (n = t === 12 ? 12 : t + 12), k(n, b.value);
					return;
				}
				k((v.value + e + 24) % 24, b.value);
				return;
			}
			k(v.value, (b.value + e + 60) % 60);
		}
		function I(e) {
			if (p.value === "hour") {
				if (!g.value) {
					let t = e === 12 ? 0 : e;
					S.value && (t = e === 12 ? 12 : e + 12), k(t, b.value), p.value = "minute";
					return;
				}
				k(e, b.value), p.value = "minute";
				return;
			}
			k(v.value, e);
		}
		function L(e) {
			let t = {
				ArrowUp: 1,
				ArrowRight: 1,
				ArrowDown: -1,
				ArrowLeft: -1
			};
			if (e.key in t) {
				e.preventDefault(), F(t[e.key]);
				return;
			}
			if (e.key === "Home") {
				e.preventDefault(), F(T.value - w.value);
				return;
			}
			if (e.key === "End") {
				e.preventDefault(), F(E.value - w.value);
				return;
			}
			(e.key === "Enter" || e.key === " ") && p.value === "hour" && (e.preventDefault(), p.value = "minute");
		}
		function te(e) {
			let t = f.value.getBoundingClientRect(), n = t.left + t.width / 2, r = t.top + t.height / 2, i = e.clientX - n, a = e.clientY - r, o = Math.atan2(a, i) * 180 / Math.PI + 90;
			if (o < 0 && (o += 360), p.value === "minute") return Math.round(o / 6) % 60;
			let s = Math.round(o / 30) % 12;
			if (!g.value) {
				let e = s === 0 ? 12 : s;
				return S.value ? e === 12 ? 12 : e + 12 : e === 12 ? 0 : e;
			}
			return Math.hypot(i, a) / (t.width / 2) < .45 ? s === 0 ? 12 : s : s === 0 ? 0 : 12 + s;
		}
		function B(e) {
			let t = te(e);
			if (p.value === "hour") {
				k(t, b.value);
				return;
			}
			k(v.value, t);
		}
		function H(e) {
			e.pointerType === "mouse" && e.button !== 0 || (h = !0, f.value.setPointerCapture?.(e.pointerId), B(e));
		}
		function U(e) {
			h && B(e);
		}
		function W(e) {
			h && (h = !1, B(e), p.value === "hour" && (p.value = "minute"));
		}
		function ne() {
			h = !1;
		}
		let K = i(() => {
			if (p.value === "hour") {
				let e = [];
				if (!g.value) {
					for (let t = 1; t <= 12; t += 1) e.push({
						value: t,
						label: String(t),
						angle: t * 30,
						radius: 40
					});
					return e;
				}
				for (let t = 1; t <= 12; t += 1) e.push({
					value: t,
					label: String(t),
					angle: t * 30,
					radius: 27
				});
				e.push({
					value: 0,
					label: "00",
					angle: 0,
					radius: 40
				});
				for (let t = 13; t <= 23; t += 1) e.push({
					value: t,
					label: String(t),
					angle: (t - 12) * 30,
					radius: 40
				});
				return e;
			}
			return Array.from({ length: 12 }, (e, t) => ({
				value: t * 5,
				label: O(t * 5),
				angle: t * 30,
				radius: 40
			}));
		}), q = i(() => p.value === "hour" ? v.value % 12 * 30 : b.value * 6), J = i(() => p.value === "minute" || !g.value || v.value === 0 || v.value >= 13 ? 40 : 27), re = i(() => ({
			transform: `translate(-50%, -50%) rotate(${q.value}deg)`,
			"--mat-time-picker-hand-reach": `${J.value}%`
		}));
		return (e, n) => (D(), s("div", _(z(l), {
			class: "mat-time-picker",
			style: z(u)
		}), [
			c("div", Eo, [
				c("button", {
					type: "button",
					class: y(["mat-time-picker__part", { "mat-time-picker__part--active": p.value === "hour" }]),
					"data-mat-time-part": "hour",
					"aria-pressed": p.value === "hour" ? "true" : "false",
					onClick: n[0] ||= (e) => p.value = "hour"
				}, R(O(C.value)), 11, Do),
				n[4] ||= c("span", {
					class: "mat-time-picker__colon",
					"aria-hidden": "true"
				}, ":", -1),
				c("button", {
					type: "button",
					class: y(["mat-time-picker__part", { "mat-time-picker__part--active": p.value === "minute" }]),
					"data-mat-time-part": "minute",
					"aria-pressed": p.value === "minute" ? "true" : "false",
					onClick: n[1] ||= (e) => p.value = "minute"
				}, R(O(b.value)), 11, Oo),
				g.value ? o("", !0) : (D(), s("div", ko, [c("button", {
					type: "button",
					class: y(["mat-time-picker__period-btn", { "mat-time-picker__period-btn--selected": !S.value }]),
					role: "radio",
					"data-mat-time-period": "AM",
					"aria-checked": S.value ? "false" : "true",
					onClick: n[2] ||= (e) => A("AM")
				}, " AM ", 10, Ao), c("button", {
					type: "button",
					class: y(["mat-time-picker__period-btn", { "mat-time-picker__period-btn--selected": S.value }]),
					role: "radio",
					"data-mat-time-period": "PM",
					"aria-checked": S.value ? "true" : "false",
					onClick: n[3] ||= (e) => A("PM")
				}, " PM ", 10, jo)]))
			]),
			m.value === "dial" ? (D(), s("div", {
				key: 0,
				ref_key: "dialElement",
				ref: f,
				class: "mat-time-picker__dial",
				role: "slider",
				tabindex: "0",
				"data-mat-time-dial": "",
				"aria-label": p.value === "hour" ? "小时" : "分钟",
				"aria-valuemin": T.value,
				"aria-valuemax": E.value,
				"aria-valuenow": w.value,
				"aria-valuetext": p.value === "hour" ? `${w.value} 时` : `${w.value} 分`,
				onKeydown: L,
				onPointerdown: H,
				onPointermove: U,
				onPointerup: W,
				onPointercancel: ne
			}, [c("span", {
				class: "mat-time-picker__hand",
				style: x(re.value),
				"aria-hidden": "true"
			}, null, 4), (D(!0), s(t, null, N(K.value, (e) => (D(), s("button", {
				key: `${e.value}-${e.radius}`,
				type: "button",
				tabindex: "-1",
				class: y(["mat-time-picker__tick", { "mat-time-picker__tick--selected": e.value === w.value }]),
				style: x({
					insetInlineStart: `${50 + e.radius * Math.sin(e.angle * Math.PI / 180)}%`,
					insetBlockStart: `${50 - e.radius * Math.cos(e.angle * Math.PI / 180)}%`
				}),
				onClick: G((t) => I(e.value), ["stop"])
			}, R(e.label), 15, No))), 128))], 40, Mo)) : (D(), s("div", Po, [P(e.$slots, "input", {}, void 0, !0)])),
			z(r).showModeToggle ? (D(), s("div", Fo, [c("button", {
				type: "button",
				class: "mat-time-picker__mode-toggle",
				"data-mat-time-action": "toggle-mode",
				"aria-label": m.value === "dial" ? "切换为文本输入模式" : "切换为表盘选择模式",
				onClick: M
			}, [d(wn, {
				icon: m.value === "dial" ? "keyboard" : "schedule",
				size: "24px",
				"aria-hidden": "true"
			}, null, 8, ["icon"])], 8, Io)])) : o("", !0)
		], 16));
	}
}), [["__scopeId", "data-v-60709244"]]), zo = L(/* @__PURE__ */ new Set()), Bo = 0;
function Vo(e) {
	return Bo += 1, zo.value = new Set(e), Bo;
}
function Ho(e) {
	e === Bo && (zo.value = /* @__PURE__ */ new Set());
}
//#endregion
//#region src/components/mat-shared-element/MatSharedElement.vue
var Uo = /*@__PURE__*/ Object.assign({
	name: "MatSharedElement",
	inheritAttrs: !1
}, {
	__name: "MatSharedElement",
	props: {
		name: {
			type: String,
			required: !0,
			validator: (e) => e.trim().length > 0
		},
		as: {
			type: String,
			default: "div",
			validator: Xt
		},
		disabled: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = $("sharedElement", e), n = ee(), r = i(() => !t.disabled && zo.value.has(t.name) ? t.name : void 0), o = i(() => [n.style, { viewTransitionName: r.value }]);
		return (e, r) => (D(), a(F(z(t).as), _(z(n), { style: o.value }), {
			default: U(() => [P(e.$slots, "default")]),
			_: 3
		}, 16, ["style"]));
	}
}), Wo = ["src"], Go = {
	key: 2,
	class: "mat-avatar__content"
}, Ko = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatAvatar",
	inheritAttrs: !1
}, {
	__name: "MatAvatar",
	props: {
		src: {
			type: String,
			default: void 0,
			validator(e) {
				return e === void 0 || e.length > 0;
			}
		},
		icon: {
			type: String,
			default: void 0
		},
		color: {
			type: String,
			default: "primary",
			validator: Kt
		},
		size: {
			type: [Number, String],
			default: 40,
			validator: (e) => $n(e, {
				property: "width",
				positive: !0
			})
		}
	},
	setup(e) {
		let t = $("avatar", e), { colorStyle: n } = bn(i(() => t.color)), r = i(() => tr(t.size, {
			property: "width",
			positive: !0,
			fallback: "40px"
		})), o = i(() => ({
			...n.value,
			"--mat-avatar-size": r.value,
			"inline-size": r.value,
			"block-size": r.value
		}));
		return (e, n) => (D(), s("span", _(e.$attrs, {
			class: "mat-avatar",
			style: o.value
		}), [z(t).src ? (D(), s("img", {
			key: 0,
			class: "mat-avatar__image",
			src: z(t).src,
			alt: ""
		}, null, 8, Wo)) : z(t).icon ? (D(), a(wn, {
			key: 1,
			as: "span",
			class: "mat-avatar__icon",
			icon: z(t).icon,
			size: "var(--mat-avatar-icon-size)",
			"aria-hidden": "true"
		}, null, 8, ["icon"])) : (D(), s("span", Go, [P(e.$slots, "default", {}, void 0, !0)]))], 16));
	}
}), [["__scopeId", "data-v-a04143bf"]]), qo = /*@__PURE__*/ Object.assign({ name: "MatText" }, {
	__name: "MatText",
	props: {
		type: {
			type: String,
			default: "body",
			validator: _i
		},
		size: {
			type: String,
			default: "medium",
			validator: vi
		},
		emphasized: {
			type: Boolean,
			default: !1
		},
		as: {
			type: String,
			default: "span",
			validator: Xt
		}
	},
	setup(e) {
		let t = $("text", e), n = i(() => bi(t.type, t.size, t.emphasized));
		return (e, r) => (D(), a(F(z(t).as), { class: y(n.value) }, {
			default: U(() => [P(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), Jo = ["data-char", "onAnimationend"], Yo = { class: "mat-dynamic-text__stage" }, Xo = {
	key: 1,
	class: "mat-dynamic-text__char mat-dynamic-text__char--exiting"
}, Zo = 25, Qo = 300, $o = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({ name: "MatDynamicText" }, {
	__name: "MatDynamicText",
	props: {
		text: {
			type: [String, Number],
			default: ""
		},
		as: {
			type: String,
			default: "span",
			validator: Xt
		},
		diff: {
			type: Boolean,
			default: !0
		},
		appear: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let n = $("dynamicText", e), r = 0, l = j([]), u = /* @__PURE__ */ new Map(), d = i(() => {
			let e = n.text;
			return f(e);
		});
		function f(e) {
			return (e == null ? "" : String(e)).replace(/[\r\n]+/g, " ");
		}
		function p() {
			return typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
		}
		function m(e) {
			let t = f(e);
			if (!t) return [];
			if (typeof Intl < "u" && Intl.Segmenter) {
				let e = new Intl.Segmenter(void 0, { granularity: "grapheme" });
				return Array.from(e.segment(t), (e) => e.segment);
			}
			return Array.from(t);
		}
		function h() {
			u.forEach((e) => clearTimeout(e)), u.clear(), l.value = l.value.filter((e) => e.char).map((e) => ({
				...e,
				oldChar: null,
				animating: !1
			}));
		}
		function g(e) {
			let t = u.get(e);
			t && (clearTimeout(t), u.delete(e));
			let n = l.value.find((t) => t.id === e);
			n && (n.char ? (n.oldChar = null, n.animating = !1) : l.value = l.value.filter((t) => t.id !== e));
		}
		function _(e, t) {
			let n = t * Zo + Qo, r = setTimeout(() => g(e), n);
			u.set(e, r);
		}
		function v(e, t) {
			let n = m(e), i = t && !p();
			return n.map((e, t) => {
				let n = r += 1, a = {
					id: n,
					char: e,
					oldChar: null,
					animating: i,
					index: t,
					key: i ? `${t}-${e}-${n}` : `${t}-${e}`
				};
				return a.animating && _(n, t), a;
			});
		}
		function b(e, t) {
			h();
			let i = m(e), a = l.value.map((e) => e.char), o = t && !p(), s = Math.max(a.length, i.length), c = [];
			for (let e = 0; e < s; e += 1) {
				let t = a[e], s = i[e];
				if (s !== void 0) {
					let i = n.diff && t === s, a = o && !i, l = r += 1;
					c.push({
						id: l,
						char: s,
						oldChar: a && t !== void 0 ? t : null,
						animating: a,
						index: e,
						key: `${e}-${s}-${l}`
					}), a && _(l, e);
				} else if (t !== void 0 && o) {
					let n = r += 1;
					c.push({
						id: n,
						char: "",
						oldChar: t,
						animating: !0,
						index: e,
						key: `${e}-remove-${n}`
					}), _(n, e);
				}
			}
			l.value = c;
		}
		return l.value = v(n.text, n.appear), V(() => n.text, (e, t) => {
			e !== t && b(e, !0);
		}), (e, r) => (D(), a(F(z(n).as), {
			class: "mat-dynamic-text",
			"aria-label": d.value
		}, {
			default: U(() => [(D(!0), s(t, null, N(l.value, (e) => (D(), s("span", {
				key: e.key,
				class: "mat-dynamic-text__column",
				style: x({ "--mat-dynamic-text-index": e.index }),
				"data-char": e.char || e.oldChar || "",
				"aria-hidden": "true",
				onAnimationend: (t) => g(e.id)
			}, [c("span", Yo, [e.char ? (D(), s("span", {
				key: 0,
				class: y(["mat-dynamic-text__char", e.animating ? "mat-dynamic-text__char--entering" : "mat-dynamic-text__char--idle"])
			}, R(e.char), 3)) : o("", !0), e.oldChar ? (D(), s("span", Xo, R(e.oldChar), 1)) : o("", !0)])], 44, Jo))), 128))]),
			_: 1
		}, 8, ["aria-label"]));
	}
}), [["__scopeId", "data-v-314708d8"]]), es = [
	"aria-label",
	"aria-current",
	"onClick",
	"onMouseenter"
], ts = 3, ns = 1.7, rs = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatChatMinimap",
	inheritAttrs: !1
}, {
	__name: "MatChatMinimap",
	props: {
		items: {
			type: Array,
			default: () => []
		},
		itemWidth: {
			type: [Number, String],
			default: 16,
			validator: (e) => $n(e, {
				property: "inline-size",
				positive: !0
			})
		},
		itemHeight: {
			type: [Number, String],
			default: 2,
			validator: (e) => $n(e, {
				property: "block-size",
				positive: !0
			})
		},
		itemGap: {
			type: [Number, String],
			default: 8,
			validator: (e) => $n(e, { property: "gap" })
		},
		direction: {
			type: String,
			default: "left",
			validator: (e) => ["left", "right"].includes(e)
		},
		current: {
			type: Number,
			default: null
		}
	},
	emits: { click: (e) => e?.originalEvent instanceof MouseEvent },
	setup(e, { emit: n }) {
		let r = $("chatMinimap", e), o = i(() => ({
			"--_mat-chat-minimap-item-width": tr(r.itemWidth, {
				property: "inline-size",
				positive: !0,
				fallback: "16px"
			}),
			"--_mat-chat-minimap-item-height": tr(r.itemHeight, {
				property: "block-size",
				positive: !0,
				fallback: "2px"
			}),
			"--_mat-chat-minimap-item-gap": tr(r.itemGap, {
				property: "gap",
				fallback: "8px"
			})
		})), l = n, u = j(null);
		V(() => r.items.length, () => {
			u.value = null;
		});
		function d(e) {
			if (u.value === null) return 0;
			let t = Math.abs(e - u.value);
			return t > ts ? 0 : Math.exp(-(t * t) / (2 * ns * ns));
		}
		function f(e) {
			return { "--_mat-chat-minimap-width-scale": d(e) };
		}
		function p(e) {
			return u.value === null ? r.current === e : u.value === e;
		}
		function m(e) {
			let t = e && typeof e.tooltip == "object" && e.tooltip !== null ? e.tooltip : {};
			return {
				rich: !0,
				location: r.direction === "right" ? "left" : "right",
				...t
			};
		}
		function h(e) {
			let t = e && typeof e.tooltip == "object" && e.tooltip !== null ? e.tooltip : {}, n = typeof t.subhead == "string" && t.subhead.length > 0 ? t.subhead : void 0, r = typeof t.content == "string" && t.content.length > 0 ? t.content : void 0;
			return n ?? r;
		}
		function g(e, t, n) {
			l("click", {
				item: e,
				index: t,
				originalEvent: n
			});
		}
		function v(e) {
			u.value = e;
		}
		function b() {
			u.value = null;
		}
		return (e, n) => (D(), s("div", _(e.$attrs, {
			class: ["mat-chat-minimap", `mat-chat-minimap--${z(r).direction}`],
			style: o.value,
			onMouseleave: b
		}), [(D(!0), s(t, null, N(z(r).items, (e, t) => (D(), a(ui, _({ key: e?.id ?? t }, { ref_for: !0 }, m(e)), {
			activator: U(() => [c("button", {
				type: "button",
				class: "mat-chat-minimap__item",
				"aria-label": h(e),
				"aria-current": z(r).current === t ? "true" : void 0,
				onClick: (n) => g(e, t, n),
				onMouseenter: (e) => v(t)
			}, [c("span", {
				class: y(["mat-chat-minimap__bar", { "mat-chat-minimap__bar--active": p(t) }]),
				style: x(f(t)),
				"aria-hidden": "true"
			}, null, 6)], 40, es)]),
			_: 2
		}, 1040))), 128))], 16));
	}
}), [["__scopeId", "data-v-0a00e532"]]), is = /*@__PURE__*/ Object.assign({ name: "MatSplitSegment" }, {
	__name: "MatSplitSegment",
	props: { role: {
		type: String,
		required: !0,
		validator(e) {
			return ["leading", "trailing"].includes(e);
		}
	} },
	setup(e) {
		let n = e, r = h(fi), i = B();
		O(fi, {
			...r,
			role: n.role
		});
		function o(e) {
			return e.flatMap((e) => g(e) && e.type === t && Array.isArray(e.children) ? o(e.children) : [e]);
		}
		function s() {
			return o(i.default?.() ?? []).find((e) => g(e) && (e.type?.name ?? e.type?.__name) === "MatBtn") ?? null;
		}
		return (e, t) => (D(), a(s));
	}
}), as = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatSplitBtn",
	inheritAttrs: !1
}, {
	__name: "MatSplitBtn",
	props: {
		block: {
			type: Boolean,
			default: !1
		},
		variant: {
			type: String,
			default: "filled",
			validator(e) {
				return [
					"elevated",
					"filled",
					"filled-tonal",
					"outlined"
				].includes(e);
			}
		},
		size: {
			type: String,
			default: "small",
			validator(e) {
				return Rt.includes(e);
			}
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		expanded: {
			type: Boolean,
			default: !1
		},
		controls: {
			type: String,
			default: void 0
		}
	},
	emits: {
		"leading-click": (e) => e instanceof MouseEvent,
		"trailing-click": (e) => e instanceof MouseEvent,
		"update:expanded": (e) => typeof e == "boolean"
	},
	setup(e, { emit: t }) {
		let n = $("splitBtn", e), r = t, a = j(null), o = B(), { colorStyle: l, hasExplicitColor: u } = bn(i(() => n.color));
		O(fi, {
			color: i(() => n.color),
			controls: i(() => n.controls),
			disabled: i(() => n.disabled),
			expanded: i(() => n.expanded),
			size: i(() => n.size),
			variant: i(() => n.variant)
		});
		function f(e) {
			!(e.target instanceof Element) || !e.target.closest(".mat-button-base") || r("leading-click", e);
		}
		function p(e) {
			!(e.target instanceof Element) || !e.target.closest(".mat-button-base") || (r("trailing-click", e), r("update:expanded", !n.expanded));
		}
		function m() {
			if (!a.value) return;
			(!o.leading || a.value.querySelectorAll(".mat-split-btn__leading .mat-button-base").length !== 1) && console.warn("MatSplitBtn: leading slot 必须提供一个 MatBtn");
			let e = a.value.querySelectorAll(".mat-split-btn__trailing .mat-btn--icon");
			(!o.trailing || e.length !== 1) && console.warn("MatSplitBtn: trailing slot 必须提供一个图标模式 MatBtn");
		}
		return T(m), V(() => [n.size, n.variant], async () => {
			await v(), m();
		}), (e, t) => (D(), s("div", _({
			ref_key: "root",
			ref: a
		}, e.$attrs, {
			class: ["mat-split-btn", [
				`mat-split-btn--${z(n).variant}`,
				`mat-split-btn--size-${z(n).size}`,
				{
					"mat-split-btn--block": z(n).block,
					"mat-split-btn--expanded": z(n).expanded,
					"mat-split-btn--explicit-color": z(u)
				}
			]],
			style: z(l),
			role: "group"
		}), [c("span", {
			class: "mat-split-btn__segment mat-split-btn__leading",
			onClick: f
		}, [d(is, { role: "leading" }, {
			default: U(() => [P(e.$slots, "leading", {}, void 0, !0)]),
			_: 3
		})]), c("span", {
			class: "mat-split-btn__segment mat-split-btn__trailing",
			onClick: p
		}, [d(is, { role: "trailing" }, {
			default: U(() => [P(e.$slots, "trailing", {}, void 0, !0)]),
			_: 3
		})])], 16));
	}
}), [["__scopeId", "data-v-30ec286f"]]), os = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatSurfaceBase",
	inheritAttrs: !1
}, {
	__name: "MatSurfaceBase",
	props: { as: {
		type: String,
		default: "div"
	} },
	setup(e, { expose: t }) {
		let n = j(null);
		return t({ root: n }), (t, r) => (D(), a(F(e.as), _({
			ref_key: "root",
			ref: n
		}, t.$attrs, { class: "mat-surface-base" }), {
			default: U(() => [P(t.$slots, "default", {}, void 0, !0)]),
			_: 3
		}, 16));
	}
}), [["__scopeId", "data-v-73d1306b"]]), ss = { class: "mat-card-headline mat-sys-typescale-title-large" }, cs = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({ name: "MatCardHeadline" }, {
	__name: "MatCardHeadline",
	setup(e) {
		return (e, t) => (D(), s("div", ss, [P(e.$slots, "default", {}, void 0, !0)]));
	}
}), [["__scopeId", "data-v-53a5927c"]]), ls = { class: "mat-card-media" }, us = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({ name: "MatCardMedia" }, {
	__name: "MatCardMedia",
	setup(e) {
		return (e, t) => (D(), s("div", ls, [P(e.$slots, "default", {}, void 0, !0)]));
	}
}), [["__scopeId", "data-v-c38ab1c6"]]), ds = { class: "mat-card-subhead mat-sys-typescale-body-medium" }, fs = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({ name: "MatCardSubhead" }, {
	__name: "MatCardSubhead",
	setup(e) {
		return (e, t) => (D(), s("div", ds, [P(e.$slots, "default", {}, void 0, !0)]));
	}
}), [["__scopeId", "data-v-c437408b"]]), ps = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatCard",
	inheritAttrs: !1
}, {
	__name: "MatCard",
	props: {
		variant: {
			type: String,
			default: "filled",
			validator: (e) => [
				"elevated",
				"filled",
				"outlined"
			].includes(e)
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		rounded: {
			type: String,
			default: "medium",
			validator: (e) => [
				"none",
				"extra-small",
				"small",
				"medium",
				"large",
				"large-increased",
				"extra-large",
				"extra-large-increased",
				"extra-extra-large",
				"full"
			].includes(e)
		},
		flat: {
			type: Boolean,
			default: !1
		},
		as: {
			type: String,
			default: "div",
			validator: (e) => [
				"div",
				"article",
				"section",
				"li"
			].includes(e)
		}
	},
	setup(e) {
		let t = $("card", e), { colorStyle: n, hasExplicitColor: r } = bn(i(() => t.color)), s = i(() => ({
			...n.value,
			borderRadius: `var(--mat-sys-shape-corner-${t.rounded})`
		}));
		return (e, n) => (D(), a(os, _(e.$attrs, {
			class: ["mat-card", [`mat-card--${z(t).variant}`, {
				"mat-card--explicit-color": z(r),
				"mat-card--flat": z(t).flat
			}]],
			style: s.value,
			as: z(t).as
		}), {
			default: U(() => [
				e.$slots.media ? (D(), a(us, { key: 0 }, {
					default: U(() => [P(e.$slots, "media", {}, void 0, !0)]),
					_: 3
				})) : o("", !0),
				e.$slots.headline ? (D(), a(cs, { key: 1 }, {
					default: U(() => [P(e.$slots, "headline", {}, void 0, !0)]),
					_: 3
				})) : o("", !0),
				e.$slots.subhead ? (D(), a(fs, { key: 2 }, {
					default: U(() => [P(e.$slots, "subhead", {}, void 0, !0)]),
					_: 3
				})) : o("", !0),
				P(e.$slots, "default", {}, void 0, !0)
			]),
			_: 3
		}, 16, [
			"class",
			"style",
			"as"
		]));
	}
}), [["__scopeId", "data-v-3194a0ea"]]), ms = { class: "mat-card-action-area__content" }, hs = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatCardActionArea",
	inheritAttrs: !1
}, {
	__name: "MatCardActionArea",
	props: {
		href: {
			type: String,
			default: void 0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		type: {
			type: String,
			default: "button",
			validator: (e) => Bt.includes(e)
		}
	},
	emits: { click(e) {
		return e instanceof MouseEvent;
	} },
	setup(e, { emit: t }) {
		let n = e, r = t, i = $("cardActionArea", n), o = h(Pt, Nt);
		return (e, t) => (D(), a(It, _(e.$attrs, {
			class: "mat-card-action-area",
			disabled: z(i).disabled,
			"focus-ring": !1,
			href: z(i).href,
			type: z(i).type,
			"use-cursor": z(o).useCursor,
			onClick: t[0] ||= (e) => r("click", e)
		}), {
			default: U(() => [c("span", ms, [P(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 16, [
			"disabled",
			"href",
			"type",
			"use-cursor"
		]));
	}
}), [["__scopeId", "data-v-c7ecd12e"]]), gs = { class: "mat-card-content" }, _s = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({ name: "MatCardContent" }, {
	__name: "MatCardContent",
	setup(e) {
		return (e, t) => (D(), s("div", gs, [P(e.$slots, "default", {}, void 0, !0)]));
	}
}), [["__scopeId", "data-v-9ba80632"]]), vs = { class: "mat-card-actions" }, ys = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({ name: "MatCardActions" }, {
	__name: "MatCardActions",
	setup(e) {
		return (e, t) => (D(), s("div", vs, [P(e.$slots, "default", {}, void 0, !0)]));
	}
}), [["__scopeId", "data-v-69850177"]]), bs = [
	"none",
	"single-action",
	"multi-action",
	"single-select",
	"multi-select"
], xs = Symbol("mat-list"), Ss = Symbol("mat-list-group-activator");
function Cs(e) {
	return e === "single-select" || e === "multi-select";
}
//#endregion
//#region src/components/selection-control.js
function ws(e) {
	return [
		"string",
		"number",
		"boolean"
	].includes(typeof e);
}
function Ts(e) {
	return typeof e == "boolean" || Array.isArray(e) && e.every(ws);
}
//#endregion
//#region src/components/scroll-area-context.js
var Es = Symbol("mat-scroll-area");
//#endregion
//#region src/components/mat-virtual-scroll/use-virtual-scroll.js
function Ds({ root: e, props: t, enabled: n = !0, pinEdges: r = !1, emit: a }) {
	let o = j(null), s = h(Es, null), c = i(() => !!z(n)), l = i(() => !!z(r)), u = i(() => sr(t.itemHeight, {
		positive: !0,
		fallback: void 0
	})), d = i(() => u.value !== void 0), f = i(() => sr(t.estimatedItemHeight, {
		positive: !0,
		fallback: 48
	})), p = i(() => sr(t.buffer, { fallback: 3 })), m = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), b = j({
		start: 0,
		end: 0
	}), x = j(0), S = j(0), w = null, D = !0, O, k, A, M = !1;
	function N(e) {
		return d.value ? u.value : m.get(e) ?? f.value;
	}
	function P(e) {
		if (D || !w || w.length !== e + 1) {
			w = Array(e + 1), w[0] = 0;
			for (let t = 0; t < e; t += 1) w[t + 1] = w[t] + N(t);
			D = !1;
		}
		return w;
	}
	function F() {
		let t = e.value;
		if (!t) return null;
		let n = s?.getScroller?.(), r = t.parentElement;
		for (; r && r !== document.body && r !== document.documentElement;) {
			if (n && r === n || r.classList?.contains("mat-scroll-area__viewport")) return r;
			let e = getComputedStyle(r), t = e.overflowY || e.overflow;
			if ([
				"auto",
				"scroll",
				"overlay"
			].includes(t)) return r;
			r = r.parentElement;
		}
		return n && t.closest?.(".mat-scroll-area")?.contains(t) ? n : window;
	}
	function I() {
		let t = o.value, n = e.value;
		if (!t || !n) return {
			scrollTop: 0,
			viewportHeight: 0,
			scrollHeight: 0,
			offsetInParent: 0
		};
		if (t === window) {
			let e = window.scrollY || document.documentElement.scrollTop || 0;
			return {
				scrollTop: e,
				viewportHeight: window.innerHeight || 0,
				scrollHeight: document.documentElement.scrollHeight || 0,
				offsetInParent: n.getBoundingClientRect().top + e
			};
		}
		let r = t.scrollTop || 0, i = t.clientHeight || 0, a = t.scrollHeight || 0, s = 0;
		try {
			let e = t.getBoundingClientRect(), i = n.getBoundingClientRect();
			s = e.height > 0 || i.height > 0 || e.top !== 0 || i.top !== 0 ? i.top - e.top + r : n.offsetTop || 0;
		} catch {
			s = n.offsetTop || 0;
		}
		return {
			scrollTop: r,
			viewportHeight: i,
			scrollHeight: a,
			offsetInParent: s
		};
	}
	function L() {
		if (!(M || !c.value)) {
			M = !0;
			try {
				let e = (t.items || []).length;
				if (e === 0) {
					b.value = {
						start: 0,
						end: 0
					}, x.value = 0, S.value = 0;
					return;
				}
				let { scrollTop: n, viewportHeight: r, scrollHeight: i, offsetInParent: o } = I(), s = Math.max(0, n - o), c = r || 300, f = p.value, m = 0, h = 0, g = 0, _ = 0;
				if (d.value) {
					let t = u.value;
					if (m = Math.max(0, Math.floor(s / t) - f), h = Math.min(e, Math.ceil((s + c) / t) + f), l.value && e >= 3) {
						let n = Math.max(1, Math.min(e - 2, m)), r = Math.max(n, Math.min(e - 1, h));
						g = Math.max(0, (n - 1) * t), _ = Math.max(0, (e - 1 - r) * t), m = n, h = r;
					} else l.value ? (m = 0, h = e, g = 0, _ = 0) : (g = m * t, _ = Math.max(0, (e - h) * t));
				} else {
					let t = P(e), n = t[e], r = s, i = s + c, a = 0, o = e, u = 0, d = e - 1;
					for (; u <= d;) {
						let e = Math.floor((u + d) / 2);
						t[e + 1] > r ? (a = e, d = e - 1) : u = e + 1;
					}
					for (u = a, d = e - 1; u <= d;) {
						let e = Math.floor((u + d) / 2);
						t[e] < i ? (o = e + 1, u = e + 1) : d = e - 1;
					}
					if (m = Math.max(0, a - f), h = Math.min(e, o + f), l.value && e >= 3) {
						let n = Math.max(1, Math.min(e - 2, m)), r = Math.max(n, Math.min(e - 1, h));
						g = Math.max(0, t[n] - t[1]), _ = Math.max(0, t[e - 1] - t[r]), m = n, h = r;
					} else l.value ? (m = 0, h = e, g = 0, _ = 0) : (g = t[m], _ = Math.max(0, n - t[h]));
				}
				let v = b.value.start, y = b.value.end;
				b.value = {
					start: m,
					end: h
				}, x.value = g, S.value = _, (m !== v || h !== y) && a?.("visible-range-change", {
					startIndex: m,
					endIndex: h
				}), a?.("scroll", {
					scrollTop: n,
					scrollHeight: i,
					clientHeight: c,
					startIndex: m,
					endIndex: h
				});
			} finally {
				M = !1;
			}
		}
	}
	async function R() {
		await v(), L();
	}
	function ee(e, n) {
		return typeof t.itemKey == "function" ? t.itemKey(e, n) : typeof t.itemKey == "string" && e && typeof e == "object" ? e[t.itemKey] ?? n : n;
	}
	function te(e, t) {
		if (d.value || !O) return;
		let n = _.get(e);
		n && n !== t && (O.unobserve(n), g.delete(n), _.delete(e)), t && t instanceof HTMLElement && (g.set(t, e), _.set(e, t), O.observe(t));
	}
	function B(e) {
		let t = y.get(e);
		return t || (t = (t) => te(e, t), y.set(e, t)), t;
	}
	function H(e, n = {}) {
		let r = (t.items || []).length;
		if (e < 0 || e >= r) return;
		let i = o.value;
		if (!i) return;
		let { offsetInParent: a, viewportHeight: s, scrollTop: c } = I(), { align: l = "auto", behavior: f = "auto" } = n, p = 0, m = 0;
		d.value ? (m = u.value, p = e * m) : (p = P(r)[e], m = N(e));
		let h = p + a, g = c;
		l === "start" ? g = h : l === "end" ? g = h + m - s : l === "center" ? g = h + m / 2 - s / 2 : h < c ? g = h : h + m > c + s && (g = h + m - s), i === window ? window.scrollTo({
			top: Math.max(0, g),
			behavior: f
		}) : i.scrollTo({
			top: Math.max(0, g),
			behavior: f
		});
	}
	function U(e) {
		let t = o.value;
		t && t.scrollTo(e);
	}
	function W() {
		return o.value;
	}
	let ne = i(() => {
		let e = t.items || [], { start: n, end: r } = b.value, i = [];
		for (let t = n; t < r && t < e.length; t += 1) i.push({
			index: t,
			item: e[t]
		});
		return i;
	});
	function G() {
		A &&= (A.removeEventListener("scroll", L), null), o.value === window && window.removeEventListener("resize", L), k?.disconnect(), k = null, O?.disconnect(), O = null, g.clear(), _.clear(), y.clear(), D = !0;
	}
	function K() {
		if (G(), !c.value) return;
		let e = F();
		o.value = e, e && (A = e, A.addEventListener("scroll", L, { passive: !0 }), typeof ResizeObserver == "function" && (e === window ? window.addEventListener("resize", L, { passive: !0 }) : (k = new ResizeObserver(() => {
			L();
		}), k.observe(e)), d.value || (O = new ResizeObserver((e) => {
			let t = !1;
			e.forEach((e) => {
				let n = g.get(e.target);
				if (n !== void 0) {
					let r = e.borderBoxSize?.[0]?.blockSize ?? e.contentRect?.height ?? e.target.getBoundingClientRect().height, i = m.get(n);
					r > 0 && (i === void 0 || Math.abs(i - r) > .5) && (m.set(n, r), D = !0, t = !0);
				}
			}), t && L();
		}))), L());
	}
	return V(() => t.items, () => {
		D = !0, y.clear(), L();
	}, { deep: !1 }), V([
		u,
		f,
		p,
		c
	], () => {
		D = !0, K();
	}), T(() => {
		K();
	}), E(() => {
		c.value && !o.value && K();
	}), C(() => {
		G();
	}), {
		calculate: L,
		getItemHeight: N,
		getItemKey: ee,
		getItemRef: B,
		getScroller: W,
		paddingBottom: S,
		paddingTop: x,
		range: b,
		refresh: R,
		scrollTo: U,
		scrollToIndex: H,
		setItemRef: te,
		visibleItems: ne
	};
}
//#endregion
//#region src/components/mat-list/use-list-drag-sort.js
var Os = 500, ks = 8, As = 48, js = 24, Ms = "color-mix(\n  in srgb,\n  var(--mat-list-drag-content-color) calc(var(--mat-sys-state-dragged-state-layer-opacity) * 100%),\n  var(--mat-list-drag-container-color)\n)", Ns = "data-mat-list-drag-selection-lock", Ps = 0;
function Fs(e) {
	e.cancelable && e.preventDefault();
}
function Is() {
	Ps === 0 && (document.documentElement.setAttribute(Ns, ""), document.addEventListener("selectstart", Fs, !0)), Ps += 1, globalThis.getSelection?.()?.removeAllRanges();
}
function Ls() {
	Ps !== 0 && (--Ps, Ps === 0 && (document.documentElement.removeAttribute(Ns), document.removeEventListener("selectstart", Fs, !0)));
}
function Rs(e) {
	return Object.is(e, -0) ? "number:-0" : `${typeof e}:${String(e)}`;
}
function zs(e) {
	let t = e.parentElement;
	for (; t && t !== document.body;) {
		let e = getComputedStyle(t);
		if (/(auto|scroll)/u.test(e.overflowY) && t.scrollHeight > t.clientHeight) return t;
		t = t.parentElement;
	}
	return document.scrollingElement instanceof HTMLElement ? document.scrollingElement : document.documentElement;
}
function Bs(e) {
	e.removeAttribute("id"), e.querySelectorAll("[id]").forEach((e) => {
		e.removeAttribute("id");
	}), e.querySelectorAll("[tabindex]").forEach((e) => {
		e.setAttribute("tabindex", "-1");
	});
}
function Vs(e, t) {
	let { style: n } = e;
	n.setProperty("--mat-list-drag-container-color", t.backgroundColor), n.setProperty("--mat-list-drag-content-color", t.color), n.background = Ms;
}
function Hs(e, t) {
	let n = e.cloneNode(!0), r = getComputedStyle(e), i = e.matches(".mat-list-item__surface") ? e : e.querySelector(".mat-list-item__surface") ?? e, a = n.matches(".mat-list-item__surface") ? n : n.querySelector(".mat-list-item__surface") ?? n;
	Bs(n), n.setAttribute("aria-hidden", "true"), n.setAttribute("data-mat-list-drag-preview", ""), n.setAttribute("inert", "");
	for (let e = 0; e < r.length; e += 1) {
		let t = r.item(e);
		t.startsWith("--mat-") && n.style.setProperty(t, r.getPropertyValue(t));
	}
	return Vs(a, getComputedStyle(i)), Object.assign(n.style, {
		position: "fixed",
		zIndex: "1000",
		boxSizing: "border-box",
		inlineSize: `${t.width}px`,
		blockSize: `${t.height}px`,
		left: `${t.left}px`,
		top: `${t.top}px`,
		margin: "0",
		pointerEvents: "none",
		borderRadius: "var(--mat-list-item-selected-container-shape, 16px)",
		boxShadow: "var(--mat-sys-elevation-level3)",
		willChange: "transform"
	}), document.body.append(n), n;
}
function Us(e) {
	if (globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return { duration: 0 };
	let t = getComputedStyle(e).getPropertyValue("--mat-sys-motion-spring-fast-spatial").trim().match(/^([\d.]+)ms\s+(.+)$/u);
	return t ? {
		duration: Number(t[1]),
		easing: t[2]
	} : {
		duration: 200,
		easing: "ease-out"
	};
}
function Ws(e) {
	let t = j(!1), n = /* @__PURE__ */ new Map(), r = !1, i = "", a, o, s, c, l, u = {};
	function d(e) {
		u[e.type]?.(e);
	}
	function f() {
		if (!e.root.value) return [];
		let t = /* @__PURE__ */ new Map();
		return n.forEach((n) => {
			n.element.value?.parentElement === e.root.value && t.set(n.element.value, n);
		}), Array.from(e.root.value.children).filter((e) => !e.hasAttribute("data-mat-list-drag-placeholder")).map((e) => ({
			element: e,
			record: t.get(e)
		}));
	}
	function p(e) {
		let t = e.map((e) => e.record).filter((e) => e !== void 0), n = /* @__PURE__ */ new Set();
		return t.forEach((e) => {
			let { value: r } = e.value, i = t.some((t) => t !== e && Object.is(t.value.value, r));
			!e.disabled.value && r !== void 0 && !i && n.add(e);
		}), n;
	}
	function m() {
		if (r = !1, !e.enabled.value) {
			i = "";
			return;
		}
		let t = f().map((e) => e.record).filter((e) => e !== void 0), n = t.filter((e) => {
			let { value: n } = e.value;
			return n === void 0 || t.some((t) => t !== e && Object.is(t.value.value, n));
		}).map((e) => Rs(e.value.value)).sort().join("|");
		!n || n === i || (i = n, console.warn("MatList: draggable 模式下的直属 MatListItem 必须提供稳定且唯一的 value；无效项目将作为固定边界"));
	}
	function h() {
		r || (r = !0, v(m));
	}
	function g() {
		globalThis.clearTimeout(c), c = void 0, s = void 0;
	}
	function _(e) {
		g(), s = e, c = globalThis.setTimeout(g, 600);
	}
	function y() {
		window.removeEventListener("pointermove", d), window.removeEventListener("pointerup", d), window.removeEventListener("pointercancel", d), window.removeEventListener("blur", d), document.removeEventListener("keydown", d);
	}
	function b() {
		a &&= (globalThis.clearTimeout(a.timer), void 0);
	}
	function x() {
		o && (o.source.style.display = o.sourceDisplay, o.placeholder.remove(), o.preview.remove(), Ls(), o = void 0, t.value = !1);
	}
	function S() {
		b(), l?.cancel(), x(), y();
	}
	function w(e) {
		return new Map(e.map((e) => [e, e.getBoundingClientRect()]));
	}
	function T(t, n) {
		if (!e.root.value || typeof Element.prototype.animate != "function") return;
		let r = Us(e.root.value);
		n.forEach((e) => {
			let n = t.get(e), i = e.getBoundingClientRect(), a = n ? n.top - i.top : 0;
			a !== 0 && e.animate([{ transform: `translateY(${a}px)` }, { transform: "translateY(0)" }], r);
		});
	}
	function E(e) {
		if (!o) return 0;
		let t = o.scrollContainer, n = t === document.documentElement || t === document.body || t === document.scrollingElement ? {
			top: 0,
			bottom: globalThis.innerHeight
		} : t.getBoundingClientRect(), r = 0;
		if (e < n.top + As ? r = -Math.ceil(js * ((n.top + As - e) / As)) : e > n.bottom - As && (r = Math.ceil(js * ((e - n.bottom + As) / As))), r === 0) return 0;
		let i = t.scrollTop;
		return t.scrollTop += r, t.scrollTop - i;
	}
	function D(t) {
		if (!o || t.pointerId !== o.pointerId) return;
		let n = t.clientX - o.startClientX, r = t.clientY - o.startClientY;
		o.preview.style.transform = `translate(${n}px, ${r}px)`;
		let i = o.segment.filter((e) => e !== o.record), a = i.length;
		for (let e = 0; e < i.length; e += 1) {
			let n = i[e].element.value?.getBoundingClientRect();
			if (n && t.clientY < n.top + n.height / 2) {
				a = e;
				break;
			}
		}
		if (a !== o.insertionIndex && e.root.value) {
			let t = i.map((e) => e.element.value).filter((e) => e !== null), n = w(t), r = i[a]?.element.value ?? o.boundaryAfter;
			e.root.value.insertBefore(o.placeholder, r), o.insertionIndex = a, o.toIndex = o.segmentStartIndex + a, T(n, t);
		}
		E(t.clientY) !== 0 && l.schedule(t);
	}
	l = oa(D);
	function O() {
		window.addEventListener("pointermove", d, { passive: !1 }), window.addEventListener("pointerup", d), window.addEventListener("pointercancel", d), window.addEventListener("blur", d), document.addEventListener("keydown", d);
	}
	function k() {
		if (!a || !e.root.value) return;
		let n = a, r = f(), i = p(r), s = r.findIndex((e) => e.record === n.record);
		if (s === -1 || !i.has(n.record)) {
			S();
			return;
		}
		let c = s, l = s;
		for (; c > 0 && i.has(r[c - 1].record);) --c;
		for (; l + 1 < r.length && i.has(r[l + 1].record);) l += 1;
		let u = r.slice(c, l + 1).map((e) => e.record).filter((e) => e !== void 0), d = r.map((e) => e.record).filter((e) => e !== void 0), m = n.record.element.value;
		if (!m) {
			S();
			return;
		}
		let h = m.getBoundingClientRect(), g = document.createElement(m.tagName.toLowerCase()), _ = Hs(m, h), v = m.matches(".mat-list-item__surface") ? m : m.querySelector(".mat-list-item__surface") ?? m, y = getComputedStyle(v), b = m.style.display, x = u.indexOf(n.record);
		g.setAttribute("aria-hidden", "true"), g.setAttribute("data-mat-list-drag-placeholder", ""), g.style.blockSize = `${h.height}px`, g.style.inlineSize = `${h.width}px`, Vs(g, y), e.root.value.insertBefore(g, m), m.style.display = "none", o = {
			record: n.record,
			source: m,
			sourceDisplay: b,
			placeholder: g,
			preview: _,
			pointerId: n.pointerId,
			startClientX: n.clientX,
			startClientY: n.clientY,
			fromIndex: d.indexOf(n.record),
			toIndex: d.indexOf(n.record),
			insertionIndex: x,
			segment: u,
			segmentStartIndex: d.indexOf(u[0]),
			boundaryAfter: r[l + 1]?.element ?? null,
			scrollContainer: zs(m),
			value: n.record.value.value
		}, a = void 0, Is(), t.value = !0;
		try {
			m.setPointerCapture?.(o.pointerId);
		} catch {}
	}
	function A(e) {
		if (a && e.pointerId === a.pointerId) {
			Math.hypot(e.clientX - a.clientX, e.clientY - a.clientY) > ks && S();
			return;
		}
		!o || e.pointerId !== o.pointerId || (e.cancelable && e.preventDefault(), l.schedule(e));
	}
	function M(t) {
		if (a && t.pointerId === a.pointerId) {
			S();
			return;
		}
		if (!o || t.pointerId !== o.pointerId) return;
		l.schedule(t), l.flush();
		let n = o;
		if (y(), _(n.source), n.fromIndex !== n.toIndex) {
			e.emitReorder({
				value: n.value,
				fromIndex: n.fromIndex,
				toIndex: n.toIndex,
				originalEvent: t
			}), v(() => {
				o === n && x();
			});
			return;
		}
		x();
	}
	function N() {
		S();
	}
	function P() {
		S();
	}
	function F(e) {
		e.key === "Escape" && (a || o) && (e.preventDefault(), S());
	}
	function I(t) {
		if (!e.enabled.value || t.button !== 0 || t.isPrimary === !1 || !(t.target instanceof Element) || t.target.closest("[data-mat-list-trailing]")) return;
		let n = f(), r = p(n), i = n.find((e) => e.record && r.has(e.record) && e.element.contains(t.target));
		i?.record && (S(), a = {
			record: i.record,
			pointerId: t.pointerId,
			clientX: t.clientX,
			clientY: t.clientY,
			timer: globalThis.setTimeout(k, Os)
		}, O());
	}
	function L(e) {
		!(e.target instanceof Node) || !s?.contains(e.target) || (e.preventDefault(), e.stopImmediatePropagation(), g());
	}
	function R(e) {
		n.set(e.token, e), h();
	}
	function z(e) {
		let t = n.get(e);
		t && (a?.record === t || o?.record === t) && S(), n.delete(e), h();
	}
	return Object.assign(u, {
		pointermove: A,
		pointerup: M,
		pointercancel: N,
		blur: P,
		keydown: F
	}), V(e.enabled, (e) => {
		e || S(), h();
	}), C(() => {
		S(), g();
	}), {
		dragging: t,
		handleClickCapture: L,
		handlePointerDown: I,
		queueValidation: h,
		registerItem: R,
		unregisterItem: z
	};
}
var Gs = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatList",
	inheritAttrs: !1
}, {
	__name: "MatList",
	props: {
		variant: {
			type: String,
			default: "segmented",
			validator(e) {
				return ["standard", "segmented"].includes(e);
			}
		},
		interaction: {
			type: String,
			default: "none",
			validator(e) {
				return bs.includes(e);
			}
		},
		selected: {
			type: [
				String,
				Number,
				Boolean,
				Array
			],
			default: null
		},
		expanded: {
			type: Array,
			default: () => [],
			validator(e) {
				return e.every(ws);
			}
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		activeColor: {
			type: String,
			default: void 0,
			validator: Kt
		},
		draggable: {
			type: Boolean,
			default: !1
		},
		virtual: {
			type: Boolean,
			default: !1
		},
		items: {
			type: Array,
			default: () => []
		},
		itemHeight: {
			type: [Number, String],
			default: void 0,
			validator: (e) => $n(e, { positive: !0 })
		},
		estimatedItemHeight: {
			type: [Number, String],
			default: 48,
			validator: (e) => $n(e, {
				positive: !0,
				allowUndefined: !1
			})
		},
		buffer: {
			type: [Number, String],
			default: 3,
			validator: (e) => $n(e, { allowUndefined: !1 })
		},
		itemKey: {
			type: [Function, String],
			default: void 0
		}
	},
	emits: {
		select(e) {
			return e && Object.hasOwn(e, "value") && Object.hasOwn(e, "nextSelected") && e.originalEvent instanceof Event;
		},
		"update:expanded"(e) {
			return Array.isArray(e) && e.every(ws);
		},
		reorder(e) {
			return e && Object.hasOwn(e, "value") && Number.isInteger(e.fromIndex) && Number.isInteger(e.toIndex) && e.originalEvent instanceof PointerEvent;
		},
		scroll(e) {
			return typeof e?.scrollTop == "number" && typeof e?.startIndex == "number" && typeof e?.endIndex == "number";
		},
		"visible-range-change"(e) {
			return typeof e?.startIndex == "number" && typeof e?.endIndex == "number";
		}
	},
	setup(e, { expose: n, emit: r }) {
		let c = $("list", e), l = r, u = j(null), d = i(() => Cs(c.interaction)), f = i(() => d.value ? "div" : "ul"), { colorStyle: p } = bn(i(() => c.color)), { colorStyle: m } = bn(i(() => c.activeColor)), h = i(() => Object.fromEntries(Object.entries(m.value).map(([e, t]) => [e.replace("accent", "active"), t]))), g = i(() => ({
			...p.value,
			...h.value
		})), y = [], b = [
			"[data-mat-list-primary]",
			"[data-mat-list-trailing] a[href]",
			"[data-mat-list-trailing] button",
			"[data-mat-list-trailing] input",
			"[data-mat-list-trailing] select",
			"[data-mat-list-trailing] textarea",
			"[data-mat-list-trailing] [contenteditable]:not([contenteditable=\"false\"])",
			"[data-mat-list-trailing] [tabindex]"
		].join(",");
		function S(e) {
			return c.interaction === "multi-select" ? Array.isArray(c.selected) && c.selected.some((t) => Object.is(t, e)) : c.interaction === "single-select" && Object.is(c.selected, e);
		}
		function C(e, t) {
			if (e === void 0) {
				console.warn("MatList: 选择模式下的 MatListItem 必须提供 value");
				return;
			}
			let n = S(e);
			if (c.interaction === "single-select") {
				if (n) return;
				l("select", {
					value: e,
					selected: !0,
					nextSelected: e,
					originalEvent: t
				});
				return;
			}
			if (c.interaction === "multi-select") {
				let r = Array.isArray(c.selected) ? c.selected : [];
				l("select", {
					value: e,
					selected: !n,
					nextSelected: n ? r.filter((t) => !Object.is(t, e)) : [...r, e],
					originalEvent: t
				});
			}
		}
		function w(e) {
			return c.expanded.some((t) => Object.is(t, e));
		}
		function E(e, t) {
			w(e) !== t && l("update:expanded", t ? [...c.expanded, e] : c.expanded.filter((t) => !Object.is(t, e)));
		}
		function k(e, t) {
			y.some((n) => n.token !== e && Object.is(n.value, t)) && console.warn(`MatListGroup: 同一 MatList 中的 value 必须唯一，重复值为 ${String(t)}`), y.push({
				token: e,
				value: t
			});
		}
		function A(e) {
			let t = y.findIndex((t) => t.token === e);
			t !== -1 && y.splice(t, 1);
		}
		function M(e) {
			return !(e instanceof HTMLElement) || e.closest("[data-mat-list-disabled=\"true\"]") || e.closest("[data-mat-list-group-content][inert]") || e.matches(":disabled") || e.getAttribute("aria-disabled") === "true" ? !1 : e.hasAttribute("data-mat-list-group-activator") ? !0 : !e.hasAttribute("data-mat-list-primary") && c.interaction !== "multi-action" && !d.value ? !1 : c.interaction !== "none";
		}
		function I(e) {
			if (d.value) {
				let t = e.find((e) => e.getAttribute("aria-selected") === "true");
				if (t) return t;
			}
			return e[0] ?? null;
		}
		let L = $a({
			root: u,
			selector: b,
			isAvailable: M,
			findInitial: I,
			observedAttributes: [
				"aria-disabled",
				"aria-hidden",
				"disabled",
				"href",
				"inert"
			]
		}), { calculate: R, getItemKey: ee, getScroller: te, paddingBottom: B, paddingTop: H, refresh: W, scrollTo: ne, scrollToIndex: G, setItemRef: K, visibleItems: q } = Ds({
			root: u,
			props: c,
			enabled: i(() => c.virtual),
			pinEdges: i(() => c.virtual),
			emit: l
		}), J = i(() => c.items ? c.items.length : 0), re = i(() => J.value > 0 ? {
			item: c.items[0],
			index: 0
		} : null), Y = i(() => {
			if (J.value > 1) {
				let e = J.value - 1;
				return {
					item: c.items[e],
					index: e
				};
			}
			return null;
		}), X = Ws({
			root: u,
			enabled: i(() => c.draggable),
			emitReorder(e) {
				l("reorder", e);
			}
		});
		function Z(e) {
			let t = {
				ArrowDown: 1,
				ArrowRight: 1,
				ArrowUp: -1,
				ArrowLeft: -1
			}[e.key];
			t === void 0 || !(e.target instanceof HTMLElement) || (e.preventDefault(), L.move(e.target, t));
		}
		return O(xs, {
			interaction: i(() => c.interaction),
			isSelectable: d,
			variant: i(() => c.variant),
			isGroupExpanded: w,
			isSelected: S,
			registerGroupValue: k,
			requestFocusRefresh: L.queueRefresh,
			requestGroupExpanded: E,
			requestSelection: C,
			registerDragItem: X.registerItem,
			requestDragValidation: X.queueValidation,
			unregisterGroupValue: A,
			unregisterDragItem: X.unregisterItem
		}), T(L.observe), V(u, async () => {
			L.restore(), await v(), L.observe();
		}), V(() => c.interaction, async () => {
			L.restore(), await v(), L.observe();
		}), V(() => c.selected, async () => {
			u.value?.contains(document.activeElement) || L.resetActive(), await v(), L.queueRefresh();
		}, { deep: !0 }), n({
			calculate: R,
			getScroller: te,
			refresh: W,
			scrollTo: ne,
			scrollToIndex: G
		}), (e, n) => (D(), a(F(f.value), _({
			ref_key: "root",
			ref: u
		}, e.$attrs, {
			class: ["mat-list", [`mat-list--${z(c).variant}`, {
				"mat-list--virtual": z(c).virtual,
				"mat-list--draggable": z(c).draggable,
				"mat-list--dragging": z(X).dragging.value
			}]],
			style: g.value,
			"aria-multiselectable": z(c).interaction === "multi-select" ? "true" : e.$attrs["aria-multiselectable"],
			"aria-orientation": d.value ? "vertical" : e.$attrs["aria-orientation"],
			role: d.value ? "listbox" : e.$attrs.role,
			onClickCapture: z(X).handleClickCapture,
			onFocusin: z(L).handleFocusIn,
			onKeydown: Z,
			onPointerdown: z(X).handlePointerDown
		}), {
			default: U(() => [z(c).virtual ? J.value > 0 ? (D(), s(t, { key: 1 }, [
				re.value ? P(e.$slots, "default", {
					key: 0,
					item: re.value.item,
					index: re.value.index,
					itemRef: (e) => z(K)(re.value.index, e),
					isFirst: !0,
					isLast: J.value === 1
				}, void 0, !0) : o("", !0),
				J.value >= 3 && z(H) > 0 ? (D(), s("div", {
					key: 1,
					class: "mat-list__spacer",
					style: x({ height: `${z(H)}px` }),
					"aria-hidden": "true"
				}, null, 4)) : o("", !0),
				(D(!0), s(t, null, N(J.value >= 3 ? z(q) : [], (t) => P(e.$slots, "default", {
					key: z(ee)(t.item, t.index),
					item: t.item,
					index: t.index,
					itemRef: (e) => z(K)(t.index, e),
					isFirst: !1,
					isLast: !1
				}, void 0, !0)), 128)),
				J.value >= 3 && z(B) > 0 ? (D(), s("div", {
					key: 2,
					class: "mat-list__spacer",
					style: x({ height: `${z(B)}px` }),
					"aria-hidden": "true"
				}, null, 4)) : o("", !0),
				Y.value ? P(e.$slots, "default", {
					key: 3,
					item: Y.value.item,
					index: Y.value.index,
					itemRef: (e) => z(K)(Y.value.index, e),
					isFirst: !1,
					isLast: !0
				}, void 0, !0) : o("", !0)
			], 64)) : o("", !0) : P(e.$slots, "default", { key: 0 }, void 0, !0)]),
			_: 3
		}, 16, [
			"class",
			"style",
			"aria-multiselectable",
			"aria-orientation",
			"role",
			"onClickCapture",
			"onFocusin",
			"onPointerdown"
		]));
	}
}), [["__scopeId", "data-v-33f841e7"]]), Ks = Symbol("mat-expansion"), qs = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatExpansion",
	inheritAttrs: !1
}, {
	__name: "MatExpansion",
	props: {
		modelValue: {
			type: [
				Array,
				String,
				Number,
				Boolean
			],
			default: void 0,
			validator(e) {
				return e == null ? !0 : Array.isArray(e) ? e.every(ws) : ws(e);
			}
		},
		multiple: {
			type: Boolean,
			default: !0
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		as: {
			type: String,
			default: "div"
		},
		variant: {
			type: String,
			default: "segmented",
			validator(e) {
				return ["standard", "segmented"].includes(e);
			}
		}
	},
	emits: { "update:modelValue"(e) {
		return e == null ? !0 : Array.isArray(e) ? e.every(ws) : ws(e);
	} },
	setup(e, { emit: t }) {
		let n = $("expansion", e), r = t, o = j(n.multiple ? [] : null), { colorStyle: s, hasExplicitColor: c } = bn(i(() => n.color)), l = i(() => n.modelValue !== void 0), u = i(() => l.value ? n.modelValue : o.value), f = i(() => {
			let e = u.value;
			return n.multiple ? Array.isArray(e) ? e : [] : e == null ? [] : [e];
		});
		function p(e) {
			if (n.multiple) {
				l.value || (o.value = e), r("update:modelValue", e);
				return;
			}
			let t = f.value, i = e.filter((e) => !t.some((t) => Object.is(t, e))), a = i.length > 0 ? i[i.length - 1] : null;
			l.value || (o.value = a), r("update:modelValue", a);
		}
		function m(e) {
			return f.value.some((t) => Object.is(t, e));
		}
		return O(Ks, {
			isExpanded: m,
			color: i(() => n.color),
			disabled: i(() => n.disabled),
			variant: i(() => n.variant),
			multiple: i(() => n.multiple)
		}), (e, t) => (D(), a(F(z(n).as), _(e.$attrs, {
			class: ["mat-expansion", { "mat-expansion--explicit-color": z(c) }],
			style: z(s)
		}), {
			default: U(() => [d(Gs, {
				variant: z(n).variant,
				color: z(n).color,
				expanded: f.value,
				"onUpdate:expanded": p
			}, {
				default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
				_: 3
			}, 8, [
				"variant",
				"color",
				"expanded"
			])]),
			_: 3
		}, 16, ["class", "style"]));
	}
}), [["__scopeId", "data-v-f96e5c0a"]]), Js = ["aria-hidden", "inert"], Ys = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatSimpleExpansion",
	inheritAttrs: !1
}, {
	__name: "MatSimpleExpansion",
	props: { modelValue: {
		type: Boolean,
		default: !1
	} },
	emits: { "update:modelValue"(e) {
		return typeof e == "boolean";
	} },
	setup(e) {
		let t = $("simpleExpansion", e);
		return (e, n) => (D(), s("div", _(e.$attrs, {
			class: ["mat-simple-expansion", { "mat-simple-expansion--expanded": z(t).modelValue }],
			"aria-hidden": z(t).modelValue ? void 0 : "true",
			inert: z(t).modelValue ? void 0 : ""
		}), [P(e.$slots, "default", {}, void 0, !0)], 16, Js));
	}
}), [["__scopeId", "data-v-ea40337d"]]), Xs = ["data-line-count"], Zs = ["inert"], Qs = ["inert"], $s = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({ name: "MatItemContentBase" }, {
	__name: "MatItemContentBase",
	props: {
		namespace: {
			type: String,
			required: !0
		},
		lineCount: {
			type: Number,
			required: !0,
			validator(e) {
				return [
					1,
					2,
					3
				].includes(e);
			}
		},
		separateTrailing: {
			type: Boolean,
			default: !1
		},
		presentationSlots: {
			type: Boolean,
			default: !1
		},
		labelTypographyClass: {
			type: String,
			required: !0
		},
		supportingTypographyClass: {
			type: String,
			required: !0
		},
		trailingTypographyClass: {
			type: String,
			required: !0
		}
	},
	setup(e) {
		return (t, n) => (D(), s("span", {
			"data-mat-item-content": "",
			"data-line-count": e.lineCount,
			class: y([
				e.namespace,
				`${e.namespace}--lines-${e.lineCount}`,
				{ [`${e.namespace}--separate-trailing`]: e.separateTrailing }
			])
		}, [
			t.$slots.leading ? (D(), s("span", {
				key: 0,
				"data-mat-item-content-leading": "",
				class: y(`${e.namespace}__leading`),
				inert: e.presentationSlots ? "" : void 0
			}, [P(t.$slots, "leading", {}, void 0, !0)], 10, Zs)) : o("", !0),
			c("span", {
				"data-mat-item-content-text": "",
				class: y(`${e.namespace}__text`)
			}, [
				t.$slots.overline ? (D(), s("span", {
					key: 0,
					"data-mat-item-content-overline": "",
					class: y([`${e.namespace}__overline`, e.trailingTypographyClass])
				}, [P(t.$slots, "overline", {}, void 0, !0)], 2)) : o("", !0),
				c("span", {
					"data-mat-item-content-label": "",
					class: y([`${e.namespace}__label`, e.labelTypographyClass])
				}, [P(t.$slots, "default", {}, void 0, !0)], 2),
				t.$slots.supporting ? (D(), s("span", {
					key: 1,
					"data-mat-item-content-supporting": "",
					class: y([`${e.namespace}__supporting`, e.supportingTypographyClass])
				}, [P(t.$slots, "supporting", {}, void 0, !0)], 2)) : o("", !0)
			], 2),
			t.$slots.trailing && !e.separateTrailing ? (D(), s("span", {
				key: 1,
				"data-mat-item-content-trailing": "",
				class: y([`${e.namespace}__trailing`, e.trailingTypographyClass]),
				inert: e.presentationSlots ? "" : void 0
			}, [P(t.$slots, "trailing", {}, void 0, !0)], 10, Qs)) : o("", !0)
		], 10, Xs));
	}
}), [["__scopeId", "data-v-3223d16a"]]), ec = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({ name: "MatListItemContent" }, {
	__name: "MatListItemContent",
	props: {
		lineCount: {
			type: Number,
			required: !0
		},
		separateTrailing: {
			type: Boolean,
			default: !1
		},
		presentationSlots: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = e, n = j(null), r = i(() => n.value instanceof HTMLElement ? n.value : n.value?.$el instanceof HTMLElement ? n.value.$el : null), o = j(!1), s = i(() => t.lineCount === 3 || o.value), c;
		function u() {
			if (!r.value) return;
			let e = Array.from(r.value.children).reduce((e, t) => Math.max(e, t.getBoundingClientRect().height, t.scrollHeight), 0);
			o.value = e > 56;
		}
		function d() {
			c?.disconnect(), c = void 0, u(), !(!r.value || typeof ResizeObserver > "u") && (c = new ResizeObserver(u), Array.from(r.value.children).forEach((e) => {
				c.observe(e);
			}));
		}
		return T(async () => {
			await v(), d();
		}), E(d), C(() => {
			c?.disconnect();
		}), (t, r) => (D(), a($s, {
			ref_key: "contentRoot",
			ref: n,
			namespace: "mat-list-item-content",
			"label-typography-class": "mat-sys-typescale-body-large",
			"line-count": e.lineCount,
			class: y({ "mat-list-item-content--large-content": s.value }),
			"presentation-slots": e.presentationSlots,
			"separate-trailing": e.separateTrailing,
			"supporting-typography-class": "mat-sys-typescale-body-medium",
			"trailing-typography-class": "mat-sys-typescale-label-small"
		}, l({
			default: U(() => [P(t.$slots, "default", {}, void 0, !0)]),
			_: 2
		}, [
			t.$slots.leading ? {
				name: "leading",
				fn: U(() => [P(t.$slots, "leading", {}, void 0, !0)]),
				key: "0"
			} : void 0,
			t.$slots.overline ? {
				name: "overline",
				fn: U(() => [P(t.$slots, "overline", {}, void 0, !0)]),
				key: "1"
			} : void 0,
			t.$slots.supporting ? {
				name: "supporting",
				fn: U(() => [P(t.$slots, "supporting", {}, void 0, !0)]),
				key: "2"
			} : void 0,
			t.$slots.trailing ? {
				name: "trailing",
				fn: U(() => [P(t.$slots, "trailing", {}, void 0, !0)]),
				key: "3"
			} : void 0
		]), 1032, [
			"line-count",
			"class",
			"presentation-slots",
			"separate-trailing"
		]));
	}
}), [["__scopeId", "data-v-c5a4a0b9"]]), tc = [
	"id",
	"aria-disabled",
	"data-mat-list-disabled"
], nc = ["aria-disabled", "data-mat-list-disabled"], rc = ["inert"], ic = ["aria-disabled", "data-mat-list-disabled"], ac = ["inert"], oc = ["inert"], sc = ["inert"], cc = 400, lc = 400, uc = 500, dc = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatListItem",
	inheritAttrs: !1
}, {
	__name: "MatListItem",
	props: {
		value: {
			type: [
				String,
				Number,
				Boolean
			],
			default: void 0
		},
		href: {
			type: String,
			default: void 0
		},
		type: {
			type: String,
			default: "button",
			validator(e) {
				return Bt.includes(e);
			}
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		lines: {
			type: Number,
			default: void 0,
			validator(e) {
				return [
					1,
					2,
					3
				].includes(e);
			}
		},
		separateTrailing: {
			type: Boolean,
			default: !1
		},
		swipeable: {
			type: Boolean,
			default: !1
		},
		swipeRemove: {
			type: Boolean,
			default: !1
		},
		swipePrimary: {
			type: Boolean,
			default: !1
		}
	},
	emits: {
		click(e) {
			return e instanceof MouseEvent;
		},
		swipestart(e) {
			return !!e && ["start", "end"].includes(e.direction);
		},
		swipeend(e) {
			return !!e && ["start", "end"].includes(e.direction) && [
				"none",
				"reveal",
				"remove",
				"primary"
			].includes(e.action);
		},
		remove(e) {
			return !!e && ["start", "end"].includes(e.direction);
		},
		primary(e) {
			return !!e && ["start", "end"].includes(e.direction);
		}
	},
	setup(e, { expose: t, emit: n }) {
		let r = $("listItem", e), u = n, f = B(), p = h(xs, null), m = h(Ss, null), g = h(Pt, Nt), b = i(() => p?.interaction.value ?? "none"), S = i(() => b.value === "single-action" || b.value === "multi-action"), w = i(() => b.value === "multi-action"), E = i(() => p?.isSelectable.value ?? !1), O = i(() => p?.isSelected(r.value) ?? !1), k = i(() => !!f.trailing), A = i(() => k.value && (w.value || E.value && r.separateTrailing)), M = j(null), N = Symbol("mat-list-item-drag"), F = i(() => M.value instanceof HTMLElement ? M.value : M.value?.$el instanceof HTMLElement ? M.value.$el : null), I = i(() => r.value), L = i(() => r.disabled || !!m || r.swipeable), R = i(() => {
			if (r.lines !== void 0) return r.lines;
			let e = Number(!!f.overline) + Number(!!f.supporting);
			return Math.min(3, 1 + e);
		}), ee = i(() => ({
			"mat-list-item--disabled": r.disabled,
			"mat-list-item--selected": O.value,
			[`mat-list-item--lines-${R.value}`]: !0
		})), te = i(() => w.value ? { color: "var(--mat-action-state-color, currentcolor)" } : { color: "transparent" }), H = i(() => {
			let { useRipple: e } = g;
			return e ? e === !0 ? void 0 : { variant: e.variant } : { disabled: !0 };
		}), ne = i(() => w.value ? H.value : { disabled: !0 }), G = i(() => !m && (b.value === "none" || b.value === "single-action")), K = i(() => f["swipe-actions"] ? "reveal" : r.swipeRemove ? "dismiss" : "elastic"), q = i(() => r.swipeable && !r.disabled && G.value), J = j(null), re = j(null), Y = j(0), X = j(0), Z = j(!1), ie = j(!1), ae = j(!1), oe = j("idle"), se = i(() => oe.value !== "idle"), ce = i(() => oe.value === "collapse"), le = j(!1), ue = i(() => Z.value && Math.abs(Y.value) >= 12), de = 0, fe = xr();
		function pe() {
			return F.value;
		}
		function me() {
			return [pe(), re.value];
		}
		function he() {
			return pe()?.offsetWidth || 0;
		}
		function ge() {
			return J.value?.offsetWidth || 0;
		}
		function _e(e) {
			return le.value ? e : -e;
		}
		function ve(e) {
			return le.value ? e : -e;
		}
		function ye(e) {
			if (K.value === "reveal") {
				let t = ge(), n = he();
				if (r.swipePrimary) {
					let r = n > 0 ? n + 24 : Math.max(t * 2, 240);
					return e > r ? r + (e - r) * .2 : e < 0 ? e * .3 : e;
				}
				let i = n > 0 ? Math.max(n * .7, t + 24) : Infinity;
				return e > i ? i + (e - i) * .1 : t > 0 && e > t ? t + (e - t) * .3 : e < 0 ? e * .3 : e;
			}
			let t = Math.max(he() * .6, 200);
			return Math.abs(e) > t ? Math.sign(e) * (t + (Math.abs(e) - t) * .3) : e;
		}
		function be() {
			oe.value = "idle", ae.value = !1, Y.value = 0, X.value = 0;
		}
		function xe() {
			ie.value = !0, be(), requestAnimationFrame(() => {
				requestAnimationFrame(() => {
					ie.value = !1;
				});
			});
		}
		function Se() {
			oe.value = "leave", fe.wait(me(), 700, xe);
		}
		async function Ce(e) {
			let t = me(), n = Math.max(he(), 1);
			ae.value = !1, oe.value = "leave", Y.value = (e === "start" ? 1 : -1) * n, X.value = ve(Y.value), await v(), fe.wait(t, cc, async () => {
				oe.value = "collapse", await v(), fe.wait(t, lc, () => {
					u("remove", { direction: e }), fe.wait(t, uc, xe, { fallbackWhenIdle: !0 });
				}, { fallbackWhenIdle: !0 });
			}, { fallbackWhenIdle: !0 });
		}
		function we(e, t) {
			let n = q.value ? K.value : null, i = Y.value, a = _e(t), o = Math.round(Math.abs(i)), s = "none";
			if (n === "reveal") {
				let t = ge(), n = he(), o = n > 0 ? Math.max(n * .7, t + 24) : Infinity, c = n > 0 ? Math.max(n * .6, t + 32) : 120;
				if (r.swipePrimary && (i >= c || a > .6 && i > t)) s = "primary", ae.value = !1, Y.value = Math.sign(i || 1) * Math.max(n, t, 1), u("primary", { direction: e }), Se();
				else {
					let e = i > Math.max(t / 2, 24) && (r.swipePrimary || i <= o) || a > .5 && (r.swipePrimary || i <= o);
					ae.value = e, Y.value = e ? Math.max(t, 56) : 0, s = e ? "reveal" : "none";
				}
			} else if (n === "dismiss") {
				let t = he();
				Math.abs(i) > Math.max(t * .45, 24) || Math.abs(a) > .5 ? (s = "remove", Ce(e)) : Y.value = 0;
			} else Y.value = 0;
			X.value = ve(Y.value), u("swipeend", {
				direction: e,
				distance: o,
				action: s
			});
		}
		let Te = Qa({
			onStart: ({ direction: e }) => {
				if (r.disabled) return;
				let t = pe();
				le.value = !!(t && globalThis.getComputedStyle(t).direction === "rtl"), fe.cancel(), se.value && be(), de = Y.value, Z.value = !0, u("swipestart", { direction: e });
			},
			onMove: ({ deltaX: e }) => {
				Y.value = ye(de + _e(e)), X.value = ve(Y.value);
			},
			onEnd: ({ deltaX: e, velocity: t, cancelled: n }) => {
				if (Z.value = !1, n) {
					be();
					return;
				}
				we(Za(pe(), e), t);
			}
		});
		function Ee() {
			Te.bind(q.value ? pe() : null);
		}
		function De(e) {
			if (!q.value) return;
			let t = e === "end" ? "end" : "start", n = pe();
			le.value = !!(n && globalThis.getComputedStyle(n).direction === "rtl"), fe.cancel(), u("swipestart", { direction: t });
			let r = K.value;
			if (r === "reveal" && t === "start") {
				let e = Math.max(ge(), 56);
				ae.value = !0, Y.value = e, X.value = ve(e), u("swipeend", {
					direction: t,
					distance: Math.round(e),
					action: "reveal"
				});
				return;
			}
			if (r === "dismiss") {
				let e = Math.max(he(), 1);
				Ce(t), u("swipeend", {
					direction: t,
					distance: Math.round(e),
					action: "remove"
				});
				return;
			}
			be(), u("swipeend", {
				direction: t,
				distance: 0,
				action: "none"
			});
		}
		function Oe() {
			fe.cancel(), be();
		}
		function ke(e = "start") {
			De(e);
		}
		function Ae() {
			Oe();
		}
		function je(e) {
			ae.value && (e.preventDefault(), e.stopPropagation(), Oe());
		}
		t({
			swipe: De,
			reveal: ke,
			resetSwipe: Oe,
			close: Ae
		});
		function Me(e, t) {
			if (!(e instanceof HTMLElement) || !(t instanceof HTMLElement) || e === t) return !1;
			let n = e.closest("a[href], button, input, select, textarea, [contenteditable]:not([contenteditable=\"false\"]), [role=\"button\"], [role=\"checkbox\"], [role=\"radio\"], [role=\"switch\"], [tabindex]:not([tabindex=\"-1\"])");
			return !!(n && t.contains(n));
		}
		function Ne(e) {
			if (k.value && e.target instanceof HTMLElement) {
				let t = e.target.closest("[data-mat-list-trailing]");
				if (t && Me(e.target, t)) return;
			}
			if (E.value) {
				p?.requestSelection(r.value, e);
				return;
			}
			S.value && u("click", e);
		}
		function Pe() {
			r.disabled || m?.toggle();
		}
		function Fe(e) {
			if (!(r.disabled || e.repeat || ![" ", "Enter"].includes(e.key))) {
				if (k.value && e.target instanceof HTMLElement) {
					let t = e.target.closest("[data-mat-list-trailing]");
					if (t && Me(e.target, t)) return;
				}
				e.preventDefault(), p?.requestSelection(r.value, e);
			}
		}
		function Ie(e) {
			e.target instanceof HTMLElement && e.currentTarget instanceof HTMLElement && Me(e.target, e.currentTarget) && e.stopPropagation();
		}
		function Le() {
			r.href !== void 0 && !m && !S.value && console.warn("MatListItem: href 仅在 single-action 或 multi-action 模式下生效"), r.swipeable && !G.value && console.warn("MatListItem: swipeable 仅在普通列表与 single-action 列表的项目上生效，当前结构已忽略");
		}
		return T(async () => {
			Le(), p?.registerDragItem?.({
				token: N,
				element: F,
				value: I,
				disabled: L
			}), await v(), p?.requestFocusRefresh(), Ee();
		}), C(() => {
			p?.unregisterDragItem?.(N), Te.destroy(), fe.cancel();
		}), V(() => [
			r.disabled,
			r.href,
			r.value,
			b.value,
			r.separateTrailing
		], async () => {
			Le(), p?.requestDragValidation?.(), await v(), p?.requestFocusRefresh();
		}), V(q, () => {
			Ee();
		}), V(() => r.value, () => {
			fe.cancel(), be();
		}), (e, t) => z(m)?.static.value ? (D(), s("div", _({
			key: 0,
			ref_key: "itemRoot",
			ref: M
		}, e.$attrs, {
			id: z(m).labelId,
			class: ["mat-list-item mat-list-item__surface mat-list-item--static", ee.value],
			"data-mat-list-group-label": "",
			"aria-disabled": z(r).disabled ? "true" : void 0,
			"data-mat-list-disabled": z(r).disabled ? "true" : void 0
		}), [d(ec, {
			"line-count": R.value,
			"presentation-slots": !1
		}, l({
			default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
			_: 2
		}, [
			e.$slots.leading ? {
				name: "leading",
				fn: U(() => [P(e.$slots, "leading", {}, void 0, !0)]),
				key: "0"
			} : void 0,
			e.$slots.overline ? {
				name: "overline",
				fn: U(() => [P(e.$slots, "overline", {}, void 0, !0)]),
				key: "1"
			} : void 0,
			e.$slots.supporting ? {
				name: "supporting",
				fn: U(() => [P(e.$slots, "supporting", {}, void 0, !0)]),
				key: "2"
			} : void 0,
			e.$slots.trailing ? {
				name: "trailing",
				fn: U(() => [P(e.$slots, "trailing", {}, void 0, !0)]),
				key: "3"
			} : void 0
		]), 1032, ["line-count"])], 16, tc)) : z(m) ? (D(), a(It, _({
			key: 1,
			ref_key: "itemRoot",
			ref: M
		}, e.$attrs, {
			class: ["mat-list-item mat-list-item__surface mat-list-item__primary mat-list-item--group-activator", ee.value],
			"data-mat-list-primary": "",
			"data-mat-list-group-activator": "",
			"aria-controls": z(m).contentId,
			"aria-expanded": z(m).expanded.value ? "true" : "false",
			"data-mat-list-disabled": z(r).disabled ? "true" : void 0,
			disabled: z(r).disabled,
			"focus-ring": !0,
			type: "button",
			"use-cursor": z(g).useCursor,
			onClick: Pe
		}), {
			default: U(() => [d(ec, {
				"line-count": R.value,
				"presentation-slots": !1
			}, l({
				default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
				_: 2
			}, [
				e.$slots.leading ? {
					name: "leading",
					fn: U(() => [P(e.$slots, "leading", {}, void 0, !0)]),
					key: "0"
				} : void 0,
				e.$slots.overline ? {
					name: "overline",
					fn: U(() => [P(e.$slots, "overline", {}, void 0, !0)]),
					key: "1"
				} : void 0,
				e.$slots.supporting ? {
					name: "supporting",
					fn: U(() => [P(e.$slots, "supporting", {}, void 0, !0)]),
					key: "2"
				} : void 0,
				e.$slots.trailing ? {
					name: "trailing",
					fn: U(() => [P(e.$slots, "trailing", {}, void 0, !0)]),
					key: "3"
				} : void 0
			]), 1032, ["line-count"])]),
			_: 3
		}, 16, [
			"class",
			"aria-controls",
			"aria-expanded",
			"data-mat-list-disabled",
			"disabled",
			"use-cursor"
		])) : b.value === "none" ? W((D(), s("li", _({
			key: 2,
			ref_key: "itemRoot",
			ref: M
		}, e.$attrs, {
			class: ["mat-list-item mat-list-item__surface", [ee.value, {
				"mat-list-item--swipe": q.value,
				"mat-list-item--swiping": ue.value,
				"mat-list-item--swiped": ae.value,
				"mat-list-item--removing": se.value,
				"mat-list-item--collapsing": ce.value
			}]],
			"aria-disabled": z(r).disabled ? "true" : void 0,
			"data-mat-list-disabled": z(r).disabled ? "true" : void 0
		}), [q.value && K.value === "reveal" ? (D(), s("span", {
			key: 0,
			ref_key: "swipeUnderRef",
			ref: J,
			class: "mat-list-item__swipe-under",
			inert: ae.value ? void 0 : ""
		}, [P(e.$slots, "swipe-actions", {}, void 0, !0)], 8, rc)) : o("", !0), c("div", {
			ref_key: "swipeFrontRef",
			ref: re,
			class: y(["mat-list-item__swipe-front", {
				"mat-list-item__surface": q.value,
				"mat-list-item__swipe-front--dragging": Z.value,
				"mat-list-item__swipe-front--suppress": ie.value
			}]),
			style: x(q.value ? { transform: `translateX(${X.value}px)` } : void 0),
			onClickCapture: je
		}, [d(ec, {
			"line-count": R.value,
			"presentation-slots": !1
		}, l({
			default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
			_: 2
		}, [
			e.$slots.leading ? {
				name: "leading",
				fn: U(() => [P(e.$slots, "leading", {}, void 0, !0)]),
				key: "0"
			} : void 0,
			e.$slots.overline ? {
				name: "overline",
				fn: U(() => [P(e.$slots, "overline", {}, void 0, !0)]),
				key: "1"
			} : void 0,
			e.$slots.supporting ? {
				name: "supporting",
				fn: U(() => [P(e.$slots, "supporting", {}, void 0, !0)]),
				key: "2"
			} : void 0,
			e.$slots.trailing ? {
				name: "trailing",
				fn: U(() => [P(e.$slots, "trailing", {}, void 0, !0)]),
				key: "3"
			} : void 0
		]), 1032, ["line-count"])], 38)], 16, nc)), [[z(jt), q.value ? { color: "transparent" } : { color: "var(--mat-action-state-color, currentcolor)" }]]) : S.value ? W((D(), s("li", {
			key: 3,
			ref_key: "itemRoot",
			ref: M,
			class: y(["mat-list-item", [ee.value, {
				"mat-list-item__surface": w.value,
				"mat-list-item--multi-action": w.value,
				"mat-list-item--swipe": q.value,
				"mat-list-item--swiping": ue.value,
				"mat-list-item--swiped": ae.value,
				"mat-list-item--removing": se.value,
				"mat-list-item--collapsing": ce.value
			}]]),
			"aria-disabled": z(r).disabled ? "true" : void 0,
			"data-mat-list-disabled": z(r).disabled ? "true" : void 0
		}, [
			q.value && K.value === "reveal" ? (D(), s("span", {
				key: 0,
				ref_key: "swipeUnderRef",
				ref: J,
				class: "mat-list-item__swipe-under",
				inert: ae.value ? void 0 : ""
			}, [P(e.$slots, "swipe-actions", {}, void 0, !0)], 8, ac)) : o("", !0),
			c("div", {
				ref_key: "swipeFrontRef",
				ref: re,
				class: y(["mat-list-item__swipe-front", {
					"mat-list-item__swipe-front--dragging": Z.value,
					"mat-list-item__swipe-front--suppress": ie.value
				}]),
				style: x(q.value ? { transform: `translateX(${X.value}px)` } : void 0),
				onClickCapture: je
			}, [d(It, _(e.$attrs, {
				class: ["mat-list-item__primary", { "mat-list-item__surface": !w.value }],
				"data-mat-list-primary": "",
				disabled: z(r).disabled,
				"focus-ring": !0,
				href: z(r).href,
				"ripple-disabled": w.value,
				type: z(r).type,
				"use-cursor": z(g).useCursor,
				onClick: Ne
			}), {
				default: U(() => [d(ec, {
					"line-count": R.value,
					"presentation-slots": !1,
					"separate-trailing": w.value && k.value
				}, l({
					default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
					_: 2
				}, [
					e.$slots.leading ? {
						name: "leading",
						fn: U(() => [P(e.$slots, "leading", {}, void 0, !0)]),
						key: "0"
					} : void 0,
					e.$slots.overline ? {
						name: "overline",
						fn: U(() => [P(e.$slots, "overline", {}, void 0, !0)]),
						key: "1"
					} : void 0,
					e.$slots.supporting ? {
						name: "supporting",
						fn: U(() => [P(e.$slots, "supporting", {}, void 0, !0)]),
						key: "2"
					} : void 0,
					e.$slots.trailing ? {
						name: "trailing",
						fn: U(() => [P(e.$slots, "trailing", {}, void 0, !0)]),
						key: "3"
					} : void 0
				]), 1032, ["line-count", "separate-trailing"])]),
				_: 3
			}, 16, [
				"class",
				"disabled",
				"href",
				"ripple-disabled",
				"type",
				"use-cursor"
			])], 38),
			w.value && k.value ? (D(), s("span", {
				key: 1,
				class: "mat-list-item__separate-trailing mat-sys-typescale-label-small",
				"data-mat-list-trailing": "",
				inert: z(r).disabled ? "" : void 0,
				onPointerdown: Ie
			}, [P(e.$slots, "trailing", {}, void 0, !0)], 40, oc)) : o("", !0)
		], 10, ic)), [[z(jt), te.value], [z(mt), ne.value]]) : (D(), a(It, _({
			key: 4,
			ref_key: "itemRoot",
			ref: M
		}, e.$attrs, {
			as: "div",
			class: ["mat-list-item mat-list-item__surface mat-list-item--selectable", [ee.value, { "mat-list-item--separate-trailing": A.value }]],
			"data-mat-list-primary": "",
			"data-mat-list-disabled": z(r).disabled ? "true" : void 0,
			"aria-selected": O.value ? "true" : "false",
			disabled: z(r).disabled,
			"focus-ring": !0,
			role: "option",
			"use-cursor": z(g).useCursor,
			onClick: Ne,
			onKeydown: Fe
		}), {
			default: U(() => [d(ec, {
				"line-count": R.value,
				"presentation-slots": "",
				"separate-trailing": A.value
			}, l({
				default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
				_: 2
			}, [
				e.$slots.leading ? {
					name: "leading",
					fn: U(() => [P(e.$slots, "leading", {}, void 0, !0)]),
					key: "0"
				} : void 0,
				e.$slots.overline ? {
					name: "overline",
					fn: U(() => [P(e.$slots, "overline", {}, void 0, !0)]),
					key: "1"
				} : void 0,
				e.$slots.supporting ? {
					name: "supporting",
					fn: U(() => [P(e.$slots, "supporting", {}, void 0, !0)]),
					key: "2"
				} : void 0,
				e.$slots.trailing && !A.value ? {
					name: "trailing",
					fn: U(() => [P(e.$slots, "trailing", {}, void 0, !0)]),
					key: "3"
				} : void 0
			]), 1032, ["line-count", "separate-trailing"]), A.value ? (D(), s("span", {
				key: 0,
				class: "mat-list-item__separate-trailing mat-sys-typescale-label-small",
				"data-mat-list-trailing": "",
				inert: z(r).disabled ? "" : void 0,
				onPointerdown: Ie
			}, [P(e.$slots, "trailing", {}, void 0, !0)], 40, sc)) : o("", !0)]),
			_: 3
		}, 16, [
			"class",
			"data-mat-list-disabled",
			"aria-selected",
			"disabled",
			"use-cursor"
		]));
	}
}), [["__scopeId", "data-v-62255aa2"]]), fc = /*@__PURE__*/ Object.assign({ name: "MatListGroupActivatorProvider" }, {
	__name: "MatListGroupActivatorProvider",
	props: { context: {
		type: Object,
		required: !0
	} },
	setup(e) {
		return O(Ss, e.context), (e, t) => P(e.$slots, "default");
	}
}), pc = [
	"role",
	"aria-hidden",
	"inert"
], mc = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatListGroup",
	inheritAttrs: !1
}, {
	__name: "MatListGroup",
	props: {
		value: {
			type: [
				String,
				Number,
				Boolean
			],
			default: void 0
		},
		as: {
			type: String,
			default: void 0
		}
	},
	setup(n) {
		let r = $("listGroup", n), o = h(xs, null), s = B(), l = j(null), u = j(!1), f = j(null), p = Symbol("mat-list-group"), m = te().replace(/[^\w-]/g, "-"), y = `mat-list-group-${m}-content`, b = `mat-list-group-${m}-label`, x = !1, S, w = i(() => r.value !== void 0), O = i(() => o?.isSelectable.value ?? !1), k = i(() => w.value ? o?.isGroupExpanded(r.value) ?? !1 : u.value);
		function A(n) {
			return n.flatMap((n) => g(n) ? n.type === e ? [] : n.type === t && Array.isArray(n.children) ? A(n.children) : [n] : typeof n == "string" && n.trim().length > 0 ? [n] : []);
		}
		let M = i(() => {
			let e = A(s.activator?.({ expanded: k.value }) ?? []);
			if (e.length !== 1 || !g(e[0])) return !1;
			let t = e[0].type;
			return t === dc || typeof t == "object" && (t.name === "MatListItem" || t.__name === "MatListItem");
		}), N = i(() => f.value ?? M.value), I = i(() => O.value || !N.value || k.value), L = i(() => o?.variant.value ?? "segmented");
		function R() {
			(l.value?.querySelector(":scope > [data-mat-list-group-content]"))?.contains(document.activeElement) && l.value?.querySelector(":scope > [data-mat-list-group-activator]")?.focus();
		}
		function ee() {
			if (!(O.value || !N.value)) {
				if (k.value && R(), w.value) {
					o?.requestGroupExpanded(r.value, !k.value);
					return;
				}
				u.value = !u.value;
			}
		}
		let H = {
			contentId: y,
			expanded: I,
			labelId: b,
			static: O,
			toggle: ee
		};
		function W() {
			!N.value && !x ? (console.warn("MatListGroup: activator Slot 必须且只能放置一个 MatListItem，当前内容将保持展开"), x = !0) : N.value && (x = !1);
		}
		function ne() {
			if (!l.value) return;
			let e = O.value ? "data-mat-list-group-label" : "data-mat-list-group-activator", t = Array.from(l.value.children).filter((t) => t.hasAttribute(e)).length === 1;
			f.value !== t && (f.value = t);
		}
		function G() {
			ne(), W();
		}
		function K(e) {
			e !== void 0 && (o?.registerGroupValue(p, e), S = e);
		}
		function q() {
			S !== void 0 && (o?.unregisterGroupValue(p), S = void 0);
		}
		return T(() => {
			o || console.warn("MatListGroup: 必须直接放置在 MatList 中"), O.value && console.warn("MatListGroup: 选择模式暂不支持折叠，当前分组将作为静态标签并保持展开"), K(r.value), G(), o?.requestFocusRefresh();
		}), E(G), C(() => {
			q(), o?.requestFocusRefresh();
		}), V(() => r.value, (e, t) => {
			Object.is(e, t) || (q(), K(e));
		}), V(k, async (e, t) => {
			t && !e && R(), await v(), o?.requestFocusRefresh();
		}), V(O, async (e, t) => {
			e && !t && console.warn("MatListGroup: 选择模式暂不支持折叠，当前分组将作为静态标签并保持展开"), await v(), o?.requestFocusRefresh();
		}), (e, t) => (D(), a(F(z(r).as || (O.value ? "div" : "li")), _({
			ref_key: "root",
			ref: l
		}, e.$attrs, {
			class: ["mat-list-group", [`mat-list-group--${L.value}`, {
				"mat-list-group--expanded": I.value,
				"mat-list-group--selectable-fallback": O.value
			}]],
			role: O.value ? "group" : void 0,
			"aria-labelledby": O.value ? b : void 0
		}), {
			default: U(() => [d(fc, { context: H }, {
				default: U(() => [P(e.$slots, "activator", { expanded: I.value }, void 0, !0)]),
				_: 3
			}), c("div", {
				id: y,
				class: "mat-list-group__content",
				"data-mat-list-group-content": "",
				role: O.value ? "presentation" : void 0,
				"aria-hidden": I.value ? void 0 : "true",
				inert: I.value ? void 0 : ""
			}, [(D(), a(F(O.value ? "div" : "ul"), {
				class: "mat-list-group__items",
				role: O.value ? "presentation" : void 0
			}, {
				default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
				_: 3
			}, 8, ["role"]))], 8, pc)]),
			_: 3
		}, 16, [
			"class",
			"role",
			"aria-labelledby"
		]));
	}
}), [["__scopeId", "data-v-0cfce62b"]]), hc = {
	key: 0,
	class: "mat-expansion-panel__body"
}, gc = {
	key: 0,
	class: "mat-expansion-panel__body"
}, _c = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatExpansionPanel",
	inheritAttrs: !1
}, {
	__name: "MatExpansionPanel",
	props: {
		value: {
			type: [
				String,
				Number,
				Boolean
			],
			default: void 0
		},
		modelValue: {
			type: Boolean,
			default: void 0
		},
		title: {
			type: String,
			default: void 0
		},
		split: {
			type: Boolean,
			default: !0
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		as: {
			type: String,
			default: "div"
		}
	},
	emits: { "update:modelValue"(e) {
		return typeof e == "boolean";
	} },
	setup(e, { emit: t }) {
		let n = $("expansionPanel", e), r = t, o = f(), c = h(Ks, null), l = "expansion-panel-" + te().replace(/[^\w-]/g, "-"), p = i(() => n.value === void 0 ? l : n.value), m = i(() => n.disabled || !!c?.disabled.value), g = i(() => n.color || c?.color.value), v = i(() => c?.variant.value ?? "segmented"), { colorStyle: b, hasExplicitColor: x } = bn(i(() => n.color || c?.color.value)), S = i(() => {
			let e = o?.vnode?.props ?? {};
			return "modelValue" in e || "model-value" in e;
		}), C = j(!!n.modelValue);
		V(() => n.modelValue, (e) => {
			e !== void 0 && (C.value = !!e);
		});
		let w = i(() => c ? c.isExpanded(p.value) : S.value ? !!n.modelValue : C.value), T = i(() => w.value ? [p.value] : []);
		function E(e) {
			let t = e.includes(p.value);
			S.value || (C.value = t), r("update:modelValue", t);
		}
		return (e, t) => z(c) ? (D(), a(mc, _({ key: 0 }, e.$attrs, {
			value: p.value,
			as: z(n).as,
			class: ["mat-expansion-panel", [z(n).split ? "mat-expansion-panel--split" : "mat-expansion-panel--unsplit", {
				"mat-expansion-panel--expanded": w.value,
				"mat-expansion-panel--explicit-color": z(x)
			}]],
			style: z(b)
		}), {
			activator: U(({ expanded: t }) => [P(e.$slots, "activator", { expanded: t }, () => [d(dc, { disabled: m.value }, {
				trailing: U(() => [d(wn, {
					icon: "expand_more",
					class: y(["mat-expansion-panel__indicator", { "mat-expansion-panel__indicator--expanded": t }])
				}, null, 8, ["class"])]),
				default: U(() => [u(R(z(n).title) + " ", 1)]),
				_: 2
			}, 1032, ["disabled"])], !0)]),
			default: U(() => [z(n).split ? P(e.$slots, "default", { key: 1 }, void 0, !0) : (D(), s("div", hc, [P(e.$slots, "default", {}, void 0, !0)]))]),
			_: 3
		}, 16, [
			"value",
			"as",
			"class",
			"style"
		])) : (D(), a(Gs, {
			key: 1,
			variant: v.value,
			color: g.value,
			expanded: T.value,
			"onUpdate:expanded": E
		}, {
			default: U(() => [d(mc, _(e.$attrs, {
				value: p.value,
				class: ["mat-expansion-panel", [z(n).split ? "mat-expansion-panel--split" : "mat-expansion-panel--unsplit", {
					"mat-expansion-panel--expanded": w.value,
					"mat-expansion-panel--explicit-color": z(x)
				}]],
				style: z(b)
			}), {
				activator: U(({ expanded: t }) => [P(e.$slots, "activator", { expanded: t }, () => [d(dc, { disabled: m.value }, {
					trailing: U(() => [d(wn, {
						icon: "expand_more",
						class: y(["mat-expansion-panel__indicator", { "mat-expansion-panel__indicator--expanded": t }])
					}, null, 8, ["class"])]),
					default: U(() => [u(R(z(n).title) + " ", 1)]),
					_: 2
				}, 1032, ["disabled"])], !0)]),
				default: U(() => [z(n).split ? P(e.$slots, "default", { key: 1 }, void 0, !0) : (D(), s("div", gc, [P(e.$slots, "default", {}, void 0, !0)]))]),
				_: 3
			}, 16, [
				"value",
				"class",
				"style"
			])]),
			_: 3
		}, 8, [
			"variant",
			"color",
			"expanded"
		]));
	}
}), [["__scopeId", "data-v-75c0236c"]]), vc = 1, yc = 0;
function bc() {
	return yc += 1, `mat-grid-list-${yc}`;
}
function xc(e) {
	return Number.isInteger(e) && e >= 1 ? e : vc;
}
function Sc(e, t) {
	let n = xc(t), r = "var(--mat-list-container-shape)", i = [
		"start-start",
		"start-end",
		"end-start",
		"end-end"
	];
	function a(e) {
		return i.map((t) => `--mat-list-item-${t}-shape: ${e} !important`).join("; ");
	}
	let o = `:nth-child(-n+${n})`, s = `:nth-last-child(-n+${n})`, c = `:nth-child(${n}n+1)`, l = `:is(:nth-child(${n}n), :nth-last-child(1))`;
	return [
		`${e} > *:nth-child(n) { ${a("var(--mat-list-item-container-shape)")}; }`,
		`${e} > *${o}${c} { --mat-list-item-start-start-shape: ${r} !important; }`,
		`${e} > *${o}${l} { --mat-list-item-start-end-shape: ${r} !important; }`,
		`${e} > *${s}${c} { --mat-list-item-end-start-shape: ${r} !important; }`,
		`${e} > *${s}${l} { --mat-list-item-end-end-shape: ${r} !important; }`
	].join("\n");
}
//#endregion
//#region src/components/mat-grid-list/MatGridList.vue
var Cc = /*@__PURE__*/ Object.assign({
	name: "MatGridList",
	inheritAttrs: !1
}, {
	__name: "MatGridList",
	props: {
		cols: {
			type: Number,
			default: 2,
			validator(e) {
				return Number.isInteger(e) && e >= 1;
			}
		},
		interaction: {
			type: String,
			default: "none",
			validator(e) {
				return bs.includes(e);
			}
		},
		selected: {
			type: [
				String,
				Number,
				Boolean,
				Array
			],
			default: null
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		activeColor: {
			type: String,
			default: void 0,
			validator: Kt
		}
	},
	emits: { select(e) {
		return e && Object.hasOwn(e, "value") && Object.hasOwn(e, "nextSelected") && e.originalEvent instanceof Event;
	} },
	setup(e, { emit: t }) {
		let n = $("gridList", e), r = t, o = bc(), s = i(() => Number.isInteger(n.cols) && n.cols >= 1 ? n.cols : 2), c = i(() => ({
			display: "grid",
			"grid-template-columns": `repeat(${s.value}, minmax(0, 1fr))`
		})), l = i(() => Sc(`[data-mat-grid-list="${o}"]`, s.value)), u = document.createElement("style");
		document.head.appendChild(u), C(() => {
			u.remove();
		}), H(() => {
			u.textContent = l.value;
		});
		function d(e) {
			r("select", e);
		}
		return (e, t) => (D(), a(Gs, _(e.$attrs, {
			class: "mat-grid-list",
			"data-mat-grid-list": z(o),
			interaction: z(n).interaction,
			selected: z(n).selected,
			color: z(n).color,
			"active-color": z(n).activeColor,
			style: c.value,
			onSelect: d
		}), {
			default: U(() => [P(e.$slots, "default")]),
			_: 3
		}, 16, [
			"data-mat-grid-list",
			"interaction",
			"selected",
			"color",
			"active-color",
			"style"
		]));
	}
}), wc = Symbol("mat-menu"), Tc = Symbol("mat-menu-item"), Ec = Symbol("mat-menu-group");
function Dc(e, t, n) {
	return Math.abs((e.x * (t.y - n.y) + t.x * (n.y - e.y) + n.x * (e.y - t.y)) / 2);
}
function Oc(e, t, n, r = "right") {
	let i = r === "left" ? n.right : n.left, a = {
		x: i,
		y: n.top
	}, o = {
		x: i,
		y: n.bottom
	}, s = Dc(t, a, o), c = Dc(e, a, o), l = Dc(t, e, o), u = Dc(t, a, e);
	return Math.abs(s - (c + l + u)) < .5;
}
function kc(e, t = []) {
	let n = typeof Node < "u" ? Node.DOCUMENT_POSITION_FOLLOWING : 4, r = e.slice().sort((e, r) => {
		let i = e.element?.value, a = r.element?.value;
		if (!i || !a || i === a) return 0;
		if (t.length > 0) {
			let e = t.indexOf(i), n = t.indexOf(a);
			if (e !== -1 && n !== -1) return e - n;
		}
		return typeof i.compareDocumentPosition == "function" ? i.compareDocumentPosition(a) & n ? -1 : 1 : 0;
	});
	r.forEach((e, t) => {
		r.length === 1 ? e.setPosition("only") : t === 0 ? e.setPosition("first") : t === r.length - 1 ? e.setPosition("last") : e.setPosition("middle");
	});
}
var Ac = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatDivider",
	inheritAttrs: !1
}, {
	__name: "MatDivider",
	props: {
		inset: {
			type: [Boolean, String],
			default: !1,
			validator(e) {
				return typeof e == "boolean" || [
					"none",
					"start",
					"middle"
				].includes(e);
			}
		},
		vertical: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = $("divider", e), n = h(xs, null), r = h(wc, null), o = i(() => !!n), s = i(() => !!r), c = i(() => n?.isSelectable.value ?? !1), l = i(() => t.inset === !0 ? "middle" : t.inset === !1 ? "none" : t.inset), u = i(() => o.value ? c.value ? "div" : "li" : s.value ? "div" : "hr");
		return (e, n) => (D(), a(F(u.value), _(e.$attrs, {
			class: ["mat-divider", [`mat-divider--${l.value}`, {
				"mat-divider--menu": s.value,
				"mat-divider--vertical": z(t).vertical
			}]],
			"aria-hidden": c.value ? "true" : e.$attrs["aria-hidden"],
			"aria-orientation": c.value ? void 0 : z(t).vertical ? "vertical" : void 0,
			role: c.value ? "presentation" : o.value || s.value || z(t).vertical ? "separator" : e.$attrs.role
		}), null, 16, [
			"class",
			"aria-hidden",
			"aria-orientation",
			"role"
		]));
	}
}), [["__scopeId", "data-v-88c82c06"]]), jc = { class: "mat-selection-control__target" }, Mc = [
	"aria-checked",
	"checked",
	"disabled",
	"indeterminate",
	"role",
	"tabindex",
	"type",
	"value"
], Nc = {
	class: "mat-selection-control__indicator",
	"aria-hidden": "true"
}, Pc = {
	key: 0,
	class: "mat-selection-control__label"
}, Fc = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatSelectionControlBase",
	inheritAttrs: !1
}, {
	__name: "MatSelectionControlBase",
	props: {
		checked: {
			type: Boolean,
			default: !1
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		indeterminate: {
			type: Boolean,
			default: !1
		},
		inputRole: {
			type: String,
			default: void 0
		},
		inputType: {
			type: String,
			required: !0,
			validator(e) {
				return ["checkbox", "radio"].includes(e);
			}
		},
		inputValue: {
			type: [
				String,
				Number,
				Boolean
			],
			default: void 0
		},
		labelName: {
			type: String,
			required: !0
		},
		tabindex: {
			type: [String, Number],
			default: void 0
		}
	},
	emits: {
		change(e) {
			return e instanceof Event;
		},
		keydown(e) {
			return e instanceof KeyboardEvent;
		}
	},
	setup(e, { expose: t, emit: n }) {
		let r = e, a = n, l = ee(), u = B(), d = j(null), f = h(Pt, Nt), { colorStyle: p } = bn(i(() => r.color)), m = i(() => {
			let e = {};
			return [
				"class",
				"inert",
				"aria-hidden"
			].forEach((t) => {
				l[t] !== void 0 && (e[t] = l[t]);
			}), e;
		}), g = i(() => Object.fromEntries(Object.entries(l).filter(([e]) => ![
			"class",
			"style",
			"inert",
			"aria-hidden"
		].includes(e)))), v = i(() => [p.value, l.style]), y = i(() => l.inert !== void 0 || l["aria-hidden"] === !0 || l["aria-hidden"] === "true");
		T(() => {
			!u.default && !g.value["aria-label"] && !y.value && console.warn(`${r.labelName}: 缺少默认标签内容时必须提供 aria-label`);
		});
		function b() {
			d.value?.focus();
		}
		function x() {
			return d.value;
		}
		return t({
			focusInput: b,
			getInput: x
		}), (t, n) => (D(), s("label", _(m.value, {
			class: ["mat-selection-control mat-sys-typescale-body-large", {
				"mat-selection-control--checked": e.checked,
				"mat-selection-control--disabled": e.disabled,
				"mat-selection-control--use-cursor": z(f).useCursor
			}],
			style: v.value
		}), [c("span", jc, [
			c("input", _({
				ref_key: "input",
				ref: d
			}, g.value, {
				class: "mat-selection-control__input",
				"aria-checked": e.indeterminate ? "mixed" : e.checked,
				checked: e.checked,
				disabled: e.disabled,
				indeterminate: e.indeterminate,
				role: e.inputRole,
				tabindex: e.tabindex,
				type: e.inputType,
				value: e.inputValue,
				onChange: n[0] ||= (e) => a("change", e),
				onKeydown: n[1] ||= (e) => a("keydown", e)
			}), null, 16, Mc),
			n[2] ||= c("span", {
				class: "mat-selection-control__state-layer",
				"aria-hidden": "true"
			}, null, -1),
			n[3] ||= c("span", {
				class: "mat-selection-control__focus-ring",
				"aria-hidden": "true"
			}, null, -1),
			c("span", Nc, [P(t.$slots, "indicator", {}, void 0, !0)])
		]), z(u).default ? (D(), s("span", Pc, [P(t.$slots, "default", {}, void 0, !0)])) : o("", !0)], 16));
	}
}), [["__scopeId", "data-v-5041102c"]]), Ic = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatCheckbox",
	inheritAttrs: !1
}, {
	__name: "MatCheckbox",
	props: {
		modelValue: {
			type: [Boolean, Array],
			default: !1,
			validator: Ts
		},
		value: {
			type: [
				String,
				Number,
				Boolean
			],
			default: !0,
			validator: ws
		},
		indeterminate: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		}
	},
	emits: {
		"update:modelValue": Ts,
		"update:indeterminate"(e) {
			return typeof e == "boolean";
		},
		change(e) {
			return e instanceof Event;
		}
	},
	setup(e, { emit: t }) {
		let n = $("checkbox", e), r = t, o = i(() => Array.isArray(n.modelValue) ? n.modelValue.some((e) => Object.is(e, n.value)) : n.modelValue);
		function s(e) {
			let t = e.target.checked;
			if (Array.isArray(n.modelValue)) {
				let e = t ? [...n.modelValue, n.value] : n.modelValue.filter((e) => !Object.is(e, n.value));
				r("update:modelValue", e);
			} else r("update:modelValue", t);
			r("update:indeterminate", !1), r("change", e);
		}
		return (e, t) => (D(), a(Fc, _(e.$attrs, {
			class: ["mat-checkbox", {
				"mat-checkbox--checked": o.value,
				"mat-checkbox--indeterminate": z(n).indeterminate
			}],
			checked: o.value,
			color: z(n).color,
			disabled: z(n).disabled,
			indeterminate: z(n).indeterminate,
			"input-type": "checkbox",
			"input-value": z(n).value,
			"label-name": "MatCheckbox",
			onChange: s
		}), {
			indicator: U(() => [...t[0] ||= [c("span", { class: "mat-checkbox__box" }, [c("span", { class: "mat-checkbox__check" }), c("span", { class: "mat-checkbox__mixed" })], -1)]]),
			default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
			_: 3
		}, 16, [
			"class",
			"checked",
			"color",
			"disabled",
			"indeterminate",
			"input-value"
		]));
	}
}), [["__scopeId", "data-v-ed555593"]]), Lc = Symbol("mat-chip-set"), Rc = {
	key: 0,
	class: "mat-chip__avatar",
	"aria-hidden": "true",
	inert: ""
}, zc = {
	key: 1,
	class: "mat-chip__icon mat-chip__icon--leading",
	"aria-hidden": "true",
	inert: ""
}, Bc = { class: "mat-chip__label" }, Vc = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatChip",
	inheritAttrs: !1
}, {
	__name: "MatChip",
	props: {
		variant: {
			type: String,
			default: "assist",
			validator(e) {
				return [
					"assist",
					"filter",
					"input",
					"suggestion"
				].includes(e);
			}
		},
		elevated: {
			type: Boolean,
			default: !1
		},
		selected: {
			type: Boolean,
			default: !1
		},
		hideSelectedIcon: {
			type: Boolean,
			default: !1
		},
		removeIcon: {
			type: String,
			default: "close",
			validator(e) {
				return e.trim().length > 0;
			}
		},
		value: {
			type: [
				String,
				Number,
				Boolean
			],
			default: void 0,
			validator(e) {
				return e === void 0 || ws(e);
			}
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		type: {
			type: String,
			default: "button",
			validator(e) {
				return Bt.includes(e);
			}
		}
	},
	emits: {
		click(e) {
			return e instanceof MouseEvent;
		},
		remove(e) {
			return e instanceof MouseEvent;
		}
	},
	setup(e, { emit: t }) {
		let n = $("chip", e), r = t, l = B(), u = h(Pt, Nt), d = h(Lc, null), f = i(() => ["filter", "input"].includes(n.variant)), p = i(() => !!d && f.value && n.value !== void 0 && d.selection.value !== "none"), m = i(() => p.value ? d.isSelected(n.value) : f.value && n.selected), g = i(() => !!l.avatar), v = i(() => !g.value && !!l.leading), y = i(() => n.variant === "filter" && m.value && !g.value && !v.value && !n.hideSelectedIcon), b = i(() => g.value || v.value || y.value), x = i(() => n.variant === "input"), { colorStyle: S, hasExplicitColor: C } = bn(i(() => n.color));
		function w(e) {
			r("click", e), p.value && d.requestSelection(n.value, e);
		}
		function T(e) {
			n.variant === "input" && (e.stopPropagation(), n.disabled || r("remove", e));
		}
		return (e, t) => (D(), a(It, _(e.$attrs, {
			class: ["mat-chip mat-sys-typescale-label-large", [`mat-chip--${z(n).variant}`, {
				"mat-chip--elevated": z(n).elevated,
				"mat-chip--selected": m.value,
				"mat-chip--explicit-color": z(C),
				"mat-chip--has-leading": b.value,
				"mat-chip--has-avatar": g.value,
				"mat-chip--has-remove-icon": x.value
			}]],
			style: z(S),
			"aria-pressed": f.value ? String(m.value) : void 0,
			disabled: z(n).disabled,
			type: z(n).type,
			"use-cursor": z(u).useCursor,
			onClick: w
		}), {
			default: U(() => [
				g.value ? (D(), s("span", Rc, [P(e.$slots, "avatar", {}, void 0, !0)])) : v.value || y.value ? (D(), s("span", zc, [v.value ? P(e.$slots, "leading", { key: 0 }, void 0, !0) : (D(), a(wn, {
					key: 1,
					as: "span",
					icon: "check",
					"optical-size": 20,
					size: "18px"
				}))])) : o("", !0),
				c("span", Bc, [P(e.$slots, "default", {}, void 0, !0)]),
				x.value ? (D(), s("span", {
					key: 2,
					class: "mat-chip__icon mat-chip__remove-icon",
					"aria-hidden": "true",
					onPointerdown: t[0] ||= G(() => {}, ["stop"]),
					onClick: T
				}, [e.$slots["remove-icon"] ? P(e.$slots, "remove-icon", { key: 0 }, void 0, !0) : (D(), a(wn, {
					key: 1,
					as: "span",
					icon: z(n).removeIcon,
					"optical-size": 20,
					size: "18px"
				}, null, 8, ["icon"]))], 32)) : o("", !0)
			]),
			_: 3
		}, 16, [
			"class",
			"style",
			"aria-pressed",
			"disabled",
			"type",
			"use-cursor"
		]));
	}
}), [["__scopeId", "data-v-f6054847"]]), Hc = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatScrollArea",
	inheritAttrs: !1
}, {
	__name: "MatScrollArea",
	props: {
		orientation: {
			type: String,
			default: "vertical",
			validator(e) {
				return [
					"vertical",
					"y",
					"v",
					"horizontal",
					"x",
					"h"
				].includes(e);
			}
		},
		snap: {
			type: String,
			default: "none",
			validator(e) {
				return [
					"none",
					"proximity",
					"mandatory"
				].includes(e);
			}
		},
		snapPadding: {
			type: Number,
			default: 0,
			validator: (e) => $n(e, { allowUndefined: !1 })
		},
		shadowLength: {
			type: [Number, Object],
			default: void 0,
			validator: (e) => rr(e)
		},
		barWidth: {
			type: String,
			default: "thin",
			validator(e) {
				return [
					"default",
					"thin",
					"hidden"
				].includes(e);
			}
		},
		autoHideScrollbar: {
			type: Boolean,
			default: !0
		},
		dragScroll: {
			type: Boolean,
			default: !1
		},
		reachThreshold: {
			type: [Number, Object],
			default: 0,
			validator: (e) => rr(e, { allowUndefined: !1 })
		},
		shadowOffset: {
			type: [Number, Object],
			default: 0,
			validator: (e) => rr(e, { allowUndefined: !1 })
		},
		rounded: {
			type: Boolean,
			default: !1
		},
		noScrollPadding: {
			type: Boolean,
			default: !1
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		}
	},
	emits: {
		"reach-start": (e) => typeof e?.distance == "number" && e.target instanceof HTMLElement,
		"reach-end": (e) => typeof e?.distance == "number" && e.target instanceof HTMLElement
	},
	setup(e, { expose: t, emit: n }) {
		let r = $("scrollArea", e), { colorStyle: a, hasExplicitColor: o } = bn(i(() => r.color)), l = n, u = ee(), d = j(null), f = j(null), p = j(!1), m = j(!1), h = j(!1), g = j(!1), y = j(!1), b, x, S, w = 0, k = 0, A = !1, M, N = i(() => [
			"horizontal",
			"x",
			"h"
		].includes(r.orientation) ? "horizontal" : "vertical"), F = i(() => r.dragScroll && N.value === "horizontal"), I = i(() => ir(r.reachThreshold, 0)), L = i(() => ir(r.shadowOffset, 0)), R = i(() => ir(r.shadowLength, 16)), te = i(() => r.barWidth === "hidden" ? 0 : r.barWidth === "thin" ? 8 : 16), B = j({
			left: 0,
			right: 0,
			top: 0,
			bottom: 0
		});
		function H() {
			let e = d.value;
			if (!e) return;
			let t = getComputedStyle(e), n = {
				left: Number.parseFloat(t.paddingLeft) || 0,
				right: Number.parseFloat(t.paddingRight) || 0,
				top: Number.parseFloat(t.paddingTop) || 0,
				bottom: Number.parseFloat(t.paddingBottom) || 0
			}, r = B.value;
			n.left === r.left && n.right === r.right && n.top === r.top && n.bottom === r.bottom || (B.value = n);
		}
		let U = i(() => {
			let e = N.value === "horizontal", t = tr(r.snapPadding, { fallback: "0" });
			return {
				scrollPaddingBottom: e ? void 0 : t,
				scrollPaddingLeft: e ? t : void 0,
				scrollPaddingRight: e ? t : void 0,
				scrollPaddingTop: e ? void 0 : t,
				scrollSnapType: h.value || r.snap === "none" ? "none" : `${e ? "x" : "y"} ${r.snap}`
			};
		}), W = i(() => ({
			class: u.class,
			style: u.style
		})), ne = i(() => [a.value, {
			"--mat-scroll-area-shadow-length-start": `${R.value.start}px`,
			"--mat-scroll-area-shadow-length-end": `${R.value.end}px`,
			"--mat-scroll-area-shadow-offset-start": `${L.value.start}px`,
			"--mat-scroll-area-shadow-offset-end": `${L.value.end}px`,
			"--mat-scroll-area-scrollbar-width": `${te.value}px`,
			"--mat-scroll-area-root-padding-left": `${B.value.left}px`,
			"--mat-scroll-area-root-padding-right": `${B.value.right}px`,
			"--mat-scroll-area-root-padding-top": `${B.value.top}px`,
			"--mat-scroll-area-root-padding-bottom": `${B.value.bottom}px`
		}]), G = i(() => Object.fromEntries(Object.entries(u).filter(([e]) => !["class", "style"].includes(e))));
		function K() {
			let e = f.value;
			if (!e) return {
				start: 0,
				end: 0
			};
			if (N.value === "horizontal") {
				let t = Math.abs(e.scrollLeft);
				return {
					start: t,
					end: Math.max(0, e.scrollWidth - e.clientWidth - t)
				};
			}
			return {
				start: Math.max(0, e.scrollTop),
				end: Math.max(0, e.scrollHeight - e.clientHeight - e.scrollTop)
			};
		}
		function q(e) {
			let t = f.value;
			if (!t) return;
			let n = K(), r = n.start <= I.value.start + 1, i = n.end <= I.value.end + 1;
			p.value = n.start > 1, m.value = n.end > 1, e && r && !g.value && l("reach-start", {
				distance: n.start,
				target: t
			}), e && i && !y.value && l("reach-end", {
				distance: n.end,
				target: t
			}), g.value = r, y.value = i;
		}
		function J(e) {
			b !== void 0 && cancelAnimationFrame(b), b = requestAnimationFrame(() => {
				b = void 0, q(e);
			});
		}
		function re() {
			J(!0);
		}
		function Y() {
			M !== void 0 && (globalThis.clearTimeout(M), M = void 0), A = !1;
		}
		function X() {
			Y(), A = !0, M = globalThis.setTimeout(() => {
				A = !1, M = void 0;
			}, 0);
		}
		function Z(e = !1) {
			let t = f.value, n = S;
			e && n !== void 0 && t?.hasPointerCapture?.(n) && t.releasePointerCapture(n), S = void 0, h.value = !1;
		}
		function ie(e) {
			!F.value || S !== void 0 || e.button !== 0 || !["mouse", "pen"].includes(e.pointerType) || (S = e.pointerId, w = e.clientX, k = f.value?.scrollLeft ?? 0);
		}
		function ae(e) {
			if (e.pointerId !== S || !f.value) return;
			let t = e.clientX - w;
			!h.value && Math.abs(t) <= 4 || (h.value || (h.value = !0, f.value.style.scrollSnapType = "none", f.value.offsetWidth, f.value.setPointerCapture?.(e.pointerId)), e.preventDefault(), f.value.scrollLeft = k - t);
		}
		function oe(e) {
			S !== void 0 && e.preventDefault();
		}
		function se(e) {
			e.pointerId === S && (h.value && X(), Z(!0));
		}
		function ce(e) {
			e.pointerId === S && Z(!0);
		}
		function le(e) {
			e.target !== f.value || e.pointerId !== S || (h.value && X(), Z());
		}
		function ue(e) {
			A && (Y(), e.preventDefault(), e.stopImmediatePropagation());
		}
		function de() {
			!x || !f.value || (x.disconnect(), x.observe(f.value), Array.from(f.value.children).forEach((e) => {
				x.observe(e);
			}), J(!1));
		}
		function fe() {
			return f.value;
		}
		function pe(e) {
			f.value?.scrollTo(e);
		}
		return O(Es, {
			getScroller: fe,
			scrollTo: pe,
			scroller: f,
			orientation: N
		}), V([N, I], async () => {
			await v(), J(!1);
		}, { deep: !0 }), V(F, (e) => {
			e || (Z(!0), Y());
		}), T(() => {
			H(), typeof ResizeObserver == "function" && (x = new ResizeObserver(() => {
				H(), J(!1);
			})), de();
		}), E(() => {
			H(), de();
		}), C(() => {
			b !== void 0 && cancelAnimationFrame(b), x?.disconnect(), Z(!0), Y();
		}), t({
			getScroller: fe,
			scrollTo: pe
		}), (e, t) => (D(), s("div", _({
			ref_key: "root",
			ref: d
		}, W.value, {
			class: ["mat-scroll-area", [{
				"mat-scroll-area--rounded": z(r).rounded,
				"mat-scroll-area--explicit-color": z(o),
				"mat-scroll-area--auto-hide-scrollbar": z(r).autoHideScrollbar
			}]],
			style: ne.value
		}), [c("div", _({
			ref_key: "scroller",
			ref: f
		}, G.value, {
			class: ["mat-scroll-area__viewport mat-scrollbar", [
				`mat-scroll-area__viewport--${N.value}`,
				`mat-scrollbar--${z(r).barWidth}`,
				{
					"mat-scroll-area__viewport--dragging": h.value,
					"mat-scroll-area__viewport--no-scroll-padding": z(r).noScrollPadding,
					"mat-scroll-area__viewport--start-overflow": p.value,
					"mat-scroll-area__viewport--end-overflow": m.value
				}
			]],
			style: U.value,
			onClickCapture: ue,
			onDragstart: oe,
			onLostpointercapture: le,
			onPointercancel: ce,
			onPointerdown: ie,
			onPointermove: ae,
			onPointerup: se,
			onScroll: re
		}), [P(e.$slots, "default", {}, void 0, !0)], 16)], 16));
	}
}), [["__scopeId", "data-v-c16f9a16"]]), Uc = { class: "mat-chip-set__scroll-content" }, Wc = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({ name: "MatChipSet" }, {
	__name: "MatChipSet",
	props: {
		layout: {
			type: String,
			default: "wrap",
			validator(e) {
				return ["wrap", "scroll"].includes(e);
			}
		},
		selection: {
			type: String,
			default: "none",
			validator(e) {
				return [
					"none",
					"single",
					"multiple"
				].includes(e);
			}
		},
		modelValue: {
			type: [
				String,
				Number,
				Boolean,
				Array
			],
			default: null,
			validator(e) {
				return e === null || ws(e) || Array.isArray(e) && e.every(ws);
			}
		}
	},
	emits: { "update:modelValue"(e) {
		return e === null || ws(e) || Array.isArray(e) && e.every(ws);
	} },
	setup(e, { emit: t }) {
		let n = $("chipSet", e), r = t, o = i(() => n.selection);
		function l(e) {
			return n.selection === "multiple" ? Array.isArray(n.modelValue) && n.modelValue.some((t) => Object.is(t, e)) : n.selection === "single" && Object.is(n.modelValue, e);
		}
		function u(e) {
			let t = l(e);
			if (n.selection === "single") {
				r("update:modelValue", t ? null : e);
				return;
			}
			if (n.selection === "multiple") {
				let i = Array.isArray(n.modelValue) ? n.modelValue : [];
				r("update:modelValue", t ? i.filter((t) => !Object.is(t, e)) : [...i, e]);
			}
		}
		return O(Lc, {
			isSelected: l,
			requestSelection: u,
			selection: o
		}), (e, t) => (D(), s("div", {
			class: y(["mat-chip-set", `mat-chip-set--${z(n).layout}`]),
			role: "group"
		}, [z(n).layout === "scroll" ? (D(), a(Hc, {
			key: 0,
			class: "mat-chip-set__scroll-area",
			orientation: "horizontal",
			"bar-width": "hidden",
			"drag-scroll": "",
			"shadow-length": 48
		}, {
			default: U(() => [c("div", Uc, [P(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})) : P(e.$slots, "default", { key: 1 }, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-e907c0ea"]]), Gc = Symbol("mde-vue-radio-group"), Kc = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatRadio",
	inheritAttrs: !1
}, {
	__name: "MatRadio",
	props: {
		modelValue: {
			type: [
				String,
				Number,
				Boolean
			],
			default: void 0,
			validator(e) {
				return e == null || ws(e);
			}
		},
		value: {
			type: [
				String,
				Number,
				Boolean
			],
			required: !0,
			validator: ws
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		}
	},
	emits: {
		"update:modelValue"(e) {
			return e === null || ws(e);
		},
		change(e) {
			return e instanceof Event;
		}
	},
	setup(e, { emit: t }) {
		let n = $("radio", e), r = t, o = f(), s = h(Gc, null), l = j(null), u = i(() => n.value), d = i(() => n.disabled || !!s?.disabled.value), p = i(() => n.color ?? s?.color.value), m = i(() => s ? s.isSelected(n.value) : Object.is(n.modelValue, n.value));
		function g(e) {
			d.value || m.value || (s ? s.requestSelection(n.value, e) : r("update:modelValue", n.value), r("change", e));
		}
		let v = {
			activate: g,
			disabled: d,
			focus() {
				l.value?.focusInput();
			},
			getInput() {
				return l.value?.getInput() ?? null;
			},
			value: u
		}, y = i(() => s ? s.getTabIndex(v) : void 0);
		T(() => {
			if (!s) return;
			let e = o?.vnode.props ?? {};
			(n.modelValue !== void 0 || Object.hasOwn(e, "onUpdate:modelValue")) && console.warn("MatRadio: 位于 MatRadioGroup 中时，子级 modelValue 和 v-model 会被忽略"), s.register(v);
		}), C(() => {
			s?.unregister(v);
		});
		function b(e) {
			!s || e.repeat || (["ArrowRight", "ArrowDown"].includes(e.key) ? s.move(v, 1, e) : ["ArrowLeft", "ArrowUp"].includes(e.key) && s.move(v, -1, e));
		}
		return (e, t) => (D(), a(Fc, _({
			ref_key: "base",
			ref: l
		}, e.$attrs, {
			class: ["mat-radio", { "mat-radio--checked": m.value }],
			checked: m.value,
			color: p.value,
			disabled: d.value,
			"input-type": "radio",
			"input-value": u.value,
			"label-name": "MatRadio",
			tabindex: y.value,
			onChange: g,
			onKeydown: b
		}), {
			indicator: U(() => [...t[0] ||= [c("span", { class: "mat-radio__ring" }, [c("span", { class: "mat-radio__dot" })], -1)]]),
			default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
			_: 3
		}, 16, [
			"class",
			"checked",
			"color",
			"disabled",
			"input-value",
			"tabindex"
		]));
	}
}), [["__scopeId", "data-v-dae1f87b"]]), qc = ["aria-disabled"], Jc = { class: "mat-radio-group__label mat-sys-typescale-title-medium" }, Yc = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatRadioGroup",
	inheritAttrs: !1
}, {
	__name: "MatRadioGroup",
	props: {
		modelValue: {
			type: [
				String,
				Number,
				Boolean
			],
			default: null,
			validator(e) {
				return e === null || ws(e);
			}
		},
		label: {
			type: String,
			required: !0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		}
	},
	emits: {
		"update:modelValue"(e) {
			return e === null || ws(e);
		},
		change(e) {
			return e instanceof Event;
		}
	},
	setup(e, { emit: t }) {
		let n = $("radioGroup", e), r = t, a = ee(), o = L([]), { colorStyle: l } = bn(i(() => n.color)), u = i(() => Object.fromEntries(Object.entries(a).filter(([e]) => e !== "style"))), d = i(() => [l.value, a.style]);
		function f(e) {
			return Object.is(n.modelValue, e);
		}
		function p() {
			return [...o.value].sort((e, t) => {
				let n = e.getInput(), r = t.getInput();
				if (!n || !r) return 0;
				let i = n.compareDocumentPosition(r);
				return i & 4 ? -1 : i & 2 ? 1 : 0;
			});
		}
		function m(e) {
			o.value.includes(e) || (o.value = [...o.value, e]);
		}
		function h(e) {
			o.value = o.value.filter((t) => t !== e);
		}
		function g(e) {
			if (e.disabled.value) return -1;
			let t = p().filter((e) => !e.disabled.value), n = t.find((e) => f(e.value.value));
			return n ? n === e ? 0 : -1 : t[0] === e ? 0 : -1;
		}
		function v(e, t) {
			n.disabled || Object.is(n.modelValue, e) || (r("update:modelValue", e), r("change", t));
		}
		function y(e, t, n) {
			let r = p().filter((e) => !e.disabled.value), i = r.indexOf(e);
			if (i === -1 || r.length === 0) return;
			n.preventDefault();
			let a = r[(i + t + r.length) % r.length];
			a.focus(), a.activate(n);
		}
		return O(Gc, {
			color: i(() => n.color),
			disabled: i(() => n.disabled),
			getTabIndex: g,
			isSelected: f,
			move: y,
			register: m,
			requestSelection: v,
			unregister: h
		}), (e, t) => (D(), s("fieldset", _(u.value, {
			class: "mat-radio-group",
			"aria-disabled": z(n).disabled || void 0,
			style: d.value,
			role: "radiogroup"
		}), [c("legend", Jc, R(z(n).label), 1), P(e.$slots, "default", {}, void 0, !0)], 16, qc));
	}
}), [["__scopeId", "data-v-77c4f2f2"]]), Xc = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatSwitch",
	inheritAttrs: !1
}, {
	__name: "MatSwitch",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		icons: {
			type: String,
			default: "none",
			validator(e) {
				return [
					"none",
					"selected",
					"both"
				].includes(e);
			}
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		}
	},
	emits: {
		"update:modelValue"(e) {
			return typeof e == "boolean";
		},
		change(e) {
			return e instanceof Event;
		}
	},
	setup(e, { emit: t }) {
		let n = $("switch", e), r = t;
		function i(e) {
			r("update:modelValue", e.target.checked), r("change", e);
		}
		return (e, t) => (D(), a(Fc, _(e.$attrs, {
			class: ["mat-switch", [`mat-switch--icons-${z(n).icons}`, { "mat-switch--checked": z(n).modelValue }]],
			checked: z(n).modelValue,
			color: z(n).color,
			disabled: z(n).disabled,
			"input-role": "switch",
			"input-type": "checkbox",
			"label-name": "MatSwitch",
			onChange: i
		}), {
			indicator: U(() => [...t[0] ||= [c("span", { class: "mat-switch__track" }, [c("span", { class: "mat-switch__handle-positioner" }, [c("span", { class: "mat-switch__handle" }, [c("span", { class: "mat-switch__icon mat-switch__icon--selected" }), c("span", { class: "mat-switch__icon mat-switch__icon--unselected" })])])], -1)]]),
			default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
			_: 3
		}, 16, [
			"class",
			"checked",
			"color",
			"disabled"
		]));
	}
}), [["__scopeId", "data-v-6efac2c1"]]), Zc = Object.freeze(["horizontal", "vertical"]), Qc = Object.freeze([
	"extra-small",
	"small",
	"medium",
	"large",
	"extra-large"
]), $c = Object.freeze(["standard", "centered"]), el = 12;
function tl(e) {
	return typeof e == "number" && Number.isFinite(e);
}
function nl(e) {
	return tl(e) && e > 0;
}
function rl(e) {
	return Zc.includes(e);
}
function il(e) {
	return Qc.includes(e);
}
function al(e) {
	return $c.includes(e);
}
function ol(e) {
	return Array.isArray(e) && e.length === 2 && e.every(tl);
}
function sl(e) {
	let t = e.toString().match(/(?:\.(\d+))?(?:e([+-]?\d+))?$/i);
	if (!t) return 0;
	let n = t[1]?.length ?? 0, r = Number(t[2] ?? 0);
	return Math.max(0, n - r);
}
function cl(e, t) {
	return Number(e.toFixed(Math.min(el, t)));
}
function ll(e, t) {
	let n = tl(e) ? e : 0, r = tl(t) ? t : 100;
	return {
		min: n,
		max: r > n ? r : n + 1
	};
}
function ul(e) {
	return nl(e) ? e : 1;
}
function dl(e, t) {
	return Math.min(Math.max(e, t.min), t.max);
}
function fl(e, t, n) {
	let r = dl(tl(e) ? e : t.min, t), i = Math.round((r - t.min) / n), a = Math.max(sl(t.min), sl(t.max), sl(n));
	return cl(dl(t.min + i * n, t), a);
}
function pl(e, t, n) {
	return fl(tl(e) ? e : (t.min + t.max) / 2, t, n);
}
function ml(e, t) {
	return cl((dl(e, t) - t.min) / (t.max - t.min) * 100, 3);
}
function hl(e) {
	return Number(e.toFixed(3)).toString();
}
function gl(e) {
	let t = Math.min(Math.max(e, 0), 100), n = hl(t), r = cl(6 * (1 - t * 2 / 100), 3);
	return t === 0 ? "6px" : t === 100 ? "calc(100% - 6px)" : r === 0 ? `${n}%` : `calc(${n}% ${r > 0 ? "+" : "-"} ${hl(Math.abs(r))}px)`;
}
function _l(e, t) {
	let n = Math.floor((e.max - e.min) / t), r = Math.max(sl(e.min), sl(e.max), sl(t)), i = Array.from({ length: n + 1 }, (n, i) => cl(e.min + i * t, r));
	return i.at(-1) !== e.max && i.push(e.max), i;
}
function vl(e, t, n, r, i) {
	let a = t.getBoundingClientRect(), o = i === "vertical" ? e.clientY : e.clientX, s = i === "vertical" ? a.height : a.width;
	if (!Number.isFinite(o) || s <= 0) return;
	let c = i === "vertical" ? a.bottom - o : o - a.left, l = s - 12, u = Math.min(Math.max(l > 0 ? (c - 6) / l : c / s, 0), 1);
	return fl(n.min + (n.max - n.min) * u, n, r);
}
function yl(e, t, n, r) {
	if (t === "Home") return n.min;
	if (t === "End") return fl(n.max, n, r);
	let i = {
		ArrowDown: -1,
		ArrowLeft: -1,
		ArrowRight: 1,
		ArrowUp: 1,
		PageDown: -10,
		PageUp: 10
	}[t];
	if (i !== void 0) return fl(e + i * r, n, r);
}
function bl(e, t, n, r) {
	let i = fl(e, n, r), a = fl(t, n, r);
	return i <= a ? [i, a] : [a, i];
}
//#endregion
//#region src/components/mat-slider/MatSlider.vue
var xl = {
	key: 0,
	class: "mat-slider__affix mat-slider__affix--prepend"
}, Sl = {
	class: "mat-slider__track",
	"aria-hidden": "true"
}, Cl = { class: "mat-slider__inset-icon-layer" }, wl = { class: "mat-slider__inset-icon-layer mat-slider__inset-icon-layer--active" }, Tl = [
	"aria-label",
	"aria-orientation",
	"aria-valuemax",
	"aria-valuemin",
	"aria-valuenow",
	"disabled",
	"max",
	"min",
	"step",
	"value"
], El = {
	key: 1,
	class: "mat-slider__affix mat-slider__affix--append"
}, Dl = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatSlider",
	inheritAttrs: !1
}, {
	__name: "MatSlider",
	props: {
		modelValue: {
			type: Number,
			default: 0,
			validator: tl
		},
		min: {
			type: Number,
			default: 0,
			validator: tl
		},
		max: {
			type: Number,
			default: 100,
			validator: tl
		},
		step: {
			type: Number,
			default: 1,
			validator: nl
		},
		variant: {
			type: String,
			default: "standard",
			validator: al
		},
		center: {
			type: Number,
			default: void 0,
			validator(e) {
				return e === void 0 || tl(e);
			}
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		orientation: {
			type: String,
			default: "horizontal",
			validator: rl
		},
		size: {
			type: String,
			default: "extra-small",
			validator: il
		},
		insetIcon: {
			type: String,
			default: void 0,
			validator(e) {
				return e === void 0 || e.length > 0;
			}
		},
		showStopIndicator: {
			type: Boolean,
			default: !1
		},
		showValueIndicator: {
			type: Boolean,
			default: !1
		}
	},
	emits: {
		"update:modelValue"(e) {
			return tl(e);
		},
		input(e) {
			return e instanceof Event;
		},
		change(e) {
			return e instanceof Event;
		}
	},
	setup(e, { emit: n }) {
		let r = $("slider", e), l = n, f = ee(), p = B(), m = j(null), g = j(null), v = j(null), b = j(null), S = j(null), w = j(!1), E = j(void 0), O = j(void 0), k = j(!1), A = j(!1), M = j("active"), F = h(Pt, Nt), { colorStyle: I } = bn(i(() => r.color)), L = i(() => ll(r.min, r.max)), te = i(() => ul(r.step)), H = i(() => fl(r.modelValue, L.value, te.value)), W = i(() => w.value ? O.value : H.value), ne = i(() => pl(r.center, L.value, te.value)), G = i(() => r.variant === "centered" ? ne.value : L.value.min), K = i(() => ml(W.value, L.value)), q = i(() => ml(G.value, L.value)), J = i(() => gl(K.value)), re = i(() => r.variant === "standard" ? "0%" : gl(q.value)), Y = i(() => Math.sign(K.value - q.value)), X = i(() => Y.value >= 0 ? re.value : `calc(${J.value} + var(--mat-slider-handle-track-gap))`), Z = i(() => Y.value > 0 ? `max(0px, calc(${J.value} - ${re.value} - var(--mat-slider-handle-track-gap)))` : Y.value < 0 ? `max(0px, calc(${re.value} - ${J.value} - var(--mat-slider-handle-track-gap)))` : "0px"), ie = i(() => Y.value > 0 ? re.value : `max(0px, calc(${J.value} - var(--mat-slider-handle-track-gap)))`), ae = i(() => Y.value < 0 ? re.value : `calc(${J.value} + var(--mat-slider-handle-track-gap))`), oe = i(() => Y.value < 0 ? `calc(100% - ${re.value})` : `max(0px, calc(100% - ${J.value} - var(--mat-slider-handle-track-gap)))`), se = i(() => r.showStopIndicator ? _l(L.value, te.value) : r.variant === "centered" ? [L.value.min, L.value.max] : [L.value.max]), ce = i(() => r.insetIcon !== void 0 && [
			"medium",
			"large",
			"extra-large"
		].includes(r.size)), le = i(() => r.size === "extra-large" ? 32 : 24), ue = i(() => r.showValueIndicator && (w.value || A.value)), de = i(() => ({
			...I.value,
			"--mat-slider-active-visible-size": Z.value,
			"--mat-slider-active-visible-start": X.value,
			"--mat-slider-center-position": re.value,
			"--mat-slider-inactive-after-size": oe.value,
			"--mat-slider-inactive-after-start": ae.value,
			"--mat-slider-inactive-before-size": ie.value,
			"--mat-slider-inset-icon-position": M.value === "inactive" ? `calc(${J.value} + (var(--mat-slider-handle-width) / 2) + var(--mat-slider-handle-track-gap))` : "var(--mat-slider-inset-icon-offset)",
			"--mat-slider-position": J.value
		}));
		function fe() {
			if (!ce.value || r.variant !== "standard" || !g.value) {
				M.value = "active";
				return;
			}
			let e = g.value.getBoundingClientRect(), t = r.orientation === "vertical" ? e.height : e.width, n = r.size === "extra-large" ? 32 : 24, i = Number.parseFloat(getComputedStyle(g.value).getPropertyValue("--mat-slider-handle-width")) || 4, a = 6 + (t - 12) * K.value / 100, o = 12 + n;
			M.value = a - i / 2 - 6 >= o ? "active" : "inactive";
		}
		let pe;
		T(() => {
			fe(), typeof ResizeObserver < "u" && g.value && (pe = new ResizeObserver(fe), pe.observe(g.value));
		}), V([
			ce,
			() => r.orientation,
			() => r.variant,
			K
		], fe, { flush: "post" });
		function me(e, t) {
			let n = w.value ? O.value : H.value;
			return e === void 0 || e === n ? !1 : (w.value && (O.value = e), l("update:modelValue", e), l("input", t), !0);
		}
		function he(e) {
			return b.value ? me(vl(e, b.value, L.value, te.value, r.orientation), e) : !1;
		}
		let ge = oa((e) => {
			k.value = he(e) || k.value;
		});
		function _e(e) {
			r.disabled || (ge.cancel(), E.value = e.pointerId, O.value = H.value, k.value = !1, w.value = !0, S.value?.focus(), b.value?.setPointerCapture?.(e.pointerId), k.value = he(e));
		}
		function ve(e) {
			!w.value || e.pointerId !== E.value || ge.schedule(e);
		}
		function ye(e, t) {
			!w.value || e.pointerId !== E.value || (t ? (ge.flush(), k.value = he(e) || k.value) : ge.cancel(), t && k.value && l("change", e), w.value = !1, k.value = !1, E.value = void 0, O.value = void 0);
		}
		C(() => {
			pe?.disconnect(), ge.cancel();
		});
		function be(e) {
			if (r.disabled) return;
			let t = yl(H.value, e.key, L.value, te.value);
			t !== void 0 && (e.preventDefault(), me(t, e) && l("change", e));
		}
		return (n, i) => (D(), s("div", _({
			ref_key: "root",
			ref: m
		}, z(f), {
			class: ["mat-slider", [
				`mat-slider--${z(r).orientation}`,
				`mat-slider--size-${z(r).size}`,
				`mat-slider--${z(r).variant}`,
				{
					"mat-slider--disabled": z(r).disabled,
					"mat-slider--dragging": w.value,
					"mat-slider--use-cursor": z(F).useCursor
				}
			]],
			style: de.value
		}), [
			z(p).prepend ? (D(), s("span", xl, [P(n.$slots, "prepend", {}, void 0, !0)])) : o("", !0),
			c("span", {
				ref_key: "body",
				ref: g,
				class: "mat-slider__body"
			}, [
				c("span", Sl, [
					i[6] ||= c("span", { class: "mat-slider__inactive-track mat-slider__inactive-track--before" }, null, -1),
					c("span", { class: y(["mat-slider__active-track", { "mat-slider__active-track--from-start": z(r).variant === "standard" }]) }, null, 2),
					i[7] ||= c("span", { class: "mat-slider__inactive-track mat-slider__inactive-track--after" }, null, -1),
					(D(!0), s(t, null, N(se.value, (e) => (D(), s("span", {
						key: e,
						class: y(["mat-slider__stop", { "mat-slider__stop--active": e >= Math.min(G.value, W.value) && e <= Math.max(G.value, W.value) }]),
						style: x({ "--mat-slider-stop-position": z(gl)(z(ml)(e, L.value)) })
					}, null, 6))), 128)),
					ce.value && z(r).variant === "standard" ? (D(), a(wn, {
						key: 0,
						class: "mat-slider__inset-icon",
						"font-color": M.value === "active" ? "var(--mat-on-accent-color, var(--mat-slider-inset-icon-color))" : "var(--mat-slider-inset-icon-inactive-color)",
						icon: z(r).insetIcon,
						"optical-size": le.value,
						size: "var(--mat-slider-current-inset-icon-size)",
						"aria-hidden": "true"
					}, null, 8, [
						"font-color",
						"icon",
						"optical-size"
					])) : ce.value ? (D(), s(t, { key: 1 }, [c("span", Cl, [d(wn, {
						class: "mat-slider__inset-icon mat-slider__inset-icon--inactive",
						"font-color": "var(--mat-slider-inset-icon-inactive-color)",
						icon: z(r).insetIcon,
						"optical-size": le.value,
						size: "var(--mat-slider-current-inset-icon-size)",
						"aria-hidden": "true"
					}, null, 8, ["icon", "optical-size"])]), c("span", wl, [d(wn, {
						class: "mat-slider__inset-icon mat-slider__inset-icon--active",
						"font-color": "var(--mat-on-accent-color, var(--mat-slider-inset-icon-color))",
						icon: z(r).insetIcon,
						"optical-size": le.value,
						size: "var(--mat-slider-current-inset-icon-size)",
						"aria-hidden": "true"
					}, null, 8, ["icon", "optical-size"])])], 64)) : o("", !0),
					c("span", {
						ref_key: "handle",
						ref: v,
						class: "mat-slider__handle"
					}, [...i[5] ||= [c("span", { class: "mat-slider__handle-shape" }, null, -1)]], 512)
				]),
				d(ui, {
					class: "mat-slider__value-indicator",
					"data-slider-value-indicator": "",
					location: e.orientation === "vertical" ? "right" : "top",
					"model-value": ue.value,
					target: v.value
				}, {
					default: U(() => [z(p)["indicator-label"] ? P(n.$slots, "indicator-label", {
						key: 0,
						modelValue: W.value
					}, void 0, !0) : (D(), s(t, { key: 1 }, [u(R(W.value), 1)], 64))]),
					_: 3
				}, 8, [
					"location",
					"model-value",
					"target"
				]),
				c("span", {
					ref_key: "interaction",
					ref: b,
					class: "mat-slider__interaction",
					"aria-hidden": "true",
					onLostpointercapture: i[0] ||= (e) => ye(e, !1),
					onPointercancel: i[1] ||= (e) => ye(e, !1),
					onPointerdown: _e,
					onPointermove: ve,
					onPointerup: i[2] ||= (e) => ye(e, !0)
				}, null, 544),
				c("input", {
					ref_key: "nativeInput",
					ref: S,
					class: "mat-slider__native-input",
					type: "range",
					"aria-label": z(f)["aria-label"],
					"aria-orientation": z(r).orientation,
					"aria-valuemax": L.value.max,
					"aria-valuemin": L.value.min,
					"aria-valuenow": W.value,
					disabled: z(r).disabled,
					max: L.value.max,
					min: L.value.min,
					step: te.value,
					value: W.value,
					onBlur: i[3] ||= (e) => A.value = !1,
					onFocus: i[4] ||= (e) => A.value = !0,
					onKeydown: be
				}, null, 40, Tl)
			], 512),
			z(p).append ? (D(), s("span", El, [P(n.$slots, "append", {}, void 0, !0)])) : o("", !0)
		], 16));
	}
}), [["__scopeId", "data-v-a198f0a7"]]), Ol = {
	key: 0,
	class: "mat-range-slider__affix mat-range-slider__affix--prepend"
}, kl = { class: "mat-range-slider__body" }, Al = {
	class: "mat-range-slider__track",
	"aria-hidden": "true"
}, jl = [
	"aria-label",
	"aria-orientation",
	"aria-valuemax",
	"aria-valuemin",
	"aria-valuenow",
	"disabled",
	"max",
	"min",
	"step",
	"value"
], Ml = [
	"aria-label",
	"aria-orientation",
	"aria-valuemax",
	"aria-valuemin",
	"aria-valuenow",
	"disabled",
	"max",
	"min",
	"step",
	"value"
], Nl = {
	key: 1,
	class: "mat-range-slider__affix mat-range-slider__affix--append"
}, Pl = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatRangeSlider",
	inheritAttrs: !1
}, {
	__name: "MatRangeSlider",
	props: {
		modelValue: {
			type: Array,
			default() {
				return [0, 100];
			},
			validator: ol
		},
		min: {
			type: Number,
			default: 0,
			validator: tl
		},
		max: {
			type: Number,
			default: 100,
			validator: tl
		},
		step: {
			type: Number,
			default: 1,
			validator: nl
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		orientation: {
			type: String,
			default: "horizontal",
			validator: rl
		},
		size: {
			type: String,
			default: "extra-small",
			validator: il
		},
		showStopIndicator: {
			type: Boolean,
			default: !1
		},
		showValueIndicator: {
			type: Boolean,
			default: !1
		},
		ariaLabelStart: {
			type: String,
			default: void 0,
			validator(e) {
				return e === void 0 || typeof e == "string";
			}
		},
		ariaLabelEnd: {
			type: String,
			default: void 0,
			validator(e) {
				return e === void 0 || typeof e == "string";
			}
		}
	},
	emits: {
		"update:modelValue"(e) {
			return ol(e);
		},
		input(e) {
			return e instanceof Event;
		},
		change(e) {
			return e instanceof Event;
		}
	},
	setup(e, { emit: n }) {
		let r = $("rangeSlider", e), a = n, l = ee(), f = B(), p = j([]), m = j(null), g = j(null), v = j(null), b = j(0), S = j(void 0), w = j(!1), T = j(void 0), E = j(void 0), O = j(!1), k = h(Pt, Nt), { colorStyle: A } = bn(i(() => r.color)), M = i(() => ll(r.min, r.max)), F = i(() => ul(r.step)), I = i(() => bl(r.modelValue?.[0], r.modelValue?.[1], M.value, F.value)), L = i(() => w.value ? E.value : I.value), te = i(() => ml(L.value[0], M.value)), V = i(() => ml(L.value[1], M.value)), H = i(() => gl(te.value)), W = i(() => gl(V.value)), ne = i(() => r.showStopIndicator ? _l(M.value, F.value) : [M.value.min, M.value.max]), G = i(() => p.value[b.value] ?? null), K = i(() => L.value[b.value]), q = i(() => r.showValueIndicator && (w.value || S.value === b.value)), J = i(() => ({
			...A.value,
			"--mat-range-slider-active-visible-size": `max(0px, calc(${W.value} - ${H.value} - (var(--mat-slider-handle-track-gap) * 2)))`,
			"--mat-range-slider-active-visible-start": `calc(${H.value} + var(--mat-slider-handle-track-gap))`,
			"--mat-range-slider-end-position": W.value,
			"--mat-range-slider-inactive-after-size": `max(0px, calc(100% - ${W.value} - var(--mat-slider-handle-track-gap)))`,
			"--mat-range-slider-inactive-after-start": `calc(${W.value} + var(--mat-slider-handle-track-gap))`,
			"--mat-range-slider-inactive-before-size": `max(0px, calc(${H.value} - var(--mat-slider-handle-track-gap)))`,
			"--mat-range-slider-start-position": H.value
		}));
		function re(e) {
			return e === 0 ? g.value : v.value;
		}
		function Y(e) {
			let [t, n] = L.value;
			return Math.abs(e - t) <= Math.abs(e - n) ? 0 : 1;
		}
		function X(e, t, n) {
			if (t === void 0) return !1;
			let [r, i] = w.value ? E.value : I.value, o = e === 0 ? [Math.min(t, i), i] : [r, Math.max(t, r)];
			return o[0] === r && o[1] === i ? !1 : (w.value && (E.value = o), a("update:modelValue", o), a("input", n), !0);
		}
		function Z(e) {
			if (!m.value) return !1;
			let t = vl(e, m.value, M.value, F.value, r.orientation);
			return X(b.value, t, e);
		}
		let ie = oa((e) => {
			O.value = Z(e) || O.value;
		});
		function ae(e) {
			if (r.disabled || !m.value) return;
			ie.cancel();
			let t = vl(e, m.value, M.value, F.value, r.orientation);
			t !== void 0 && (b.value = Y(t), T.value = e.pointerId, E.value = [...I.value], O.value = !1, w.value = !0, re(b.value)?.focus(), m.value.setPointerCapture?.(e.pointerId), O.value = X(b.value, t, e));
		}
		function oe(e) {
			!w.value || e.pointerId !== T.value || ie.schedule(e);
		}
		function se(e, t) {
			!w.value || e.pointerId !== T.value || (t ? (ie.flush(), O.value = Z(e) || O.value) : ie.cancel(), t && O.value && a("change", e), w.value = !1, O.value = !1, T.value = void 0, E.value = void 0);
		}
		C(() => {
			ie.cancel();
		});
		function ce(e, t) {
			if (r.disabled) return;
			let n = yl(I.value[e], t.key, M.value, F.value);
			n !== void 0 && (t.preventDefault(), b.value = e, X(e, n, t) && a("change", t));
		}
		function le(e) {
			b.value = e, S.value = e;
		}
		function ue(e) {
			S.value === e && (S.value = void 0);
		}
		function de(e, t) {
			p.value[e] = t instanceof HTMLElement ? t : null;
		}
		return (e, n) => (D(), s("div", _(z(l), {
			class: ["mat-range-slider", [
				`mat-range-slider--${z(r).orientation}`,
				`mat-range-slider--size-${z(r).size}`,
				{
					"mat-range-slider--disabled": z(r).disabled,
					"mat-range-slider--dragging": w.value,
					"mat-range-slider--use-cursor": z(k).useCursor
				}
			]],
			style: J.value
		}), [
			z(f).prepend ? (D(), s("span", Ol, [P(e.$slots, "prepend", {}, void 0, !0)])) : o("", !0),
			c("span", kl, [
				c("span", Al, [
					n[10] ||= c("span", { class: "mat-range-slider__inactive-track mat-range-slider__inactive-track--before" }, null, -1),
					n[11] ||= c("span", { class: "mat-range-slider__active-track" }, null, -1),
					n[12] ||= c("span", { class: "mat-range-slider__inactive-track mat-range-slider__inactive-track--after" }, null, -1),
					(D(!0), s(t, null, N(ne.value, (e) => (D(), s("span", {
						key: e,
						class: y(["mat-range-slider__stop", { "mat-range-slider__stop--active": e >= L.value[0] && e <= L.value[1] }]),
						style: x({ "--mat-range-slider-stop-position": z(gl)(z(ml)(e, M.value)) })
					}, null, 6))), 128)),
					(D(!0), s(t, null, N(L.value, (e, t) => (D(), s("span", {
						key: t,
						ref_for: !0,
						ref: (e) => de(t, e),
						class: y(["mat-range-slider__handle", [`mat-range-slider__handle--${t === 0 ? "start" : "end"}`, { "mat-range-slider__handle--active": b.value === t }]])
					}, [...n[9] ||= [c("span", { class: "mat-range-slider__handle-shape" }, null, -1)]], 2))), 128))
				]),
				d(ui, {
					class: "mat-range-slider__value-indicator",
					"data-slider-value-indicator": "",
					location: z(r).orientation === "vertical" ? "right" : "top",
					"model-value": q.value,
					target: G.value
				}, {
					default: U(() => [z(f)["indicator-label"] ? P(e.$slots, "indicator-label", {
						key: 0,
						index: b.value,
						modelValue: K.value
					}, void 0, !0) : (D(), s(t, { key: 1 }, [u(R(K.value), 1)], 64))]),
					_: 3
				}, 8, [
					"location",
					"model-value",
					"target"
				]),
				c("span", {
					ref_key: "interaction",
					ref: m,
					class: "mat-range-slider__interaction",
					"aria-hidden": "true",
					onLostpointercapture: n[0] ||= (e) => se(e, !1),
					onPointercancel: n[1] ||= (e) => se(e, !1),
					onPointerdown: ae,
					onPointermove: oe,
					onPointerup: n[2] ||= (e) => se(e, !0)
				}, null, 544),
				c("input", {
					ref_key: "startInput",
					ref: g,
					class: "mat-range-slider__native-input",
					type: "range",
					"aria-label": z(r).ariaLabelStart,
					"aria-orientation": z(r).orientation,
					"aria-valuemax": L.value[1],
					"aria-valuemin": M.value.min,
					"aria-valuenow": L.value[0],
					disabled: z(r).disabled,
					max: L.value[1],
					min: M.value.min,
					step: F.value,
					value: L.value[0],
					onBlur: n[3] ||= (e) => ue(0),
					onFocus: n[4] ||= (e) => le(0),
					onKeydown: n[5] ||= (e) => ce(0, e)
				}, null, 40, jl),
				c("input", {
					ref_key: "endInput",
					ref: v,
					class: "mat-range-slider__native-input",
					type: "range",
					"aria-label": z(r).ariaLabelEnd,
					"aria-orientation": z(r).orientation,
					"aria-valuemax": M.value.max,
					"aria-valuemin": L.value[0],
					"aria-valuenow": L.value[1],
					disabled: z(r).disabled,
					max: M.value.max,
					min: L.value[0],
					step: F.value,
					value: L.value[1],
					onBlur: n[6] ||= (e) => ue(1),
					onFocus: n[7] ||= (e) => le(1),
					onKeydown: n[8] ||= (e) => ce(1, e)
				}, null, 40, Ml)
			]),
			z(f).append ? (D(), s("span", Nl, [P(e.$slots, "append", {}, void 0, !0)])) : o("", !0)
		], 16));
	}
}), [["__scopeId", "data-v-b4c336bc"]]), Fl = ["filled", "outlined"], Il = ["default", "compact"];
function Ll(e) {
	return Il.includes(e);
}
var Rl = {
	block: {
		type: Boolean,
		default: !1
	},
	modelValue: {
		type: String,
		default: ""
	},
	label: {
		type: String,
		default: void 0
	},
	variant: {
		type: String,
		default: "outlined",
		validator(e) {
			return Fl.includes(e);
		}
	},
	color: {
		type: String,
		default: void 0,
		validator: Kt
	},
	supportingText: {
		type: String,
		default: void 0
	},
	errorText: {
		type: String,
		default: void 0
	},
	prefixText: {
		type: String,
		default: void 0
	},
	suffixText: {
		type: String,
		default: void 0
	},
	maxLength: {
		type: Number,
		default: void 0,
		validator(e) {
			return Number.isInteger(e) && e >= 0;
		}
	},
	disabled: {
		type: Boolean,
		default: !1
	},
	readonly: {
		type: Boolean,
		default: !1
	},
	required: {
		type: Boolean,
		default: !1
	},
	error: {
		type: Boolean,
		default: !1
	}
}, zl = ["inert", "aria-hidden"], Bl = { class: "mat-text-input__container" }, Vl = {
	key: 0,
	class: "mat-text-input__outline",
	"aria-hidden": "true"
}, Hl = {
	key: 0,
	class: "mat-text-input__outline-label mat-sys-typescale-body-small"
}, Ul = { key: 0 }, Wl = {
	key: 1,
	class: "mat-text-input__indicator",
	"aria-hidden": "true"
}, Gl = {
	key: 2,
	class: "mat-text-input__icon mat-text-input__leading"
}, Kl = {
	key: 0,
	"aria-hidden": "true"
}, ql = { class: "mat-text-input__control-row" }, Jl = {
	key: 0,
	class: "mat-text-input__affix mat-text-input__prefix"
}, Yl = {
	key: 3,
	class: "mat-text-input__affix mat-text-input__suffix"
}, Xl = {
	key: 3,
	class: "mat-text-input__icon mat-text-input__trailing"
}, Zl = { class: "mat-text-input__supporting-text" }, Ql = {
	key: 0,
	class: "mat-text-input__counter"
}, $l = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatTextInputBase",
	inheritAttrs: !1
}, {
	__name: "MatTextInputBase",
	props: {
		density: {
			type: String,
			default: "default",
			validator: Ll
		},
		block: {
			type: Boolean,
			default: !1
		},
		control: {
			type: String,
			required: !0,
			validator(e) {
				return [
					"custom",
					"input",
					"textarea"
				].includes(e);
			}
		},
		modelValue: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			default: void 0
		},
		variant: {
			type: String,
			required: !0
		},
		color: {
			type: String,
			default: void 0
		},
		supportingText: {
			type: String,
			default: void 0
		},
		errorText: {
			type: String,
			default: void 0
		},
		prefixText: {
			type: String,
			default: void 0
		},
		suffixText: {
			type: String,
			default: void 0
		},
		maxLength: {
			type: Number,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !0
		},
		readonly: {
			type: Boolean,
			required: !0
		},
		required: {
			type: Boolean,
			required: !0
		},
		error: {
			type: Boolean,
			required: !0
		},
		type: {
			type: String,
			default: void 0
		},
		rows: {
			type: Number,
			default: void 0
		},
		resizeMinRows: {
			type: Number,
			default: 1
		},
		autoGrow: {
			type: Boolean,
			default: !1
		},
		maxRows: {
			type: Number,
			default: void 0
		},
		noResize: {
			type: Boolean,
			default: !1
		},
		customFocused: {
			type: Boolean,
			default: !1
		}
	},
	emits: { "update:modelValue": (e) => typeof e == "string" },
	setup(e, { emit: t }) {
		let n = e, r = t, l = ee(), d = j(!1), f = j(n.modelValue), p = j(), m = te(), h = `${m}-supporting`, g = i(() => l.id || m), { colorStyle: b } = bn(i(() => n.color)), S = i(() => !!l.placeholder), w = i(() => n.control === "custom" ? n.customFocused : d.value), E = i(() => w.value || f.value.length > 0 || S.value), O = i(() => n.error ? n.errorText : n.supportingText), k = i(() => !!O.value || n.maxLength !== void 0), A = i(() => {
			let e = [l["aria-describedby"]];
			return k.value && e.push(h), e.filter(Boolean).join(" ") || void 0;
		}), M = i(() => [b.value, l.style]), N = /* @__PURE__ */ new Set([
			"aria-describedby",
			"aria-hidden",
			"block",
			"class",
			"inert",
			"style"
		]), I = i(() => Object.fromEntries(Object.entries(l).filter(([e]) => !N.has(e)))), L, z;
		function B(e) {
			return Number.parseFloat(e) || 0;
		}
		function H() {
			let e = p.value?.getInput();
			if (!(e instanceof HTMLTextAreaElement)) return;
			e.style.resize = n.noResize ? "none" : "";
			let t = getComputedStyle(e), r = B(t.lineHeight) || 24, i = B(t.paddingBlockStart || t.paddingTop) + B(t.paddingBlockEnd || t.paddingBottom);
			if (e.style.minBlockSize = `${n.resizeMinRows * r + i}px`, !n.autoGrow) {
				e.style.blockSize = "", e.style.height = "", e.style.overflowY = "";
				return;
			}
			let a = n.rows ?? 1, o = n.maxRows === void 0 ? Infinity : Math.max(a, n.maxRows), s = a * r + i, c = o * r + i;
			e.style.blockSize = "auto", e.style.height = "";
			let l = e.scrollHeight, u = Math.max(s, Math.min(l, c));
			e.style.blockSize = `${u}px`, e.style.overflowY = "auto";
		}
		function W() {
			v(H);
		}
		function ne(e) {
			let t = e[0]?.contentRect.width;
			t !== z && (z = t, W());
		}
		V(() => n.modelValue, (e) => {
			f.value = e, W();
		}), V(() => [
			n.autoGrow,
			n.label,
			n.maxRows,
			n.noResize,
			n.resizeMinRows,
			n.rows
		], W), T(() => {
			H(), !(n.control === "custom" || typeof globalThis.ResizeObserver != "function") && (L = new globalThis.ResizeObserver(ne), L.observe(p.value.getInput()));
		}), C(() => {
			L?.disconnect();
		});
		function G() {
			n.control !== "custom" && p.value?.focusInput();
		}
		function K(e) {
			f.value = e, r("update:modelValue", e), W();
		}
		return (t, n) => (D(), s("div", {
			class: y(["mat-text-input mat-sys-typescale-body-large", [
				t.$attrs.class,
				`mat-text-input--${e.variant}`,
				`mat-text-input--${e.control}`,
				{
					"mat-text-input--compact": e.density === "compact",
					"mat-text-input--floating": E.value,
					"mat-text-input--focused": w.value,
					"mat-text-input--error": e.error,
					"mat-text-input--disabled": e.disabled,
					"mat-text-input--block": e.block
				}
			]]),
			style: x(M.value),
			inert: t.$attrs.inert,
			"aria-hidden": t.$attrs["aria-hidden"]
		}, [c("div", Bl, [
			e.variant === "outlined" ? (D(), s("fieldset", Vl, [E.value && e.label ? (D(), s("legend", Hl, [u(R(e.label), 1), e.required ? (D(), s("span", Ul, " *")) : o("", !0)])) : o("", !0)])) : o("", !0),
			e.variant === "filled" ? (D(), s("span", Wl)) : o("", !0),
			t.$slots.leading ? (D(), s("span", Gl, [P(t.$slots, "leading", {}, void 0, !0)])) : o("", !0),
			(D(), a(F(e.control === "custom" ? "div" : "label"), {
				class: "mat-text-input__main",
				for: e.control === "custom" ? void 0 : g.value,
				onClick: G
			}, {
				default: U(() => [e.label ? (D(), s("span", {
					key: 0,
					class: y(["mat-text-input__label", E.value ? "mat-sys-typescale-body-small" : "mat-sys-typescale-body-large"])
				}, [u(R(e.label), 1), e.required ? (D(), s("span", Kl, " *")) : o("", !0)], 2)) : o("", !0), c("span", ql, [
					e.prefixText ? (D(), s("span", Jl, R(e.prefixText), 1)) : o("", !0),
					e.control === "custom" ? P(t.$slots, "control", {
						key: 1,
						controlId: g.value,
						describedBy: A.value
					}, void 0, !0) : (D(), a(pa, _({
						key: 2,
						ref_key: "controlElement",
						ref: p
					}, I.value, {
						class: "mat-text-input__control",
						"aria-describedby": A.value,
						"aria-invalid": e.error ? "true" : void 0,
						disabled: e.disabled,
						id: g.value,
						"max-length": e.maxLength,
						readonly: e.readonly,
						required: e.required,
						rows: e.control === "textarea" ? e.rows : void 0,
						type: e.control === "input" ? e.type : void 0,
						control: e.control,
						"model-value": e.modelValue,
						onBlur: n[0] ||= (e) => d.value = !1,
						onFocus: n[1] ||= (e) => d.value = !0,
						"onUpdate:modelValue": K
					}), null, 16, [
						"aria-describedby",
						"aria-invalid",
						"disabled",
						"id",
						"max-length",
						"readonly",
						"required",
						"rows",
						"type",
						"control",
						"model-value"
					])),
					e.suffixText ? (D(), s("span", Yl, R(e.suffixText), 1)) : o("", !0)
				])]),
				_: 3
			}, 8, ["for"])),
			t.$slots.trailing ? (D(), s("span", Xl, [P(t.$slots, "trailing", {}, void 0, !0)])) : o("", !0)
		]), k.value ? (D(), s("span", {
			key: 0,
			id: h,
			class: "mat-text-input__supporting mat-sys-typescale-body-small"
		}, [c("span", Zl, R(O.value), 1), e.maxLength === void 0 ? o("", !0) : (D(), s("span", Ql, R(e.modelValue.length) + " / " + R(e.maxLength), 1))])) : o("", !0)], 14, zl));
	}
}), [["__scopeId", "data-v-4c2943e4"]]), eu = /*@__PURE__*/ Object.assign({
	name: "MatTextField",
	inheritAttrs: !1
}, {
	__name: "MatTextField",
	props: {
		...Rl,
		density: {
			type: String,
			default: "default",
			validator: Ll
		},
		type: {
			type: String,
			default: "text"
		}
	},
	emits: { "update:modelValue": (e) => typeof e == "string" },
	setup(e, { emit: t }) {
		let n = $("textField", e), r = t;
		return (e, t) => (D(), a($l, _({
			...e.$attrs,
			...z(n)
		}, {
			control: "input",
			"onUpdate:modelValue": t[0] ||= (e) => r("update:modelValue", e)
		}), l({ _: 2 }, [e.$slots.leading ? {
			name: "leading",
			fn: U(() => [P(e.$slots, "leading")]),
			key: "0"
		} : void 0, e.$slots.trailing ? {
			name: "trailing",
			fn: U(() => [P(e.$slots, "trailing")]),
			key: "1"
		} : void 0]), 1040));
	}
}), tu = 200, nu = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatMenu",
	inheritAttrs: !1
}, {
	__name: "MatMenu",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		anchor: {
			type: [String, Array],
			default: void 0,
			validator(e) {
				return e === void 0 || typeof e == "string" || Array.isArray(e) && e.length === 2 && e.every((e) => Number.isFinite(e));
			}
		},
		offset: {
			type: Array,
			default: () => [0, 0],
			validator(e) {
				return e.length === 2 && e.every((e) => Number.isFinite(e));
			}
		},
		variant: {
			type: String,
			default: void 0,
			validator(e) {
				return e === void 0 || ["standard", "vibrant"].includes(e);
			}
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		closeOnClick: {
			type: Boolean,
			default: !0
		},
		maxLength: {
			type: [Number, String],
			default: void 0,
			validator: (e) => $n(e, {
				property: "max-block-size",
				positive: !0
			})
		},
		scrim: {
			type: Boolean,
			default: !0
		}
	},
	emits: { "update:modelValue": (e) => typeof e == "boolean" },
	setup(e, { emit: n }) {
		let r = $("menu", e), a = n, c = ee(), l = B(), u = h(Tc, null), f = h(wc, null), p = h(Cr, null), m = j(null), g = j(null), y = j(null), b = j(null), S = L(null), w = i(() => y.value?.root ?? y.value?.$el ?? null), k = te().replace(/[^\w-]/g, "-"), A = i(() => c.id ?? `${k}-menu`), M = `--mat-menu-anchor-${k}`, N = j(!1), F = j("closed"), I = f?.pointerHistory ?? {
			current: {
				x: 0,
				y: 0
			},
			previous: {
				x: 0,
				y: 0
			}
		}, R = j(0), H = /* @__PURE__ */ new Map(), W = null, ne = !1, G = !1, K = !1, q = xr(), J = Sr({ motion: q }), re, Y, X = null, Z = !1, ie = !1, ae = i(() => !!u), ce = i(() => !!l.activator), le = i(() => !ae.value && !ce.value && Te(r.anchor)), ue = i(() => R.value > 0), de = i(() => !ae.value && r.scrim), fe = i(() => !de.value || !!p), pe = i(() => de.value ? "manual" : "auto"), me = i(() => ae.value ? N.value : r.modelValue), he = i(() => r.variant ?? f?.variant.value ?? "standard"), ge = i(() => r.color ?? f?.color.value), _e = i(() => r.closeOnClick), { colorStyle: ve } = bn(ge), ye = i(() => {
			if (r.maxLength === void 0) return;
			let e = tr(r.maxLength, {
				property: "max-block-size",
				positive: !0
			});
			if (e === void 0) return;
			let t = `min(${e}, calc(var(--mat-menu-viewport-height) - var(--mat-menu-viewport-space) - var(--mat-menu-viewport-space)))`;
			return {
				"--mat-menu-resolved-max-length": t,
				maxBlockSize: t
			};
		}), be = i(() => {
			let [e, t] = Te(r.offset) ? r.offset : [0, 0], n = {
				"--mat-menu-offset-x": `${e}px`,
				"--mat-menu-offset-y": `${t}px`,
				positionAnchor: le.value ? "auto" : M
			};
			return le.value && Te(r.anchor) && (n.left = `${r.anchor[0]}px`, n.top = `${r.anchor[1]}px`), n;
		}), xe = i(() => {
			let e = S.value;
			if (e) return {
				"--mat-menu-viewport-width": `${e.width}px`,
				"--mat-menu-viewport-height": `${e.height}px`
			};
		}), Se = i(() => {
			let e = S.value;
			if (e) return {
				left: `${e.left}px`,
				top: `${e.top}px`,
				width: `${e.width}px`,
				height: `${e.height}px`
			};
		}), Ce = i(() => [
			ve.value,
			be.value,
			xe.value,
			c.style,
			ye.value
		]), we = $a({
			root: w,
			selector: "[data-mat-menu-item]",
			isAvailable(e) {
				return e.closest("[role=\"menu\"]") === w.value && !e.hasAttribute("disabled") && e.getAttribute("aria-disabled") !== "true";
			}
		});
		function Te(e) {
			return Array.isArray(e) && e.length === 2 && e.every((e) => Number.isFinite(e));
		}
		function Ee() {
			if (ae.value) return u.element.value;
			if (ce.value) {
				let e = m.value ? [...m.value.children] : [];
				return e.length === 1 && e[0] instanceof HTMLElement && e[0].ownerDocument === document ? e[0] : null;
			}
			return !r.anchor || typeof r.anchor != "string" ? null : document.getElementById(r.anchor);
		}
		function De() {
			W &&= (se(W, M), null);
		}
		function Oe() {
			let e = Ee();
			return e ? W === e ? e : (De(), W = e, oe(e, M), e) : null;
		}
		function ke() {
			q.cancel();
		}
		function Ae() {
			!de.value || !g.value || G || (G = !0, g.value.showPopover?.());
		}
		function je() {
			G && (G = !1, g.value?.hidePopover?.());
		}
		function Me() {
			w.value && ne && (ne = !1, K = !0, w.value.hidePopover?.()), je(), F.value = "closed";
		}
		function Ne() {
			je(), F.value = "closed";
		}
		function Pe() {
			let e = b.value?.$el instanceof Element ? b.value.$el : null;
			return [w.value, e];
		}
		function Fe() {
			J.start({
				canStart: () => !!w.value && F.value !== "closing",
				duration: tu,
				getElement: Pe,
				isActive: () => F.value === "closing" && !!w.value,
				onFinish: Ne,
				onStart: () => {
					F.value = "closing";
				}
			});
		}
		function Ie({ immediate: e = !1 } = {}) {
			if (!(!w.value || !ne)) {
				if (K = !0, He({ immediate: !0 }), e) {
					ke(), Me();
					return;
				}
				F.value !== "closing" && J.start({
					canStart: () => !!(w.value && ne) && F.value !== "closing",
					duration: tu,
					getElement: Pe,
					isActive: () => F.value === "closing" && !!w.value,
					onFinish: Me,
					onStart: () => {
						F.value = "closing";
					}
				});
			}
		}
		function Le() {
			if (re = void 0, !w.value || !ne) return;
			let e = S.value ?? {
				bottom: window.innerHeight,
				left: 0,
				right: window.innerWidth,
				top: 0,
				width: window.innerWidth,
				height: window.innerHeight
			}, t = w.value.style, n = w.value.getBoundingClientRect(), r = Number.parseFloat(t.getPropertyValue("--mat-menu-viewport-shift-x")) || 0, i = Number.parseFloat(t.getPropertyValue("--mat-menu-viewport-shift-y")) || 0, a = Number.parseFloat(getComputedStyle(w.value).getPropertyValue("--mat-menu-viewport-space")), o = Number.isFinite(a) ? a : 8, s = {
				bottom: n.bottom - i,
				left: n.left - r,
				right: n.right - r,
				top: n.top - i
			}, c = 0, l = 0;
			s.left < e.left + o ? c = e.left + o - s.left : s.right > e.right - o && (c = e.right - o - s.right), s.top < e.top + o ? l = e.top + o - s.top : s.bottom > e.bottom - o && (l = e.bottom - o - s.bottom), t.setProperty("--mat-menu-viewport-shift-x", `${c}px`), t.setProperty("--mat-menu-viewport-shift-y", `${l}px`);
		}
		function Re() {
			if (!p) {
				S.value = null;
				return;
			}
			let e = p.getLayoutRect();
			S.value = e, g.value && Object.assign(g.value.style, {
				height: `${e.height}px`,
				left: `${e.left}px`,
				top: `${e.top}px`,
				width: `${e.width}px`
			});
		}
		function ze() {
			Re(), re !== void 0 && cancelAnimationFrame(re), re = requestAnimationFrame(Le);
		}
		async function Be() {
			ke(), K = !1, await v();
			let e = le.value ? null : Oe(), t = le.value || !!e;
			if (!w.value || !t) {
				ae.value || (console.warn(ce.value ? "MatMenu: activator Slot 必须只渲染一个当前 document 中的 HTMLElement 根节点" : "MatMenu: modelValue 为 true 时必须通过 anchor 提供元素 id 或视口坐标"), a("update:modelValue", !1));
				return;
			}
			ne || (le.value && document.activeElement instanceof HTMLElement && (X = document.activeElement), Ae(), ne = !0, w.value.showPopover?.()), F.value = "open", ae.value && (u.submenuOpen.value = !0), we.refresh(), we.focusFirst(), ze();
		}
		function Ve() {
			let e = Ee() ?? X;
			X = null, v(() => e?.focus());
		}
		function He({ immediate: e = !1 } = {}) {
			H.forEach((t) => t.closeSubmenu({ immediate: e }));
		}
		function Ue({ focus: e = !0, immediate: t = !1 } = {}) {
			He({ immediate: t }), ae.value ? (N.value = !1, u.submenuOpen.value = !1) : a("update:modelValue", !1), Ie({ immediate: t }), e && Ve();
		}
		function We() {
			if (f) {
				f.closeTree();
				return;
			}
			Ue();
		}
		function Ge(e) {
			e.preventDefault(), Ue();
		}
		function Ke(e) {
			let t = e.target;
			!(t instanceof Node) || w.value?.contains(t) || g.value?.contains(t) || W?.contains(t) || Ue();
		}
		function qe() {
			let e = w.value, t = e ? Array.from(e.querySelectorAll("[data-mat-menu-item]")) : [];
			kc(Array.from(H.values()).filter((e) => !e.grouped), t);
		}
		function Je(e) {
			H.set(e.element, e), qe(), v(qe), we.queueRefresh();
		}
		function Ye(e) {
			H.delete(e.element), qe(), v(qe), we.queueRefresh();
		}
		function Xe() {
			R.value += 1, we.queueRefresh();
		}
		function Ze() {
			R.value = Math.max(0, R.value - 1), we.queueRefresh();
		}
		function Qe(e) {
			H.forEach((t) => {
				t !== e && t.closeSubmenu({ focus: !1 });
			});
		}
		function $e() {
			let { current: e, previous: t } = I;
			for (let n of H.values()) {
				if (!n.submenuOpen?.value) continue;
				let r = n.element?.value, i = n.submenuElement?.value;
				if (!r || !i) continue;
				let a = r.getBoundingClientRect(), o = i.getBoundingClientRect();
				if (Oc(e, t, o, o.left < a.left ? "left" : "right")) return !0;
			}
			return !1;
		}
		function et(e) {
			let t = getComputedStyle(w.value).direction === "rtl" ? "ArrowRight" : "ArrowLeft";
			e.key === "ArrowDown" || e.key === "ArrowUp" ? (e.preventDefault(), we.move(e.target, e.key === "ArrowDown" ? 1 : -1)) : e.key === "Home" ? (e.preventDefault(), we.focusFirst()) : e.key === "End" ? (e.preventDefault(), we.focusLast()) : e.key === "Escape" || ae.value && e.key === t ? (e.preventDefault(), Ue()) : e.key === "Tab" && We();
		}
		function tt(e) {
			if (ne = e.newState === "open", ne) {
				ze();
				return;
			}
			let t = K;
			K = !1, He(), ae.value && (N.value = !1, u.submenuOpen.value = !1), !(!me.value || t) && (Fe(), ae.value || a("update:modelValue", !1), Ve());
		}
		O(wc, {
			closeOtherSubmenus: Qe,
			closeTree: We,
			closeOnClick: _e,
			color: ge,
			isPointerInOpenSubmenuTriangle: $e,
			registerItem: Je,
			registerGroup: Xe,
			unregisterItem: Ye,
			unregisterGroup: Ze,
			variant: he
		}), u && u.registerSubmenu({
			close: Ue,
			element: w,
			id: A,
			open: Be
		}), T(() => {
			we.observe(), window.addEventListener("resize", ze), window.addEventListener("scroll", ze, {
				capture: !0,
				passive: !0
			}), me.value && (rt(), at()), typeof ResizeObserver < "u" && (Y = new ResizeObserver(ze), Y.observe(w.value)), me.value && Be();
		}), E(() => {
			qe(), !(ae.value || !me.value || le.value) && Ee() !== W && (De(), Be());
		}), C(() => {
			ke(), re !== void 0 && cancelAnimationFrame(re), Y?.disconnect(), window.removeEventListener("resize", ze), window.removeEventListener("scroll", ze, { capture: !0 }), it(), ot(), Ie({ immediate: !0 }), je(), De(), u?.unregisterSubmenu();
		});
		function nt(e) {
			I.previous = I.current, I.current = {
				x: e.clientX,
				y: e.clientY
			};
		}
		function rt() {
			f || Z || (document.addEventListener("pointermove", nt, !0), Z = !0);
		}
		function it() {
			Z &&= (document.removeEventListener("pointermove", nt, !0), !1);
		}
		function at() {
			f || !fe.value || ie || (document.addEventListener("pointerdown", Ke, !0), ie = !0);
		}
		function ot() {
			ie &&= (document.removeEventListener("pointerdown", Ke, !0), !1);
		}
		return V(me, (e) => {
			e ? (rt(), at(), Be()) : (it(), ot(), Ie());
		}), V(() => r.anchor, async () => {
			De(), me.value && await Be();
		}, { deep: !0 }), V(() => r.offset, async () => {
			me.value && (await v(), ze());
		}, { deep: !0 }), V(() => r.maxLength, async () => {
			me.value && (await v(), ze());
		}), V(() => r.scrim, async () => {
			ae.value || (w.value && ne && (ne = !1, K = !0, w.value.hidePopover?.()), je(), ot(), await v(), me.value && (at(), await Be()));
		}), p && V(p.publicContext.layout, ze), (e, n) => (D(), s(t, null, [
			!ae.value && ce.value ? (D(), s("span", {
				key: 0,
				ref_key: "activatorHost",
				ref: m,
				class: "mat-menu__activator"
			}, [P(e.$slots, "activator", {}, void 0, !0)], 512)) : o("", !0),
			!ae.value && z(r).scrim ? (D(), s("div", {
				key: 1,
				ref_key: "scrimElement",
				ref: g,
				"aria-hidden": "true",
				class: "mat-menu__scrim",
				popover: "manual",
				style: x(Se.value),
				onPointerdown: Ge
			}, null, 36)) : o("", !0),
			d(os, _({
				id: A.value,
				ref_key: "surface",
				ref: y
			}, e.$attrs, {
				class: ["mat-menu", [`mat-menu--${he.value}`, {
					"mat-menu--coordinate": le.value,
					"mat-menu--grouped": ue.value,
					"mat-menu--nested": ae.value,
					"mat-menu--closing": F.value === "closing"
				}]],
				style: Ce.value,
				popover: pe.value,
				role: "menu",
				onFocusin: z(we).handleFocusIn,
				onKeydown: et,
				onToggle: tt
			}), {
				default: U(() => [d(Hc, {
					ref_key: "surfaceArea",
					ref: b,
					class: "mat-menu__surface",
					"bar-width": "hidden"
				}, {
					default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
					_: 3
				}, 512)]),
				_: 3
			}, 16, [
				"id",
				"class",
				"style",
				"popover",
				"onFocusin"
			])
		], 64));
	}
}), [["__scopeId", "data-v-0eb2eabe"]]), ru = { class: "mat-menu-item-host" }, iu = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatMenuItem",
	inheritAttrs: !1
}, {
	__name: "MatMenuItem",
	props: {
		disabled: {
			type: Boolean,
			default: !1
		},
		selected: {
			type: Boolean,
			default: !1
		},
		tooltip: {
			type: String,
			default: void 0
		}
	},
	emits: { click: (e) => e instanceof MouseEvent },
	setup(e, { emit: t }) {
		let n = $("menuItem", e), r = t, c = B(), u = h(wc, null), f = h(Ec, null), p = h(Pt, Nt), m = j(null), g = i(() => m.value?.root ?? m.value?.$el ?? null), v = j(!1), y = j(void 0), b = j("only"), x = i(() => !!f), S, w = i(() => !!c.submenu);
		function E({ focus: e = !1, immediate: t = !1 } = {}) {
			v.value = !1, S?.close({
				focus: e,
				immediate: t
			});
		}
		async function k({ pointer: e = !1 } = {}) {
			!w.value || n.disabled || e && u?.isPointerInOpenSubmenuTriangle?.() || (u?.closeOtherSubmenus(N), v.value = !0, await S?.open());
		}
		function A(e) {
			S = e, y.value = e.id.value;
		}
		function M() {
			S = void 0, y.value = void 0, v.value = !1;
		}
		let N = {
			closeSubmenu: E,
			element: g,
			grouped: !!f,
			setPosition(e) {
				b.value = e;
			},
			submenuElement: i(() => S?.element?.value ?? null),
			submenuOpen: v
		};
		function F(e) {
			if (w.value) {
				k();
				return;
			}
			r("click", e), u?.closeOnClick.value && u.closeTree();
		}
		function I(e) {
			if (!w.value) return;
			let t = getComputedStyle(g.value).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
			(e.key === t || e.key === "Enter" || e.key === " ") && (e.preventDefault(), k());
		}
		return O(Tc, {
			element: g,
			registerSubmenu: A,
			submenuOpen: v,
			unregisterSubmenu: M
		}), T(() => {
			f?.registerItem(N), u?.registerItem(N);
		}), C(() => {
			f?.unregisterItem(N), u?.unregisterItem(N);
		}), (e, t) => (D(), s("span", ru, [z(n).tooltip ? (D(), a(ui, {
			key: 0,
			content: z(n).tooltip
		}, {
			activator: U(() => [d(It, _({
				ref_key: "action",
				ref: m
			}, e.$attrs, {
				class: ["mat-menu-item", [`mat-menu-item--${b.value}`, {
					"mat-menu-item--grouped": x.value,
					"mat-menu-item--selected": z(n).selected,
					"mat-menu-item--submenu-open": v.value
				}]],
				"data-mat-menu-item": "",
				"aria-controls": w.value ? y.value : void 0,
				"aria-expanded": w.value ? String(v.value) : void 0,
				"aria-haspopup": w.value ? "menu" : void 0,
				"aria-selected": z(n).selected ? "true" : void 0,
				disabled: z(n).disabled,
				role: "menuitem",
				"use-cursor": z(p).useCursor,
				onClick: F,
				onKeydown: I,
				onPointerenter: t[0] ||= (e) => k({ pointer: !0 })
			}), {
				default: U(() => [d($s, {
					namespace: "mat-menu-item-content",
					"label-typography-class": "mat-sys-typescale-label-large",
					"line-count": e.$slots.supporting ? 2 : 1,
					"supporting-typography-class": "mat-sys-typescale-body-small",
					"trailing-typography-class": "mat-sys-typescale-label-large"
				}, l({
					trailing: U(() => [e.$slots.trailing ? P(e.$slots, "trailing", { key: 0 }, void 0, !0) : w.value ? (D(), a(wn, {
						key: 1,
						as: "span",
						class: "mat-menu-item__submenu-icon",
						icon: "chevron_right",
						"optical-size": 20,
						size: "small",
						"aria-hidden": "true"
					})) : o("", !0)]),
					default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
					_: 2
				}, [e.$slots.leading ? {
					name: "leading",
					fn: U(() => [P(e.$slots, "leading", {}, void 0, !0)]),
					key: "0"
				} : void 0, e.$slots.supporting ? {
					name: "supporting",
					fn: U(() => [P(e.$slots, "supporting", {}, void 0, !0)]),
					key: "1"
				} : void 0]), 1032, ["line-count"])]),
				_: 3
			}, 16, [
				"class",
				"aria-controls",
				"aria-expanded",
				"aria-haspopup",
				"aria-selected",
				"disabled",
				"use-cursor"
			])]),
			_: 3
		}, 8, ["content"])) : (D(), a(It, _({
			key: 1,
			ref_key: "action",
			ref: m
		}, e.$attrs, {
			class: ["mat-menu-item", [`mat-menu-item--${b.value}`, {
				"mat-menu-item--grouped": x.value,
				"mat-menu-item--selected": z(n).selected,
				"mat-menu-item--submenu-open": v.value
			}]],
			"data-mat-menu-item": "",
			"aria-controls": w.value ? y.value : void 0,
			"aria-expanded": w.value ? String(v.value) : void 0,
			"aria-haspopup": w.value ? "menu" : void 0,
			"aria-selected": z(n).selected ? "true" : void 0,
			disabled: z(n).disabled,
			role: "menuitem",
			"use-cursor": z(p).useCursor,
			onClick: F,
			onKeydown: I,
			onPointerenter: t[1] ||= (e) => k({ pointer: !0 })
		}), {
			default: U(() => [d($s, {
				namespace: "mat-menu-item-content",
				"label-typography-class": "mat-sys-typescale-label-large",
				"line-count": e.$slots.supporting ? 2 : 1,
				"supporting-typography-class": "mat-sys-typescale-body-small",
				"trailing-typography-class": "mat-sys-typescale-label-large"
			}, l({
				trailing: U(() => [e.$slots.trailing ? P(e.$slots, "trailing", { key: 0 }, void 0, !0) : w.value ? (D(), a(wn, {
					key: 1,
					as: "span",
					class: "mat-menu-item__submenu-icon",
					icon: "chevron_right",
					"optical-size": 20,
					size: "small",
					"aria-hidden": "true"
				})) : o("", !0)]),
				default: U(() => [P(e.$slots, "default", {}, void 0, !0)]),
				_: 2
			}, [e.$slots.leading ? {
				name: "leading",
				fn: U(() => [P(e.$slots, "leading", {}, void 0, !0)]),
				key: "0"
			} : void 0, e.$slots.supporting ? {
				name: "supporting",
				fn: U(() => [P(e.$slots, "supporting", {}, void 0, !0)]),
				key: "1"
			} : void 0]), 1032, ["line-count"])]),
			_: 3
		}, 16, [
			"class",
			"aria-controls",
			"aria-expanded",
			"aria-haspopup",
			"aria-selected",
			"disabled",
			"use-cursor"
		])), e.$slots.submenu ? P(e.$slots, "submenu", { key: 2 }, void 0, !0) : o("", !0)]));
	}
}), [["__scopeId", "data-v-76262001"]]), au = ["aria-labelledby"], ou = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatMenuGroup",
	inheritAttrs: !1
}, {
	__name: "MatMenuGroup",
	props: { label: {
		type: String,
		default: void 0
	} },
	setup(e) {
		let t = $("menuGroup", e), n = ee(), r = h(wc, null), a = `${te().replace(/[^\w-]/g, "-")}-label`, c = i(() => t.label ? a : n["aria-labelledby"]), l = j(null), u = /* @__PURE__ */ new Set();
		function d() {
			let e = l.value, t = e ? Array.from(e.querySelectorAll("[data-mat-menu-item]")) : [];
			kc(Array.from(u), t);
		}
		function f(e) {
			u.add(e), d(), v(d);
		}
		function p(e) {
			u.delete(e), d(), v(d);
		}
		return O(Ec, {
			registerItem: f,
			unregisterItem: p
		}), T(() => r?.registerGroup()), E(d), C(() => r?.unregisterGroup()), (e, n) => (D(), s("div", _({
			ref_key: "groupRoot",
			ref: l
		}, e.$attrs, {
			class: ["mat-menu-group", { "mat-menu-group--labeled": !!z(t).label }],
			"aria-labelledby": c.value,
			role: "group"
		}), [z(t).label ? (D(), s("div", {
			key: 0,
			id: a,
			class: "mat-menu-group__label mat-sys-typescale-label-large"
		}, R(z(t).label), 1)) : o("", !0), P(e.$slots, "default", {}, void 0, !0)], 16, au));
	}
}), [["__scopeId", "data-v-b34883b5"]]), su = [
	"id",
	"aria-describedby",
	"aria-label",
	"aria-disabled",
	"aria-expanded",
	"aria-invalid",
	"aria-readonly",
	"tabindex"
], cu = {
	key: 0,
	class: "mat-select__chips"
}, lu = {
	key: 1,
	class: "mat-select__value"
}, uu = {
	key: 2,
	class: "mat-select__placeholder"
}, du = [
	"disabled",
	"multiple",
	"required"
], fu = ["selected"], pu = [
	"disabled",
	"selected",
	"value"
], mu = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatSelect",
	inheritAttrs: !1
}, {
	__name: "MatSelect",
	props: {
		density: {
			type: String,
			default: "default",
			validator: Ll
		},
		block: {
			type: Boolean,
			default: !1
		},
		modelValue: {
			type: [
				String,
				Number,
				Boolean,
				Array
			],
			default: null,
			validator(e) {
				return e === null || ws(e) || Array.isArray(e) && e.every(ws);
			}
		},
		items: {
			type: Array,
			required: !0
		},
		multiple: {
			type: Boolean,
			default: !1
		},
		chips: {
			type: Boolean,
			default: !1
		},
		itemTitle: {
			type: String,
			default: "title"
		},
		itemValue: {
			type: String,
			default: "value"
		},
		itemSubtitle: {
			type: String,
			default: "subtitle"
		},
		label: {
			type: String,
			default: void 0
		},
		variant: {
			type: String,
			default: "outlined",
			validator: (e) => Fl.includes(e)
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		supportingText: {
			type: String,
			default: void 0
		},
		errorText: {
			type: String,
			default: void 0
		},
		prefixText: {
			type: String,
			default: void 0
		},
		suffixText: {
			type: String,
			default: void 0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		readonly: {
			type: Boolean,
			default: !1
		},
		required: {
			type: Boolean,
			default: !1
		},
		error: {
			type: Boolean,
			default: !1
		},
		placeholder: {
			type: String,
			default: void 0
		},
		selectionIndicator: {
			type: String,
			default: "check",
			validator: (e) => [
				"check",
				"checkbox",
				"none"
			].includes(e)
		}
	},
	emits: {
		"update:modelValue": (e) => e === null || ws(e) || Array.isArray(e) && e.every(ws),
		change: (e) => e === null || ws(e) || Array.isArray(e) && e.every(ws)
	},
	setup(e, { emit: n }) {
		let r = $("select", e), f = n, p = ee(), m = h(Pt, Nt), g = j(!1), b = j(!1), S = j(null), C = te().replace(/[^\w-]/g, "-"), w = i(() => p.id ?? `${C}-select`), T = i(() => ({
			form: p.form,
			name: p.name
		}));
		function E(e, t) {
			if (typeof e == "string") return {
				disabled: !1,
				group: t,
				subtitle: void 0,
				title: e,
				tooltip: void 0,
				value: e
			};
			if (!e || typeof e != "object" || Array.isArray(e) || "items" in e) return null;
			let n = e[r.itemTitle], i = e[r.itemValue], a = e[r.itemSubtitle], o = typeof e.tooltip == "string" ? e.tooltip : void 0;
			return typeof n != "string" || !ws(i) ? null : {
				disabled: e.disabled === !0,
				group: t,
				subtitle: a === void 0 ? void 0 : String(a),
				title: n,
				tooltip: o,
				value: i
			};
		}
		let O = i(() => {
			let e = [], t = [], n = [], i = /* @__PURE__ */ new Set();
			function a(t, r) {
				let a = E(t, r);
				if (a) {
					if (n.some((e) => Object.is(e, a.value)) || i.has(String(a.value))) {
						`${String(a.value)}`;
						return;
					}
					n.push(a.value), i.add(String(a.value)), e.push(a);
				}
			}
			return r.items.forEach((n) => {
				if (n && typeof n == "object" && !Array.isArray(n) && "items" in n) {
					if (typeof n.group != "string" || !Array.isArray(n.items)) return;
					let r = e.length;
					n.items.forEach((e) => a(e, n.group)), e.length > r && t.push({
						label: n.group,
						options: e.slice(r)
					});
					return;
				}
				a(n, void 0);
			}), {
				groups: t,
				options: e,
				ungrouped: e.filter((e) => e.group === void 0)
			};
		}), k = i(() => O.value.options.filter((e) => r.multiple ? Array.isArray(r.modelValue) && r.modelValue.some((t) => Object.is(t, e.value)) : Object.is(r.modelValue, e.value))), A = i(() => k.value.map((e) => e.title).join(",")), M = i(() => k.value.length > 0), F = `${C}-menu`;
		V(() => [r.modelValue, r.multiple], ([e, t]) => {}, { immediate: !0 });
		function I(e) {
			return k.value.some((t) => Object.is(t.value, e));
		}
		function L(e) {
			if (r.disabled || r.readonly) return;
			let t;
			if (r.multiple) {
				let n = Array.isArray(r.modelValue) ? r.modelValue : [];
				t = n.some((t) => Object.is(t, e)) ? n.filter((t) => !Object.is(t, e)) : [...n, e];
			} else t = e, g.value = !1;
			f("update:modelValue", t), f("change", t);
		}
		function B() {
			r.disabled || r.readonly || (g.value = !g.value);
		}
		function H(e) {
			[
				"Enter",
				" ",
				"ArrowDown",
				"ArrowUp"
			].includes(e.key) && (e.preventDefault(), g.value || B());
		}
		function W(e) {
			r.disabled || r.readonly || (r.multiple ? L(e) : (f("update:modelValue", null), f("change", null)), v(() => S.value?.focus()));
		}
		return (e, n) => (D(), s("div", {
			class: y(["mat-select", [{
				"mat-select--use-cursor": z(m).useCursor,
				"mat-select--block": z(r).block
			}, e.$attrs.class]]),
			style: x(e.$attrs.style)
		}, [
			d($l, {
				id: w.value,
				control: "custom",
				"model-value": A.value,
				density: z(r).density,
				label: z(r).label,
				variant: z(r).variant,
				color: z(r).color,
				"supporting-text": z(r).supportingText,
				"error-text": z(r).errorText,
				"prefix-text": z(r).prefixText,
				"suffix-text": z(r).suffixText,
				disabled: z(r).disabled,
				readonly: z(r).readonly,
				required: z(r).required,
				error: z(r).error,
				"custom-focused": b.value || g.value,
				placeholder: z(r).placeholder,
				block: !0
			}, l({
				control: U(({ controlId: i, describedBy: o }) => [c("div", {
					id: i,
					ref_key: "trigger",
					ref: S,
					class: "mat-select__trigger mat-text-input__control",
					role: "combobox",
					"aria-controls": F,
					"aria-describedby": o,
					"aria-label": e.$attrs["aria-label"] ?? z(r).label,
					"aria-disabled": z(r).disabled ? "true" : void 0,
					"aria-expanded": String(g.value),
					"aria-invalid": z(r).error ? "true" : void 0,
					"aria-haspopup": "menu",
					"aria-readonly": z(r).readonly ? "true" : void 0,
					tabindex: z(r).disabled ? -1 : 0,
					onBlur: n[1] ||= (e) => b.value = !1,
					onClick: B,
					onFocus: n[2] ||= (e) => b.value = !0,
					onKeydown: H
				}, [
					z(r).chips && M.value ? (D(), s("span", cu, [(D(!0), s(t, null, N(k.value, (e) => (D(), a(Vc, {
						key: `${typeof e.value}:${String(e.value)}`,
						variant: "input",
						selected: I(e.value),
						disabled: z(r).disabled || z(r).readonly,
						onClick: n[0] ||= G(() => {}, ["stop"]),
						onRemove: (t) => W(e.value)
					}, {
						default: U(() => [u(R(e.title), 1)]),
						_: 2
					}, 1032, [
						"selected",
						"disabled",
						"onRemove"
					]))), 128))])) : M.value ? (D(), s("span", lu, R(A.value), 1)) : (D(), s("span", uu, R(z(r).placeholder), 1)),
					n[4] ||= c("span", { class: "mat-select__spacer" }, null, -1),
					d(wn, {
						as: "span",
						icon: "arrow_drop_down",
						"optical-size": 24,
						size: "24px",
						"aria-hidden": "true"
					})
				], 40, su)]),
				_: 2
			}, [e.$slots.leading ? {
				name: "leading",
				fn: U(() => [P(e.$slots, "leading", {}, void 0, !0)]),
				key: "0"
			} : void 0, e.$slots.trailing ? {
				name: "trailing",
				fn: U(() => [P(e.$slots, "trailing", {}, void 0, !0)]),
				key: "1"
			} : void 0]), 1032, [
				"id",
				"model-value",
				"density",
				"label",
				"variant",
				"color",
				"supporting-text",
				"error-text",
				"prefix-text",
				"suffix-text",
				"disabled",
				"readonly",
				"required",
				"error",
				"custom-focused",
				"placeholder"
			]),
			c("select", _(T.value, {
				class: "mat-select__native",
				disabled: z(r).disabled,
				multiple: z(r).multiple,
				required: z(r).required,
				tabindex: "-1",
				"aria-hidden": "true"
			}), [z(r).multiple ? o("", !0) : (D(), s("option", {
				key: 0,
				value: "",
				selected: !M.value
			}, null, 8, fu)), (D(!0), s(t, null, N(O.value.options, (e) => (D(), s("option", {
				key: `${typeof e.value}:${String(e.value)}`,
				disabled: e.disabled,
				selected: I(e.value),
				value: String(e.value)
			}, R(e.title), 9, pu))), 128))], 16, du),
			d(nu, {
				id: F,
				modelValue: g.value,
				"onUpdate:modelValue": n[3] ||= (e) => g.value = e,
				anchor: w.value,
				"close-on-click": !z(r).multiple
			}, {
				default: U(() => [O.value.groups.length === 0 ? (D(!0), s(t, { key: 0 }, N(O.value.ungrouped, (e) => (D(), a(iu, {
					key: `${typeof e.value}:${String(e.value)}`,
					disabled: e.disabled,
					selected: z(r).selectionIndicator === "check" && I(e.value),
					tooltip: e.tooltip,
					onClick: (t) => L(e.value)
				}, l({
					default: U(() => [u(" " + R(e.title) + " ", 1)]),
					_: 2
				}, [(z(r).selectionIndicator === "check" ? I(e.value) : z(r).selectionIndicator === "checkbox") ? {
					name: "leading",
					fn: U(() => [z(r).selectionIndicator === "check" ? (D(), a(wn, {
						key: 0,
						"aria-hidden": "true",
						as: "span",
						icon: "check",
						"optical-size": 20,
						size: "20px"
					})) : z(r).selectionIndicator === "checkbox" ? (D(), a(Ic, {
						key: 1,
						"aria-hidden": "true",
						inert: "",
						tabindex: "-1",
						"model-value": I(e.value)
					}, null, 8, ["model-value"])) : o("", !0)]),
					key: "0"
				} : void 0, e.subtitle ? {
					name: "supporting",
					fn: U(() => [u(R(e.subtitle), 1)]),
					key: "1"
				} : void 0]), 1032, [
					"disabled",
					"selected",
					"tooltip",
					"onClick"
				]))), 128)) : O.value.ungrouped.length > 0 ? (D(), a(ou, { key: 1 }, {
					default: U(() => [(D(!0), s(t, null, N(O.value.ungrouped, (e) => (D(), a(iu, {
						key: `${typeof e.value}:${String(e.value)}`,
						disabled: e.disabled,
						selected: z(r).selectionIndicator === "check" && I(e.value),
						tooltip: e.tooltip,
						onClick: (t) => L(e.value)
					}, l({
						default: U(() => [u(" " + R(e.title) + " ", 1)]),
						_: 2
					}, [(z(r).selectionIndicator === "check" ? I(e.value) : z(r).selectionIndicator === "checkbox") ? {
						name: "leading",
						fn: U(() => [z(r).selectionIndicator === "check" ? (D(), a(wn, {
							key: 0,
							"aria-hidden": "true",
							as: "span",
							icon: "check",
							"optical-size": 20,
							size: "20px"
						})) : z(r).selectionIndicator === "checkbox" ? (D(), a(Ic, {
							key: 1,
							"aria-hidden": "true",
							inert: "",
							tabindex: "-1",
							"model-value": I(e.value)
						}, null, 8, ["model-value"])) : o("", !0)]),
						key: "0"
					} : void 0, e.subtitle ? {
						name: "supporting",
						fn: U(() => [u(R(e.subtitle), 1)]),
						key: "1"
					} : void 0]), 1032, [
						"disabled",
						"selected",
						"tooltip",
						"onClick"
					]))), 128))]),
					_: 1
				})) : o("", !0), (D(!0), s(t, null, N(O.value.groups, (e) => (D(), a(ou, {
					key: e.label,
					label: e.label
				}, {
					default: U(() => [(D(!0), s(t, null, N(e.options, (e) => (D(), a(iu, {
						key: `${typeof e.value}:${String(e.value)}`,
						disabled: e.disabled,
						selected: z(r).selectionIndicator === "check" && I(e.value),
						tooltip: e.tooltip,
						onClick: (t) => L(e.value)
					}, l({
						default: U(() => [u(" " + R(e.title) + " ", 1)]),
						_: 2
					}, [(z(r).selectionIndicator === "check" ? I(e.value) : z(r).selectionIndicator === "checkbox") ? {
						name: "leading",
						fn: U(() => [z(r).selectionIndicator === "check" ? (D(), a(wn, {
							key: 0,
							"aria-hidden": "true",
							as: "span",
							icon: "check",
							"optical-size": 20,
							size: "20px"
						})) : z(r).selectionIndicator === "checkbox" ? (D(), a(Ic, {
							key: 1,
							"aria-hidden": "true",
							inert: "",
							tabindex: "-1",
							"model-value": I(e.value)
						}, null, 8, ["model-value"])) : o("", !0)]),
						key: "0"
					} : void 0, e.subtitle ? {
						name: "supporting",
						fn: U(() => [u(R(e.subtitle), 1)]),
						key: "1"
					} : void 0]), 1032, [
						"disabled",
						"selected",
						"tooltip",
						"onClick"
					]))), 128))]),
					_: 2
				}, 1032, ["label"]))), 128))]),
				_: 1
			}, 8, [
				"modelValue",
				"anchor",
				"close-on-click"
			])
		], 6));
	}
}), [["__scopeId", "data-v-128c1f22"]]), hu = /*@__PURE__*/ Object.assign({
	name: "MatTextarea",
	inheritAttrs: !1
}, {
	__name: "MatTextarea",
	props: {
		...Rl,
		autoGrow: {
			type: Boolean,
			default: !1
		},
		maxRows: {
			type: Number,
			default: void 0,
			validator(e) {
				return Number.isInteger(e) && e > 0;
			}
		},
		noResize: {
			type: Boolean,
			default: !1
		},
		rows: {
			type: Number,
			default: 4,
			validator(e) {
				return Number.isInteger(e) && e > 0;
			}
		}
	},
	emits: { "update:modelValue": (e) => typeof e == "string" },
	setup(e, { emit: t }) {
		let n = $("textarea", e), r = f();
		function i() {
			return Object.hasOwn(r.vnode.props ?? {}, "rows") ? n.rows : 1;
		}
		let o = t;
		return (e, t) => (D(), a($l, _({
			...e.$attrs,
			...z(n)
		}, {
			control: "textarea",
			"resize-min-rows": i(),
			"onUpdate:modelValue": t[0] ||= (e) => o("update:modelValue", e)
		}), l({ _: 2 }, [e.$slots.leading ? {
			name: "leading",
			fn: U(() => [P(e.$slots, "leading")]),
			key: "0"
		} : void 0, e.$slots.trailing ? {
			name: "trailing",
			fn: U(() => [P(e.$slots, "trailing")]),
			key: "1"
		} : void 0]), 1040, ["resize-min-rows"]));
	}
}), gu = { class: "mat-docked-container__panel" }, _u = ["id"], vu = { class: "mat-docked-container__body" }, yu = {
	key: 1,
	class: "mat-docked-container__actions"
}, bu = 200, xu = 150, Su = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatDockedContainer",
	inheritAttrs: !1
}, {
	__name: "MatDockedContainer",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		anchor: {
			type: [String, Array],
			default: void 0,
			validator(e) {
				return e === void 0 || typeof e == "string" || Array.isArray(e) && e.length === 2 && e.every((e) => Number.isFinite(e));
			}
		},
		offset: {
			type: Array,
			default: () => [0, 0],
			validator(e) {
				return e.length === 2 && e.every((e) => Number.isFinite(e));
			}
		},
		width: {
			type: [Number, String],
			default: void 0,
			validator: (e) => $n(e, {
				property: "inline-size",
				positive: !0
			})
		},
		size: {
			type: String,
			default: void 0,
			validator(e) {
				return e === void 0 || [
					"small",
					"medium",
					"large"
				].includes(e);
			}
		},
		headline: {
			type: String,
			default: void 0
		},
		variant: {
			type: String,
			default: void 0,
			validator(e) {
				return e === void 0 || ["standard", "vibrant"].includes(e);
			}
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		maxLength: {
			type: [Number, String],
			default: void 0,
			validator: (e) => $n(e, {
				property: "max-block-size",
				positive: !0
			})
		},
		scrim: {
			type: Boolean,
			default: !0
		}
	},
	emits: {
		"update:modelValue": (e) => typeof e == "boolean",
		opened: () => !0,
		closed: () => !0
	},
	setup(e, { emit: n }) {
		let r = Object.freeze({
			small: "280px",
			medium: "328px",
			large: "560px"
		}), a = $("dockedContainer", e), l = n, f = ee(), p = B(), m = h(Cr, null), g = j(null), y = j(null), b = j(null), S = L(null), w = i(() => b.value?.root ?? b.value?.$el ?? null), O = te().replace(/[^\w-]/g, "-"), k = i(() => f.id ?? `${O}-docked-container`), A = i(() => `${O}-headline`), M = `--mat-docked-container-anchor-${O}`, N = j("closed"), F = null, I = !1, H = !1, W = !1, ne = xr(), G = Sr({ motion: ne }), K, q, J = null, re = !1, Y = i(() => !!p.activator), X = i(() => !Y.value && ye(a.anchor)), Z = i(() => a.scrim), ie = i(() => !Z.value || !!m), ae = i(() => Z.value ? "manual" : "auto"), ce = i(() => a.modelValue), le = i(() => a.variant ?? "standard"), ue = i(() => a.color), de = i(() => a.headline !== void 0 || !!p.headline), { colorStyle: fe } = bn(ue), pe = i(() => {
			if (a.width !== void 0) {
				let e = tr(a.width, {
					property: "inline-size",
					positive: !0
				});
				if (e !== void 0) return { inlineSize: `min(${e}, calc(var(--mat-docked-container-viewport-width) - (2 * var(--mat-docked-container-viewport-space))))` };
			}
			if (a.size && r[a.size]) return { inlineSize: `min(${r[a.size]}, calc(var(--mat-docked-container-viewport-width) - (2 * var(--mat-docked-container-viewport-space))))` };
		}), me = i(() => {
			if (a.maxLength === void 0) return;
			let e = tr(a.maxLength, {
				property: "max-block-size",
				positive: !0
			});
			if (e === void 0) return;
			let t = `min(${e}, calc(var(--mat-docked-container-viewport-height) - (2 * var(--mat-docked-container-viewport-space))))`;
			return {
				"--mat-docked-container-resolved-max-length": t,
				maxBlockSize: t
			};
		}), he = i(() => {
			let [e, t] = ye(a.offset) ? a.offset : [0, 0], n = {
				"--mat-docked-container-offset-x": `${e}px`,
				"--mat-docked-container-offset-y": `${t}px`,
				positionAnchor: X.value ? "auto" : M
			};
			return X.value && ye(a.anchor) && (n.left = `${a.anchor[0]}px`, n.top = `${a.anchor[1]}px`), n;
		}), ge = i(() => {
			let e = S.value;
			if (e) return {
				"--mat-docked-container-viewport-width": `${e.width}px`,
				"--mat-docked-container-viewport-height": `${e.height}px`
			};
		}), _e = i(() => {
			let e = S.value;
			if (e) return {
				left: `${e.left}px`,
				top: `${e.top}px`,
				width: `${e.width}px`,
				height: `${e.height}px`
			};
		}), ve = i(() => [
			fe.value,
			he.value,
			ge.value,
			pe.value,
			me.value,
			f.style
		]);
		function ye(e) {
			return Array.isArray(e) && e.length === 2 && e.every((e) => Number.isFinite(e));
		}
		function be() {
			if (Y.value) {
				let e = g.value ? [...g.value.children] : [];
				return e.length === 1 && e[0] instanceof HTMLElement && e[0].ownerDocument === document ? e[0] : null;
			}
			return !a.anchor || typeof a.anchor != "string" ? null : document.getElementById(a.anchor);
		}
		function xe() {
			F &&= (se(F, M), null);
		}
		function Se() {
			let e = be();
			return e ? F === e ? e : (xe(), F = e, oe(e, M), e) : null;
		}
		function Ce() {
			ne.cancel();
		}
		function we() {
			!Z.value || !y.value || H || (H = !0, y.value.showPopover?.());
		}
		function Te() {
			H && (H = !1, y.value?.hidePopover?.());
		}
		function Ee() {
			w.value && I && (I = !1, W = !0, w.value.hidePopover?.()), Te(), N.value = "closed", l("closed");
		}
		function De() {
			Te(), N.value = "closed", l("closed");
		}
		function Oe() {
			G.start({
				canStart: () => !!w.value && N.value !== "closing",
				duration: bu,
				getElement: () => w.value,
				isActive: () => N.value === "closing" && !!w.value,
				onFinish: De,
				onStart: () => {
					N.value = "closing";
				}
			});
		}
		function ke({ immediate: e = !1 } = {}) {
			if (!(!w.value || !I)) {
				if (W = !0, e) {
					Ce(), Ee();
					return;
				}
				N.value !== "closing" && G.start({
					canStart: () => !!(w.value && I) && N.value !== "closing",
					duration: bu,
					getElement: () => w.value,
					isActive: () => N.value === "closing" && !!w.value,
					onFinish: Ee,
					onStart: () => {
						N.value = "closing";
					}
				});
			}
		}
		function Ae() {
			if (K = void 0, !w.value || !I) return;
			let e = S.value ?? {
				bottom: window.innerHeight,
				left: 0,
				right: window.innerWidth,
				top: 0,
				width: window.innerWidth,
				height: window.innerHeight
			}, t = w.value.style, n = w.value.getBoundingClientRect(), r = Number.parseFloat(t.getPropertyValue("--mat-docked-container-viewport-shift-x")) || 0, i = Number.parseFloat(t.getPropertyValue("--mat-docked-container-viewport-shift-y")) || 0, a = Number.parseFloat(getComputedStyle(w.value).getPropertyValue("--mat-docked-container-viewport-space")), o = Number.isFinite(a) ? a : 8, s = {
				bottom: n.bottom - i,
				left: n.left - r,
				right: n.right - r,
				top: n.top - i
			}, c = 0, l = 0;
			s.left < e.left + o ? c = e.left + o - s.left : s.right > e.right - o && (c = e.right - o - s.right), s.top < e.top + o ? l = e.top + o - s.top : s.bottom > e.bottom - o && (l = e.bottom - o - s.bottom), t.setProperty("--mat-docked-container-viewport-shift-x", `${c}px`), t.setProperty("--mat-docked-container-viewport-shift-y", `${l}px`);
		}
		function je() {
			if (!m) {
				S.value = null;
				return;
			}
			let e = m.getLayoutRect();
			S.value = e, y.value && Object.assign(y.value.style, {
				height: `${e.height}px`,
				left: `${e.left}px`,
				top: `${e.top}px`,
				width: `${e.width}px`
			});
		}
		function Me() {
			je(), K !== void 0 && cancelAnimationFrame(K), K = requestAnimationFrame(Ae);
		}
		async function Ne() {
			Ce(), W = !1, await v();
			let e = X.value ? null : Se(), t = X.value || !!e;
			if (!w.value || !t) {
				console.warn(Y.value ? "MatDockedContainer: activator Slot 必须只渲染一个当前 document 中的 HTMLElement 根节点" : "MatDockedContainer: modelValue 为 true 时必须通过 anchor 提供元素 id 或视口坐标"), l("update:modelValue", !1);
				return;
			}
			I || (X.value && document.activeElement instanceof HTMLElement && (J = document.activeElement), we(), I = !0, w.value.showPopover?.()), Me(), N.value = "opening", ne.wait(w.value, xu, () => {
				N.value = "open", l("opened");
			});
		}
		function Pe() {
			let e = be() ?? J;
			J = null, v(() => {
				e && typeof e.focus == "function" && e.focus();
			});
		}
		function Fe({ focus: e = !0, immediate: t = !1 } = {}) {
			l("update:modelValue", !1), ke({ immediate: t }), e && Pe();
		}
		function Ie(e) {
			e.preventDefault(), Fe();
		}
		function Le(e) {
			let t = e.target;
			!(t instanceof Node) || w.value?.contains(t) || y.value?.contains(t) || F?.contains(t) || Fe();
		}
		function Re(e) {
			e.key === "Escape" && (e.preventDefault(), Fe());
		}
		function ze(e) {
			if (I = e.newState === "open", I) {
				Me();
				return;
			}
			let t = W;
			W = !1, !(!ce.value || t) && (Oe(), l("update:modelValue", !1), Pe());
		}
		T(() => {
			window.addEventListener("resize", Me), window.addEventListener("scroll", Me, {
				capture: !0,
				passive: !0
			}), ce.value && Be(), typeof ResizeObserver < "u" && w.value && (q = new ResizeObserver(Me), q.observe(w.value)), ce.value && Ne();
		}), E(() => {
			!ce.value || X.value || be() !== F && (xe(), Ne());
		}), C(() => {
			Ce(), K !== void 0 && cancelAnimationFrame(K), q?.disconnect(), window.removeEventListener("resize", Me), window.removeEventListener("scroll", Me, { capture: !0 }), Ve(), ke({ immediate: !0 }), Te(), xe();
		});
		function Be() {
			!ie.value || re || (document.addEventListener("pointerdown", Le, !0), re = !0);
		}
		function Ve() {
			re &&= (document.removeEventListener("pointerdown", Le, !0), !1);
		}
		return V(ce, (e) => {
			e ? (Be(), Ne()) : (Ve(), ke(), Pe());
		}), V(() => a.anchor, async () => {
			xe(), ce.value && await Ne();
		}, { deep: !0 }), V(() => a.offset, async () => {
			ce.value && (await v(), Me());
		}, { deep: !0 }), V(() => a.maxLength, async () => {
			ce.value && (await v(), Me());
		}), V(() => a.scrim, async () => {
			w.value && I && (I = !1, W = !0, w.value.hidePopover?.()), Te(), Ve(), await v(), ce.value && (Be(), await Ne());
		}), m && V(m.publicContext.layout, Me), (e, n) => (D(), s(t, null, [
			Y.value ? (D(), s("span", {
				key: 0,
				ref_key: "activatorHost",
				ref: g,
				class: "mat-docked-container__activator"
			}, [P(e.$slots, "activator", {}, void 0, !0)], 512)) : o("", !0),
			z(a).scrim ? (D(), s("div", {
				key: 1,
				ref_key: "scrimElement",
				ref: y,
				"aria-hidden": "true",
				class: "mat-docked-container__scrim",
				popover: "manual",
				style: x(_e.value),
				onPointerdown: Ie
			}, null, 36)) : o("", !0),
			d(os, _({
				id: k.value,
				ref_key: "surface",
				ref: b
			}, e.$attrs, {
				class: ["mat-docked-container", [`mat-docked-container--${le.value}`, {
					"mat-docked-container--coordinate": X.value,
					"mat-docked-container--closing": N.value === "closing"
				}]],
				style: ve.value,
				popover: ae.value,
				"aria-labelledby": e.$attrs["aria-labelledby"] ?? (de.value ? A.value : void 0),
				role: "region",
				tabindex: "-1",
				onKeydown: Re,
				onToggle: ze
			}), {
				default: U(() => [c("div", gu, [
					de.value ? (D(), s("header", {
						key: 0,
						id: A.value,
						class: "mat-docked-container__headline mat-sys-typescale-title-medium"
					}, [e.$slots.headline ? P(e.$slots, "headline", { key: 0 }, void 0, !0) : z(a).headline === void 0 ? o("", !0) : (D(), s(t, { key: 1 }, [u(R(z(a).headline), 1)], 64))], 8, _u)) : o("", !0),
					c("div", vu, [P(e.$slots, "default", {}, void 0, !0)]),
					e.$slots.actions ? (D(), s("footer", yu, [P(e.$slots, "actions", {}, void 0, !0)])) : o("", !0)
				])]),
				_: 3
			}, 16, [
				"id",
				"class",
				"style",
				"popover",
				"aria-labelledby"
			])
		], 64));
	}
}), [["__scopeId", "data-v-33472a63"]]), Cu = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatSpacer",
	inheritAttrs: !1
}, {
	__name: "MatSpacer",
	setup(e) {
		return (e, t) => (D(), s("span", _(e.$attrs, {
			class: "mat-spacer",
			"aria-hidden": "true"
		}), null, 16));
	}
}), [["__scopeId", "data-v-cf9d6504"]]), wu = { class: "mat-dialog__header" }, Tu = {
	key: 1,
	class: "mat-dialog__actions"
}, Eu = { class: "mat-dialog__content-body" }, Du = {
	key: 0,
	class: "mat-dialog__icon"
}, Ou = { class: "mat-dialog__content-body" }, ku = {
	key: 3,
	class: "mat-dialog__actions"
}, Au = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatDialog",
	inheritAttrs: !1
}, {
	__name: "MatDialog",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		fullScreen: {
			type: Boolean,
			default: !1
		},
		width: {
			type: [Number, String],
			default: void 0,
			validator: (e) => $n(e, {
				property: "inline-size",
				positive: !0
			})
		},
		attach: {
			type: [String, Object],
			default: "body"
		},
		scrim: {
			type: Boolean,
			default: !0
		},
		closeOnBack: {
			type: Boolean,
			default: !1
		},
		title: {
			type: String,
			default: void 0
		},
		content: {
			type: String,
			default: void 0
		},
		icon: {
			type: String,
			default: void 0
		},
		closeLabel: {
			type: String,
			default: "关闭"
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		}
	},
	emits: {
		"update:modelValue": (e) => typeof e == "boolean",
		opened: () => !0,
		closed: () => !0
	},
	setup(e, { emit: r }) {
		let l = $("dialog", e), p = r, m = ee(), g = B(), y = f(), b = h(Cr, null), S = Object.prototype.hasOwnProperty.call(y?.vnode.props ?? {}, "attach"), w = j(null), E = j(null), O = j(null), k = j(!1), A = j("closed"), M = j(null), N = L(null), F = `${te().replace(/[^\w-]/g, "-")}-title`, I = i(() => E.value?.root ?? E.value?.$el ?? null), W = i(() => !!N.value), ne = i(() => l.title !== void 0 || !!g.title), G = i(() => l.content !== void 0 || !!g.default), K = i(() => !l.fullScreen && (l.icon !== void 0 || !!g.icon)), q = i(() => !!g.activator), J = i(() => Ri.value.at(-1) === I.value), { colorStyle: re } = bn(i(() => l.color)), Y = i(() => {
			if (l.fullScreen || l.width === void 0) return;
			let e = tr(l.width, {
				property: "inline-size",
				positive: !0
			});
			if (e !== void 0) return {
				inlineSize: `min(${e}, calc(100dvi - 48px))`,
				maxInlineSize: "calc(100dvi - 48px)"
			};
		}), X = i(() => [m.style]), Z = i(() => [re.value, Y.value]), ie = !1, ae = xr(), oe = Sr({ motion: ae }), se = null, ce = !1;
		ra(I, i(() => k.value && J.value));
		function le() {
			let e = w.value ? [...w.value.children] : [];
			return e.length === 1 && e[0] instanceof HTMLElement && e[0].ownerDocument === document ? e[0] : null;
		}
		function ue() {
			ae.cancel();
		}
		function de() {
			return [I.value, O.value];
		}
		function fe(e, t) {
			ae.wait(de(), e, t);
		}
		function pe() {
			if (typeof l.attach == "string") try {
				return document.querySelector(l.attach);
			} catch {
				return null;
			}
			return l.attach instanceof HTMLElement && l.attach.ownerDocument === document ? l.attach : null;
		}
		function me(e) {
			if (b && !S) return {
				context: b,
				target: b.modalLayer.value
			};
			if (S) {
				let t = e ? Dr(e) : null;
				if (t) return {
					context: t,
					target: t.modalLayer.value
				};
			}
			return null;
		}
		function he(e) {
			return {
				inertElement: e.contentElement.value,
				scrollElement: e.documentMode.value ? null : e.contentElement.value
			};
		}
		function ge() {
			p("update:modelValue", !1);
		}
		function _e() {
			ne.value || m["aria-label"] || m["aria-labelledby"] || console.warn("MatDialog: 必须通过 title、title Slot、aria-label 或 aria-labelledby 提供可访问名称");
		}
		function ve() {
			console.warn("MatDialog: activator Slot 必须只渲染一个当前 document 中的 HTMLElement 根节点");
		}
		function ye() {
			let e = I.value;
			e && (e.querySelector([
				"[autofocus]",
				"button:not([disabled])",
				"input:not([disabled])",
				"textarea:not([disabled])",
				"select:not([disabled])",
				"a[href]",
				"[tabindex]:not([tabindex=\"-1\"])"
			].join(",")) ?? e).focus({ preventScroll: !0 });
		}
		async function be() {
			if (ue(), k.value && I.value?.open) {
				A.value = "opening", fe(400, () => {
					A.value = "open", p("opened");
				});
				return;
			}
			let e = q.value ? le() : null;
			if (q.value && !e) {
				ve(), ge();
				return;
			}
			let t = pe(), n = me(t), r = n ? n.target : t;
			if (!r) {
				console.warn("MatDialog: attach 必须指向当前 document 中存在的 HTMLElement"), ge();
				return;
			}
			se = e ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null), N.value = n, M.value = r, k.value = !0, A.value = "opening", _e(), await v(), !(!l.modelValue || !I.value) && (I.value.open || I.value.show(), ea(I.value, n ? he(n.context) : void 0), ye(), fe(400, () => {
				A.value = "open", p("opened");
			}));
		}
		function xe() {
			let e = I.value;
			e?.open && e.close(), e && ta(e), N.value = null, k.value = !1, A.value = "closed", v(() => {
				se?.isConnected && se.focus({ preventScroll: !0 }), se = null, p("closed");
			});
		}
		function Se() {
			!k.value || A.value === "closing" || oe.start({
				canStart: () => k.value && A.value !== "closing",
				duration: 200,
				getElement: de,
				isActive: () => ie && !l.modelValue && A.value === "closing" && k.value && !!I.value,
				onFinish: xe,
				onStart: () => {
					A.value = "closing";
				}
			});
		}
		function Ce(e) {
			e.preventDefault(), l.closeOnBack && ge();
		}
		function we(e) {
			e.key !== "Escape" || !l.closeOnBack || (e.preventDefault(), ge());
		}
		function Te(e) {
			ce = e.target === I.value;
		}
		function Ee(e) {
			!l.closeOnBack || !ce || e.target !== I.value || ge();
		}
		return T(() => {
			ie = !0, l.modelValue && be();
		}), C(() => {
			ie = !1, ue(), I.value && (ta(I.value), I.value.open && I.value.close());
		}), V(() => l.modelValue, (e) => {
			ie && (e ? be() : Se());
		}), V(() => l.attach, () => {
			l.modelValue && k.value && console.warn("MatDialog: 打开期间修改 attach 将在下次打开时生效");
		}), H(() => {
			l.closeLabel.trim().length === 0 && console.warn("MatDialog: closeLabel 必须是非空字符串");
		}), (e, r) => (D(), s(t, null, [q.value ? (D(), s("span", {
			key: 0,
			ref_key: "activatorHost",
			ref: w,
			class: "mat-dialog__activator"
		}, [P(e.$slots, "activator", {}, void 0, !0)], 512)) : o("", !0), k.value ? (D(), a(n, {
			key: 1,
			to: M.value
		}, [d(os, _({
			ref_key: "surface",
			ref: E
		}, e.$attrs, {
			as: "dialog",
			class: ["mat-dialog", [`mat-dialog--${A.value}`, {
				"mat-dialog--app-root": W.value,
				"mat-dialog--full-screen": z(l).fullScreen,
				"mat-dialog--with-icon": K.value,
				"mat-dialog--top": J.value,
				"mat-dialog--transparent-scrim": !z(l).scrim
			}]],
			style: X.value,
			"aria-labelledby": e.$attrs["aria-labelledby"] ?? (ne.value ? F : void 0),
			"aria-modal": "true",
			tabindex: "-1",
			onCancel: Ce,
			onClick: Ee,
			onKeydown: we,
			onPointerdown: Te
		}), {
			default: U(() => [c("div", {
				ref_key: "panelElement",
				ref: O,
				class: "mat-dialog__panel",
				style: x(Z.value)
			}, [z(l).fullScreen ? (D(), s(t, { key: 0 }, [c("header", wu, [
				d(Si, {
					class: "mat-dialog__close",
					icon: "close",
					label: z(l).closeLabel,
					size: "small",
					variant: "standard",
					onClick: ge
				}, null, 8, ["label"]),
				ne.value ? (D(), s("h2", {
					key: 0,
					id: F,
					class: "mat-dialog__title mat-sys-typescale-title-large"
				}, [z(l).title === void 0 ? P(e.$slots, "title", { key: 1 }, void 0, !0) : (D(), s(t, { key: 0 }, [u(R(z(l).title), 1)], 64))])) : o("", !0),
				d(Cu),
				e.$slots.actions ? (D(), s("div", Tu, [P(e.$slots, "actions", {}, void 0, !0)])) : o("", !0)
			]), G.value ? (D(), a(Hc, {
				key: 0,
				class: "mat-dialog__content mat-sys-typescale-body-medium",
				orientation: "vertical",
				"no-scroll-padding": "",
				"bar-width": "thin"
			}, {
				default: U(() => [c("div", Eu, [z(l).content === void 0 ? P(e.$slots, "default", { key: 1 }, void 0, !0) : (D(), s(t, { key: 0 }, [u(R(z(l).content), 1)], 64))])]),
				_: 3
			})) : o("", !0)], 64)) : (D(), s(t, { key: 1 }, [
				K.value ? (D(), s("div", Du, [d(wn, {
					"optical-size": 24,
					size: "24px",
					"aria-hidden": "true"
				}, {
					default: U(() => [z(l).icon === void 0 ? P(e.$slots, "icon", { key: 1 }, void 0, !0) : (D(), s(t, { key: 0 }, [u(R(z(l).icon), 1)], 64))]),
					_: 3
				})])) : o("", !0),
				ne.value ? (D(), s("h2", {
					key: 1,
					id: F,
					class: "mat-dialog__title mat-sys-typescale-headline-small"
				}, [z(l).title === void 0 ? P(e.$slots, "title", { key: 1 }, void 0, !0) : (D(), s(t, { key: 0 }, [u(R(z(l).title), 1)], 64))])) : o("", !0),
				G.value ? (D(), a(Hc, {
					key: 2,
					class: "mat-dialog__content mat-sys-typescale-body-medium",
					orientation: "vertical",
					"no-scroll-padding": "",
					"bar-width": "thin"
				}, {
					default: U(() => [c("div", Ou, [z(l).content === void 0 ? P(e.$slots, "default", { key: 1 }, void 0, !0) : (D(), s(t, { key: 0 }, [u(R(z(l).content), 1)], 64))])]),
					_: 3
				})) : o("", !0),
				e.$slots.actions ? (D(), s("div", ku, [P(e.$slots, "actions", {}, void 0, !0)])) : o("", !0)
			], 64))], 4)]),
			_: 3
		}, 16, [
			"class",
			"style",
			"aria-labelledby"
		])], 8, ["to"])) : o("", !0)], 64));
	}
}), [["__scopeId", "data-v-61210edb"]]), ju = .25, Mu = [
	"min",
	"normal",
	"max"
], Nu = [
	"min",
	"normal",
	"max"
];
function Pu({ availableExtent: e, contentExtent: t }) {
	let n = Math.max(0, e), r = Math.max(0, t), i = Math.max(64, Math.min(r, n / 2));
	return {
		max: Math.max(i, Math.min(r, n)),
		min: 64,
		normal: i
	};
}
function Fu(e, t) {
	let n = Pu(e), r = [
		{
			size: 0,
			value: null
		},
		{
			size: n.min,
			value: "min"
		},
		{
			size: n.normal,
			value: "normal"
		},
		{
			size: n.max,
			value: "max"
		}
	];
	Mu.includes(e.currentValue) || r.push({
		size: Math.max(0, e.currentExtent),
		value: e.currentValue
	}), r.sort((e, t) => e.size - t.size);
	let i = r.findIndex((e, n) => n > 0 && t < (r[n - 1].size + e.size) / 2), a = i === -1 ? r.at(-1) : r[i - 1];
	return {
		close: a.value === null,
		size: a.size,
		value: a.value
	};
}
function Iu({ availableExtent: e, extent: t, overshootLimit: n = 0 }) {
	let r = Math.max(0, e), i = Math.max(0, t);
	return i > r ? {
		offset: 0,
		size: r + Math.min((i - r) * ju, Math.max(0, n))
	} : {
		offset: Math.max(0, 64 - i),
		size: Math.min(r, Math.max(64, i))
	};
}
function Lu({ deltaY: e, isCollapsed: t, scrollTop: n }) {
	return e < -8 ? t ? "expand" : "scroll" : e > 8 ? n <= 0 ? "collapse" : "scroll" : null;
}
function Ru({ delta: e, distance: t, pointerType: n, velocity: r }) {
	return n === "mouse" || t < 48 || r < .5 ? null : e > 0 ? "close" : e < 0 ? "expand" : null;
}
function zu(e, t) {
	let n = Nu.indexOf(e);
	return n === -1 ? t < 0 ? "max" : null : Nu[n + t] ?? null;
}
//#endregion
//#region src/components/MatSheetBase.vue
var Bu = ["aria-label"], Vu = {
	key: 1,
	class: "mat-sheet__header"
}, Hu = {
	key: 1,
	class: "mat-sheet__header-actions"
}, Uu = { class: "mat-sheet__content-body" }, Wu = {
	key: 3,
	class: "mat-sheet__footer"
}, Gu = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatSheetBase",
	inheritAttrs: !1
}, {
	__name: "MatSheetBase",
	props: {
		attach: {
			type: [String, Object],
			default: "body"
		},
		breakpoint: {
			type: Number,
			default: 840
		},
		closeLabel: {
			type: String,
			default: "关闭"
		},
		closeOnBack: {
			type: Boolean,
			default: !0
		},
		collapseDragHandleLabel: {
			type: String,
			default: "折叠底部面板"
		},
		closable: {
			type: Boolean,
			default: !1
		},
		componentName: {
			type: String,
			required: !0
		},
		containerColor: {
			type: Boolean,
			default: !1
		},
		content: {
			type: String,
			default: void 0
		},
		direction: {
			type: String,
			required: !0
		},
		dragHandle: {
			type: Boolean,
			default: !1
		},
		dragHandleLabel: {
			type: String,
			default: "展开底部面板"
		},
		draggable: {
			type: Boolean,
			default: !0
		},
		expanded: {
			type: [
				Boolean,
				String,
				Number
			],
			default: !1
		},
		expandedDragHandleLabel: {
			type: String,
			default: "关闭底部面板"
		},
		modelValue: {
			type: Boolean,
			default: !1
		},
		rounded: {
			type: Boolean,
			default: !0
		},
		position: {
			type: String,
			default: "end"
		},
		scrim: {
			type: Boolean,
			default: !0
		},
		shadow: {
			type: Boolean,
			default: !0
		},
		title: {
			type: String,
			default: void 0
		},
		variant: {
			type: String,
			default: "auto"
		},
		width: {
			type: [Number, String],
			default: void 0
		}
	},
	emits: {
		closed: () => !0,
		opened: () => !0,
		"update:expanded": (e) => e === "min" || e === "normal" || e === "max",
		"update:modelValue": (e) => typeof e == "boolean"
	},
	setup(e, { emit: r }) {
		let l = e, p = r, m = ee(), g = B(), b = f(), S = h(Cr, null), w = Object.prototype.hasOwnProperty.call(b?.vnode.props ?? {}, "attach"), O = j(null), k = j(null), A = j(null), M = j(null), N = j(!1), F = j("closed"), I = j(null), z = L(null), H = j(typeof window > "u" ? 0 : window.innerWidth), W = 0, ne = j(!1), K = j(0), q = `${te().replace(/[^\w-]/g, "-")}-title`, J = i(() => k.value?.root ?? k.value?.$el ?? null), re = i(() => !!z.value), Y = i(() => Z.value ? A.value : J.value), X = i(() => l.variant === "auto" ? H.value < sr(l.breakpoint, {
			positive: !0,
			fallback: 840
		}) ? "modal" : "standard" : l.variant), Z = i(() => X.value === "modal"), ie = i(() => Z.value && Ri.value.at(-1) === J.value), ae = i(() => !!g.activator), oe = i(() => l.title !== void 0 || !!g.title), se = i(() => l.content !== void 0 || !!g.default), ce = i(() => l.closable);
		function le(e) {
			return e === "full" || e === !0 ? "full" : e === "min" || e === "max" ? e : e === "normal" || e === !1 || e === void 0 ? "normal" : er(e, { allowNegative: !0 }) ? e : "normal";
		}
		let ue = j(le(l.expanded));
		V(() => l.expanded, (e) => {
			ue.value = le(e);
		});
		function de(e) {
			ue.value = e, p("update:expanded", e);
		}
		let fe = i(() => l.direction === "bottom" ? ue.value : l.expanded), pe = i(() => l.direction !== "bottom" || fe.value === "min" || fe.value === "normal"), me = i(() => l.direction === "bottom" && !pe.value), he = i(() => l.direction === "bottom" ? fe.value === "normal" || fe.value === "max" ? K.value > 0 : !0 : !1), ge = i(() => {
			if (!he.value || fe.value === "full") return;
			if (fe.value === "min") return "var(--mat-sheet-min-block-size)";
			if (fe.value === "normal" || fe.value === "max") {
				let e = fe.value === "normal" ? "calc(var(--mat-sheet-full-block-size) / 2)" : "var(--mat-sheet-full-block-size)";
				return `max(64px, min(${K.value}px, ${e}))`;
			}
			let e = tr(fe.value, {
				allowNegative: !0,
				property: "block-size"
			});
			if (e) return /^(auto|contain|fit-content(?:\(.+\))?|inherit|initial|max-content|min-content|revert(?:-layer)?|stretch|unset)$/i.test(e) ? e : `max(64px, ${e})`;
		}), _e = i(() => l.direction === "bottom" && fe.value === "normal" ? "calc(var(--mat-sheet-full-block-size) / 2)" : void 0), ve = i(() => [
			`mat-sheet__panel--${l.direction}`,
			`mat-sheet__panel--position-${l.position}`,
			{
				"mat-sheet__panel--sized": he.value,
				"mat-sheet__panel--dragging": ne.value
			}
		]), ye = i(() => pe.value ? l.dragHandleLabel : Z.value ? l.expandedDragHandleLabel : l.collapseDragHandleLabel), be = i(() => oe.value || ce.value || !!g.header || !!g.actions), xe = i(() => Z.value ? "dialog" : "aside"), Se = i(() => {
			if (l.width !== void 0) return tr(l.width, {
				property: "inline-size",
				positive: !0
			});
		}), Ce = i(() => {
			if (Se.value) return { "--mat-sheet-preferred-width": Se.value };
		}), we = i(() => {
			let e = {};
			return ge.value && (e["--mat-sheet-expanded-block-size"] = ge.value), _e.value && (e["--mat-sheet-max-block-size"] = _e.value), Object.keys(e).length > 0 ? e : void 0;
		}), Te = i(() => [
			m.style,
			Ce.value,
			we.value
		]), Ee = i(() => [Ce.value, we.value]), De = !1, Oe = xr(), ke = Sr({ motion: Oe }), Ae = null, je = !1, Me = null, Ne = 0, Pe = 0, Fe = 0, Ie = 0, Le = 0, Re = 0, ze = null, Be = 0, Ve = 0, He = !1, Ue = 0, We = null, Ge = !1, Ke = null, qe = [];
		ra(J, i(() => Z.value && N.value && ie.value));
		function Je() {
			Oe.cancel();
		}
		function Ye() {
			return [J.value, A.value];
		}
		function Xe(e, t) {
			Oe.wait(Ye(), e, t);
		}
		function Ze() {
			let e = O.value ? [...O.value.children] : [];
			return e.length === 1 && e[0] instanceof HTMLElement && e[0].ownerDocument === document ? e[0] : null;
		}
		function Qe() {
			if (typeof l.attach == "string") try {
				return document.querySelector(l.attach);
			} catch {
				return null;
			}
			return l.attach instanceof HTMLElement && l.attach.ownerDocument === document ? l.attach : null;
		}
		function $e(e) {
			if (S && !w) return {
				context: S,
				target: S.modalLayer.value
			};
			if (w) {
				let t = e ? Dr(e) : null;
				if (t) return {
					context: t,
					target: t.modalLayer.value
				};
			}
			return null;
		}
		function et(e) {
			return {
				inertElement: e.contentElement.value,
				scrollElement: e.documentMode.value ? null : e.contentElement.value
			};
		}
		function tt() {
			return window.innerWidth >= 641 ? 56 : 72;
		}
		function nt() {
			let e = Z.value ? J.value?.getBoundingClientRect().height ?? 0 : window.innerHeight;
			return Math.max(0, e - tt());
		}
		function rt() {
			let e = Y.value;
			return e ? [
				".mat-sheet__drag-handle-target",
				".mat-sheet__content-body",
				".mat-sheet__footer"
			].reduce((t, n) => t + (e.querySelector(n)?.getBoundingClientRect().height ?? 0), 0) : 0;
		}
		function it() {
			let e = rt();
			return e > 0 ? e : Y.value?.getBoundingClientRect().height ?? 0;
		}
		function at() {
			if (l.direction !== "bottom") return;
			let e = rt();
			e !== K.value && (K.value = e);
		}
		function ot() {
			let e = l.direction === "bottom" && typeof ResizeObserver == "function" ? Y.value : null, t = e ? [
				".mat-sheet__drag-handle-target",
				".mat-sheet__content-body",
				".mat-sheet__footer"
			].map((t) => e.querySelector(t)).filter(Boolean) : [];
			t.length === qe.length && t.every((e, t) => e === qe[t]) || (qe = t, Ke?.disconnect(), Ke = null, t.length !== 0 && (Ke = new ResizeObserver(at), t.forEach((e) => Ke.observe(e))));
		}
		function st() {
			l.direction === "bottom" && (at(), ot());
		}
		function ct() {
			Ke?.disconnect(), Ke = null, qe = [];
		}
		function lt() {
			return M.value?.getScroller?.() ?? null;
		}
		function ut(e) {
			return e instanceof Element && e.closest("button, a, input, textarea, select, [contenteditable=\"true\"]");
		}
		function dt(e) {
			l.direction !== "bottom" || !l.draggable || me.value || e.deltaY <= 0 || (e.preventDefault(), de("max"));
		}
		function ft(e) {
			l.direction !== "bottom" || !l.draggable || Me !== null || e.button !== 0 || e.pointerType === "mouse" || We || !N.value || F.value === "closing" || ut(e.target) || (We = {
				action: null,
				pointerId: e.pointerId,
				startedAt: performance.now(),
				startScrollTop: lt()?.scrollTop ?? 0,
				startY: e.clientY
			}, window.addEventListener("pointermove", _t), window.addEventListener("pointerup", vt), window.addEventListener("pointercancel", yt), window.addEventListener("touchmove", mt, { passive: !1 }));
		}
		function pt() {
			window.removeEventListener("pointermove", _t), window.removeEventListener("pointerup", vt), window.removeEventListener("pointercancel", yt), window.removeEventListener("touchmove", mt);
		}
		function mt(e) {
			(We?.action === "collapse" || We?.action === "expand") && e.preventDefault();
		}
		function ht() {
			let e = We !== null;
			We = null, pt(), e && Kt();
		}
		function gt(e) {
			Me = We.pointerId, Ne = We.startY, Be = We.startedAt, Ve = 0, ze = e.pointerType ?? null, Pe = Y.value?.getBoundingClientRect().height ?? 0, Fe = Pe, Ie = it(), Le = nt(), Re = 0, Ue = We.startScrollTop, He = We.action === "expand", xt(0, Pe), ne.value = !0;
		}
		function _t(e) {
			if (!(!We || e.pointerId !== We.pointerId)) {
				if (!We.action) {
					let t = e.clientY - We.startY;
					if (Math.abs(t) < 8 || (We.action = Lu({
						deltaY: t,
						isCollapsed: pe.value,
						scrollTop: We.startScrollTop
					}), We.action !== "collapse" && We.action !== "expand")) return;
					gt(e);
				}
				Bt(e);
			}
		}
		function vt(e) {
			if (!We || e.pointerId !== We.pointerId) return;
			let t = We.action === "collapse" || We.action === "expand";
			pt(), We = null, t && Gt(e);
		}
		function yt(e) {
			!We || e.pointerId !== We.pointerId || (pt(), We = null, Kt());
		}
		function bt() {
			p("update:modelValue", !1);
		}
		function xt(e, t) {
			if (W = e, J.value?.style.setProperty("--mat-sheet-drag-offset", `${e}px`), t === null) {
				J.value?.style.removeProperty("--mat-sheet-drag-size");
				return;
			}
			J.value?.style.setProperty("--mat-sheet-drag-size", `${t}px`);
		}
		function St() {
			xt(0, null);
		}
		function Ct(e) {
			if (e.key === "ArrowUp" || e.key === "ArrowDown") {
				e.preventDefault();
				let t = zu(fe.value, e.key === "ArrowUp" ? 1 : -1);
				t && de(t);
				return;
			}
			if (!(e.key !== "Enter" && e.key !== " ")) {
				if (e.preventDefault(), pe.value) {
					de("max");
					return;
				}
				if (Z.value) {
					bt();
					return;
				}
				de("normal");
			}
		}
		function wt() {
			console.warn(`${l.componentName}: activator Slot 必须只渲染一个当前 document 中的 HTMLElement 根节点`);
		}
		function Tt() {
			if (!Z.value || m["aria-label"] || m["aria-labelledby"] || l.direction === "side" && oe.value) return;
			let e = l.direction === "bottom" ? "必须通过 aria-label 或 aria-labelledby 提供可访问名称" : "必须通过 title、title Slot、aria-label 或 aria-labelledby 提供可访问名称";
			console.warn(`${l.componentName}: ${e}`);
		}
		function Et() {
			console.warn(`${l.componentName}: attach 必须指向当前 document 中存在的 HTMLElement`);
		}
		function Dt() {
			let e = J.value;
			e && (e.querySelector([
				"[autofocus]",
				"button:not([disabled]):not([data-sheet-drag-handle])",
				"input:not([disabled])",
				"textarea:not([disabled])",
				"select:not([disabled])",
				"a[href]",
				"[tabindex]:not([tabindex=\"-1\"])"
			].join(",")) ?? e).focus({ preventScroll: !0 });
		}
		function Ot() {
			let e = J.value;
			!e || !l.modelValue || !Z.value || !ie.value || document.activeElement === e && Dt();
		}
		function kt({ deferInitialFocus: e = !1 } = {}) {
			let t = J.value;
			if (t instanceof HTMLDialogElement) {
				if (t.open || t.show(), re.value) {
					let e = z.value;
					if (!e) return;
					ea(t, et(e.context));
				} else ea(t);
				e ? t.focus({ preventScroll: !0 }) : Dt();
			}
		}
		async function At() {
			if (Je(), Vt(), St(), N.value) {
				F.value = "opening", await v(), st(), Xe(400, () => {
					F.value = "open", p("opened");
				});
				return;
			}
			let e = ae.value ? Ze() : null;
			if (ae.value && !e) {
				wt(), bt();
				return;
			}
			if (Z.value) {
				let t = Qe(), n = $e(t), r = n ? n.target : t;
				if (!r) {
					Et(), bt();
					return;
				}
				z.value = n, I.value = r, Ae = e ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
			} else z.value = null;
			je = Z.value, N.value = !0, F.value = "opening", Tt(), await v(), !(!l.modelValue || !J.value) && (Z.value && kt({ deferInitialFocus: !0 }), st(), Xe(400, () => {
				F.value = "open", Ot(), p("opened");
			}));
		}
		function jt() {
			je && Ae?.isConnected && Ae.focus({ preventScroll: !0 }), Ae = null, je = !1;
		}
		function Mt() {
			let e = J.value;
			e instanceof HTMLDialogElement && (e.open && e.close(), ta(e)), z.value = null, N.value = !1, F.value = "closed", ht(), Vt(), ct(), St(), v(() => {
				jt(), p("closed");
			});
		}
		function Nt() {
			N.value && F.value !== "closing" && ke.start({
				canStart: () => N.value && F.value !== "closing",
				duration: 200,
				getElement: Ye,
				isActive: () => De && !l.modelValue && F.value === "closing" && N.value && !!J.value,
				onFinish: Mt,
				onStart: () => {
					F.value = "closing";
				}
			});
		}
		function Pt(e) {
			e.preventDefault(), l.closeOnBack && bt();
		}
		function Ft(e) {
			e.key !== "Escape" || !l.closeOnBack || (e.preventDefault(), bt());
		}
		function Q(e) {
			Ge = Z.value && e.target === J.value, Z.value || Jt(e);
		}
		function It(e) {
			!Z.value || !l.closeOnBack || !Ge || e.target !== J.value || bt();
		}
		function Lt(e) {
			if (!He) return;
			let t = lt();
			if (!t || e <= Le) return;
			let n = Math.max(0, t.scrollHeight - t.clientHeight);
			t.scrollTop = Math.min(n, Math.max(0, Ue + (e - Le)));
		}
		function Rt(e) {
			if (e.pointerId === Me) {
				if (l.direction === "bottom") {
					Ve = e.clientY - Ne;
					let t = Fe - Ve, n = Iu({
						availableExtent: Le,
						extent: t,
						overshootLimit: Re
					});
					xt(n.offset, n.size), Lt(t);
					return;
				}
				xt(l.position === "start" ? Math.max(0, Ne - e.clientX) : Math.max(0, e.clientX - Ne), null);
			}
		}
		let zt = oa(Rt);
		function Bt(e) {
			e.pointerId === Me && zt.schedule(e);
		}
		function Vt({ keepDragging: e = !1 } = {}) {
			Me = null, ne.value = e, window.removeEventListener("pointermove", Bt), window.removeEventListener("pointerup", Gt), window.removeEventListener("pointercancel", Kt);
		}
		function Ht() {
			bt(), v(() => {
				l.modelValue && (Vt(), St());
			});
		}
		function Ut({ distance: e, velocity: t }) {
			let n = Fu({
				availableExtent: Le,
				contentExtent: Ie,
				currentExtent: Fe,
				currentValue: fe.value
			}, Fe - Ve), r = Ru({
				delta: Ve,
				distance: e,
				pointerType: ze,
				velocity: t
			});
			if (n.close || r === "close") {
				Vt({ keepDragging: !0 }), Ht();
				return;
			}
			if (r === "expand" && pe.value) {
				Vt(), St(), de("max");
				return;
			}
			let i = n.value === fe.value || n.size === Fe;
			Vt(), St(), i || de(n.value);
		}
		function Wt({ distance: e, threshold: t, velocity: n }) {
			let r = e >= t || e >= 20 && n >= .35;
			if (Vt(), r) {
				bt();
				return;
			}
			St();
		}
		function Gt(e) {
			if (e.pointerId !== Me) return;
			zt.flush();
			let t = Math.max(1, performance.now() - Be), n = l.direction === "bottom" ? Math.abs(Ve) : W, r = n / t;
			if (l.direction === "bottom") {
				Ut({
					distance: n,
					velocity: r
				});
				return;
			}
			Wt({
				distance: n,
				threshold: Math.min(120, Math.max(48, Pe * .15)),
				velocity: r
			});
		}
		function Kt() {
			zt.cancel(), Vt(), St();
		}
		function qt(e) {
			!l.draggable || e.button !== 0 || Me !== null || We || (zt.cancel(), Me = e.pointerId, Ne = l.direction === "bottom" ? e.clientY : e.clientX, Pe = l.direction === "bottom" ? Y.value?.getBoundingClientRect().height ?? 0 : Y.value?.getBoundingClientRect().width ?? 0, ze = e.pointerType ?? null, Be = performance.now(), Ve = 0, He = !1, l.direction === "bottom" ? (Fe = Pe, Ie = it(), Le = nt(), Re = tt(), xt(0, Pe)) : xt(0, null), ne.value = !0, window.addEventListener("pointermove", Bt), window.addEventListener("pointerup", Gt), window.addEventListener("pointercancel", Kt));
		}
		function Jt(e) {
			l.direction !== "side" || e.pointerType !== "touch" || e.target instanceof Element && e.target.closest("button, a, input, textarea, select, [contenteditable=\"true\"]") || qt(e);
		}
		function Yt(e) {
			Z.value && Jt(e);
		}
		function Xt(e) {
			Yt(e), ft(e);
		}
		function Zt() {
			H.value = window.innerWidth, st();
		}
		async function Qt(e, t) {
			if (!N.value || !l.modelValue || e === t) return;
			Je();
			let n = J.value;
			if (t === "modal" && n instanceof HTMLDialogElement && (n.open && n.close(), ta(n), jt(), z.value = null), e === "modal") {
				let e = Qe(), t = $e(e), n = t ? t.target : e;
				if (!n) {
					Et(), bt();
					return;
				}
				z.value = t, I.value = n, Ae = document.activeElement instanceof HTMLElement ? document.activeElement : null, je = !0, Tt();
			}
			F.value = "open", await v(), e === "modal" && l.modelValue && kt(), st();
		}
		return T(() => {
			De = !0, Zt(), window.addEventListener("resize", Zt), l.modelValue && At();
		}), E(st), C(() => {
			zt.cancel(), De = !1, Je(), ht(), Vt(), ct(), window.removeEventListener("resize", Zt);
			let e = J.value;
			e instanceof HTMLDialogElement && (ta(e), e.open && e.close());
		}), V(() => l.modelValue, (e) => {
			De && (e ? At() : Nt());
		}), V(X, Qt), V(() => l.attach, () => {
			l.modelValue && N.value && Z.value && console.warn(`${l.componentName}: 打开期间修改 attach 将在下次打开时生效`);
		}), V(() => l.closeLabel, (e) => {
			e.trim().length === 0 && console.warn(`${l.componentName}: closeLabel 必须是非空字符串`);
		}, { immediate: !0 }), (r, i) => (D(), s(t, null, [ae.value ? (D(), s("span", {
			key: 0,
			ref_key: "activatorHost",
			ref: O,
			class: "mat-sheet__activator"
		}, [P(r.$slots, "activator", {}, void 0, !0)], 512)) : o("", !0), N.value ? (D(), a(n, {
			key: 1,
			to: I.value ?? "body",
			disabled: !Z.value
		}, [d(os, _({
			ref_key: "surface",
			ref: k
		}, r.$attrs, {
			as: xe.value,
			class: ["mat-sheet", [
				`mat-sheet--${e.direction}`,
				`mat-sheet--${X.value}`,
				`mat-sheet--${F.value}`,
				`mat-sheet--position-${e.position}`,
				{
					"mat-sheet--app-root": re.value,
					"mat-sheet--dragging": ne.value,
					"mat-sheet--sized": he.value,
					"mat-sheet--no-shadow": !e.shadow,
					"mat-sheet--no-rounded": !e.rounded,
					"mat-sheet--top": ie.value,
					"mat-sheet--transparent-scrim": !e.scrim,
					"mat-sheet--explicit-container-color": l.containerColor && !Z.value
				}
			]],
			style: Te.value,
			"aria-labelledby": r.$attrs["aria-labelledby"] ?? (e.direction === "side" && oe.value ? q : void 0),
			"aria-modal": Z.value ? "true" : void 0,
			tabindex: Z.value ? -1 : void 0,
			onCancel: Pt,
			onClick: It,
			onKeydown: Ft,
			onPointerdown: Q
		}), {
			default: U(() => [c("div", {
				ref_key: "panelElement",
				ref: A,
				class: y(["mat-sheet__panel", ve.value]),
				style: x(Ee.value),
				onPointerdown: Xt,
				onWheel: dt
			}, [
				e.direction === "bottom" && e.dragHandle ? (D(), s("button", {
					key: 0,
					class: "mat-sheet__drag-handle-target",
					type: "button",
					"data-sheet-drag-handle": "",
					"aria-label": ye.value,
					onKeydown: Ct,
					onPointerdown: G(qt, ["stop"])
				}, [P(r.$slots, "drag-handle", {}, () => [i[0] ||= c("span", { class: "mat-sheet__drag-handle" }, null, -1)], !0)], 40, Bu)) : o("", !0),
				e.direction === "side" && be.value ? (D(), s("header", Vu, [P(r.$slots, "header", {}, () => [
					oe.value ? (D(), s("h2", {
						key: 0,
						id: q,
						class: "mat-sheet__title mat-sys-typescale-title-large"
					}, [e.title === void 0 ? P(r.$slots, "title", { key: 1 }, void 0, !0) : (D(), s(t, { key: 0 }, [u(R(e.title), 1)], 64))])) : o("", !0),
					r.$slots.actions ? (D(), s("div", Hu, [P(r.$slots, "actions", {}, void 0, !0)])) : o("", !0),
					ce.value ? (D(), a(Si, {
						key: 2,
						class: "mat-sheet__close",
						icon: "close",
						label: e.closeLabel,
						size: "small",
						variant: "standard",
						onClick: bt
					}, null, 8, ["label"])) : o("", !0)
				], !0)])) : o("", !0),
				se.value ? (D(), a(Hc, {
					key: 2,
					ref_key: "contentArea",
					ref: M,
					class: "mat-sheet__content mat-sys-typescale-body-medium",
					orientation: "vertical",
					"no-scroll-padding": "",
					"bar-width": "thin"
				}, {
					default: U(() => [c("div", Uu, [e.direction !== "bottom" && e.content !== void 0 ? (D(), s(t, { key: 0 }, [u(R(e.content), 1)], 64)) : r.$slots.default ? P(r.$slots, "default", { key: 1 }, void 0, !0) : e.content === void 0 ? o("", !0) : (D(), s(t, { key: 2 }, [u(R(e.content), 1)], 64))])]),
					_: 3
				}, 512)) : o("", !0),
				r.$slots.footer ? (D(), s("div", Wu, [P(r.$slots, "footer", {}, void 0, !0)])) : o("", !0)
			], 38)]),
			_: 3
		}, 16, [
			"as",
			"class",
			"style",
			"aria-labelledby",
			"aria-modal",
			"tabindex"
		])], 8, ["to", "disabled"])) : o("", !0)], 64));
	}
}), [["__scopeId", "data-v-d33f2fb4"]]), Ku = /*@__PURE__*/ Object.assign({
	name: "MatBottomSheet",
	inheritAttrs: !1
}, {
	__name: "MatBottomSheet",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		variant: {
			type: String,
			default: "auto",
			validator: (e) => [
				"auto",
				"standard",
				"modal"
			].includes(e)
		},
		breakpoint: {
			type: Number,
			default: 840,
			validator: (e) => $n(e, {
				positive: !0,
				allowUndefined: !1
			})
		},
		width: {
			type: [Number, String],
			default: void 0,
			validator: (e) => $n(e, {
				property: "inline-size",
				positive: !0
			})
		},
		attach: {
			type: [String, Object],
			default: "body"
		},
		scrim: {
			type: Boolean,
			default: !0
		},
		closeOnBack: {
			type: Boolean,
			default: !0
		},
		dragHandle: {
			type: Boolean,
			default: !0
		},
		collapseDragHandleLabel: {
			type: String,
			default: "折叠底部面板"
		},
		expanded: {
			type: [String, Number],
			default: "normal",
			validator: (e) => [
				"min",
				"normal",
				"max"
			].includes(e) || e === "full" || er(e, { allowNegative: !0 })
		},
		dragHandleLabel: {
			type: String,
			default: "展开底部面板"
		},
		expandedDragHandleLabel: {
			type: String,
			default: "关闭底部面板"
		},
		draggable: {
			type: Boolean,
			default: !0
		},
		content: {
			type: String,
			default: void 0
		},
		containerColor: {
			type: Boolean,
			default: !1
		},
		shadow: {
			type: Boolean,
			default: !0
		},
		rounded: {
			type: Boolean,
			default: !0
		}
	},
	emits: {
		"update:modelValue": (e) => typeof e == "boolean",
		"update:expanded": (e) => e === "min" || e === "normal" || e === "max",
		opened: () => !0,
		closed: () => !0
	},
	setup(e, { emit: t }) {
		let n = $("bottomSheet", e), r = ee(), o = f(), s = Object.prototype.hasOwnProperty.call(o?.vnode.props ?? {}, "attach"), c = i(() => {
			if (s) return n;
			let e = { ...n };
			return delete e.attach, e;
		}), u = i(() => {
			let e = { ...r };
			return delete e.closable, delete e.closeLabel, delete e.title, e;
		}), d = t;
		return (e, t) => (D(), a(Gu, _({
			...c.value,
			...u.value
		}, {
			"component-name": "MatBottomSheet",
			direction: "bottom",
			"onUpdate:modelValue": t[0] ||= (e) => d("update:modelValue", e),
			"onUpdate:expanded": t[1] ||= (e) => d("update:expanded", e),
			onOpened: t[2] ||= (e) => d("opened"),
			onClosed: t[3] ||= (e) => d("closed")
		}), l({ _: 2 }, [
			e.$slots.activator ? {
				name: "activator",
				fn: U(() => [P(e.$slots, "activator")]),
				key: "0"
			} : void 0,
			e.$slots["drag-handle"] ? {
				name: "drag-handle",
				fn: U(() => [P(e.$slots, "drag-handle")]),
				key: "1"
			} : void 0,
			e.$slots.default ? {
				name: "default",
				fn: U(() => [P(e.$slots, "default")]),
				key: "2"
			} : void 0,
			e.$slots.footer ? {
				name: "footer",
				fn: U(() => [P(e.$slots, "footer")]),
				key: "3"
			} : void 0
		]), 1040));
	}
}), qu = /*@__PURE__*/ Object.assign({
	name: "MatSideSheet",
	inheritAttrs: !1
}, {
	__name: "MatSideSheet",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		variant: {
			type: String,
			default: "auto",
			validator: (e) => [
				"auto",
				"standard",
				"modal"
			].includes(e)
		},
		breakpoint: {
			type: Number,
			default: 840,
			validator: (e) => $n(e, {
				positive: !0,
				allowUndefined: !1
			})
		},
		position: {
			type: String,
			default: "end",
			validator: (e) => ["start", "end"].includes(e)
		},
		width: {
			type: [Number, String],
			default: 400,
			validator: (e) => $n(e, {
				property: "inline-size",
				positive: !0,
				max: 400
			})
		},
		attach: {
			type: [String, Object],
			default: "body"
		},
		scrim: {
			type: Boolean,
			default: !0
		},
		closeOnBack: {
			type: Boolean,
			default: !0
		},
		draggable: {
			type: Boolean,
			default: !0
		},
		closable: {
			type: Boolean,
			default: !0
		},
		closeLabel: {
			type: String,
			default: "关闭"
		},
		title: {
			type: String,
			default: void 0
		},
		content: {
			type: String,
			default: void 0
		},
		containerColor: {
			type: Boolean,
			default: !1
		}
	},
	emits: {
		"update:modelValue": (e) => typeof e == "boolean",
		opened: () => !0,
		closed: () => !0
	},
	setup(e, { emit: t }) {
		let n = $("sideSheet", e), r = f(), o = Object.prototype.hasOwnProperty.call(r?.vnode.props ?? {}, "attach"), s = i(() => {
			if (o) return n;
			let e = { ...n };
			return delete e.attach, e;
		}), c = t;
		return (e, t) => (D(), a(Gu, _({
			...s.value,
			...e.$attrs
		}, {
			"component-name": "MatSideSheet",
			direction: "side",
			"onUpdate:modelValue": t[0] ||= (e) => c("update:modelValue", e),
			onOpened: t[1] ||= (e) => c("opened"),
			onClosed: t[2] ||= (e) => c("closed")
		}), l({ _: 2 }, [
			e.$slots.activator ? {
				name: "activator",
				fn: U(() => [P(e.$slots, "activator")]),
				key: "0"
			} : void 0,
			e.$slots.header ? {
				name: "header",
				fn: U(() => [P(e.$slots, "header")]),
				key: "1"
			} : void 0,
			e.$slots.title ? {
				name: "title",
				fn: U(() => [P(e.$slots, "title")]),
				key: "2"
			} : void 0,
			e.$slots.default ? {
				name: "default",
				fn: U(() => [P(e.$slots, "default")]),
				key: "3"
			} : void 0,
			e.$slots.actions ? {
				name: "actions",
				fn: U(() => [P(e.$slots, "actions")]),
				key: "4"
			} : void 0,
			e.$slots.footer ? {
				name: "footer",
				fn: U(() => [P(e.$slots, "footer")]),
				key: "5"
			} : void 0
		]), 1040));
	}
}), Ju = { class: "mat-container__content" }, Yu = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatContainer",
	inheritAttrs: !1
}, {
	__name: "MatContainer",
	props: { fluid: {
		type: Boolean,
		default: !1
	} },
	setup(e) {
		let t = $("container", e);
		return (e, n) => (D(), s("div", _(e.$attrs, { class: ["mat-container", { "mat-container--fluid": z(t).fluid }] }), [c("div", Ju, [P(e.$slots, "default", {}, void 0, !0)])], 16));
	}
}), [["__scopeId", "data-v-f2274c15"]]), Xu = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatLayout",
	inheritAttrs: !1
}, {
	__name: "MatLayout",
	props: { as: {
		type: String,
		default: "div"
	} },
	setup(e) {
		let t = $("layout", e), n = ee(), r = j(null), o = j(null), s = k({
			size: {
				width: 0,
				height: 0
			},
			padding: {
				top: 0,
				bottom: 0,
				left: 0,
				right: 0,
				start: 0,
				end: 0
			}
		}), l = A(s), u = !1, d, f, p = !1;
		function m() {
			if (!u || !r.value) return;
			let e = r.value.getBoundingClientRect(), t = Math.max(0, Number(e.width) || 0), n = Math.max(0, Number(e.height) || 0), i = g.measure({
				width: t,
				height: n
			});
			Object.assign(s.size, i.size), Object.assign(s.padding, i.padding), g.completeMotion();
		}
		function h() {
			if (!u || p) return;
			p = !0;
			let e = () => {
				p = !1, f = void 0, m();
			};
			if (typeof window < "u" && typeof window.requestAnimationFrame == "function") {
				f = window.requestAnimationFrame(e);
				return;
			}
			f = setTimeout(e, 0);
		}
		let g = Mi({ scheduleMeasure: h }), y = i(() => [n.style, {
			"--mat-layout-padding-top": `${s.padding.top}px`,
			"--mat-layout-padding-bottom": `${s.padding.bottom}px`,
			"--mat-layout-padding-left": `${s.padding.left}px`,
			"--mat-layout-padding-right": `${s.padding.right}px`,
			"--mat-layout-padding-start": `${s.padding.start}px`,
			"--mat-layout-padding-end": `${s.padding.end}px`,
			"--mat-edge-motion-block": Di(g.motion.block),
			"--mat-edge-motion-inline": Di(g.motion.inline)
		}]), b = g.registerEdge, x = {
			publicContext: Object.freeze({
				layout: l,
				padding: s.padding,
				size: s.size,
				registerEdge: b
			}),
			rootElement: A(r),
			contentElement: A(o)
		};
		return O(Ii, x), O(Ni, {
			kind: "layout",
			...x,
			motion: g.motion,
			markMotion: g.markMotion
		}), T(async () => {
			u = !0, d = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(h), d?.observe(r.value), g.setResizeObserver(d), window.addEventListener("resize", h), await v(), h();
		}), C(() => {
			u = !1, g.dispose(), g.setResizeObserver(void 0), d?.disconnect(), d = void 0, window.removeEventListener("resize", h), f !== void 0 && (typeof window < "u" && typeof window.cancelAnimationFrame == "function" ? window.cancelAnimationFrame(f) : clearTimeout(f));
		}), (e, n) => (D(), a(F(z(t).as), _({
			ref_key: "rootElement",
			ref: r
		}, e.$attrs, {
			class: "mat-layout",
			style: y.value
		}), {
			default: U(() => [c("div", {
				ref_key: "contentElement",
				ref: o,
				class: "mat-layout__content mat-edge-layout__content"
			}, [P(e.$slots, "default", {}, void 0, !0)], 512)]),
			_: 3
		}, 16, ["style"]));
	}
}), [["__scopeId", "data-v-6d44ffc6"]]), Zu = /*@__PURE__*/ Object.assign({
	name: "MatTableWrapper",
	inheritAttrs: !1
}, {
	__name: "MatTableWrapper",
	setup(e) {
		return (e, t) => (D(), s("div", _(e.$attrs, { class: "table-wrapper" }), [P(e.$slots, "default")], 16));
	}
}), Qu = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatVirtualScroll",
	inheritAttrs: !1
}, {
	__name: "MatVirtualScroll",
	props: {
		items: {
			type: Array,
			default: () => []
		},
		itemHeight: {
			type: [Number, String],
			default: void 0,
			validator: (e) => $n(e, { positive: !0 })
		},
		estimatedItemHeight: {
			type: [Number, String],
			default: 48,
			validator: (e) => $n(e, {
				positive: !0,
				allowUndefined: !1
			})
		},
		buffer: {
			type: [Number, String],
			default: 3,
			validator: (e) => $n(e, { allowUndefined: !1 })
		},
		itemKey: {
			type: [Function, String],
			default: void 0
		},
		as: {
			type: String,
			default: "div",
			validator: Xt
		}
	},
	emits: {
		scroll: (e) => typeof e?.scrollTop == "number" && typeof e?.startIndex == "number" && typeof e?.endIndex == "number",
		"visible-range-change": (e) => typeof e?.startIndex == "number" && typeof e?.endIndex == "number"
	},
	setup(e, { expose: n, emit: r }) {
		let i = $("virtualScroll", e), o = r, l = j(null), u = Ds({
			root: l,
			props: i,
			enabled: !0,
			pinEdges: !1,
			emit: o
		}), { getItemKey: d, getItemRef: f, paddingBottom: p, paddingTop: m, visibleItems: h } = u;
		function g(e, t) {
			u.scrollToIndex(e, t);
		}
		function _(e) {
			u.scrollTo(e);
		}
		function v() {
			return u.getScroller();
		}
		function y() {
			return u.refresh();
		}
		function b() {
			u.calculate();
		}
		return n({
			calculate: b,
			getScroller: v,
			refresh: y,
			scrollTo: _,
			scrollToIndex: g
		}), (e, n) => (D(), a(F(z(i).as), {
			ref_key: "root",
			ref: l,
			class: "mat-virtual-scroll"
		}, {
			default: U(() => [
				c("div", {
					class: "mat-virtual-scroll__spacer",
					style: x({ height: `${z(m)}px` }),
					"aria-hidden": "true"
				}, null, 4),
				(D(!0), s(t, null, N(z(h), (t) => P(e.$slots, "default", {
					key: z(d)(t.item, t.index),
					item: t.item,
					index: t.index,
					itemRef: z(f)(t.index)
				}, void 0, !0)), 128)),
				c("div", {
					class: "mat-virtual-scroll__spacer",
					style: x({ height: `${z(p)}px` }),
					"aria-hidden": "true"
				}, null, 4)
			]),
			_: 3
		}, 512));
	}
}), [["__scopeId", "data-v-9159f242"]]), $u = { class: "mat-pull-to-refresh__indicator" }, ed = 80, td = .5, nd = 4, rd = 600, id = 1600, ad = 80, od = 700, sd = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({ name: "MatPullToRefresh" }, {
	__name: "MatPullToRefresh",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		placeholder: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		triggerDistance: {
			type: [Number, String],
			default: 80,
			validator: (e) => typeof e == "number" || typeof e == "string" && /^\s*\d+(\.\d+)?\s*$/.test(e)
		},
		size: {
			type: [Number, String],
			default: void 0,
			validator: (e) => e === void 0 || typeof e == "number" || typeof e == "string" && /^\s*\d+(\.\d+)?\s*$/.test(e)
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		},
		containment: {
			type: Boolean,
			default: !1
		}
	},
	emits: {
		refresh: () => !0,
		"update:modelValue": (e) => typeof e == "boolean"
	},
	setup(e, { emit: t }) {
		let n = 2 * Math.sqrt(od) * .9, r = e, a = $("pullToRefresh", r), o = t, l = h(Es, null), u = l?.scroller ?? j(null), f = l?.orientation ?? j("vertical"), p = i(() => f.value === "horizontal"), m = i(() => sr(a.triggerDistance, {
			positive: !0,
			fallback: ed
		})), g = j("idle"), _ = j(r.modelValue), v = j(0), b = j(0), S = j(0), w = j(0), T = null, E, O = 0, k = 0, A = !1, M = !1, N = !1, P = !1, F = 0, I = !1, L, R = !1, ee, te = i(() => ({
			"--mat-pull-to-refresh-placeholder-size": `${v.value}px`,
			"--mat-pull-to-refresh-appear": `${S.value}`,
			"--mat-pull-to-refresh-scroll-padding": `${w.value}px`
		})), B = i(() => _.value ? void 0 : b.value);
		function H() {
			return typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
		}
		function U() {
			L !== void 0 && (globalThis.clearTimeout(L), L = void 0), I = !1;
		}
		function W() {
			U(), I = !0, L = globalThis.setTimeout(() => {
				I = !1, L = void 0;
			}, 0);
		}
		function ne() {
			ee !== void 0 && (globalThis.clearTimeout(ee), ee = void 0), R = !1;
		}
		function G() {
			R = !0, ee !== void 0 && globalThis.clearTimeout(ee), ee = globalThis.setTimeout(() => {
				ee = void 0, R = !1;
			}, rd);
		}
		function K(e, t, n = id, r = ad) {
			let i, a = 0, o = 0, s = 0, c;
			function l() {
				i !== void 0 && (globalThis.cancelAnimationFrame?.(i), i = void 0), c = void 0;
			}
			function u(l) {
				i = void 0;
				let d = c === void 0 ? 0 : Math.min((l - c) / 1e3, 1 / 30);
				if (c = l, d > 0) {
					let e = -n * (a - s) - r * o;
					o += e * d, a += o * d;
				}
				if (Math.abs(a - s) < .1 && Math.abs(o) < .1) {
					a = s, o = 0, c = void 0, e(a), t?.();
					return;
				}
				e(a), i = globalThis.requestAnimationFrame(u);
			}
			return {
				start(n, r) {
					if (l(), a = n, s = r, o = 0, H() || typeof globalThis.requestAnimationFrame != "function") {
						a = r, e(a), t?.();
						return;
					}
					i = globalThis.requestAnimationFrame(u);
				},
				stop: l
			};
		}
		let q = K((e) => {
			S.value = e;
		}, () => {
			g.value === "collapse" && (g.value = "idle");
		}), J = K((e) => {
			v.value = Math.max(0, e);
		}, void 0, od, n);
		function re() {
			q.start(S.value, 1);
		}
		function Y(e) {
			_.value = !0, g.value = "refresh", P = !1, F = 0, b.value = 0, J.start(v.value, 0), S.value < 1 && re(), e && (o("update:modelValue", !0), o("refresh"));
		}
		function X() {
			g.value !== "collapse" && (g.value = "collapse", b.value = 0, J.start(v.value, 0), q.start(S.value, 0));
		}
		function Z() {
			_.value = !1, X();
		}
		V(() => r.modelValue, (e) => {
			e && !_.value ? Y(!1) : !e && _.value && Z();
		}), V(() => a.disabled, (e) => {
			e && (P && (P = !1, F = 0, X()), E !== void 0 && le(E, !1));
		});
		function ie() {
			return T ? p.value ? Math.abs(T.scrollLeft) < 1 : T.scrollTop < 1 : !1;
		}
		function ae() {
			let e = T;
			if (!e || typeof globalThis.getComputedStyle != "function") {
				w.value = 0;
				return;
			}
			let t = globalThis.getComputedStyle(e), n = parseFloat(p.value ? t.paddingLeft : t.paddingTop);
			w.value = Number.isFinite(n) ? n : 0;
		}
		function oe() {
			let e = F * td;
			v.value = Math.min(e, m.value), b.value = m.value > 0 ? e / m.value : 0;
		}
		function se(e) {
			!T || a.disabled || _.value || g.value !== "idle" || e.button !== 0 || (E = e.pointerId, O = e.clientX, k = e.clientY, A = ie(), M = !1, N = !1);
		}
		function ce(e) {
			if (e.pointerId !== E || !T || _.value) return;
			let t = p.value ? e.clientX - O : e.clientY - k;
			if (!M) {
				if (!A || t <= nd) {
					t < -4 && (E = void 0);
					return;
				}
				M = !0, N = !0, re(), T.setPointerCapture?.(e.pointerId);
			}
			if (F = Math.max(0, t - nd), F <= 0) {
				le(e.pointerId);
				return;
			}
			oe(), e.preventDefault();
		}
		function le(e, t = !0) {
			if (e !== void 0 && e !== E) return;
			let n = M, r = N, i = T;
			if (E = void 0, M = !1, N = !1, r && i?.hasPointerCapture?.(e) && i.releasePointerCapture(e), !n) return;
			W();
			let a = t && F * td >= m.value;
			if (F = 0, a) {
				Y(!0);
				return;
			}
			X();
		}
		function ue(e) {
			le(e.pointerId, !0);
		}
		function de(e) {
			le(e.pointerId, !1);
		}
		function fe(e) {
			le(e.pointerId, !1);
		}
		function pe(e) {
			M && e.preventDefault();
		}
		function me(e) {
			if (!T || a.disabled || _.value || g.value === "drag" && !P) return;
			let t = p.value ? -e.deltaX : -e.deltaY;
			if (!P) {
				if (t <= 0) return;
				if (R || !ie()) {
					G();
					return;
				}
				P = !0, F = 0, g.value = "drag", re();
			}
			if (F = Math.max(0, F + t), F <= 0) {
				P = !1, X();
				return;
			}
			e.preventDefault(), oe(), F * td >= m.value && Y(!0);
		}
		function he() {
			P && (P = !1, F = 0, X());
		}
		function ge() {
			ne();
			let e = T;
			e && (e.removeEventListener("pointerdown", se), e.removeEventListener("pointermove", ce), e.removeEventListener("pointerup", ue), e.removeEventListener("pointercancel", de), e.removeEventListener("lostpointercapture", fe), e.removeEventListener("touchmove", pe), e.removeEventListener("scroll", he), e.removeEventListener("wheel", me), e.removeEventListener("click", _e, !0), T = null);
		}
		function _e(e) {
			I && (U(), e.preventDefault(), e.stopImmediatePropagation());
		}
		return V(() => u.value ?? null, (e) => {
			ge(), w.value = 0, e && (T = e, ae(), e.addEventListener("pointerdown", se), e.addEventListener("pointermove", ce), e.addEventListener("pointerup", ue), e.addEventListener("pointercancel", de), e.addEventListener("lostpointercapture", fe), e.addEventListener("touchmove", pe), e.addEventListener("scroll", he), e.addEventListener("wheel", me, { passive: !1 }), e.addEventListener("click", _e, !0));
		}, {
			immediate: !0,
			flush: "post"
		}), V(p, () => {
			ae();
		}), _.value && (g.value = "refresh", S.value = 1), C(() => {
			ge(), q.stop(), J.stop(), U();
		}), (e, t) => (D(), s("div", {
			class: y(["mat-pull-to-refresh", {
				"mat-pull-to-refresh--horizontal": p.value,
				"mat-pull-to-refresh--placeholder": z(a).placeholder,
				"mat-pull-to-refresh--refreshing": _.value,
				"mat-pull-to-refresh--active": S.value > 0 || _.value
			}]),
			style: x(te.value)
		}, [c("div", $u, [d(_r, {
			size: z(a).size,
			color: z(a).color,
			containment: z(a).containment,
			progress: B.value
		}, null, 8, [
			"size",
			"color",
			"containment",
			"progress"
		])])], 6));
	}
}), [["__scopeId", "data-v-c84588cf"]]), cd = ["aria-valuemax", "aria-valuenow"], ld = ["width", "height"], ud = { key: 0 }, dd = ["width", "height"], fd = { class: "mat-progress__linear-bar mat-progress__linear-bar--primary" }, pd = ["d"], md = { class: "mat-progress__linear-bar mat-progress__linear-bar--secondary" }, hd = ["d"], gd = ["d", "mask"], _d = { class: "mat-progress__linear-bar mat-progress__linear-bar--primary" }, vd = ["d"], yd = { class: "mat-progress__linear-bar mat-progress__linear-bar--secondary" }, bd = ["d"], xd = ["d"], Sd = {
	key: 1,
	class: "mat-progress__linear-stop"
}, Cd = ["viewBox"], wd = { class: "mat-progress__circular-linear-rotate" }, Td = { class: "mat-progress__circular-rotate-arc" }, Ed = [
	"cx",
	"cy",
	"r"
], Dd = ["d"], Od = 4, kd = 48, Ad = 24, jd = 240, Md = 4, Nd = 4.8, Pd = 3, Fd = 40, Id = 15, Ld = 18, Rd = 20.4, zd = 2, Bd = 4, Vd = .001, Hd = 100, Ud = 300, Wd = 900, Gd = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatProgress",
	inheritAttrs: !1
}, {
	__name: "MatProgress",
	props: {
		variant: {
			type: String,
			default: "linear",
			validator(e) {
				return ["linear", "circular"].includes(e);
			}
		},
		value: {
			type: Number,
			default: 0,
			validator(e) {
				return typeof e == "number" && Number.isFinite(e);
			}
		},
		max: {
			type: Number,
			default: 1,
			validator(e) {
				return typeof e == "number" && Number.isFinite(e) && e > 0;
			}
		},
		indeterminate: {
			type: Boolean,
			default: !1
		},
		size: {
			type: [Number, String],
			default: 48,
			validator: (e) => $n(e, {
				allowUndefined: !1,
				allowNegative: !0
			})
		},
		thickness: {
			type: String,
			default: "default",
			validator(e) {
				return ["default", "heavy"].includes(e);
			}
		},
		shape: {
			type: String,
			default: "flat",
			validator(e) {
				return ["flat", "wavy"].includes(e);
			}
		},
		waveMotion: {
			type: Boolean,
			default: !1
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		}
	},
	setup(e) {
		function n(e) {
			return typeof e == "number" && Number.isFinite(e);
		}
		function r(e) {
			return n(e) && e > 0;
		}
		function a(e) {
			return Number(e.toFixed(3)).toString();
		}
		function l() {
			return typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
		}
		function u(e) {
			return e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2;
		}
		function d(e, t, n, r, i) {
			let o = t / 2, s = Math.min(e / 2, n / 2), c = Math.max(s, e - n / 2), l = [];
			for (let e = s; e < c; e += 2) {
				let t = (e - s) / Fd * Math.PI * 2, n = o - Math.sin(t - i) * r;
				l.push(`${l.length === 0 ? "M" : "L"} ${a(e)} ${a(n)}`);
			}
			let u = (c - s) / Fd * Math.PI * 2, d = o - Math.sin(u - i) * r;
			return l.push(`L ${a(c)} ${a(d)}`), l.join(" ");
		}
		function f(e, t, n, r, i) {
			let o = Math.max(1, Math.round(Math.PI * 2 * t / i)), s = o * 12, c = [];
			for (let i = 0; i <= s; i += 1) {
				let l = i / s, u = l * Math.PI * 2, d = l * Math.PI * 2 * o, f = t + Math.sin(d - r) * n, p = e + Math.cos(u) * f, m = e + Math.sin(u) * f, h = i === 0 ? "M" : "L";
				c.push(`${h} ${a(p)} ${a(m)}`);
			}
			return c.push("Z"), c.join(" ");
		}
		let p = $("progress", e), { colorStyle: m } = bn(i(() => p.color)), h = j(null), g = j(Hd), v = j(+(p.shape === "wavy")), y = j(0), b = `mat-progress-linear-mask-${te()}`, S, w, E, O = +(p.shape === "wavy"), k = O, A = 0, M = i(() => r(p.max) ? p.max : 1), N = i(() => p.variant === "circular"), P = i(() => p.shape === "wavy"), F = i(() => v.value !== +!!P.value), I = i(() => {
			let e = sr(p.size, {
				allowNegative: !0,
				fallback: kd
			});
			return Math.min(Math.max(e, Ad), jd);
		}), L = i(() => I.value / 12), R = i(() => L.value * 2), ee = i(() => I.value / kd), B = i(() => 1.6 * ee.value), H = i(() => Id * ee.value), U = i(() => zd * ee.value), W = i(() => N.value ? p.thickness === "heavy" ? R.value : L.value : p.thickness === "heavy" ? Nd : Md), ne = i(() => {
			let e = n(p.value) ? p.value : 0;
			return Math.min(Math.max(e, 0), M.value);
		}), G = i(() => Number((ne.value / M.value * 100).toFixed(3))), K = i(() => W.value + Pd * 2 * v.value), q = i(() => Math.min(100, W.value / g.value * 100)), J = i(() => {
			let e = g.value - W.value;
			return e <= 0 ? 1 : g.value / e;
		}), re = i(() => G.value === 100 ? 100 : Math.min(100, Math.max(G.value, q.value + Vd))), Y = i(() => d(g.value, K.value, W.value, 0, 0)), X = i(() => d(g.value, K.value, W.value, Pd * v.value, y.value)), Z = i(() => I.value / 2), ie = i(() => (Ld + (Rd - Ld) * v.value) * ee.value), ae = i(() => `0 0 ${I.value} ${I.value}`), oe = i(() => f(Z.value, ie.value, B.value * v.value, y.value, H.value)), se = i(() => {
			let e = Math.PI * 2 * ie.value;
			return (Od + W.value) / e * 100;
		}), ce = i(() => Math.min(12, se.value)), le = i(() => {
			if (p.indeterminate) return {};
			let e = Number(Math.max(0, 100 - G.value - se.value * 2).toFixed(3)), t = Number(Math.min(100, G.value + se.value).toFixed(3));
			return {
				opacity: +(e > 0),
				strokeDasharray: `${a(e)} ${a(100 - e)}`,
				strokeDashoffset: `-${a(t)}`
			};
		}), ue = i(() => p.indeterminate ? {} : { strokeDasharray: `${a(G.value === 0 ? Vd : G.value)} 200` }), de = i(() => ({
			...m.value,
			"--mat-progress-circular-gap-progress": a(ce.value),
			"--mat-progress-circular-margin": `${U.value}px`,
			"--mat-progress-circular-radius": `${ie.value}px`,
			"--mat-progress-circular-size": `${I.value}px`,
			"--mat-progress-indicator-gap-size": `${Od}px`,
			"--mat-progress-linear-cap-progress": a(q.value),
			"--mat-progress-linear-path-scale": a(J.value),
			"--mat-progress-linear-segment-end": a(re.value),
			"--mat-progress-linear-segment-end-position": `${a(re.value)}%`,
			"--mat-progress-linear-size": `${K.value}px`,
			"--mat-progress-progress": `${G.value}`,
			"--mat-progress-stop-indicator-size": `${Bd}px`,
			"--mat-progress-thickness": `${W.value}px`
		}));
		function fe(e) {
			w = void 0;
			let t = E === void 0 ? 0 : Math.min(64, e - E);
			E = e;
			let n = +!!P.value;
			if (n !== O && (O = n, k = v.value, A = e), v.value !== O) {
				let t = u(Math.min(1, (e - A) / Ud));
				v.value = t === 1 ? O : k + (O - k) * t;
			}
			t > 0 && p.waveMotion && v.value > 0 && (y.value += t / Wd * Math.PI * 2, y.value %= Math.PI * 2);
			let r = v.value !== O, i = p.waveMotion && v.value > 0;
			r || i ? w = globalThis.requestAnimationFrame(fe) : E = void 0;
		}
		function pe() {
			if (l() || typeof globalThis.requestAnimationFrame != "function") {
				O = +!!P.value, k = O, v.value = O;
				return;
			}
			w === void 0 && (E = void 0, w = globalThis.requestAnimationFrame(fe));
		}
		return V(P, pe), V(() => p.waveMotion, pe), T(() => {
			pe(), !(!h.value || typeof globalThis.ResizeObserver != "function") && (S = new globalThis.ResizeObserver(([e]) => {
				let t = e.contentRect.width;
				t > 0 && (g.value = t);
			}), S.observe(h.value));
		}), C(() => {
			S?.disconnect(), w !== void 0 && globalThis.cancelAnimationFrame?.(w);
		}), (e, n) => (D(), s("div", _(e.$attrs, {
			class: ["mat-progress", [
				`mat-progress--${z(p).variant}`,
				`mat-progress--${z(p).shape}`,
				{
					"mat-progress--indeterminate": z(p).indeterminate,
					"mat-progress--wave-motion": z(p).waveMotion,
					"mat-progress--shape-morphing": F.value
				}
			]],
			style: de.value,
			role: "progressbar",
			"aria-valuemin": "0",
			"aria-valuemax": M.value,
			"aria-valuenow": z(p).indeterminate ? void 0 : ne.value
		}), [N.value ? (D(), s("svg", {
			key: 1,
			class: "mat-progress__circular",
			viewBox: ae.value,
			"aria-hidden": "true"
		}, [c("g", wd, [c("g", Td, [c("circle", {
			class: "mat-progress__circular-track",
			cx: Z.value,
			cy: Z.value,
			r: ie.value,
			pathLength: "100",
			style: x(le.value)
		}, null, 12, Ed), c("path", {
			class: "mat-progress__circular-active",
			d: oe.value,
			pathLength: "100",
			style: x(ue.value)
		}, null, 12, Dd)])])], 8, Cd)) : (D(), s("span", {
			key: 0,
			ref_key: "linearElement",
			ref: h,
			class: "mat-progress__linear",
			"aria-hidden": "true"
		}, [
			z(p).indeterminate ? o("", !0) : (D(), s(t, { key: 0 }, [n[0] ||= c("span", { class: "mat-progress__linear-track mat-progress__linear-track--before" }, null, -1), n[1] ||= c("span", { class: "mat-progress__linear-track mat-progress__linear-track--after" }, null, -1)], 64)),
			(D(), s("svg", {
				class: "mat-progress__linear-indicator",
				width: g.value,
				height: K.value
			}, [
				z(p).indeterminate ? (D(), s("defs", ud, [c("mask", {
					id: b,
					maskUnits: "userSpaceOnUse",
					x: "0",
					y: "0",
					width: g.value,
					height: K.value
				}, [
					n[2] ||= c("rect", {
						width: "100%",
						height: "100%",
						fill: "white"
					}, null, -1),
					c("g", fd, [c("path", {
						class: "mat-progress__linear-segment mat-progress__linear-segment--primary mat-progress__linear-gap mat-progress__linear-gap--primary",
						d: X.value,
						pathLength: "100"
					}, null, 8, pd)]),
					c("g", md, [c("path", {
						class: "mat-progress__linear-segment mat-progress__linear-segment--secondary mat-progress__linear-gap mat-progress__linear-gap--secondary",
						d: X.value,
						pathLength: "100"
					}, null, 8, hd)])
				], 8, dd)])) : o("", !0),
				z(p).indeterminate ? (D(), s("path", {
					key: 1,
					class: "mat-progress__linear-indeterminate-track",
					d: Y.value,
					pathLength: "100",
					mask: `url(#${b})`
				}, null, 8, gd)) : o("", !0),
				z(p).indeterminate ? (D(), s(t, { key: 2 }, [c("g", _d, [c("path", {
					class: "mat-progress__linear-active mat-progress__linear-active--primary mat-progress__linear-segment mat-progress__linear-segment--primary",
					d: X.value,
					pathLength: "100"
				}, null, 8, vd)]), c("g", yd, [c("path", {
					class: "mat-progress__linear-active mat-progress__linear-active--secondary mat-progress__linear-segment mat-progress__linear-segment--secondary",
					d: X.value,
					pathLength: "100"
				}, null, 8, bd)])], 64)) : (D(), s("path", {
					key: 3,
					class: "mat-progress__linear-active mat-progress__linear-active--determinate",
					d: X.value,
					pathLength: "100"
				}, null, 8, xd))
			], 8, ld)),
			z(p).indeterminate ? o("", !0) : (D(), s("span", Sd))
		], 512))], 16, cd));
	}
}), [["__scopeId", "data-v-9d3f1786"]]), Kd = Symbol("mat-snackbar-externally-managed"), qd = [], Jd = null;
function Yd() {
	Jd || qd.length === 0 || (Jd = qd.shift(), Jd.activate());
}
function Xd(e) {
	e === Jd || qd.includes(e) || (qd.push(e), Yd());
}
function Zd(e) {
	let t = qd.indexOf(e);
	t !== -1 && qd.splice(t, 1);
}
function Qd(e) {
	Jd === e && (Jd = null, Yd());
}
//#endregion
//#region src/components/mat-snackbar/MatSnackbar.vue
var $d = { class: "mat-snackbar__text" }, ef = {
	key: 0,
	class: "mat-snackbar__controls"
}, tf = {
	key: 0,
	class: "mat-snackbar__action"
}, nf = {
	key: 1,
	class: "mat-snackbar__close"
}, rf = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatSnackbar",
	inheritAttrs: !1
}, {
	__name: "MatSnackbar",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		text: {
			type: String,
			default: void 0
		},
		actionText: {
			type: String,
			default: void 0,
			validator(e) {
				return typeof e == "string" && e.trim().length > 0;
			}
		},
		closable: {
			type: Boolean,
			default: !1
		},
		closeLabel: {
			type: String,
			default: "关闭",
			validator(e) {
				return typeof e == "string" && e.trim().length > 0;
			}
		},
		position: {
			type: String,
			default: "center",
			validator(e) {
				return [
					"left",
					"center",
					"right"
				].includes(e);
			}
		},
		duration: {
			type: Number,
			default: 4e3,
			validator(e) {
				return Number.isFinite(e) && e >= 0;
			}
		}
	},
	emits: {
		action: () => !0,
		"update:modelValue": (e) => typeof e == "boolean",
		closed: () => !0
	},
	setup(e, { emit: r }) {
		let l = $("snackbar", e), f = r, p = B(), m = h(Pt, Nt), g = h(Cr, null), y = h(Kd, !1), b = j(!1), x = j("closed"), S = j(!1), w = i(() => !!p.default || typeof l.text == "string" && l.text.trim().length > 0), E = i(() => !!p.action || typeof l.actionText == "string" && l.actionText.trim().length > 0), O = i(() => !!p.close || l.closable), k = i(() => E.value || O.value), A = j(0), M = j(null), N = i(() => g ? g.snackbarLayer.value : document.body), F = i(() => typeof l.closeLabel == "string" && l.closeLabel.trim().length > 0 ? l.closeLabel : "关闭"), I = !1, L, ee = xr(), te = Sr({ motion: ee }), H = !1, W = null, ne = i(() => ({ "--mat-snackbar-toolbar-clearance": `${A.value}px` }));
		function G() {
			A.value = ni();
		}
		let K = { activate: le };
		function q() {
			L !== void 0 && (window.clearTimeout(L), L = void 0);
		}
		function J() {
			ee.cancel();
		}
		function re(e, t) {
			ee.wait(M.value, e, t);
		}
		function Y() {
			return Number.isFinite(l.duration) && l.duration >= 0 ? l.duration : 4e3;
		}
		function X() {
			q();
			let e = Y();
			e !== 0 && (L = window.setTimeout(() => {
				L = void 0, se();
			}, e));
		}
		function Z() {
			H || (H = !0, console.warn("MatSnackbar: 必须通过 text 或默认 Slot 提供内容"));
		}
		function ie() {
			b.value && (b.value = !1, x.value = "closed", f("closed"), y || Qd(K));
		}
		function ae() {
			if (q(), !b.value) {
				y || Zd(K);
				return;
			}
			x.value !== "closing" && te.start({
				canStart: () => b.value && x.value !== "closing",
				duration: 200,
				getElement: () => M.value,
				isActive: () => I && b.value && x.value === "closing" && !!M.value,
				onFinish: ie,
				onStart: () => {
					x.value = "closing";
				}
			});
		}
		function oe() {
			S.value || (S.value = !0, f("update:modelValue", !1));
		}
		function se() {
			oe(), ae();
		}
		function ce() {
			!b.value || x.value === "closing" || (se(), f("action"));
		}
		async function le() {
			if (!I || !l.modelValue || S.value || !w.value) {
				w.value || (Z(), oe()), y || Qd(K);
				return;
			}
			q(), J(), b.value = !0, x.value = "opening", await v(), !(!I || !b.value || x.value === "closing") && re(400, () => {
				!b.value || x.value === "closing" || (x.value = "open", X());
			});
		}
		function ue() {
			if (S.value || !w.value) {
				w.value || (Z(), se());
				return;
			}
			if (y) {
				le();
				return;
			}
			if (b.value && x.value === "closing") {
				le();
				return;
			}
			Xd(K);
		}
		return T(() => {
			I = !0, g || (W = ri(G), G()), l.modelValue && ue();
		}), C(() => {
			I = !1, W?.(), W = null, q(), J(), y || (b.value ? Qd(K) : Zd(K));
		}), V(() => l.modelValue, (e) => {
			if (I) {
				if (e) {
					S.value = !1, ue();
					return;
				}
				S.value = !1, ae();
			}
		}), V(w, (e) => {
			if (I) {
				if (!e) {
					se();
					return;
				}
				H = !1, l.modelValue && !b.value && !S.value && ue();
			}
		}), V(() => l.duration, () => {
			x.value === "open" && X();
		}), (e, r) => N.value ? (D(), a(n, {
			key: 0,
			to: N.value
		}, [b.value ? (D(), s("section", _({
			key: 0,
			ref_key: "snackbarElement",
			ref: M
		}, e.$attrs, {
			class: ["mat-snackbar mat-sys-typescale-body-medium", [
				`mat-snackbar--${x.value}`,
				`mat-snackbar--${z(l).position}`,
				{
					"mat-snackbar--app-root": z(g),
					"mat-snackbar--with-trailing": k.value
				}
			]],
			style: ne.value,
			"aria-atomic": "true",
			"aria-live": "polite",
			role: "status"
		}), [c("div", $d, [e.$slots.default ? P(e.$slots, "default", { key: 0 }, void 0, !0) : (D(), s(t, { key: 1 }, [u(R(z(l).text), 1)], 64))]), k.value ? (D(), s("div", ef, [E.value ? (D(), s("div", tf, [e.$slots.action ? P(e.$slots, "action", {
			key: 0,
			action: ce
		}, void 0, !0) : (D(), a(It, {
			key: 1,
			class: "mat-snackbar__default-action mat-sys-typescale-label-large",
			"use-cursor": z(m).useCursor,
			onClick: ce
		}, {
			default: U(() => [u(R(z(l).actionText), 1)]),
			_: 1
		}, 8, ["use-cursor"]))])) : o("", !0), O.value ? (D(), s("div", nf, [e.$slots.close ? P(e.$slots, "close", {
			key: 0,
			close: se
		}, void 0, !0) : (D(), a(It, {
			key: 1,
			class: "mat-snackbar__default-close",
			"aria-label": F.value,
			"use-cursor": z(m).useCursor,
			onClick: se
		}, {
			default: U(() => [d(wn, {
				class: "mat-snackbar__close-icon",
				icon: "close",
				size: "24px",
				"optical-size": 24,
				"aria-hidden": "true"
			})]),
			_: 1
		}, 8, ["aria-label", "use-cursor"]))])) : o("", !0)])) : o("", !0)], 16)) : o("", !0)], 8, ["to"])) : o("", !0);
	}
}), [["__scopeId", "data-v-6a4f08b6"]]), af = {
	key: 0,
	class: "mat-notification__icon"
}, of = { class: "mat-notification__main" }, sf = {
	key: 0,
	class: "mat-notification__header"
}, cf = {
	key: 0,
	class: "mat-notification__title mat-sys-typescale-title-medium"
}, lf = {
	key: 1,
	class: "mat-notification__time mat-sys-typescale-label-medium"
}, uf = {
	key: 1,
	class: "mat-notification__text"
}, df = {
	key: 2,
	class: "mat-notification__actions"
}, ff = { class: "mat-notification__action-label" }, pf = {
	key: 1,
	class: "mat-notification__close"
}, mf = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatNotification",
	inheritAttrs: !1
}, {
	__name: "MatNotification",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		title: {
			type: String,
			default: void 0
		},
		text: {
			type: String,
			default: void 0
		},
		icon: {
			type: String,
			default: void 0
		},
		time: {
			type: String,
			default: void 0
		},
		actions: {
			type: Array,
			default: () => [],
			validator(e) {
				return Array.isArray(e) && e.every((e) => e && typeof e == "object" && typeof e.text == "string" && e.text.trim().length > 0 && (e.icon === void 0 || typeof e.icon == "string" && e.icon.length > 0));
			}
		},
		closable: {
			type: Boolean,
			default: !0
		},
		closeLabel: {
			type: String,
			default: "关闭",
			validator(e) {
				return typeof e == "string" && e.trim().length > 0;
			}
		},
		app: {
			type: Boolean,
			default: !0
		},
		position: {
			type: String,
			default: "top-end",
			validator(e) {
				return [
					"top-start",
					"top-center",
					"top-end",
					"bottom-start",
					"bottom-center",
					"bottom-end"
				].includes(e);
			}
		},
		color: {
			type: String,
			default: void 0,
			validator: Kt
		}
	},
	emits: {
		action: () => !0,
		"update:modelValue": (e) => typeof e == "boolean",
		closed: () => !0
	},
	setup(e, { emit: r }) {
		let l = $("notification", e), f = r, p = B(), m = h(Pt, Nt), g = h(Ii, null), y = h(Cr, null), b = i(() => l.app ? g ?? y : null), { colorStyle: x, hasExplicitColor: S } = bn(i(() => l.color)), w = j(!1), E = j("closed"), O = j(!1), k = j(null), A = i(() => b.value ? g ? g.rootElement.value : y ? y.freeLayer.value : null : null), M = i(() => A.value ?? "body"), F = i(() => {
			if (g) {
				let e = g.publicContext.padding;
				return {
					top: e.top,
					bottom: e.bottom,
					start: e.start,
					end: e.end
				};
			}
			if (y) {
				let e = y.publicContext.layout.padding;
				return {
					top: e.top,
					bottom: e.bottom,
					start: e.start,
					end: e.end
				};
			}
			return {
				top: 0,
				bottom: 0,
				start: 0,
				end: 0
			};
		}), I = i(() => ({
			"--mat-notification-anchor-top": `${F.value.top}px`,
			"--mat-notification-anchor-bottom": `${F.value.bottom}px`,
			"--mat-notification-anchor-start": `${F.value.start}px`,
			"--mat-notification-anchor-end": `${F.value.end}px`
		})), L = i(() => [I.value, x.value]), ee = i(() => typeof l.title == "string" && l.title.trim().length > 0), te = i(() => typeof l.text == "string" && l.text.trim().length > 0), H = i(() => typeof l.time == "string" && l.time.trim().length > 0), W = i(() => !!p.icon || typeof l.icon == "string" && l.icon.trim().length > 0), ne = i(() => Array.isArray(l.actions) ? l.actions.filter((e) => e && typeof e == "object" && typeof e.text == "string" && e.text.trim().length > 0).slice(0, 3) : []), G = i(() => !!p.actions || ne.value.length > 0), K = i(() => !!p.close || l.closable), q = i(() => ee.value || te.value || !!p.default), J = i(() => typeof l.closeLabel == "string" && l.closeLabel.trim().length > 0 ? l.closeLabel : "关闭"), re = xr(), Y = Sr({ motion: re }), X = !1, Z = !1;
		function ie() {
			Z || (Z = !0, console.warn("MatNotification: 必须通过 title、text 或默认 Slot 提供内容"));
		}
		function ae() {
			O.value || (O.value = !0, f("update:modelValue", !1));
		}
		function oe() {
			w.value && (w.value = !1, E.value = "closed", f("closed"));
		}
		function se() {
			!w.value || E.value === "closing" || Y.start({
				canStart: () => w.value && E.value !== "closing",
				duration: 200,
				getElement: () => k.value,
				isActive: () => X && w.value && E.value === "closing" && !!k.value,
				onFinish: oe,
				onStart: () => {
					E.value = "closing";
				}
			});
		}
		function ce() {
			ae(), se();
		}
		function le(e, t) {
			!w.value || E.value === "closing" || (ce(), f("action", {
				action: e,
				index: t
			}));
		}
		function ue() {
			re.wait(k.value, 400, () => {
				!w.value || E.value === "closing" || (E.value = "open");
			});
		}
		async function de() {
			if (!X || !l.modelValue || O.value || !q.value) {
				q.value || (ie(), ce());
				return;
			}
			w.value && E.value !== "closing" || (re.cancel(), w.value = !0, E.value = "opening", await v(), !(!X || !w.value || E.value === "closing") && (b.value && !A.value || ue()));
		}
		function fe() {
			if (O.value || !q.value) {
				q.value || (ie(), ce());
				return;
			}
			de();
		}
		return V(A, (e) => {
			!X || !e || !w.value || E.value !== "opening" || v(() => {
				X && w.value && E.value === "opening" && ue();
			});
		}), T(() => {
			X = !0, l.modelValue && fe();
		}), C(() => {
			X = !1, re.cancel();
		}), V(() => l.modelValue, (e) => {
			if (X) {
				if (e) {
					O.value = !1, fe();
					return;
				}
				O.value = !1, se();
			}
		}), V(q, (e) => {
			if (X) {
				if (!e) {
					ce();
					return;
				}
				Z = !1, l.modelValue && !w.value && !O.value && fe();
			}
		}), (e, r) => !b.value || A.value ? (D(), a(n, {
			key: 0,
			to: M.value,
			disabled: !A.value
		}, [w.value ? (D(), s("section", _({
			key: 0,
			ref_key: "notificationElement",
			ref: k
		}, e.$attrs, {
			class: ["mat-notification mat-sys-typescale-body-medium", [
				`mat-notification--${z(l).position}`,
				`mat-notification--${E.value}`,
				{
					"mat-notification--positioned": b.value,
					"mat-notification--explicit-color": z(S)
				}
			]],
			style: L.value,
			"aria-atomic": "true",
			"aria-live": "polite",
			role: "status"
		}), [
			W.value ? (D(), s("div", af, [e.$slots.icon ? P(e.$slots, "icon", { key: 0 }, void 0, !0) : (D(), a(wn, {
				key: 1,
				icon: z(l).icon,
				size: "24px",
				"aria-hidden": "true"
			}, null, 8, ["icon"]))])) : o("", !0),
			c("div", of, [
				ee.value || H.value ? (D(), s("div", sf, [ee.value ? (D(), s("span", cf, R(z(l).title), 1)) : o("", !0), H.value ? (D(), s("span", lf, R(z(l).time), 1)) : o("", !0)])) : o("", !0),
				te.value || e.$slots.default ? (D(), s("div", uf, [e.$slots.default ? P(e.$slots, "default", { key: 0 }, void 0, !0) : (D(), s(t, { key: 1 }, [u(R(z(l).text), 1)], 64))])) : o("", !0),
				G.value ? (D(), s("div", df, [e.$slots.actions ? P(e.$slots, "actions", {
					key: 0,
					actions: ne.value,
					action: le,
					close: ce
				}, void 0, !0) : (D(!0), s(t, { key: 1 }, N(ne.value, (e, t) => (D(), a(It, {
					key: `${e.text}-${t}`,
					class: "mat-notification__action mat-sys-typescale-label-large",
					"use-cursor": z(m).useCursor,
					onClick: (n) => le(e, t)
				}, {
					default: U(() => [e.icon ? (D(), a(wn, {
						key: 0,
						class: "mat-notification__action-icon",
						icon: e.icon,
						size: "18px",
						"aria-hidden": "true"
					}, null, 8, ["icon"])) : o("", !0), c("span", ff, R(e.text), 1)]),
					_: 2
				}, 1032, ["use-cursor", "onClick"]))), 128))])) : o("", !0)
			]),
			K.value ? (D(), s("div", pf, [e.$slots.close ? P(e.$slots, "close", {
				key: 0,
				close: ce
			}, void 0, !0) : (D(), a(It, {
				key: 1,
				class: "mat-notification__default-close",
				"aria-label": J.value,
				"use-cursor": z(m).useCursor,
				onClick: ce
			}, {
				default: U(() => [d(wn, {
					class: "mat-notification__close-icon",
					icon: "close",
					size: "24px",
					"optical-size": 24,
					"aria-hidden": "true"
				})]),
				_: 1
			}, 8, ["aria-label", "use-cursor"]))])) : o("", !0)
		], 16)) : o("", !0)], 8, ["to", "disabled"])) : o("", !0);
	}
}), [["__scopeId", "data-v-a5a3a475"]]), hf = ["aria-orientation"], gf = { class: "mat-toolbar__surface" }, _f = { class: "mat-toolbar__content" }, vf = 200, yf = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatToolbar",
	inheritAttrs: !1
}, {
	__name: "MatToolbar",
	props: {
		modelValue: {
			type: Boolean,
			default: !0
		},
		variant: {
			type: String,
			default: "docked",
			validator(e) {
				return [
					"docked",
					"floating",
					"floating-top",
					"floating-bottom",
					"floating-left",
					"floating-right"
				].includes(e);
			}
		},
		position: {
			type: String,
			default: "center",
			validator(e) {
				return [
					"start",
					"center",
					"end"
				].includes(e);
			}
		},
		vibrant: {
			type: Boolean,
			default: !1
		},
		app: {
			type: Boolean,
			default: !1
		},
		attach: {
			type: [
				String,
				Object,
				Boolean,
				Number
			],
			default: "body"
		},
		placeholder: {
			type: Boolean,
			default: !1
		},
		bottomPlaceholder: {
			type: [Number, String],
			default: 0,
			validator: (e) => $n(e, {
				property: "block-size",
				allowUndefined: !1
			})
		}
	},
	emits: { "update:modelValue": (e) => typeof e == "boolean" },
	setup(e) {
		let r = [
			"docked",
			"floating",
			"floating-top",
			"floating-bottom",
			"floating-left",
			"floating-right"
		];
		function l(e) {
			return e instanceof HTMLElement && e.ownerDocument === document ? e : null;
		}
		let u = $("toolbar", e), d = ee(), p = B(), m = f(), g = h(Cr, null), y = m?.vnode.props ?? {}, b = Object.prototype.hasOwnProperty.call(y, "attach"), S = j(u.modelValue), w = j(u.modelValue ? "open" : "closed"), E = j(null), O = j(null), k = j({
			blockSize: 0,
			inlineSize: 0
		}), A = i(() => r.includes(u.variant) ? u.variant === "floating" ? "floating-bottom" : u.variant : "docked"), M = i(() => [
			"start",
			"center",
			"end"
		].includes(u.position) ? u.position : "center"), N = i(() => A.value.startsWith("floating")), F = i(() => A.value === "floating-left" || A.value === "floating-right"), I = i(() => A.value === "docked" || A.value === "floating-bottom"), R = i(() => !u.attach), te = i(() => !R.value && u.app && !!g && !b), H = i(() => {
			if (R.value || !u.app) return null;
			if (te.value) return N.value ? g.freeLayer.value : null;
			if (typeof u.attach == "string") try {
				return document.querySelector(u.attach);
			} catch {
				return null;
			}
			return l(u.attach);
		}), U = i(() => {
			let e = tr(u.bottomPlaceholder, {
				property: "block-size",
				fallback: "0px"
			});
			return e === "0" ? "0px" : e;
		}), W = i(() => I.value ? U.value : "0px"), ne = i(() => [d.style, {
			"--mat-toolbar-app-bottom-offset": `${q.value?.insets.bottom ?? 0}px`,
			"--mat-toolbar-app-end-inset": `${q.value?.insets.end ?? 0}px`,
			"--mat-toolbar-app-start-inset": `${q.value?.insets.start ?? 0}px`,
			"--mat-toolbar-bottom-placeholder": W.value
		}]), G = i(() => ({
			blockSize: `${k.value.blockSize}px`,
			inlineSize: `${k.value.inlineSize}px`
		})), K = i(() => [
			`mat-toolbar--${A.value}`,
			`mat-toolbar--position-${M.value}`,
			{
				"mat-toolbar--flow": R.value,
				"mat-toolbar--app": !R.value && u.app,
				"mat-toolbar--app-root": te.value,
				"mat-toolbar--vertical": F.value,
				"mat-toolbar--vibrant": u.vibrant
			}
		]), q = L(null), J, re, Y = !1, X = !1, Z = xr(), ie = Sr({ motion: Z }), ae = !1;
		function oe() {
			Z.cancel();
		}
		function se(e) {
			Z.wait(E.value, vf, e);
		}
		async function ce() {
			oe(), S.value = !0, w.value = "opening", await v(), !(!X || !S.value || !u.modelValue || w.value !== "opening") && se(() => {
				S.value && u.modelValue && (w.value = "open");
			});
		}
		function le() {
			if (!S.value) {
				w.value = "closed";
				return;
			}
			w.value !== "closing" && ie.start({
				canStart: () => S.value && w.value !== "closing",
				duration: vf,
				getElement: () => E.value,
				isActive: () => X && !u.modelValue && S.value && w.value === "closing",
				onFinish: () => {
					S.value = !1, w.value = "closed";
				},
				onStart: () => {
					w.value = "closing";
				}
			});
		}
		function ue() {
			ae || !p.fab || N.value || (ae = !0, console.warn("MatToolbar: fab Slot 仅支持 floating variant"));
		}
		function de() {
			let e = E.value?.getBoundingClientRect();
			e && (k.value = {
				blockSize: Math.max(0, Math.ceil(Number(e.height) || 0)),
				inlineSize: Math.max(0, Math.ceil(Number(e.width) || 0))
			}, J?.update(), q.value?.update());
		}
		function fe() {
			if (!E.value) return null;
			let e = E.value.getBoundingClientRect(), t = O.value?.getBoundingClientRect();
			if (!t || t.width === 0 && t.height === 0) return e;
			let n = Math.min(e.left, t.left), r = Math.max(e.right, t.right), i = Math.min(e.top, t.top), a = Math.max(e.bottom, t.bottom);
			return {
				bottom: a,
				height: a - i,
				left: n,
				right: r,
				top: i,
				width: r - n
			};
		}
		async function pe() {
			X && (await v(), de());
		}
		function me() {
			re?.disconnect(), re = void 0, Y = !1, window.removeEventListener("resize", de), J?.unregister(), J = void 0, q.value?.unregister(), q.value = null;
		}
		async function he() {
			if (await v(), X) {
				if (!S.value || !E.value || R.value) {
					me(), ue();
					return;
				}
				Y || (Y = !0, re = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(de), re?.observe(E.value), window.addEventListener("resize", de)), te.value ? (J?.unregister(), J = void 0, !N.value && !q.value && (q.value = g.publicContext.registerEdge({
					edge: "bottom",
					element: E.value
				})), N.value && q.value && (q.value.unregister(), q.value = null)) : (q.value?.unregister(), q.value = null, J ||= ei(E.value, {
					getRect: fe,
					isBottom: () => I.value
				})), O.value && re?.observe(O.value), de(), ue();
			}
		}
		T(() => {
			X = !0, ge(), ue(), he();
		}), C(() => {
			X = !1, oe(), me();
		}), V(() => u.modelValue, (e) => {
			if (X) {
				if (e) {
					ce();
					return;
				}
				le();
			}
		}), V(S, he), V([
			A,
			M,
			U,
			() => u.app,
			() => u.attach,
			te
		], () => {
			ge(), pe(), he();
		});
		function ge() {
			R.value || u.app && !te.value && !H.value && console.warn("MatToolbar: attach 必须指向当前 document 中存在的 HTMLElement");
		}
		return (r, i) => (D(), s(t, null, [!R.value && e.placeholder && S.value && (!e.app || H.value || te.value) ? (D(), s("span", {
			key: 0,
			class: "mat-toolbar__placeholder",
			style: x(G.value),
			"aria-hidden": "true"
		}, null, 4)) : o("", !0), (D(), a(n, {
			to: H.value ?? "body",
			disabled: R.value || !e.app || te.value && !N.value
		}, [S.value && (R.value || !e.app || H.value || te.value) ? (D(), s("div", _({
			key: 0,
			ref_key: "toolbarElement",
			ref: E
		}, r.$attrs, {
			class: ["mat-toolbar", [K.value, `mat-toolbar--${w.value}`]],
			style: ne.value,
			role: "toolbar",
			"aria-orientation": F.value ? "vertical" : void 0
		}), [c("div", gf, [c("div", _f, [P(r.$slots, "default", {}, void 0, !0)])]), N.value && z(p).fab ? (D(), s("div", {
			key: 0,
			ref_key: "fabElement",
			ref: O,
			class: "mat-toolbar__fab"
		}, [P(r.$slots, "fab", {}, void 0, !0)], 512)) : o("", !0)], 16, hf)) : o("", !0)], 8, ["to", "disabled"]))], 64));
	}
}), [["__scopeId", "data-v-c377b601"]]), bf = Symbol("mat-panes"), xf = [
	"compact",
	"medium",
	"expanded",
	"large",
	"extra-large"
], Sf = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatPanes",
	inheritAttrs: !1
}, {
	__name: "MatPanes",
	props: {
		sizes: {
			type: Object,
			required: !0,
			validator(e) {
				return e !== null && !Array.isArray(e) && Object.values(e).every((e) => typeof e == "number" && Number.isFinite(e) && e >= 0);
			}
		},
		resizable: {
			type: Boolean,
			default: !0
		}
	},
	emits: {
		"update:sizes": (e) => e !== null && !Array.isArray(e) && Object.values(e).every((e) => typeof e == "number" && Number.isFinite(e) && e >= 0),
		"update:widths": (e) => e !== null && !Array.isArray(e) && Object.values(e).every((e) => typeof e == "number" && Number.isInteger(e) && e >= 0),
		"update:breakpoint": (e) => xf.includes(e)
	},
	setup(e, { emit: t }) {
		let n = $("panes", e), r = t, a = j(null), o = I([]), c = j(null), l = j(null), u = j(null), d = /* @__PURE__ */ new Map(), f, p, m, h, g, y = i(() => c.value ?? b.value), b = i(() => {
			let e = {};
			return o.forEach((t) => {
				let r = n.sizes?.[t.id];
				e[t.id] = typeof r == "number" && Number.isFinite(r) && r >= 0 ? r : 1;
			}), Object.values(e).reduce((e, t) => e + t, 0) === 0 && o.length > 0 && o.forEach((t) => {
				e[t.id] = 1;
			}), e;
		});
		function x(e, t, n) {
			return Math.min(Math.max(e, t), n);
		}
		function S(e, t) {
			return `${e}::${t}`;
		}
		function w(e) {
			return o.findIndex((t) => t.id === e);
		}
		function E(e) {
			return o.find((t) => t.id === e)?.element.value ?? null;
		}
		function k(e) {
			let t = E(e);
			return t ? t.getBoundingClientRect().width : 0;
		}
		function A(e) {
			let t = w(e);
			if (t < 0 || t >= o.length - 1) return null;
			let n = o[t], r = o[t + 1];
			return {
				key: S(n.id, r.id),
				left: n,
				right: r
			};
		}
		function M(e) {
			return y.value[e] ?? 0;
		}
		function N(e) {
			return { "--mat-pane-weight": M(e) };
		}
		function F(e) {
			return n.resizable && A(e) !== null;
		}
		function L(e) {
			return A(e) !== null;
		}
		function R(e) {
			return A(e)?.key === l.value;
		}
		function z(e) {
			let t = A(e);
			if (!t) return {};
			let n = M(t.left.id) + M(t.right.id), r = n === 0 ? 50 : Math.round(M(t.left.id) / n * 100);
			return {
				"aria-controls": t.left.id,
				"aria-label": t.left.resizeLabel.value,
				"aria-orientation": "vertical",
				"aria-valuemax": "100",
				"aria-valuemin": "0",
				"aria-valuenow": String(r)
			};
		}
		function ee() {
			return { ...y.value };
		}
		function te(e) {
			h !== void 0 && globalThis.clearTimeout(h), h = globalThis.setTimeout(() => {
				h = void 0, c.value === e && (c.value = null);
			}, 0);
		}
		function B(e) {
			let t = {};
			o.forEach((n) => {
				t[n.id] = Math.max(0, e[n.id] ?? 0);
			}), c.value = t, r("update:sizes", t), te(t);
		}
		function H(e, t, n, r, i) {
			let a = (i[e] ?? 0) + (i[t] ?? 0) || 2, o = r === 0 ? .5 : x(n / r, 0, 1), s = { ...i };
			return s[e] = a * o, s[t] = a - s[e], s;
		}
		function U(e) {
			let t = A(e);
			if (!t) return null;
			let n = k(t.left.id), r = k(t.right.id);
			return {
				leftWidth: n,
				rightWidth: r,
				totalWidth: n + r
			};
		}
		function W(e, t) {
			if (!n.resizable || f || t.button !== void 0 && t.button !== 0) return;
			let r = A(e), i = U(e);
			!r || !i || (t.preventDefault(), t.currentTarget?.setPointerCapture?.(t.pointerId), l.value = r.key, f = {
				boundary: r,
				changed: !1,
				metrics: i,
				pointerId: t.pointerId,
				startWeights: ee(),
				startX: t.clientX
			});
		}
		function ne(e, t) {
			if (!f || f.pointerId !== t.pointerId) return;
			let n = A(e);
			if (!n || n.key !== f.boundary.key) return;
			let r = x(f.metrics.leftWidth + t.clientX - f.startX, 0, f.metrics.totalWidth);
			c.value = H(n.left.id, n.right.id, r, f.metrics.totalWidth, f.startWeights), f.changed = !0;
		}
		let G = oa(({ event: e, id: t }) => {
			ne(t, e);
		});
		function K(e, t) {
			!f || f.pointerId !== t.pointerId || G.schedule({
				event: t,
				id: e
			});
		}
		function q(e, t, n) {
			if (!f || f.pointerId !== t.pointerId) return;
			n ? G.flush() : G.cancel();
			let r = A(e), i = f.changed, a = c.value;
			if (f = void 0, l.value = null, n && i && a && r) {
				B(a);
				return;
			}
			c.value = null;
		}
		function J(e, t) {
			let r = A(e);
			if (!r || !n.resizable) return;
			let i = {
				ArrowLeft: -1,
				ArrowRight: 1
			}[t.key], a = U(e), o = ee(), s = o[r.left.id] + o[r.right.id] || 2, c = a?.totalWidth || 100, l = c * (o[r.left.id] / s), u;
			if (i !== void 0) u = x(l + i * (t.shiftKey ? 64 : 16), 0, c);
			else if (t.key === "Home") u = 0;
			else if (t.key === "End") u = c;
			else if (t.key === "Enter") {
				let e = r.key, t = o[r.left.id];
				t === 0 ? u = c * (d.get(e) ?? .5) : (d.set(e, t / s), u = 0);
			} else return;
			t.preventDefault(), B(H(r.left.id, r.right.id, u, c, o));
		}
		function re(e) {
			return o.some((t) => t.id === e.id) && console.warn(`MatPanes: Pane id 必须唯一，重复值为 ${e.id}`), o.push(e), () => {
				let t = o.indexOf(e);
				t !== -1 && o.splice(t, 1);
			};
		}
		function Y() {
			let e = /* @__PURE__ */ new Set();
			o.forEach((t) => {
				e.has(t.id) || (e.add(t.id), t.id in n.sizes || console.warn(`MatPanes: sizes 缺少 Pane ${t.id} 的权重`));
			});
		}
		function X() {
			let e = {};
			return o.forEach((t) => {
				let n = t.element.value;
				n && (e[t.id] = Math.max(0, Math.round(n.getBoundingClientRect().width)));
			}), e;
		}
		function Z(e, t) {
			let n = Object.keys(e ?? {}), r = Object.keys(t);
			return n.length === r.length && r.every((n) => e[n] === t[n]);
		}
		function ie() {
			m = void 0;
			let e = X();
			Z(g, e) || (g = e, r("update:widths", e));
		}
		function ae(e = !1) {
			m !== void 0 && globalThis.clearTimeout(m), m = globalThis.setTimeout(ie, e ? 0 : 100);
		}
		function oe() {
			typeof globalThis.ResizeObserver == "function" && (p ||= new globalThis.ResizeObserver(() => {
				ae();
			}), p.disconnect(), a.value && p.observe(a.value), o.forEach((e) => {
				e.element.value && p.observe(e.element.value);
			}));
		}
		function se(e) {
			return e < 600 ? "compact" : e < 840 ? "medium" : e < 1200 ? "expanded" : e < 1600 ? "large" : "extra-large";
		}
		function ce(e = !1) {
			let t = se(globalThis.window === void 0 ? 0 : globalThis.window.innerWidth);
			(e || u.value !== t) && (u.value = t, r("update:breakpoint", t));
		}
		function le() {
			ce();
		}
		return O(bf, {
			getHandleAttributes: z,
			getPaneStyle: N,
			hasBoundary: L,
			handleKeyDown: J,
			handlePointerDown: W,
			handlePointerMove: K,
			isBoundaryActive: R,
			isHandleVisible: F,
			registerPane: re,
			finishPointerInteraction: q
		}), V(() => o.map((e) => e.id), async () => {
			await v(), Y(), oe(), ae();
		}, {
			flush: "post",
			immediate: !0
		}), V(() => n.sizes, () => {
			c.value = null;
		}, { deep: !0 }), T(() => {
			ce(!0), oe(), ae(!0), globalThis.window !== void 0 && globalThis.window.addEventListener("resize", le);
		}), C(() => {
			G.cancel(), globalThis.window !== void 0 && globalThis.window.removeEventListener("resize", le), p?.disconnect(), m !== void 0 && globalThis.clearTimeout(m), h !== void 0 && globalThis.clearTimeout(h);
		}), (e, t) => (D(), s("div", _({
			ref_key: "root",
			ref: a
		}, e.$attrs, { class: "mat-panes" }), [P(e.$slots, "default", {}, void 0, !0)], 16));
	}
}), [["__scopeId", "data-v-e119bd21"]]), Cf = ["id"], wf = {
	key: 0,
	class: "mat-pane__separator"
}, Tf = [
	"aria-controls",
	"aria-label",
	"aria-orientation",
	"aria-valuemax",
	"aria-valuemin",
	"aria-valuenow"
], Ef = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatPane",
	inheritAttrs: !1
}, {
	__name: "MatPane",
	props: {
		id: {
			type: String,
			required: !0,
			validator(e) {
				return e.length > 0;
			}
		},
		resizeLabel: {
			type: String,
			default: void 0
		}
	},
	setup(e) {
		let n = $("pane", e), r = h(bf, null), a = j(null), l = i(() => n.resizeLabel), u, d = i(() => r?.getPaneStyle(n.id) ?? { "--mat-pane-weight": 1 }), f = i(() => !!r?.hasBoundary(n.id)), p = i(() => !!r?.isHandleVisible(n.id)), m = i(() => r?.getHandleAttributes(n.id) ?? {}), g = i(() => !!r?.isBoundaryActive(n.id));
		function v() {
			u?.(), u = void 0, r && (u = r.registerPane({
				element: a,
				id: n.id,
				resizeLabel: l
			}));
		}
		return T(v), V(() => n.id, v), C(() => u?.()), (i, l) => (D(), s(t, null, [c("div", _({
			ref_key: "root",
			ref: a
		}, i.$attrs, {
			id: z(n).id,
			class: "mat-pane",
			style: d.value
		}), [P(i.$slots, "default", {}, void 0, !0)], 16, Cf), f.value ? (D(), s("div", wf, [p.value ? (D(), s("div", {
			key: 0,
			class: y(["mat-pane__handle", { "mat-pane__handle--active": g.value }]),
			role: "separator",
			"aria-controls": m.value["aria-controls"],
			"aria-label": m.value["aria-label"],
			"aria-orientation": m.value["aria-orientation"],
			"aria-valuemax": m.value["aria-valuemax"],
			"aria-valuemin": m.value["aria-valuemin"],
			"aria-valuenow": m.value["aria-valuenow"],
			tabindex: "0",
			onKeydown: l[0] ||= (t) => z(r).handleKeyDown(e.id, t),
			onLostpointercapture: l[1] ||= (t) => z(r).finishPointerInteraction(e.id, t, !1),
			onPointercancel: l[2] ||= (t) => z(r).finishPointerInteraction(e.id, t, !1),
			onPointerdown: l[3] ||= (t) => z(r).handlePointerDown(e.id, t),
			onPointermove: l[4] ||= (t) => z(r).handlePointerMove(e.id, t),
			onPointerup: l[5] ||= (t) => z(r).finishPointerInteraction(e.id, t, !0)
		}, null, 42, Tf)) : o("", !0)])) : o("", !0)], 64));
	}
}), [["__scopeId", "data-v-1bf28501"]]), Df = Symbol("mat-navigation-rail"), Of = {
	key: 0,
	class: "mat-navigation-item__icon-wrap mat-navigation-rail-item__icon-wrap mat-navigation-bar-item__icon-wrap"
}, kf = { class: "mat-navigation-item__label-wrap mat-navigation-rail-item__label-wrap mat-navigation-bar-item__label-wrap" }, Af = {
	key: 0,
	class: "mat-navigation-item__spacer mat-navigation-rail-item__spacer",
	"aria-hidden": "true"
}, jf = {
	key: 1,
	class: "mat-navigation-item__trailing mat-navigation-rail-item__trailing"
}, Mf = {
	key: 0,
	class: "mat-navigation-item__spacer mat-navigation-rail-item__spacer",
	"aria-hidden": "true"
}, Nf = {
	key: 1,
	class: "mat-navigation-item__trailing mat-navigation-rail-item__trailing"
}, Pf = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatNavigationItem",
	inheritAttrs: !1
}, {
	__name: "MatNavigationItem",
	props: {
		value: {
			type: [
				String,
				Number,
				Boolean
			],
			default: void 0
		},
		icon: {
			type: String,
			default: void 0
		},
		badge: {
			type: Object,
			default: void 0
		},
		href: {
			type: String,
			default: void 0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		componentName: {
			type: String,
			default: "MatNavigationItem"
		}
	},
	emits: { click: (e) => e instanceof MouseEvent },
	setup(e, { emit: n }) {
		let r = [
			"top-start",
			"top",
			"top-end",
			"end",
			"bottom-end",
			"bottom",
			"bottom-start",
			"start"
		], l = $("navigationItem", e), u = n, d = B(), f = h(Pt, Nt), p = h(Df, null), m = j(null), g = i(() => p?.expanded.value ?? !1), v = i(() => p?.fullWidth.value ?? !1), b = i(() => p?.orientation.value === "horizontal"), x = i(() => p?.isSelected(l.value) ?? !1), S = i(() => !!(d.icon || l.icon && l.icon.trim())), C = i(() => S.value || !g.value), w = i(() => S.value ? l.icon : "circle"), T = i(() => {
			let e = l.badge;
			return e ? {
				content: g.value ? void 0 : e.content,
				dot: !g.value && e.dot,
				location: r.includes(e.location) ? e.location : "top-end",
				color: e.color
			} : null;
		}), E = i(() => bi("label", g.value && !b.value ? "large" : "medium")), O = i(() => bi("label", "medium")), k = i(() => ({
			"mat-navigation-item": !0,
			"mat-navigation-rail-item": !b.value,
			"mat-navigation-bar-item": b.value,
			"mat-navigation-item--selected": x.value,
			"mat-navigation-rail-item--selected": x.value,
			"mat-navigation-bar-item--selected": x.value,
			"mat-navigation-item--disabled": l.disabled,
			"mat-navigation-rail-item--disabled": l.disabled,
			"mat-navigation-bar-item--disabled": l.disabled,
			"mat-navigation-item--expanded": g.value,
			"mat-navigation-rail-item--expanded": g.value,
			"mat-navigation-item--collapsed": !g.value,
			"mat-navigation-rail-item--collapsed": !g.value,
			"mat-navigation-item--horizontal": b.value,
			"mat-navigation-rail-item--horizontal": b.value,
			"mat-navigation-bar-item--horizontal": b.value,
			"mat-navigation-item--full-width": v.value,
			"mat-navigation-rail-item--full-width": v.value
		}));
		V(() => l.badge?.location, (e) => {}, { immediate: !0 });
		function A(e) {
			l.disabled || p?.requestSelection(l.value), u("click", e);
		}
		return (e, n) => (D(), a(It, _(e.$attrs, {
			class: ["mat-navigation-item", k.value],
			"aria-current": x.value ? "page" : void 0,
			disabled: z(l).disabled,
			"focus-ring": !1,
			href: z(l).href,
			"ripple-target": m.value,
			"use-cursor": z(f).useCursor,
			onClick: A
		}), {
			default: U(() => [
				c("span", {
					ref_key: "indicator",
					ref: m,
					class: "mat-navigation-item__indicator mat-navigation-rail-item__indicator mat-navigation-bar-item__indicator"
				}, [
					C.value ? (D(), s("span", Of, [T.value ? (D(), a(so, {
						key: 0,
						color: T.value.color,
						content: T.value.content,
						dot: T.value.dot,
						location: T.value.location
					}, {
						default: U(() => [z(d).icon ? P(e.$slots, "icon", {
							key: 0,
							selected: x.value
						}, void 0, !0) : (D(), a(wn, {
							key: 1,
							fill: +!!x.value,
							icon: w.value,
							class: "mat-navigation-item__icon mat-navigation-rail-item__icon mat-navigation-bar-item__icon",
							"aria-hidden": "true"
						}, null, 8, ["fill", "icon"]))]),
						_: 3
					}, 8, [
						"color",
						"content",
						"dot",
						"location"
					])) : (D(), s(t, { key: 1 }, [z(d).icon ? P(e.$slots, "icon", {
						key: 0,
						selected: x.value
					}, void 0, !0) : (D(), a(wn, {
						key: 1,
						fill: +!!x.value,
						icon: w.value,
						class: "mat-navigation-item__icon mat-navigation-rail-item__icon mat-navigation-bar-item__icon",
						"aria-hidden": "true"
					}, null, 8, ["fill", "icon"]))], 64))])) : o("", !0),
					c("span", kf, [c("span", { class: y([
						"mat-navigation-item__label",
						"mat-navigation-rail-item__label",
						"mat-navigation-bar-item__label",
						E.value
					]) }, [P(e.$slots, "default", {}, void 0, !0)], 2)]),
					v.value ? (D(), s(t, { key: 1 }, [e.$slots.trailing ? (D(), s("span", Af)) : o("", !0), e.$slots.trailing ? (D(), s("span", jf, [P(e.$slots, "trailing", {
						expanded: g.value,
						selected: x.value
					}, void 0, !0)])) : o("", !0)], 64)) : o("", !0)
				], 512),
				c("span", { class: y([
					"mat-navigation-item__label",
					"mat-navigation-rail-item__label",
					"mat-navigation-bar-item__label",
					O.value
				]) }, [P(e.$slots, "default", {}, void 0, !0)], 2),
				v.value ? o("", !0) : (D(), s(t, { key: 0 }, [e.$slots.trailing ? (D(), s("span", Mf)) : o("", !0), e.$slots.trailing ? (D(), s("span", Nf, [P(e.$slots, "trailing", {
					expanded: g.value,
					selected: x.value
				}, void 0, !0)])) : o("", !0)], 64))
			]),
			_: 3
		}, 16, [
			"class",
			"aria-current",
			"disabled",
			"href",
			"ripple-target",
			"use-cursor"
		]));
	}
}), [["__scopeId", "data-v-e04a46da"]]), Ff = /*@__PURE__*/ Object.assign({
	name: "MatNavigationRailItem",
	inheritAttrs: !1
}, {
	__name: "MatNavigationRailItem",
	props: {
		value: {
			type: [
				String,
				Number,
				Boolean
			],
			default: void 0
		},
		icon: {
			type: String,
			default: void 0
		},
		badge: {
			type: Object,
			default: void 0
		},
		href: {
			type: String,
			default: void 0
		},
		disabled: {
			type: Boolean,
			default: !1
		}
	},
	emits: { click: (e) => e instanceof MouseEvent },
	setup(e, { emit: t }) {
		let n = $("navigationRailItem", e), r = t;
		return (e, t) => (D(), a(Pf, _({
			...e.$attrs,
			...z(n)
		}, {
			"component-name": "MatNavigationRailItem",
			onClick: t[0] ||= (e) => r("click", e)
		}), l({ _: 2 }, [N(e.$slots, (t, n) => ({
			name: n,
			fn: U((t) => [P(e.$slots, n, b(p(t)))])
		}))]), 1040));
	}
}), If = { class: "mat-navigation-rail__layout" }, Lf = {
	key: 0,
	class: "mat-navigation-rail__header"
}, Rf = {
	key: 1,
	class: "mat-navigation-rail__content"
}, zf = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatNavigationRail",
	inheritAttrs: !1
}, {
	__name: "MatNavigationRail",
	props: {
		modelValue: {
			type: [
				String,
				Number,
				Boolean
			],
			default: null
		},
		expanded: {
			type: Boolean,
			default: !1
		},
		width: {
			type: [Number, String],
			default: void 0,
			validator: (e) => $n(e, { property: "inline-size" })
		},
		fullWidth: {
			type: Boolean,
			default: !1
		},
		collapsible: {
			type: Boolean,
			default: !1
		},
		layout: {
			type: String,
			default: "standard",
			validator(e) {
				return ["standard", "modal"].includes(e);
			}
		},
		hideOnCollapse: {
			type: Boolean,
			default: !1
		},
		alignment: {
			type: String,
			default: "start",
			validator(e) {
				return [
					"start",
					"center",
					"end"
				].includes(e);
			}
		},
		openIcon: {
			type: String,
			default: "menu"
		},
		closeIcon: {
			type: String,
			default: "menu_open"
		},
		openLabel: {
			type: String,
			default: "展开导航"
		},
		attach: {
			type: [String, Object],
			default: void 0
		},
		placeholder: {
			type: Boolean,
			default: !1
		},
		bordered: {
			type: Boolean,
			default: !1
		},
		containerColor: {
			type: Boolean,
			default: !1
		},
		open: {
			type: Boolean,
			default: void 0
		},
		safeArea: {
			type: [
				Boolean,
				Number,
				String
			],
			default: !0
		},
		safeAreaSize: {
			type: [Number, String],
			default: void 0
		},
		mode: {
			type: String,
			default: void 0,
			validator(e) {
				return e === void 0 || [
					"docked",
					"flow",
					"sticky",
					"fixed"
				].includes(e);
			}
		},
		transition: {
			type: Boolean,
			default: !0
		},
		zIndex: {
			type: [Number, String],
			default: void 0
		}
	},
	emits: {
		"update:modelValue": (e) => [
			"string",
			"number",
			"boolean"
		].includes(typeof e),
		"update:expanded": (e) => typeof e == "boolean",
		"update:open": (e) => typeof e == "boolean"
	},
	setup(e, { expose: n, emit: l }) {
		let u = $("navigationRail", e), f = l, p = h(Pt, Nt), v = B(), b = ee(), S = h(Ni, null), w = i(() => {
			let e = { ...b };
			return delete e.app, e;
		}), T = j(null), E = i(() => u.mode === void 0 ? S ? "docked" : "flow" : u.mode), k = i(() => u.layout === "modal"), A = i(() => u.hideOnCollapse && !u.expanded), M = j(u.expanded), N = j(!A.value), F = i(() => N.value && !!v.header), I = i(() => u.expanded), L = i(() => u.open === void 0 ? u.hideOnCollapse || k.value ? u.expanded : !0 : u.open), R = xr(), te = Sr({ motion: R });
		function H() {
			if (R.cancel(), u.expanded || !A.value) {
				M.value = u.expanded, N.value = !0;
				return;
			}
			te.start({
				canStart: () => A.value,
				duration: Ei.exit,
				getElement: () => T.value?.hostElement,
				isActive: () => A.value && N.value && !!T.value?.hostElement,
				onFinish: () => {
					M.value = !1, N.value = !1;
				},
				onStart: () => {
					N.value = !0;
				}
			});
		}
		V(() => u.expanded, H);
		function W(e) {
			return e.type === Ff || e.type?.name === "MatNavigationRailItem" || e.type === Pf || e.type?.name === "MatNavigationItem";
		}
		function ne(e) {
			if (W(e)) return !0;
			let t = e.type?.name || e.type?.__name;
			return !!(t === "MatFab" || t === "MatBtn" || t === "MatActionBase" || t === "MatSpacer" || e.props && (e.props["data-rail-action"] !== void 0 || e.props.collapsibleVisible !== void 0));
		}
		function G(e) {
			return g(e) ? e.type === t && Array.isArray(e.children) ? m(t, { key: e.key }, e.children.map(G)) : W(e) || I.value || ne(e) ? e : r(e, { hidden: !0 }) : e;
		}
		function K() {
			return v.default?.({
				expanded: u.expanded,
				orientation: "vertical"
			}).map(G);
		}
		let q = i(() => {
			if (u.width !== void 0) {
				let e = tr(u.width, { property: "inline-size" });
				if (e !== void 0) return e === "0" ? "0" : e;
			}
			return u.expanded || k.value ? "var(--mat-navigation-rail-expanded-width, 240px)" : "var(--mat-navigation-rail-collapsed-width, 80px)";
		}), J = i(() => ({
			"mat-navigation-rail": !0,
			"mat-navigation-rail-host": !0,
			"mat-navigation-rail-host--vertical": !0,
			"mat-navigation-rail-host--expanded": u.expanded,
			"mat-navigation-rail-host--collapsed": !u.expanded,
			"mat-navigation-rail-host--modal": k.value,
			"mat-navigation-rail-host--hidden": A.value,
			"mat-navigation-rail--expanded": u.expanded,
			"mat-navigation-rail--collapsed": !u.expanded,
			"mat-navigation-rail--modal": k.value && u.expanded,
			"mat-navigation-rail--with-header": F.value,
			"mat-navigation-rail--explicit-container-color": u.containerColor && !k.value
		})), re = i(() => {
			let e = {};
			if (u.width !== void 0) {
				let t = tr(u.width, { property: "inline-size" });
				t !== void 0 && (e["--mat-navigation-rail-expanded-width"] = t);
			}
			return k.value && (e.maxInlineSize = S?.rootElement?.value ? "calc(100% - var(--mat-navigation-rail-modal-edge-space, 8px))" : "calc(100dvi - var(--mat-navigation-rail-modal-edge-space, 8px))"), e;
		});
		function Y(e) {
			f("update:open", e), !e && (k.value || u.hideOnCollapse) && f("update:expanded", !1);
		}
		return O(Df, {
			expanded: i(() => u.expanded),
			fullWidth: i(() => u.fullWidth),
			orientation: i(() => "vertical"),
			isSelected: (e) => e !== void 0 && Object.is(u.modelValue, e),
			requestSelection: (e) => {
				e !== void 0 && !Object.is(u.modelValue, e) && f("update:modelValue", e);
			},
			useCursor: p.useCursor
		}), C(() => {
			R.cancel();
		}), n({
			asideRef: T,
			hostElement: i(() => T.value?.hostElement)
		}), (e, t) => (D(), a(ia, _({
			ref_key: "asideRef",
			ref: T,
			as: "nav",
			location: "start",
			attach: z(u).attach,
			placeholder: z(u).placeholder,
			bordered: z(u).bordered,
			modal: k.value,
			open: L.value,
			"block-size": q.value,
			"safe-area": z(u).safeArea,
			"safe-area-size": z(u).safeAreaSize,
			mode: E.value,
			transition: z(u).transition,
			"z-index": z(u).zIndex,
			"scrim-class": "mat-navigation-rail__scrim",
			"close-on-back": !0,
			class: J.value,
			style: re.value
		}, w.value, { "onUpdate:open": Y }), {
			placeholder: U(({ style: e }) => [c("span", {
				class: "mat-navigation-rail__placeholder mat-aside__placeholder",
				style: x(e),
				"aria-hidden": "true"
			}, null, 4)]),
			default: U(() => [d(Hc, {
				class: "mat-navigation-rail__scroll-area",
				orientation: "vertical",
				"bar-width": "thin",
				"shadow-length": 0,
				"no-scroll-padding": ""
			}, {
				default: U(() => [c("div", If, [F.value && N.value ? (D(), s("div", Lf, [P(e.$slots, "header", { expanded: z(u).expanded }, void 0, !0)])) : o("", !0), N.value ? (D(), s("div", Rf, [c("div", { class: y(["mat-navigation-rail__destinations", [`mat-navigation-rail__destinations--${z(u).alignment}`, { "mat-navigation-rail__destinations--show-custom-content": I.value }]]) }, [d(K)], 2)])) : o("", !0)])]),
				_: 3
			})]),
			_: 3
		}, 16, [
			"attach",
			"placeholder",
			"bordered",
			"modal",
			"open",
			"block-size",
			"safe-area",
			"safe-area-size",
			"mode",
			"transition",
			"z-index",
			"class",
			"style"
		]));
	}
}), [["__scopeId", "data-v-25633977"]]), Bf = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatNavigationBar",
	inheritAttrs: !1
}, {
	__name: "MatNavigationBar",
	props: {
		modelValue: {
			type: [
				String,
				Number,
				Boolean
			],
			default: null
		},
		alignment: {
			type: String,
			default: "center",
			validator(e) {
				return [
					"start",
					"center",
					"end"
				].includes(e);
			}
		},
		app: {
			type: Boolean,
			default: !1
		},
		attach: {
			type: [String, Object],
			default: "body"
		},
		placeholder: {
			type: Boolean,
			default: !1
		},
		height: {
			type: [Number, String],
			default: void 0,
			validator: (e) => e === void 0 || $n(e, {
				property: "block-size",
				positive: !0
			})
		},
		safeArea: {
			type: [
				Boolean,
				Number,
				String
			],
			default: !0
		},
		safeAreaSize: {
			type: [Number, String],
			default: void 0
		},
		bordered: {
			type: Boolean,
			default: !1
		},
		open: {
			type: Boolean,
			default: void 0
		},
		transition: {
			type: Boolean,
			default: !0
		},
		mode: {
			type: String,
			default: void 0,
			validator(e) {
				return e === void 0 || [
					"docked",
					"flow",
					"sticky",
					"fixed"
				].includes(e);
			}
		},
		zIndex: {
			type: [Number, String],
			default: void 0
		}
	},
	emits: {
		"update:modelValue": (e) => [
			"string",
			"number",
			"boolean"
		].includes(typeof e),
		"update:open": (e) => typeof e == "boolean"
	},
	setup(e, { expose: t, emit: n }) {
		let r = $("navigationBar", e), o = n, s = h(Pt, Nt), l = h(Ii, null), u = j(null), d = f()?.vnode.props ?? {}, p = i(() => Object.prototype.hasOwnProperty.call(d, "attach") && d.attach !== void 0), m = i(() => p.value ? r.attach : void 0), g = i(() => {
			if (r.mode !== void 0) return r.mode;
			if (!r.app) return l ? "docked" : "flow";
		}), v = i(() => r.height === void 0 ? 64 : r.height);
		return O(Df, {
			expanded: i(() => !1),
			fullWidth: i(() => !1),
			orientation: i(() => "horizontal"),
			isSelected: (e) => e !== void 0 && Object.is(r.modelValue, e),
			requestSelection: (e) => {
				e !== void 0 && !Object.is(r.modelValue, e) && o("update:modelValue", e);
			},
			useCursor: s.useCursor
		}), t({
			asideRef: u,
			hostElement: i(() => u.value?.hostElement)
		}), (e, t) => (D(), a(ia, _({
			ref_key: "asideRef",
			ref: u,
			as: "nav",
			location: "bottom",
			app: z(r).app,
			attach: m.value,
			placeholder: z(r).placeholder,
			"block-size": v.value,
			"safe-area": z(r).safeArea,
			"safe-area-size": z(r).safeAreaSize,
			bordered: z(r).bordered,
			open: z(r).open,
			transition: z(r).transition,
			mode: g.value,
			"z-index": z(r).zIndex,
			class: "mat-navigation-bar"
		}, e.$attrs, { "onUpdate:open": t[0] ||= (e) => o("update:open", e) }), {
			default: U(() => [c("div", { class: y(["mat-navigation-bar__content", `mat-navigation-bar__content--${z(r).alignment}`]) }, [P(e.$slots, "default", {}, void 0, !0)], 2)]),
			_: 3
		}, 16, [
			"app",
			"attach",
			"placeholder",
			"block-size",
			"safe-area",
			"safe-area-size",
			"bordered",
			"open",
			"transition",
			"mode",
			"z-index"
		]));
	}
}), [["__scopeId", "data-v-a6a8d1ff"]]), Vf = /*@__PURE__*/ Object.assign({
	name: "MatNavigationBarItem",
	inheritAttrs: !1
}, {
	__name: "MatNavigationBarItem",
	props: {
		value: {
			type: [
				String,
				Number,
				Boolean
			],
			default: void 0
		},
		icon: {
			type: String,
			default: void 0
		},
		badge: {
			type: Object,
			default: void 0
		},
		href: {
			type: String,
			default: void 0
		},
		disabled: {
			type: Boolean,
			default: !1
		}
	},
	emits: { click: (e) => e instanceof MouseEvent },
	setup(e, { emit: t }) {
		let n = $("navigationBarItem", e), r = t;
		return (e, t) => (D(), a(Pf, _({
			...e.$attrs,
			...z(n)
		}, {
			"component-name": "MatNavigationBarItem",
			onClick: t[0] ||= (e) => r("click", e)
		}), l({ _: 2 }, [N(e.$slots, (t, n) => ({
			name: n,
			fn: U((t) => [P(e.$slots, n, b(p(t)))])
		}))]), 1040));
	}
}), Hf = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatNavigationDrawer",
	inheritAttrs: !1
}, {
	__name: "MatNavigationDrawer",
	props: {
		modelValue: {
			type: [
				String,
				Number,
				Boolean
			],
			default: null
		},
		expanded: {
			type: Boolean,
			default: !1
		},
		width: {
			type: [Number, String],
			default: void 0,
			validator: (e) => $n(e, { property: "inline-size" })
		},
		layout: {
			type: String,
			default: "standard",
			validator(e) {
				return ["standard", "modal"].includes(e);
			}
		},
		alignment: {
			type: String,
			default: "start",
			validator(e) {
				return [
					"start",
					"center",
					"end"
				].includes(e);
			}
		},
		attach: {
			type: [String, Object],
			default: void 0
		},
		placeholder: {
			type: Boolean,
			default: !1
		},
		bordered: {
			type: Boolean,
			default: !1
		},
		containerColor: {
			type: Boolean,
			default: !1
		},
		safeArea: {
			type: [
				Boolean,
				Number,
				String
			],
			default: !0
		},
		safeAreaSize: {
			type: [Number, String],
			default: void 0
		},
		mode: {
			type: String,
			default: void 0,
			validator(e) {
				return e === void 0 || [
					"docked",
					"flow",
					"sticky",
					"fixed"
				].includes(e);
			}
		}
	},
	emits: {
		"update:modelValue": (e) => [
			"string",
			"number",
			"boolean"
		].includes(typeof e),
		"update:expanded": (e) => typeof e == "boolean"
	},
	setup(e, { emit: t }) {
		let n = $("navigationDrawer", e), r = t;
		return (e, t) => (D(), a(zf, _(e.$attrs, {
			class: "mat-navigation-drawer",
			"model-value": z(n).modelValue,
			expanded: z(n).expanded,
			width: z(n).width,
			layout: z(n).layout,
			alignment: z(n).alignment,
			bordered: z(n).bordered,
			"container-color": z(n).containerColor,
			attach: z(n).attach,
			placeholder: z(n).placeholder,
			"safe-area": z(n).safeArea,
			"safe-area-size": z(n).safeAreaSize,
			mode: z(n).mode,
			"full-width": !0,
			collapsible: !0,
			"hide-on-collapse": !0,
			"onUpdate:modelValue": t[0] ||= (e) => r("update:modelValue", e),
			"onUpdate:expanded": t[1] ||= (e) => r("update:expanded", e)
		}), l({ _: 2 }, [N(e.$slots, (t, n) => ({
			name: n,
			fn: U((t) => [P(e.$slots, n, b(p(t)), void 0, !0)])
		}))]), 1040, [
			"model-value",
			"expanded",
			"width",
			"layout",
			"alignment",
			"bordered",
			"container-color",
			"attach",
			"placeholder",
			"safe-area",
			"safe-area-size",
			"mode"
		]));
	}
}), [["__scopeId", "data-v-beef4203"]]), Uf = ["aria-hidden"], Wf = { class: "mat-navigation-group__items" }, Gf = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({
	name: "MatNavigationGroup",
	inheritAttrs: !1
}, {
	__name: "MatNavigationGroup",
	props: {
		expanded: {
			type: Boolean,
			default: !1
		},
		modelValue: {
			type: Boolean,
			default: void 0
		},
		title: {
			type: String,
			default: void 0
		},
		indent: {
			type: [Number, String],
			default: 16
		}
	},
	emits: {
		"update:expanded": (e) => typeof e == "boolean",
		"update:modelValue": (e) => typeof e == "boolean"
	},
	setup(e, { emit: t }) {
		let n = $("navigationGroup", e), r = t, a = j(n.modelValue ?? n.expanded);
		V(() => n.modelValue, (e) => {
			e !== void 0 && (a.value = e);
		}), V(() => n.expanded, (e) => {
			n.modelValue === void 0 && (a.value = e);
		});
		let o = i(() => a.value);
		function l() {
			let e = !o.value;
			a.value = e, r("update:expanded", e), r("update:modelValue", e);
		}
		let u = i(() => ({ "--mat-navigation-group-indent": tr(n.indent, {
			property: "inline-size",
			fallback: "16px"
		}) }));
		return (e, t) => (D(), s("div", _(e.$attrs, {
			class: ["mat-navigation-group", { "mat-navigation-group--expanded": o.value }],
			style: u.value
		}), [P(e.$slots, "activator", {
			expanded: o.value,
			toggle: l
		}, void 0, !0), c("div", {
			class: "mat-navigation-group__content",
			"aria-hidden": o.value ? void 0 : "true"
		}, [c("div", Wf, [P(e.$slots, "default", {}, void 0, !0)])], 8, Uf)], 16));
	}
}), [["__scopeId", "data-v-687ee2f6"]]), Kf = /* @__PURE__ */ new WeakMap();
function qf(e) {
	return typeof e == "function" ? {
		handler: e,
		options: {}
	} : e && typeof e == "object" ? {
		handler: e.handler,
		options: e.options ?? {}
	} : { options: {} };
}
function Jf(e, t) {
	if (typeof IntersectionObserver > "u") return;
	let { handler: n, options: r } = qf(t.value), i = new IntersectionObserver((t, r) => {
		let i = Kf.get(e);
		if (!i || i.observer !== r) return;
		let a = t.some((e) => e.isIntersecting), o = !i.initialized;
		i.initialized = !0, n && !(i.quiet && o) && n(a, t, r), i.once && a && (r.unobserve(e), Kf.delete(e));
	}, r);
	Kf.set(e, {
		handler: n,
		observer: i,
		once: !!t.modifiers?.once,
		quiet: !!t.modifiers?.quiet,
		initialized: !1
	}), i.observe(e);
}
function Yf(e) {
	let t = Kf.get(e);
	t && (t.observer.unobserve(e), Kf.delete(e));
}
var Xf = {
	mounted: Jf,
	updated(e, t) {
		Kf.has(e) && (Yf(e), Jf(e, t));
	},
	unmounted: Yf
}, Zf = [
	{
		name: "MatBtn",
		tag: "mat-btn",
		aliases: [],
		defaults: [
			"block",
			"variant",
			"size",
			"shape",
			"width",
			"icon",
			"fill",
			"prefix",
			"suffix",
			"label",
			"color",
			"toggle",
			"selected",
			"value",
			"disabled",
			"loading",
			"type",
			"morph"
		]
	},
	{
		name: "MatAppRoot",
		tag: "mat-app-root",
		aliases: [],
		defaults: [
			"as",
			"fillViewport",
			"scrollable"
		]
	},
	{
		name: "MatAppBar",
		tag: "mat-app-bar",
		aliases: [],
		defaults: [
			"variant",
			"content",
			"align",
			"app",
			"attach",
			"scrollTarget",
			"scrollTimeline",
			"placeholder",
			"safeArea",
			"safeAreaSize",
			"bordered",
			"mode",
			"zIndex",
			"transition"
		]
	},
	{
		name: "MatSearch",
		tag: "mat-search",
		aliases: [],
		defaults: [
			"label",
			"placeholder",
			"disabled",
			"readonly",
			"maxLength"
		]
	},
	{
		name: "MatBtnGroup",
		tag: "mat-btn-group",
		aliases: [],
		defaults: [
			"block",
			"variant",
			"size",
			"shape",
			"color",
			"disabled",
			"selection",
			"selected",
			"required",
			"fullWidth"
		]
	},
	{
		name: "MatFab",
		tag: "mat-fab",
		aliases: [],
		defaults: [
			"size",
			"icon",
			"label",
			"expanded",
			"color",
			"disabled",
			"type",
			"app",
			"position"
		]
	},
	{
		name: "MatFabMenu",
		tag: "mat-fab-menu",
		aliases: [],
		defaults: [
			"size",
			"icon",
			"label",
			"closeIcon",
			"closeLabel",
			"color",
			"disabled",
			"type",
			"closeOnClick",
			"closeOnEsc",
			"closeOnClickOutside"
		]
	},
	{
		name: "MatIcon",
		tag: "mat-icon",
		aliases: [],
		defaults: [
			"icon",
			"src",
			"size",
			"fill",
			"weight",
			"grade",
			"opticalSize",
			"color",
			"fontColor",
			"as",
			"iconClass"
		]
	},
	{
		name: "MatImage",
		tag: "mat-image",
		aliases: [],
		defaults: [
			"src",
			"radius",
			"fit",
			"outline",
			"aspectRatio",
			"imgClass",
			"imgStyle"
		]
	},
	{
		name: "MatCarousel",
		tag: "mat-carousel",
		aliases: [],
		defaults: ["variant", "switchOnClick"]
	},
	{
		name: "MatCarouselItem",
		tag: "mat-carousel-item",
		aliases: [],
		defaults: [
			"src",
			"alt",
			"aspectRatio",
			"width"
		]
	},
	{
		name: "MatTabs",
		tag: "mat-tabs",
		aliases: [],
		defaults: [
			"variant",
			"swipeable",
			"scrollable",
			"align",
			"color",
			"scrollButtons"
		]
	},
	{
		name: "MatTabItem",
		tag: "mat-tab-item",
		aliases: [],
		defaults: [
			"value",
			"label",
			"icon",
			"badge",
			"disabled"
		]
	},
	{
		name: "MatTabContent",
		tag: "mat-tab-content",
		aliases: [],
		defaults: ["value"]
	},
	{
		name: "MatDatePicker",
		tag: "mat-date-picker",
		aliases: [],
		defaults: ["color"]
	},
	{
		name: "MatTimePicker",
		tag: "mat-time-picker",
		aliases: [],
		defaults: [
			"color",
			"format",
			"is24Hour",
			"showModeToggle"
		]
	},
	{
		name: "MatSharedElement",
		tag: "mat-shared-element",
		aliases: ["MdeSharedElement", "mde-shared-element"],
		defaults: [
			"name",
			"as",
			"disabled"
		]
	},
	{
		name: "MatAvatar",
		tag: "mat-avatar",
		aliases: [],
		defaults: [
			"src",
			"icon",
			"color",
			"size"
		]
	},
	{
		name: "MatShape",
		tag: "mat-shape",
		aliases: [],
		defaults: [
			"name",
			"size",
			"color",
			"as",
			"morph"
		]
	},
	{
		name: "MatText",
		tag: "mat-text",
		aliases: [],
		defaults: [
			"type",
			"size",
			"emphasized",
			"as"
		]
	},
	{
		name: "MatDynamicText",
		tag: "mat-dynamic-text",
		aliases: ["MdeDynamicText", "mde-dynamic-text"],
		defaults: [
			"text",
			"as",
			"diff",
			"appear"
		]
	},
	{
		name: "MatChatMinimap",
		tag: "mat-chat-minimap",
		aliases: [],
		defaults: [
			"items",
			"itemWidth",
			"itemHeight",
			"itemGap",
			"direction",
			"current"
		]
	},
	{
		name: "MatSplitBtn",
		tag: "mat-split-btn",
		aliases: [],
		defaults: [
			"block",
			"variant",
			"size",
			"color",
			"disabled",
			"controls"
		]
	},
	{
		name: "MatCard",
		tag: "mat-card",
		aliases: [],
		defaults: [
			"variant",
			"color",
			"rounded",
			"flat",
			"as"
		]
	},
	{
		name: "MatCardActionArea",
		tag: "mat-card-action-area",
		aliases: [],
		defaults: [
			"href",
			"disabled",
			"type"
		]
	},
	{
		name: "MatCardContent",
		tag: "mat-card-content",
		aliases: [],
		defaults: []
	},
	{
		name: "MatCardActions",
		tag: "mat-card-actions",
		aliases: [],
		defaults: []
	},
	{
		name: "MatCardHeadline",
		tag: "mat-card-headline",
		aliases: [],
		defaults: []
	},
	{
		name: "MatCardSubhead",
		tag: "mat-card-subhead",
		aliases: [],
		defaults: []
	},
	{
		name: "MatCardMedia",
		tag: "mat-card-media",
		aliases: [],
		defaults: []
	},
	{
		name: "MatExpansion",
		tag: "mat-expansion",
		aliases: [],
		defaults: [
			"multiple",
			"color",
			"disabled",
			"as",
			"variant"
		]
	},
	{
		name: "MatSimpleExpansion",
		tag: "mat-simple-expansion",
		aliases: [],
		defaults: []
	},
	{
		name: "MatExpansionPanel",
		tag: "mat-expansion-panel",
		aliases: [],
		defaults: [
			"value",
			"title",
			"split",
			"color",
			"disabled",
			"as"
		]
	},
	{
		name: "MatList",
		tag: "mat-list",
		aliases: [],
		defaults: [
			"variant",
			"interaction",
			"selected",
			"color",
			"activeColor",
			"draggable",
			"virtual",
			"items",
			"itemHeight",
			"estimatedItemHeight",
			"buffer",
			"itemKey"
		]
	},
	{
		name: "MatListGroup",
		tag: "mat-list-group",
		aliases: [],
		defaults: ["value", "as"]
	},
	{
		name: "MatListItem",
		tag: "mat-list-item",
		aliases: [],
		defaults: [
			"value",
			"href",
			"type",
			"disabled",
			"lines",
			"separateTrailing",
			"swipeable",
			"swipeRemove",
			"swipePrimary"
		]
	},
	{
		name: "MatGridList",
		tag: "mat-grid-list",
		aliases: [],
		defaults: [
			"cols",
			"interaction",
			"selected",
			"color",
			"activeColor"
		]
	},
	{
		name: "MatDivider",
		tag: "mat-divider",
		aliases: [],
		defaults: ["inset", "vertical"]
	},
	{
		name: "MatCheckbox",
		tag: "mat-checkbox",
		aliases: [],
		defaults: [
			"value",
			"disabled",
			"color"
		]
	},
	{
		name: "MatBadge",
		tag: "mat-badge",
		aliases: [],
		defaults: [
			"content",
			"dot",
			"location",
			"offset",
			"color",
			"border"
		]
	},
	{
		name: "MatChip",
		tag: "mat-chip",
		aliases: [],
		defaults: [
			"variant",
			"elevated",
			"selected",
			"hideSelectedIcon",
			"removeIcon",
			"value",
			"disabled",
			"color",
			"type"
		]
	},
	{
		name: "MatChipSet",
		tag: "mat-chip-set",
		aliases: [],
		defaults: ["layout", "selection"]
	},
	{
		name: "MatRadio",
		tag: "mat-radio",
		aliases: [],
		defaults: [
			"value",
			"disabled",
			"color"
		]
	},
	{
		name: "MatRadioGroup",
		tag: "mat-radio-group",
		aliases: [],
		defaults: [
			"label",
			"disabled",
			"color"
		]
	},
	{
		name: "MatSwitch",
		tag: "mat-switch",
		aliases: [],
		defaults: [
			"icons",
			"disabled",
			"color"
		]
	},
	{
		name: "MatSlider",
		tag: "mat-slider",
		aliases: [],
		defaults: [
			"min",
			"max",
			"step",
			"variant",
			"center",
			"disabled",
			"color",
			"orientation",
			"size",
			"insetIcon",
			"showStopIndicator",
			"showValueIndicator"
		]
	},
	{
		name: "MatRangeSlider",
		tag: "mat-range-slider",
		aliases: [],
		defaults: [
			"min",
			"max",
			"step",
			"disabled",
			"color",
			"orientation",
			"size",
			"showStopIndicator",
			"showValueIndicator",
			"ariaLabelStart",
			"ariaLabelEnd"
		]
	},
	{
		name: "MatTextField",
		tag: "mat-text-field",
		aliases: [],
		defaults: [
			"block",
			"label",
			"variant",
			"color",
			"supportingText",
			"errorText",
			"prefixText",
			"suffixText",
			"maxLength",
			"disabled",
			"readonly",
			"required",
			"error",
			"density",
			"type"
		]
	},
	{
		name: "MatSelect",
		tag: "mat-select",
		aliases: [],
		defaults: [
			"density",
			"block",
			"items",
			"multiple",
			"chips",
			"itemTitle",
			"itemValue",
			"itemSubtitle",
			"label",
			"variant",
			"color",
			"supportingText",
			"errorText",
			"prefixText",
			"suffixText",
			"disabled",
			"readonly",
			"required",
			"error",
			"placeholder",
			"selectionIndicator"
		]
	},
	{
		name: "MatTextarea",
		tag: "mat-textarea",
		aliases: [],
		defaults: [
			"block",
			"label",
			"variant",
			"color",
			"supportingText",
			"errorText",
			"prefixText",
			"suffixText",
			"maxLength",
			"disabled",
			"readonly",
			"required",
			"error",
			"autoGrow",
			"maxRows",
			"noResize",
			"rows"
		]
	},
	{
		name: "MatInputBase",
		tag: "mat-input-base",
		aliases: [],
		defaults: [
			"control",
			"disabled",
			"maxLength",
			"readonly",
			"required",
			"rows",
			"type"
		]
	},
	{
		name: "MatMenu",
		tag: "mat-menu",
		aliases: [],
		defaults: [
			"anchor",
			"offset",
			"variant",
			"color",
			"closeOnClick",
			"maxLength",
			"scrim"
		]
	},
	{
		name: "MatMenuGroup",
		tag: "mat-menu-group",
		aliases: [],
		defaults: ["label"]
	},
	{
		name: "MatMenuItem",
		tag: "mat-menu-item",
		aliases: [],
		defaults: [
			"disabled",
			"selected",
			"tooltip"
		]
	},
	{
		name: "MatDockedContainer",
		tag: "mat-docked-container",
		aliases: [],
		defaults: [
			"anchor",
			"offset",
			"width",
			"size",
			"headline",
			"variant",
			"color",
			"maxLength",
			"scrim"
		]
	},
	{
		name: "MatDialog",
		tag: "mat-dialog",
		aliases: [],
		defaults: [
			"fullScreen",
			"width",
			"attach",
			"scrim",
			"closeOnBack",
			"title",
			"content",
			"icon",
			"closeLabel",
			"color"
		]
	},
	{
		name: "MatBottomSheet",
		tag: "mat-bottom-sheet",
		aliases: [],
		defaults: [
			"variant",
			"breakpoint",
			"width",
			"attach",
			"scrim",
			"closeOnBack",
			"dragHandle",
			"collapseDragHandleLabel",
			"dragHandleLabel",
			"expandedDragHandleLabel",
			"draggable",
			"content",
			"containerColor",
			"shadow",
			"rounded"
		]
	},
	{
		name: "MatSideSheet",
		tag: "mat-side-sheet",
		aliases: [],
		defaults: [
			"variant",
			"breakpoint",
			"position",
			"width",
			"attach",
			"scrim",
			"closeOnBack",
			"draggable",
			"closable",
			"closeLabel",
			"title",
			"content",
			"containerColor"
		]
	},
	{
		name: "MatHover",
		tag: "mat-hover",
		aliases: [],
		defaults: [
			"disabled",
			"closeDelay",
			"openDelay",
			"target"
		]
	},
	{
		name: "MatContainer",
		tag: "mat-container",
		aliases: [],
		defaults: ["fluid"]
	},
	{
		name: "MatLayout",
		tag: "mat-layout",
		aliases: [],
		defaults: ["as"]
	},
	{
		name: "MatAside",
		tag: "mat-aside",
		aliases: [],
		defaults: [
			"as",
			"location",
			"app",
			"mode",
			"blockSize",
			"safeArea",
			"safeAreaSize",
			"placeholder",
			"placeholderSize",
			"bordered",
			"zIndex",
			"unmountOnClose",
			"modal",
			"attach",
			"transition",
			"scrimClass",
			"closeOnBack"
		]
	},
	{
		name: "MatSpacer",
		tag: "mat-spacer",
		aliases: [],
		defaults: []
	},
	{
		name: "MatTableWrapper",
		tag: "mat-table-wrapper",
		aliases: [],
		defaults: []
	},
	{
		name: "MatScrollArea",
		tag: "mat-scroll-area",
		aliases: [],
		defaults: [
			"orientation",
			"snap",
			"snapPadding",
			"shadowLength",
			"barWidth",
			"autoHideScrollbar",
			"dragScroll",
			"reachThreshold",
			"shadowOffset",
			"rounded",
			"noScrollPadding",
			"color"
		]
	},
	{
		name: "MatVirtualScroll",
		tag: "mat-virtual-scroll",
		aliases: ["MdeVirtualScroll", "mde-virtual-scroll"],
		defaults: [
			"items",
			"itemHeight",
			"estimatedItemHeight",
			"buffer",
			"itemKey",
			"as"
		]
	},
	{
		name: "MatLoading",
		tag: "mat-loading",
		aliases: [],
		defaults: [
			"containment",
			"size",
			"color",
			"progress"
		]
	},
	{
		name: "MatPullToRefresh",
		tag: "mat-pull-to-refresh",
		aliases: [],
		defaults: [
			"placeholder",
			"disabled",
			"triggerDistance",
			"size",
			"color",
			"containment"
		]
	},
	{
		name: "MatProgress",
		tag: "mat-progress",
		aliases: [],
		defaults: [
			"variant",
			"value",
			"max",
			"indeterminate",
			"size",
			"thickness",
			"shape",
			"waveMotion",
			"color"
		]
	},
	{
		name: "MatTooltip",
		tag: "mat-tooltip",
		aliases: [],
		defaults: [
			"content",
			"rich",
			"subhead",
			"target",
			"attach",
			"location",
			"openDelay",
			"closeDelay"
		]
	},
	{
		name: "MatSnackbar",
		tag: "mat-snackbar",
		aliases: [],
		defaults: [
			"text",
			"actionText",
			"closable",
			"closeLabel",
			"position",
			"duration"
		]
	},
	{
		name: "MatNotification",
		tag: "mat-notification",
		aliases: [],
		defaults: [
			"title",
			"text",
			"icon",
			"time",
			"actions",
			"closable",
			"closeLabel",
			"app",
			"position",
			"color"
		]
	},
	{
		name: "MatToolbar",
		tag: "mat-toolbar",
		aliases: [],
		defaults: [
			"variant",
			"position",
			"vibrant",
			"app",
			"attach",
			"placeholder",
			"bottomPlaceholder"
		]
	},
	{
		name: "MatPanes",
		tag: "mat-panes",
		aliases: [],
		defaults: ["resizable"]
	},
	{
		name: "MatPane",
		tag: "mat-pane",
		aliases: [],
		defaults: ["id", "resizeLabel"]
	},
	{
		name: "MatNavigationRail",
		tag: "mat-navigation-rail",
		aliases: [],
		defaults: [
			"width",
			"fullWidth",
			"collapsible",
			"layout",
			"hideOnCollapse",
			"alignment",
			"openIcon",
			"closeIcon",
			"openLabel",
			"attach",
			"placeholder",
			"bordered",
			"containerColor",
			"safeArea",
			"safeAreaSize",
			"mode",
			"transition",
			"zIndex"
		]
	},
	{
		name: "MatNavigationRailItem",
		tag: "mat-navigation-rail-item",
		aliases: [],
		defaults: [
			"value",
			"icon",
			"badge",
			"href",
			"disabled"
		]
	},
	{
		name: "MatNavigationBar",
		tag: "mat-navigation-bar",
		aliases: [],
		defaults: [
			"alignment",
			"app",
			"attach",
			"placeholder",
			"height",
			"safeArea",
			"safeAreaSize",
			"bordered",
			"transition",
			"mode",
			"zIndex"
		]
	},
	{
		name: "MatNavigationBarItem",
		tag: "mat-navigation-bar-item",
		aliases: [],
		defaults: [
			"value",
			"icon",
			"badge",
			"href",
			"disabled"
		]
	},
	{
		name: "MatNavigationItem",
		tag: "mat-navigation-item",
		aliases: [],
		defaults: [
			"value",
			"icon",
			"badge",
			"href",
			"disabled",
			"componentName"
		]
	},
	{
		name: "MatNavigationDrawer",
		tag: "mat-navigation-drawer",
		aliases: [],
		defaults: [
			"width",
			"layout",
			"alignment",
			"attach",
			"placeholder",
			"bordered",
			"containerColor",
			"safeArea",
			"safeAreaSize",
			"mode"
		]
	},
	{
		name: "MatNavigationGroup",
		tag: "mat-navigation-group",
		aliases: [],
		defaults: ["title", "indent"]
	}
], Qf = Nt, $f = null;
function ep(e, t) {
	Qf = e, $f = t;
}
function tp() {
	return Qf;
}
function np() {
	return $f;
}
//#endregion
//#region src/theme.js
var rp = "#20a6fc", ip = "(prefers-color-scheme: dark)";
function ap(e) {
	if (![
		"light",
		"dark",
		"system"
	].includes(e)) throw TypeError("theme.mode 必须是 light、dark 或 system");
}
function op(e) {
	if (!tn.includes(e)) throw TypeError(`不支持主题配色变体：${String(e)}`);
}
function sp(e) {
	if (typeof e != "number" || !Number.isFinite(e) || e < -1 || e > 1) throw RangeError("theme.contrastLevel 必须是 -1 到 1 之间的有限数字");
}
function cp(e) {
	if (!e || typeof e != "object" || typeof e.style?.setProperty != "function") throw TypeError("theme.target 必须是可设置 CSS 自定义属性的 HTML 元素");
}
function lp(e) {
	if (typeof e != "string" || !/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(e)) throw TypeError("theme.seedColor 必须是 #RGB 或 #RRGGBB 格式的十六进制颜色");
}
function up(e = {}) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw TypeError("theme 选项必须是对象");
	let t = e.mode ?? "system", n = e.seedColor ?? rp, r = e.schemeVariant ?? "tonal-spot", i = e.contrastLevel ?? 0, a = e.target ?? document.documentElement;
	ap(t), lp(n), op(r), sp(i), cp(a);
	let o = j(t), s = j(cn(n)), c = j(r), l = j(i), u = j("light"), d = null, f = !1, p = !1;
	function m() {
		return !d && typeof window.matchMedia == "function" && (d = window.matchMedia(ip)), d;
	}
	function h() {
		return o.value === "system" ? m()?.matches ? "dark" : "light" : o.value;
	}
	function g() {
		u.value = h();
		let e = ln({
			seedColor: s.value,
			isDark: u.value === "dark",
			schemeVariant: c.value,
			contrastLevel: l.value
		});
		Object.entries(nn).forEach(([t, n]) => {
			a.style.setProperty(`--mat-sys-color-${n}`, Z(e[t]));
		}), a.setAttribute?.("data-mat-theme", u.value), a.style.colorScheme = u.value;
	}
	function _(e) {
		o.value === "system" && (u.value = e.matches ? "dark" : "light", g());
	}
	function v() {
		!d || !f || (d.removeEventListener("change", _), f = !1);
	}
	function y() {
		if (v(), o.value !== "system" || p) return;
		let e = m();
		e && (e.addEventListener("change", _), f = !0);
	}
	function b(e) {
		ap(e), o.value = e, y(), g();
	}
	function x(e) {
		lp(e), s.value = cn(e), g();
	}
	async function S(e) {
		let t = await gn(e);
		return x(t), t;
	}
	function C(e) {
		op(e), c.value = e, g();
	}
	function w(e) {
		sp(e), l.value = e, g();
	}
	function T() {
		p = !0, v(), Object.values(nn).forEach((e) => {
			a.style.removeProperty(`--mat-sys-color-${e}`);
		}), a.removeAttribute?.("data-mat-theme"), a.style.removeProperty("color-scheme");
	}
	return y(), g(), {
		mode: A(o),
		resolvedMode: A(u),
		seedColor: A(s),
		schemeVariant: A(c),
		contrastLevel: A(l),
		target: a,
		setMode: b,
		setSeedColor: x,
		setSeedColorFromImage: S,
		extractColorFromImage: gn,
		setSchemeVariant: C,
		setContrastLevel: w,
		dispose: T
	};
}
//#endregion
//#region src/plugin.js
var dp;
function fp() {
	return dp ??= new Map(Zf.map((e) => [Ft(e.name), new Set(e.defaults)])), dp;
}
function pp(e) {
	let t = e.useCursor;
	if (t !== void 0 && typeof t != "boolean") throw TypeError("createMatUi useCursor 必须是 boolean");
	return t ?? !1;
}
function mp(e) {
	let t = e.useRipple;
	if (t === void 0) return !1;
	if (typeof t == "boolean") return t;
	if (!t || typeof t != "object" || Array.isArray(t)) throw TypeError("createMatUi useRipple 必须是 boolean 或对象");
	if (t.variant === void 0) return !0;
	if (!Oe.has(t.variant)) throw TypeError("createMatUi useRipple.variant 必须是 'circle'、'dots'、'glow'、'rings' 或 'burst'");
	return Object.freeze({ variant: t.variant });
}
function hp(e) {
	let t = e.iconClass;
	if (t !== void 0 && typeof t != "string") throw TypeError("createMatUi iconClass 必须是 string");
	return t ?? Nt.iconClass;
}
function gp(e, t) {
	let n = e[t];
	if (n === void 0) return Mt[t];
	if (typeof n != "number") throw TypeError(`createMatUi tooltip.${t} 必须是 number`);
	if (!Number.isFinite(n) || n < 0) throw RangeError(`createMatUi tooltip.${t} 必须是非负有限数字`);
	return n;
}
function _p(e) {
	if (e === void 0) return Mt;
	if (!e || typeof e != "object" || Array.isArray(e)) throw TypeError("createMatUi defaults.tooltip 必须是对象");
	return Object.freeze({
		openDelay: gp(e, "openDelay"),
		closeDelay: gp(e, "closeDelay")
	});
}
function vp(e) {
	let t = e.defaults;
	if (t === void 0) return Object.freeze({ tooltip: Mt });
	if (!t || typeof t != "object" || Array.isArray(t)) throw TypeError("createMatUi defaults 必须是对象");
	let n = { tooltip: _p(t.tooltip) };
	return Object.entries(t).forEach(([e, t]) => {
		if (e === "tooltip") return;
		let r = fp().get(e);
		if (!r) throw TypeError(`createMatUi defaults 未知组件键 ${e}`);
		if (!t || typeof t != "object" || Array.isArray(t)) throw TypeError(`createMatUi defaults.${e} 必须是对象`);
		let i = {};
		Object.entries(t).forEach(([t, n]) => {
			if (!r.has(t)) throw TypeError(`createMatUi defaults.${e}.${t} 不是可配置属性`);
			i[t] = n;
		}), n[e] = Object.freeze(i);
	}), Object.freeze(n);
}
function yp(e = {}) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw TypeError("createMatUi 选项必须是对象");
	let t = Object.freeze({
		iconClass: hp(e),
		useCursor: pp(e),
		useRipple: mp(e),
		defaults: vp(e)
	}), n = up(e.theme);
	return {
		theme: n,
		install(e) {
			e.directive("intersection", Xf), e.directive("state-layer", jt), e.directive("ripple", mt), e.provide(Pt, t), e.provide(_n, n), ep(t, n);
		}
	};
}
function bp() {
	let e = h(_n, null);
	if (!e) throw Error("useMatTheme() 必须在已安装 mde-vue 插件的 Vue 应用中调用");
	return e;
}
function xp() {
	return h(Pt, Nt);
}
//#endregion
//#region src/view-transition.js
function Sp() {
	return typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Cp() {
	return typeof document > "u" || typeof document.startViewTransition != "function" ? null : document.startViewTransition.bind(document);
}
function wp(e) {
	if (e === void 0) return [];
	let t = Array.isArray(e) ? e : [e];
	if (t.some((e) => typeof e != "string" || e.trim().length === 0)) throw TypeError("useMatViewTransition.start names 必须是非空字符串或非空字符串数组");
	return [...new Set(t)];
}
function Tp() {
	let e = null, t = null;
	async function n(n, r = {}) {
		if (typeof n != "function") throw TypeError("useMatViewTransition.start update 必须是函数");
		let i = wp(r.names);
		t && await t, e &&= (e.skipTransition?.(), await e.finished.catch(() => {}), null);
		let a = Cp();
		if (r.skip || !a || Sp()) {
			await n();
			return;
		}
		let o, s = new Promise((e) => {
			o = e;
		});
		t = s;
		let c = Vo(i), l;
		try {
			await v(), l = a(() => n()), e = l, o(), t === s && (t = null), await l.finished;
		} finally {
			o(), t === s && (t = null), e === l && (e = null), Ho(c), await v();
		}
	}
	return Object.freeze({
		get supported() {
			return !!Cp();
		},
		start: n
	});
}
var Ep = Tp, Dp = {
	key: 0,
	class: "mat-dialog-prompt__content"
}, Op = /*#__PURE__*/ Q(/* @__PURE__ */ Object.assign({ name: "MatImperativeDialogHost" }, {
	__name: "ImperativeDialogHost",
	props: {
		options: {
			type: Object,
			required: !0
		},
		cancelValue: {
			type: [
				String,
				Number,
				Boolean,
				Object,
				Array,
				Function,
				Symbol
			],
			default: void 0
		},
		onClosed: {
			type: Function,
			required: !0
		}
	},
	setup(e) {
		let n = e;
		O(Pt, tp());
		let r = np();
		r && O(_n, r);
		let c = j(!0), l = L(n.cancelValue), f = j(n.options.promptConfig?.defaultValue ?? ""), p = i(() => !!n.options.promptConfig), m = i(() => n.options.promptConfig?.required ?? !1), h = i(() => m.value && f.value.trim().length === 0), g = i(() => {
			let e = { ...n.options };
			return delete e.actions, delete e.ariaLabel, delete e.promptConfig, n.options.promptConfig && delete e.content, e;
		});
		function v(e, t) {
			e.disabled || p.value && t === n.options.actions.length - 1 && h.value || (l.value = p.value && t === n.options.actions.length - 1 ? f.value : e.value, c.value = !1);
		}
		function y() {
			n.onClosed(l.value);
		}
		return (n, r) => (D(), a(Au, _({
			modelValue: c.value,
			"onUpdate:modelValue": r[1] ||= (e) => c.value = e
		}, g.value, {
			"aria-label": e.options.ariaLabel,
			onClosed: y
		}), {
			actions: U(() => [d(Cu), (D(!0), s(t, null, N(e.options.actions, (t, n) => (D(), a(Si, {
				key: n,
				color: t.color,
				disabled: t.disabled || p.value && n === e.options.actions.length - 1 && h.value,
				variant: t.variant,
				onClick: (e) => v(t, n)
			}, {
				default: U(() => [u(R(t.text), 1)]),
				_: 2
			}, 1032, [
				"color",
				"disabled",
				"variant",
				"onClick"
			]))), 128))]),
			default: U(() => [p.value ? (D(), s(t, { key: 0 }, [e.options.content ? (D(), s("p", Dp, R(e.options.content), 1)) : o("", !0), d(eu, {
				modelValue: f.value,
				"onUpdate:modelValue": r[0] ||= (e) => f.value = e,
				autofocus: "",
				block: "",
				label: e.options.promptConfig.label,
				placeholder: e.options.promptConfig.placeholder,
				required: e.options.promptConfig.required
			}, null, 8, [
				"modelValue",
				"label",
				"placeholder",
				"required"
			])], 64)) : o("", !0)]),
			_: 1
		}, 16, ["modelValue", "aria-label"]));
	}
}), [["__scopeId", "data-v-cac78251"]]), kp = [
	"elevated",
	"filled",
	"filled-tonal",
	"outlined",
	"standard",
	"text"
], Ap = [
	"fullScreen",
	"scrim",
	"closeOnBack"
], jp = [
	"title",
	"content",
	"icon",
	"closeLabel",
	"ariaLabel"
];
function Mp(e) {
	return typeof e == "number" ? Number.isFinite(e) && e > 0 : typeof e == "string" && e.trim().length > 0;
}
function Np() {
	if (typeof window > "u" || typeof document > "u") throw Error("Dialog 命令式函数只能在客户端环境中调用");
}
function Pp(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw TypeError("dialog options 必须是对象");
}
function Fp(e) {
	let t = e ?? "body", n = null;
	if (typeof t == "string") try {
		n = document.querySelector(t);
	} catch {
		throw TypeError("dialog attach 必须是有效的 CSS 选择器或 HTMLElement");
	}
	else if (t instanceof HTMLElement && t.ownerDocument === document) n = t;
	else throw TypeError("dialog attach 必须是有效的 CSS 选择器或 HTMLElement");
	if (!n) throw TypeError("dialog attach 未找到目标元素");
	return n;
}
function Ip(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw TypeError("dialog action 必须是对象");
	if (typeof e.text != "string" || e.text.trim().length === 0) throw TypeError("dialog action text 必须是非空字符串");
	if (e.variant !== void 0 && !kp.includes(e.variant)) throw TypeError("dialog action variant 无效");
	if (e.color !== void 0 && !Kt(e.color)) throw TypeError("dialog action color 无效");
	if (e.disabled !== void 0 && typeof e.disabled != "boolean") throw TypeError("dialog action disabled 必须是 boolean");
	return {
		...e,
		disabled: e.disabled ?? !1,
		text: e.text,
		variant: e.variant ?? "text"
	};
}
function Lp(e) {
	if (Pp(e), Ap.forEach((t) => {
		if (e[t] !== void 0 && typeof e[t] != "boolean") throw TypeError(`dialog ${t} 必须是 boolean`);
	}), jp.forEach((t) => {
		if (e[t] !== void 0 && typeof e[t] != "string") throw TypeError(`dialog ${t} 必须是 string`);
	}), e.closeLabel !== void 0 && e.closeLabel.trim().length === 0) throw TypeError("dialog closeLabel 必须是非空字符串");
	if (e.color !== void 0 && !Kt(e.color)) throw TypeError("dialog color 无效");
	if (e.width !== void 0 && !Mp(e.width)) throw TypeError("dialog width 无效");
	if (e.actions !== void 0 && !Array.isArray(e.actions)) throw TypeError("dialog actions 必须是数组");
	let t = {
		actions: (e.actions ?? [{
			text: "确定",
			value: void 0
		}]).map(Ip),
		attach: Fp(e.attach)
	};
	return [
		...Ap,
		...jp,
		"color",
		"width"
	].forEach((n) => {
		e[n] !== void 0 && (t[n] = e[n]);
	}), e.promptConfig && (t.promptConfig = e.promptConfig), t;
}
function Rp(e, t) {
	try {
		Np();
		let n = Lp(e);
		return new Promise((e, r) => {
			let i = document.createElement("div");
			i.dataset.matDialogHost = "", document.body.append(i);
			try {
				M(m(Op, {
					cancelValue: t,
					options: n,
					onClosed(t) {
						M(null, i), i.remove(), e(t);
					}
				}), i);
			} catch (e) {
				M(null, i), i.remove(), r(e);
			}
		});
	} catch (e) {
		return Promise.reject(e);
	}
}
function zp(e = {}) {
	return Rp(e, void 0);
}
function Bp(e = {}) {
	try {
		if (Pp(e), e.confirmText !== void 0 && (typeof e.confirmText != "string" || e.confirmText.trim().length === 0)) throw TypeError("alert confirmText 必须是非空字符串");
		return Rp({
			...e,
			actions: [{
				text: e.confirmText ?? "确定",
				value: void 0
			}]
		}, void 0);
	} catch (e) {
		return Promise.reject(e);
	}
}
function Vp(e = {}) {
	try {
		Pp(e);
		let t = e.confirmText ?? "确定", n = e.cancelText ?? "取消";
		if (typeof t != "string" || t.trim().length === 0) throw TypeError("confirm confirmText 必须是非空字符串");
		if (typeof n != "string" || n.trim().length === 0) throw TypeError("confirm cancelText 必须是非空字符串");
		return Rp({
			...e,
			actions: [{
				text: n,
				value: !1
			}, {
				text: t,
				value: !0
			}]
		}, !1);
	} catch (e) {
		return Promise.reject(e);
	}
}
function Hp(e = {}) {
	try {
		Pp(e);
		let t = e.confirmText ?? "确定", n = e.cancelText ?? "取消", r = e.defaultValue ?? "", i = e.required ?? !1;
		if ([
			[
				"confirmText",
				t,
				!0
			],
			[
				"cancelText",
				n,
				!0
			],
			[
				"defaultValue",
				r,
				!1
			],
			[
				"label",
				e.label,
				!1
			],
			[
				"placeholder",
				e.placeholder,
				!1
			]
		].forEach(([e, t, n]) => {
			if (t !== void 0 && (typeof t != "string" || n && t.trim().length === 0)) throw TypeError(`prompt ${e} 必须是${n ? "非空" : ""}字符串`);
		}), typeof i != "boolean") throw TypeError("prompt required 必须是 boolean");
		return Rp({
			...e,
			actions: [{
				text: n,
				value: null
			}, {
				text: t,
				value: void 0
			}],
			promptConfig: {
				defaultValue: r,
				label: e.label,
				placeholder: e.placeholder,
				required: i
			}
		}, null);
	} catch (e) {
		return Promise.reject(e);
	}
}
//#endregion
//#region src/components/mat-snackbar/ImperativeSnackbarHost.vue
var Up = /*@__PURE__*/ Object.assign({ name: "MatImperativeSnackbarHost" }, {
	__name: "ImperativeSnackbarHost",
	props: {
		options: {
			type: Object,
			required: !0
		},
		onClosed: {
			type: Function,
			required: !0
		}
	},
	setup(e) {
		let t = e;
		O(Pt, tp()), O(Kd, !0);
		let n = np();
		n && O(_n, n);
		let r = j(!0), o = i(() => {
			let e = { ...t.options };
			return delete e.onAction, e;
		});
		function s() {
			t.onClosed();
		}
		function c() {
			t.options.onAction?.();
		}
		return (e, t) => (D(), a(rf, _({
			modelValue: r.value,
			"onUpdate:modelValue": t[0] ||= (e) => r.value = e
		}, o.value, {
			onAction: c,
			onClosed: s
		}), null, 16, ["modelValue"]));
	}
}), Wp = [
	"left",
	"center",
	"right"
], Gp = null;
function Kp() {
	if (typeof document > "u" || !document.body) throw Error("Snackbar 命令式函数只能在客户端环境中调用");
}
function qp(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw TypeError("snackbar options 必须是对象");
}
function Jp(e) {
	if (qp(e), typeof e.text != "string" || e.text.trim().length === 0) throw TypeError("snackbar text 必须是非空字符串");
	if (e.actionText !== void 0 && (typeof e.actionText != "string" || e.actionText.trim().length === 0)) throw TypeError("snackbar actionText 必须是非空字符串");
	if (e.onAction !== void 0 && typeof e.onAction != "function") throw TypeError("snackbar onAction 必须是函数");
	if (e.closable !== void 0 && typeof e.closable != "boolean") throw TypeError("snackbar closable 必须是 boolean");
	if (e.closeLabel !== void 0 && (typeof e.closeLabel != "string" || e.closeLabel.trim().length === 0)) throw TypeError("snackbar closeLabel 必须是非空字符串");
	if (e.position !== void 0 && !Wp.includes(e.position)) throw TypeError("snackbar position 无效");
	if (e.duration !== void 0 && (!Number.isFinite(e.duration) || e.duration < 0)) throw TypeError("snackbar duration 必须是大于等于 0 的有限数字");
	return {
		actionText: e.actionText,
		closable: e.closable ?? !1,
		closeLabel: e.closeLabel ?? "关闭",
		duration: e.duration ?? 4e3,
		onAction: e.onAction,
		position: e.position ?? "center",
		text: e.text
	};
}
function Yp() {
	return Gp?.isConnected ? Gp : (Gp = document.createElement("div"), Gp.dataset.matSnackbarHost = "", document.body.append(Gp), Gp);
}
function Xp() {
	!Gp || Gp.childNodes.length > 0 || (Gp.remove(), Gp = null);
}
function Zp(e) {
	try {
		Kp();
		let t = Jp(e);
		return new Promise((e, n) => {
			let r = !1, i;
			function a() {
				if (r) return;
				r = !0;
				let t = Gp;
				t && M(null, t), e(), Qd(i), Xp();
			}
			function o(e) {
				if (r) return;
				r = !0;
				let t = Gp;
				t && M(null, t), n(e), Qd(i), Xp();
			}
			i = { activate() {
				try {
					let e = Yp();
					M(m(Up, {
						onClosed: a,
						options: t
					}), e);
				} catch (e) {
					o(e);
				}
			} }, Xd(i);
		});
	} catch (e) {
		return Promise.reject(e);
	}
}
var Qp = Zp;
//#endregion
export { Xf as Intersection, fa as MatAppBar, Fi as MatAppRoot, ia as MatAside, Ko as MatAvatar, so as MatBadge, Ku as MatBottomSheet, Si as MatBtn, va as MatBtnGroup, ps as MatCard, hs as MatCardActionArea, ys as MatCardActions, _s as MatCardContent, cs as MatCardHeadline, us as MatCardMedia, fs as MatCardSubhead, Ka as MatCarousel, Ja as MatCarouselItem, rs as MatChatMinimap, Ic as MatCheckbox, Vc as MatChip, Wc as MatChipSet, Yu as MatContainer, To as MatDatePicker, Au as MatDialog, Ac as MatDivider, Su as MatDockedContainer, $o as MatDynamicText, qs as MatExpansion, _c as MatExpansionPanel, Ta as MatFab, Aa as MatFabMenu, Cc as MatGridList, vr as MatHover, wn as MatIcon, Ma as MatImage, pa as MatInputBase, Xu as MatLayout, Gs as MatList, mc as MatListGroup, dc as MatListItem, _r as MatLoading, nu as MatMenu, ou as MatMenuGroup, iu as MatMenuItem, Bf as MatNavigationBar, Vf as MatNavigationBarItem, Hf as MatNavigationDrawer, Gf as MatNavigationGroup, Pf as MatNavigationItem, zf as MatNavigationRail, Ff as MatNavigationRailItem, mf as MatNotification, Ef as MatPane, Sf as MatPanes, Gd as MatProgress, sd as MatPullToRefresh, Kc as MatRadio, Yc as MatRadioGroup, Pl as MatRangeSlider, Hc as MatScrollArea, ga as MatSearch, mu as MatSelect, cr as MatShape, Uo as MatSharedElement, Uo as MdeSharedElement, qu as MatSideSheet, Ys as MatSimpleExpansion, Dl as MatSlider, rf as MatSnackbar, Cu as MatSpacer, as as MatSplitBtn, Xc as MatSwitch, no as MatTabContent, fo as MatTabItem, Zu as MatTableWrapper, mo as MatTabs, qo as MatText, eu as MatTextField, hu as MatTextarea, Ro as MatTimePicker, yf as MatToolbar, ui as MatTooltip, Qu as MatVirtualScroll, Qu as MdeVirtualScroll, mt as Ripple, jt as StateLayer, Bp as alert, Vp as confirm, yp as createMatUi, zp as dialog, gn as extractColorFromImage, Hp as prompt, Zp as snackbar, Qp as toast, Li as useLayout, Or as useMatApp, $ as useMatProps, bp as useMatTheme, xp as useMatUi, Tp as useMatViewTransition, Ep as useMdeViewTransition };
