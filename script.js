const products = [
	{
		id: 101,
		name: "NovaPhone X1 5G",
		type: "Phones",
		brand: "Nova",
		price: 699,
		compareAt: 799,
		rating: 4.7,
		badge: "SALE",
		specs: ["6.6” AMOLED 120Hz", "12GB RAM • 256GB", "5000mAh • 65W"],
		image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 102,
		name: "PixelEdge Pro",
		type: "Phones",
		brand: "PixelEdge",
		price: 899,
		rating: 4.8,
		badge: "NEW",
		specs: ["6.8” LTPO OLED", "8GB RAM • 256GB", "Pro camera"],
		image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 103,
		name: "AeroBook 14",
		type: "Laptops",
		brand: "Aero",
		price: 1099,
		compareAt: 1199,
		rating: 4.6,
		badge: "SALE",
		specs: ["14” 2.8K IPS", "16GB RAM • 512GB SSD", "All‑day battery"],
		image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 104,
		name: "Titan Gaming 16",
		type: "Laptops",
		brand: "Titan",
		price: 1599,
		rating: 4.5,
		badge: "HOT",
		specs: ["16” 165Hz", "RTX‑class graphics", "1TB SSD"],
		image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 105,
		name: "NovaTab Air",
		type: "Tablets",
		brand: "Nova",
		price: 449,
		rating: 4.4,
		badge: "NEW",
		specs: ["10.9” display", "Stylus support", "Quad speakers"],
		image: "https://images.unsplash.com/photo-1587033411391-5d9e51cce126?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 106,
		name: "SonicPods Max",
		type: "Accessories",
		brand: "Sonic",
		price: 199,
		compareAt: 249,
		rating: 4.6,
		badge: "SALE",
		specs: ["ANC • Spatial audio", "30h battery", "Fast pairing"],
		image: "https://images.unsplash.com/photo-1518441986137-39b6df0b09cc?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 107,
		name: "WarpCharge 65W",
		type: "Accessories",
		brand: "Warp",
		price: 39,
		rating: 4.5,
		specs: ["USB‑C PD", "Compact design", "1.5m cable"],
		image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 108,
		name: "UltraBook 15 Studio",
		type: "Laptops",
		brand: "Ultra",
		price: 1899,
		rating: 4.7,
		specs: ["15” color‑accurate", "32GB RAM • 1TB", "Creator ready"],
		image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1200&q=80"
	}
];

const state = {
	activeType: "All",
	selectedBrands: new Set(),
	query: "",
	maxPrice: 2600,
	sort: "featured",
	cart: new Map(),
	auth: {
		user: null
	}
};

const STORAGE_KEY = "novacart.store.v1";
const AUTH_KEY = "novacart.auth.v1";

const $ = (id) => document.getElementById(id);

const grid = $("productGrid");
const chipsDesktop = $("chips");
const chipsMobile = $("chipsMobile");
const brandList = $("brandList");
const brandListMobile = $("brandListMobile");
const productCount = $("productCount");
const searchInput = $("searchInput");
const clearSearchBtn = $("clearSearch");
const searchForm = document.querySelector("form.search");
const sortSelect = $("sortSelect");
const priceRange = $("priceRange");
const priceRangeMobile = $("priceRangeMobile");
const priceValue = $("priceValue");
const priceValueMobile = $("priceValueMobile");
const activeFilters = $("activeFilters");

const openFiltersBtn = $("openFilters");
const openMenuBtn = $("openMenu");
const openAuthBtn = $("openAuth");
const authLabel = $("authLabel");
const resetFiltersBtn = $("resetFilters");
const applyFiltersBtn = $("applyFilters");
const resetFiltersMobileBtn = $("resetFiltersMobile");
const applyFiltersMobileBtn = $("applyFiltersMobile");

const openCartBtn = $("openCart");
const openCartFooter = $("openCartFooter");
const openCartMenu = $("openCartMenu");
const clearCartBtn = $("clearCart");
const checkoutBtn = $("checkoutBtn");
const cartCount = $("cartCount");
const cartItems = $("cartItems");
const cartSubtotal = $("cartSubtotal");
const cartShipping = $("cartShipping");
const cartTotal = $("cartTotal");

const checkoutDrawer = $("checkoutDrawer");
const checkoutSubtotal = $("checkoutSubtotal");
const checkoutShipping = $("checkoutShipping");
const checkoutTotal = $("checkoutTotal");
const checkoutForm = $("checkoutForm");
const checkoutError = $("checkoutError");
const payNowBtn = $("payNowBtn");
const cardFields = $("cardFields");
const checkoutSuccess = $("checkoutSuccess");
const continueShopping = $("continueShopping");
const backToCart = $("backToCart");
const placeOrderBtn = $("placeOrderBtn");

const menuDrawer = $("menuDrawer");
const authDrawer = $("authDrawer");
const filtersDrawer = $("filtersDrawer");
const cartDrawer = $("cartDrawer");
const backdrop = $("drawerBackdrop");
const toast = $("toast");
const menuShopNow = $("menuShopNow");

const openAuthMenu = $("openAuthMenu");
const logoutBtn = $("logoutBtn");

const authTitle = $("authTitle");
const tabLogin = $("tabLogin");
const tabSignup = $("tabSignup");
const loginForm = $("loginForm");
const signupForm = $("signupForm");
const loginError = $("loginError");
const signupError = $("signupError");
const authSuccess = $("authSuccess");
const authSuccessText = $("authSuccessText");
const authContinue = $("authContinue");
const authClose = $("authClose");
const authLogout = $("authLogout");

let pendingAfterLogin = "";

function money(value) {
	return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

function showToast(message) {
	toast.textContent = message;
	toast.classList.add("show");
	window.clearTimeout(showToast.timeoutId);
	showToast.timeoutId = window.setTimeout(() => toast.classList.remove("show"), 1300);
}

function showError(el, message) {
	el.hidden = !message;
	el.textContent = message || "";
}

function normalizeEmail(value) {
	return String(value || "").trim().toLowerCase();
}

function normalizeDigits(value) {
	return String(value || "").replace(/[^\d]/g, "");
}

function readAuthDb() {
	try {
		const raw = localStorage.getItem(AUTH_KEY);
		const parsed = raw ? JSON.parse(raw) : null;
		return {
			users: Array.isArray(parsed?.users) ? parsed.users : [],
			session: parsed?.session && typeof parsed.session === "object" ? parsed.session : { user: null }
		};
	} catch {
		return { users: [], session: { user: null } };
	}
}

function saveAuthDb(db) {
	try {
		localStorage.setItem(AUTH_KEY, JSON.stringify(db));
	} catch {
		// ignore
	}
}

function loadAuth() {
	const db = readAuthDb();
	if (db.session?.user && typeof db.session.user.email === "string") {
		state.auth.user = db.session.user;
	}
}

function setSessionUser(user) {
	const db = readAuthDb();
	db.session = { user };
	saveAuthDb(db);
	state.auth.user = user;
	renderAuthUI();
}

function logout() {
	const db = readAuthDb();
	db.session = { user: null };
	saveAuthDb(db);
	state.auth.user = null;
	renderAuthUI();
	showToast("Logged out");
}

function renderAuthUI() {
	const user = state.auth.user;
	const loggedIn = Boolean(user?.email);
	if (authLabel) authLabel.textContent = loggedIn ? (user.name ? user.name.split(" ")[0] : "Account") : "Login";
	if (logoutBtn) logoutBtn.hidden = !loggedIn;
	if (authLogout) authLogout.hidden = !loggedIn;
	if (openAuthMenu) openAuthMenu.textContent = loggedIn ? "Account" : "Login / Sign up";
	if (authTitle) authTitle.textContent = loggedIn ? "Account" : loginForm?.hidden ? "Sign up" : "Login";
}

function setAuthTab(tab) {
	const isLogin = tab === "login";
	tabLogin?.classList.toggle("active", isLogin);
	tabSignup?.classList.toggle("active", !isLogin);
	tabLogin?.setAttribute("aria-selected", String(isLogin));
	tabSignup?.setAttribute("aria-selected", String(!isLogin));
	if (loginForm) loginForm.hidden = !isLogin;
	if (signupForm) signupForm.hidden = isLogin;
	if (authSuccess) authSuccess.hidden = true;
	if (loginError) showError(loginError, "");
	if (signupError) showError(signupError, "");
	renderAuthUI();
}

function openAuth(tab = "login") {
	setAuthTab(tab);
	openDrawer(authDrawer);
}

let saveTimeoutId = 0;
function scheduleSave() {
	window.clearTimeout(saveTimeoutId);
	saveTimeoutId = window.setTimeout(() => {
		try {
			const payload = {
				filters: {
					activeType: state.activeType,
					selectedBrands: [...state.selectedBrands],
					query: state.query,
					maxPrice: state.maxPrice,
					sort: state.sort
				},
				cart: [...state.cart.entries()]
			};
			localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
		} catch {
			// Ignore storage errors (private mode / quota etc.)
		}
	}, 150);
}

function loadFromStorage() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return;
		const parsed = JSON.parse(raw);
		if (parsed?.filters) {
			const f = parsed.filters;
			if (typeof f.activeType === "string") state.activeType = f.activeType;
			if (Array.isArray(f.selectedBrands)) state.selectedBrands = new Set(f.selectedBrands.filter((x) => typeof x === "string"));
			if (typeof f.query === "string") state.query = f.query;
			if (typeof f.maxPrice === "number" && Number.isFinite(f.maxPrice)) state.maxPrice = f.maxPrice;
			if (typeof f.sort === "string") state.sort = f.sort;
		}
		if (Array.isArray(parsed?.cart)) {
			state.cart = new Map(
				parsed.cart
					.filter((row) => Array.isArray(row) && typeof row[0] === "number" && typeof row[1] === "number")
					.map(([id, qty]) => [id, Math.max(1, Math.floor(qty))])
			);
		}
	} catch {
		// Ignore invalid stored state
	}
}

function categories() {
	return ["All", ...new Set(products.map((p) => p.type))];
}

function brands() {
	return [...new Set(products.map((p) => p.brand))].sort((a, b) => a.localeCompare(b));
}

function setPriceUI(value) {
	state.maxPrice = Number(value);
	priceRange.value = String(state.maxPrice);
	priceRangeMobile.value = String(state.maxPrice);
	priceValue.textContent = money(state.maxPrice);
	priceValueMobile.textContent = money(state.maxPrice);
}

function renderChips() {
	const html = categories()
		.map(
			(type) =>
				`<button class="chip ${type === state.activeType ? "active" : ""}" data-type="${type}" type="button">${type}</button>`
		)
		.join("");
	chipsDesktop.innerHTML = html;
	chipsMobile.innerHTML = html;
}

function renderBrands() {
	const all = brands();
	const render = (root) => {
		root.innerHTML = all
			.map((b) => {
				const checked = state.selectedBrands.has(b) ? "checked" : "";
				const id = `${root.id}-${b.replace(/\s+/g, "-")}`;
				return `<div class="check">
					<input type="checkbox" id="${id}" data-brand="${b}" ${checked} />
					<label for="${id}">${b}</label>
				</div>`;
			})
			.join("");
	};
	render(brandList);
	render(brandListMobile);
}

function filteredProducts() {
	const q = state.query.trim().toLowerCase();
	return products
		.filter((p) => (state.activeType === "All" ? true : p.type === state.activeType))
		.filter((p) => (state.selectedBrands.size ? state.selectedBrands.has(p.brand) : true))
		.filter((p) => p.price <= state.maxPrice)
		.filter((p) => (q ? `${p.name} ${p.brand} ${p.type}`.toLowerCase().includes(q) : true));
}

function sortProducts(items) {
	const list = [...items];
	switch (state.sort) {
		case "price-asc":
			return list.sort((a, b) => a.price - b.price);
		case "price-desc":
			return list.sort((a, b) => b.price - a.price);
		case "rating-desc":
			return list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
		default:
			return list.sort((a, b) => (b.compareAt ? 1 : 0) - (a.compareAt ? 1 : 0));
	}
}

function renderActiveFilters() {
	const tags = [];
	if (state.activeType !== "All") tags.push(`Type: ${state.activeType}`);
	if (state.selectedBrands.size) tags.push(`Brand: ${[...state.selectedBrands].join(", ")}`);
	if (state.maxPrice !== 2600) tags.push(`Max: ${money(state.maxPrice)}`);
	if (state.query.trim()) tags.push(`Search: “${state.query.trim()}”`);

	activeFilters.innerHTML = tags.map((t) => `<span class="tag">${t}</span>`).join("");
}

function cardBadge(p) {
	if (!p.badge) return "";
	const sale = p.badge.toUpperCase() === "SALE" ? " sale" : "";
	return `<span class="badge${sale}">${p.badge}</span>`;
}

function priceHtml(p) {
	if (p.compareAt && p.compareAt > p.price) {
		return `<span class="price">${money(p.price)} <s>${money(p.compareAt)}</s></span>`;
	}
	return `<span class="price">${money(p.price)}</span>`;
}

function renderProducts() {
	const visible = sortProducts(filteredProducts());
	productCount.textContent = `${visible.length} products`;
	renderActiveFilters();

	if (!visible.length) {
		grid.innerHTML = `<article class="product-card"><div class="product-info"><h3>No products found</h3><p class="meta">Try changing filters or search.</p></div></article>`;
		return;
	}

	grid.innerHTML = visible
		.map((p, index) => {
			const specs = (p.specs || []).slice(0, 3).map((s) => `<li>${s}</li>`).join("");
			const rating = p.rating ? `<span class="rating" aria-label="Rated ${p.rating} out of 5"><span class="star" aria-hidden="true">★</span>${p.rating.toFixed(1)}</span>` : "";
			return `<article class="product-card" style="animation-delay:${index * 0.035}s">
				<div class="product-media">
					<img src="${p.image}" alt="${p.name}" loading="lazy" />
					${cardBadge(p)}
				</div>
				<div class="product-info">
					<h3>${p.name}</h3>
					<p class="meta">${p.brand} • ${p.type} ${rating ? `• ${rating}` : ""}</p>
					<ul class="specs">${specs}</ul>
					<div class="buy-row">
						${priceHtml(p)}
						<button class="add-btn primary" data-add="${p.id}" type="button">Add</button>
					</div>
				</div>
			</article>`;
		})
		.join("");
}

function cartQty() {
	let total = 0;
	for (const qty of state.cart.values()) total += qty;
	return total;
}

function cartSubtotalValue() {
	let sum = 0;
	for (const [id, qty] of state.cart.entries()) {
		const p = products.find((x) => x.id === id);
		if (p) sum += p.price * qty;
	}
	return sum;
}

function shippingFor(subtotal) {
	if (subtotal === 0) return 0;
	return subtotal >= 500 ? 0 : 15;
}

function renderCart() {
	cartCount.textContent = String(cartQty());

	if (state.cart.size === 0) {
		cartItems.innerHTML = `<div class="muted">Your cart is empty. Add a few items to get started.</div>`;
		cartSubtotal.textContent = money(0);
		cartShipping.textContent = money(0);
		cartTotal.textContent = money(0);
		return;
	}

	const rows = [];
	for (const [id, qty] of state.cart.entries()) {
		const p = products.find((x) => x.id === id);
		if (!p) continue;
		rows.push(`
			<div class="cart-item">
				<img src="${p.image}" alt="${p.name}" loading="lazy" />
				<div>
					<h4>${p.name}</h4>
					<p class="sub">${p.brand} • ${p.type}</p>
					<div class="cart-row">
						<strong>${money(p.price)}</strong>
						<div class="qty" aria-label="Quantity controls">
							<button class="qty-btn" data-dec="${p.id}" type="button" aria-label="Decrease quantity">−</button>
							<span aria-label="Quantity">${qty}</span>
							<button class="qty-btn" data-inc="${p.id}" type="button" aria-label="Increase quantity">+</button>
						</div>
					</div>
				</div>
			</div>
		`);
	}
	cartItems.innerHTML = rows.join("");

	const subtotal = cartSubtotalValue();
	const ship = shippingFor(subtotal);
	cartSubtotal.textContent = money(subtotal);
	cartShipping.textContent = money(ship);
	cartTotal.textContent = money(subtotal + ship);
}

function renderCheckoutTotals() {
	const subtotal = cartSubtotalValue();
	const ship = shippingFor(subtotal);
	checkoutSubtotal.textContent = money(subtotal);
	checkoutShipping.textContent = money(ship);
	checkoutTotal.textContent = money(subtotal + ship);
}

function addToCart(id) {
	const current = state.cart.get(id) || 0;
	state.cart.set(id, current + 1);
	renderCart();
	showToast("Added to cart");
	scheduleSave();
}

function decCart(id) {
	const current = state.cart.get(id) || 0;
	if (current <= 1) {
		state.cart.delete(id);
	} else {
		state.cart.set(id, current - 1);
	}
	renderCart();
	scheduleSave();
}

function incCart(id) {
	addToCart(id);
}

function openDrawer(drawer) {
	menuDrawer.hidden = true;
	authDrawer.hidden = true;
	filtersDrawer.hidden = true;
	cartDrawer.hidden = true;
	checkoutDrawer.hidden = true;
	backdrop.hidden = false;
	drawer.hidden = false;
	document.body.style.overflow = "hidden";
}

function closeDrawers() {
	backdrop.hidden = true;
	menuDrawer.hidden = true;
	authDrawer.hidden = true;
	filtersDrawer.hidden = true;
	cartDrawer.hidden = true;
	checkoutDrawer.hidden = true;
	document.body.style.overflow = "";
}

function resetFilters() {
	state.activeType = "All";
	state.selectedBrands = new Set();
	state.query = "";
	state.sort = "featured";
	sortSelect.value = "featured";
	searchInput.value = "";
	setPriceUI(2600);
	renderChips();
	renderBrands();
	renderProducts();
	scheduleSave();
}

document.addEventListener("click", (event) => {
	const t = event.target;
	if (!(t instanceof HTMLElement)) return;

	if (t.matches("[data-close-drawer]")) closeDrawers();
	if (t === backdrop) closeDrawers();
	if (t.matches(".menu-link")) closeDrawers();

	if (t.matches(".chip[data-type]")) {
		state.activeType = t.getAttribute("data-type") || "All";
		renderChips();
		renderProducts();
		scheduleSave();
	}

	if (t.matches("[data-add]")) {
		const id = Number(t.getAttribute("data-add"));
		addToCart(id);
	}

	if (t.matches("[data-inc]")) {
		incCart(Number(t.getAttribute("data-inc")));
	}

	if (t.matches("[data-dec]")) {
		decCart(Number(t.getAttribute("data-dec")));
	}

	if (t.matches(".cat[data-quick-category]")) {
		state.activeType = t.getAttribute("data-quick-category") || "All";
		renderChips();
		renderProducts();
		document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
		scheduleSave();
	}
});

document.addEventListener("change", (event) => {
	const t = event.target;
	if (!(t instanceof HTMLInputElement)) return;

	if (t.matches("input[type='checkbox'][data-brand]")) {
		const brand = t.getAttribute("data-brand") || "";
		if (!brand) return;
		if (t.checked) state.selectedBrands.add(brand);
		else state.selectedBrands.delete(brand);
		renderBrands();
		renderProducts();
		scheduleSave();
	}
});

searchInput.addEventListener("input", () => {
	state.query = searchInput.value;
	renderProducts();
	scheduleSave();
});

clearSearchBtn.addEventListener("click", () => {
	state.query = "";
	searchInput.value = "";
	renderProducts();
	searchInput.focus();
	scheduleSave();
});

sortSelect.addEventListener("change", () => {
	state.sort = sortSelect.value;
	renderProducts();
	scheduleSave();
});

priceRange.addEventListener("input", () => {
	setPriceUI(priceRange.value);
	renderProducts();
	scheduleSave();
});

priceRangeMobile.addEventListener("input", () => {
	setPriceUI(priceRangeMobile.value);
	renderProducts();
	scheduleSave();
});

openFiltersBtn.addEventListener("click", () => openDrawer(filtersDrawer));
openMenuBtn.addEventListener("click", () => openDrawer(menuDrawer));
openAuthBtn?.addEventListener("click", () => openAuth("login"));
resetFiltersBtn.addEventListener("click", resetFilters);
applyFiltersBtn.addEventListener("click", () => {
	renderProducts();
	showToast("Filters applied");
	scheduleSave();
});
resetFiltersMobileBtn.addEventListener("click", resetFilters);
applyFiltersMobileBtn.addEventListener("click", () => closeDrawers());

openCartBtn.addEventListener("click", () => openDrawer(cartDrawer));
openCartFooter.addEventListener("click", (e) => {
	e.preventDefault();
	openDrawer(cartDrawer);
});
openCartMenu?.addEventListener("click", (e) => {
	e.preventDefault();
	openDrawer(cartDrawer);
});

openAuthMenu?.addEventListener("click", (e) => {
	e.preventDefault();
	openAuth("login");
});

logoutBtn?.addEventListener("click", () => {
	logout();
	closeDrawers();
});

clearCartBtn.addEventListener("click", () => {
	state.cart.clear();
	renderCart();
	showToast("Cart cleared");
	scheduleSave();
});

function showCheckoutError(message) {
	checkoutError.hidden = !message;
	checkoutError.textContent = message || "";
}

function selectedPayMethod() {
	const el = document.querySelector("input[name='payMethod']:checked");
	if (!(el instanceof HTMLInputElement)) return "card";
	return el.value === "cod" ? "cod" : "card";
}

function setCheckoutMode(mode) {
	// mode: "form" | "success"
	const showSuccess = mode === "success";
	checkoutForm.hidden = showSuccess;
	checkoutSuccess.hidden = !showSuccess;
	placeOrderBtn.disabled = showSuccess;
}

function openCheckout() {
	if (state.cart.size === 0) {
		showToast("Your cart is empty");
		return;
	}
	if (!state.auth.user) {
		pendingAfterLogin = "checkout";
		showToast("Login required to checkout");
		openAuth("login");
		return;
	}
	setCheckoutMode("form");
	showCheckoutError("");
	renderCheckoutTotals();
	openDrawer(checkoutDrawer);
}

checkoutBtn.addEventListener("click", openCheckout);

backToCart.addEventListener("click", () => openDrawer(cartDrawer));

placeOrderBtn.addEventListener("click", () => {
	checkoutForm.requestSubmit();
});

function validateCheckout() {
	if (!state.auth.user) return "Please login to place an order.";
	const name = $("shipName")?.value?.trim() || "";
	const phone = $("shipPhone")?.value?.trim() || "";
	const email = $("shipEmail")?.value?.trim() || "";
	const address = $("shipAddress")?.value?.trim() || "";
	const city = $("shipCity")?.value?.trim() || "";
	const zip = $("shipZip")?.value?.trim() || "";

	if (!name || name.length < 2) return "Please enter your full name.";
	if (!phone || normalizeDigits(phone).length < 10) return "Please enter a valid phone number.";
	if (!email || !/^\S+@\S+\.\S+$/.test(email)) return "Please enter a valid email address.";
	if (!address || address.length < 6) return "Please enter a valid address.";
	if (!city || city.length < 2) return "Please enter your city.";
	if (!zip || zip.length < 3) return "Please enter your postal code.";

	const method = selectedPayMethod();
	if (method === "card") {
		const cardName = $("cardName")?.value?.trim() || "";
		const cardNumber = normalizeDigits($("cardNumber")?.value || "");
		const cardExp = ($("cardExp")?.value || "").trim();
		const cardCvc = normalizeDigits($("cardCvc")?.value || "");

		if (!cardName || cardName.length < 2) return "Please enter the name on card.";
		if (cardNumber.length < 12) return "Please enter a valid card number.";
		if (!/^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/.test(cardExp)) return "Please enter expiry as MM/YY.";
		if (cardCvc.length < 3) return "Please enter a valid CVC.";
	}
	return "";
}

function setPayLoading(isLoading) {
	payNowBtn.disabled = isLoading;
	placeOrderBtn.disabled = isLoading;
	payNowBtn.textContent = isLoading ? "Processing…" : "Pay now";
}

checkoutForm.addEventListener("submit", async (e) => {
	e.preventDefault();
	if (state.cart.size === 0) {
		showCheckoutError("Your cart is empty.");
		return;
	}

	const message = validateCheckout();
	if (message) {
		showCheckoutError(message);
		return;
	}

	showCheckoutError("");
	setPayLoading(true);
	await new Promise((r) => window.setTimeout(r, 900));

	// Demo: "payment" success
	setPayLoading(false);
	setCheckoutMode("success");
	state.cart.clear();
	renderCart();
	renderCheckoutTotals();
	scheduleSave();
});

document.addEventListener("change", (e) => {
	const t = e.target;
	if (!(t instanceof HTMLInputElement)) return;
	if (t.name === "payMethod") {
		const method = selectedPayMethod();
		cardFields.hidden = method !== "card";
	}
});

continueShopping.addEventListener("click", () => {
	closeDrawers();
	document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

authClose?.addEventListener("click", closeDrawers);
authLogout?.addEventListener("click", () => {
	logout();
	closeDrawers();
});

authContinue?.addEventListener("click", () => {
	closeDrawers();
	if (pendingAfterLogin === "checkout") {
		pendingAfterLogin = "";
		openCheckout();
	}
});

tabLogin?.addEventListener("click", () => setAuthTab("login"));
tabSignup?.addEventListener("click", () => setAuthTab("signup"));

loginForm?.addEventListener("submit", (e) => {
	e.preventDefault();
	if (!loginError) return;
	showError(loginError, "");

	const email = normalizeEmail($("loginEmail")?.value);
	const password = $("loginPassword")?.value || "";
	if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
		showError(loginError, "Enter a valid email.");
		return;
	}
	if (!password || password.length < 6) {
		showError(loginError, "Password must be at least 6 characters.");
		return;
	}

	const db = readAuthDb();
	const user = db.users.find((u) => u.email === email);
	if (!user || user.password !== password) {
		showError(loginError, "Email or password is incorrect.");
		return;
	}

	setSessionUser({ email: user.email, name: user.name, phone: user.phone });
	if (authSuccessText) authSuccessText.textContent = `Welcome back${user.name ? `, ${user.name}` : ""}.`;
	if (authSuccess) authSuccess.hidden = false;
	if (loginForm) loginForm.hidden = true;
	if (signupForm) signupForm.hidden = true;
	renderAuthUI();
	showToast("Logged in");
});

signupForm?.addEventListener("submit", (e) => {
	e.preventDefault();
	if (!signupError) return;
	showError(signupError, "");

	const name = ($("signupName")?.value || "").trim();
	const phone = ($("signupPhone")?.value || "").trim();
	const email = normalizeEmail($("signupEmail")?.value);
	const password = $("signupPassword")?.value || "";

	if (!name || name.length < 2) {
		showError(signupError, "Enter your name.");
		return;
	}
	if (!phone || normalizeDigits(phone).length < 10) {
		showError(signupError, "Enter a valid phone.");
		return;
	}
	if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
		showError(signupError, "Enter a valid email.");
		return;
	}
	if (!password || password.length < 6) {
		showError(signupError, "Password must be at least 6 characters.");
		return;
	}

	const db = readAuthDb();
	if (db.users.some((u) => u.email === email)) {
		showError(signupError, "This email is already registered. Please login.");
		return;
	}

	db.users.push({ email, password, name, phone, createdAt: Date.now() });
	saveAuthDb(db);
	setSessionUser({ email, name, phone });
	if (authSuccessText) authSuccessText.textContent = `Account created${name ? `, ${name}` : ""}.`;
	if (authSuccess) authSuccess.hidden = false;
	if (loginForm) loginForm.hidden = true;
	if (signupForm) signupForm.hidden = true;
	renderAuthUI();
	showToast("Account created");
});

menuShopNow?.addEventListener("click", () => {
	closeDrawers();
	document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.addEventListener("keydown", (e) => {
	if (e.key === "Escape") closeDrawers();
});

const scrollShopBtn = document.getElementById("scrollShop");
scrollShopBtn?.addEventListener("click", (e) => {
	e.preventDefault();
	document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

searchForm?.addEventListener("submit", (e) => e.preventDefault());

loadFromStorage();
loadAuth();
searchInput.value = state.query;
sortSelect.value = state.sort;
setPriceUI(state.maxPrice);
renderChips();
renderBrands();
renderProducts();
renderCart();
renderCheckoutTotals();
renderAuthUI();

// Initial payment UI state
cardFields.hidden = selectedPayMethod() !== "card";
