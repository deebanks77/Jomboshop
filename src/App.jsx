import React, { useMemo, useState } from 'react';
import { Menu, Search, ShoppingCart, X, ChevronRight } from 'lucide-react';

const SHOP = 'https://jamboshop.youcan.store';
const LOGO = 'https://cdn.youcan.shop/stores/46531e5bc7544a1150ec527772dc9ac3/others/Xt2VVDBDbEgpA6d26set2EasZ1N3Hbi1Sy7NauRq.png';
const BANNER = 'https://cdn.youcan.shop/stores/46531e5bc7544a1150ec527772dc9ac3/others/IdmsehXKBLDQJbe3Jcp6SOZkXpJPmVnqO3bb7bd5.png';

const products = [
	{
		name: 'Ear Cleaning Kit for lids',
		price: 3700,
		oldPrice: 5900,
		image: 'https://assets.youcan.shop/stores/0f26f988980f4cb63c66141ffd3d4b320224e79e/gentle-led-ear-care-for-kids-1-FGj694qeqkvYDyN6feipHKDDgzT.png',
		href: `${SHOP}/products/ear-cleaning`,
	},
	{
		name: 'Razor Bump Healer',
		price: 3700,
		oldPrice: 5500,
		image: 'https://assets.youcan.shop/stores/0f26f988980f4cb63c66141ffd3d4b320224e79e/soothe-razor-bumps-smooth-skin-1-FGfVm5ctlaYuv5Bh68kwMzvJHPm.png',
		href: `${SHOP}/products/razor-bump-healer`,
	},
	{
		name: 'WATER PROOF CASE COVER',
		price: 3400,
		oldPrice: 4900,
		image: 'https://assets.youcan.shop/stores/0f26f988980f4cb63c66141ffd3d4b320224e79e/frustrated-rider-smarter-phone-mount-FGUvswd3hsOPqc5NVZexsm6Z601.png',
		href: `${SHOP}/products/water-proof`,
	},
	{
		name: 'OUHOE Tinnitus Relief Spray',
		price: 3400,
		oldPrice: 5900,
		image: 'https://assets.youcan.shop/stores/0f26f988980f4cb63c66141ffd3d4b320224e79e/ear-discomfort-relief-ad-1-FGOve8fQ49L7xuA8Qo885UW3wMC.png',
		href: `${SHOP}/products/tinnitus-relief`,
	},
	{
		name: 'Rodent Repellent – Buy 3 Get 2 Free',
		price: 3400,
		image: 'https://assets.youcan.shop/stores/0f26f988980f4cb63c66141ffd3d4b320224e79e/three-pack-rodent-repellent-offer-FGGnbRDIqR5mipMAzWaFZCulHy3.png',
		href: `${SHOP}/products/rodent-repellent`,
	},
	{
		name: 'Rodent Repellent Balls – 2 Units in 1 Pack | One Special Price',
		price: 3900,
		oldPrice: 5900,
		image: 'https://assets.youcan.shop/stores/0f26f988980f4cb63c66141ffd3d4b320224e79e/two-unit-rodent-repellent-special-1-FGBBwZH0ULs5mgbto6Zpq9pDob5.png',
		href: `${SHOP}/products/rodent-repellent-2-units-in-1-pack`,
	},
	{
		name: 'Reusable Carbon Filter Dust Mask',
		price: 3500,
		oldPrice: 4900,
		image: 'https://assets.youcan.shop/stores/0f26f988980f4cb63c66141ffd3d4b320224e79e/breathe-safe-construction-mask-protection-FG7nOp64US2T68HxQ86Yv3Gw6YR.png',
		href: `${SHOP}/products/reusable-carbon-filter`,
	},
	{
		name: 'Multi Function Massage Mist Comb',
		price: 4300,
		oldPrice: 5800,
		image: 'https://assets.youcan.shop/stores/0f26f988980f4cb63c66141ffd3d4b320224e79e/frizz-free-hair-happy-you-1-FFPYaaPZ9XKpqdWIwJ0Htg6hP22.png',
		href: `${SHOP}/products/multi-function-massage-mist-comb`,
	},
	{
		name: 'healdigh polish cleaner',
		price: 4500,
		image: 'https://assets.youcan.shop/stores/0f26f988980f4cb63c66141ffd3d4b320224e79e/headlight-restoration-kit-ad1-FEV4sbI6U2FdEU7NtDxorrDddI6.png',
		href: `${SHOP}/products/healdigh-polish-cleaner`,
	},
	{
		name: 'Four Tip Nail Grinder',
		price: 3900,
		oldPrice: 5500,
		image: 'https://assets.youcan.shop/stores/0f26f988980f4cb63c66141ffd3d4b320224e79e/damaged-toenail-care-kit-ad-1-FERTmMMxHdZu69dsZfJcC6pVaID.png',
		href: `${SHOP}/products/four-tip-nail-grinder`,
	},
	{
		name: 'Automatic Fire Extinguisher',
		price: 3900,
		oldPrice: 5400,
		image: 'https://assets.youcan.shop/stores/0f26f988980f4cb63c66141ffd3d4b320224e79e/chatgpt-image-oct-1-2026-03-38-27-pm-1-FEIkTRxJYrBe9bb2OjsAbrddVwP.png',
		href: `${SHOP}/products/automatic-fire-extinguisher`,
	},
	{
		name: 'Kifaa cha Kusaga Kucha',
		price: 3900,
		oldPrice: 5800,
		image: 'https://assets.youcan.shop/stores/0f26f988980f4cb63c66141ffd3d4b320224e79e/chatgpt-image-sep-27-2026-08-02-24-pm-1-FEGnZXrYaXFbU5U5axXjbEtufNg.png',
		href: `${SHOP}/products/nail-grinder`,
	},
	{
		name: 'FRIMING NECK',
		price: 4600,
		image: 'https://cdn.youcan.shop/stores/46531e5bc7544a1150ec527772dc9ac3/products/fbK1bCYqHYevnnPazaLMWwbjgJjuP9JHpjuleRSr_md.png',
		href: `${SHOP}/products/friming-neck`,
	},
	{
		name: '🍀Mullein Gummies',
		price: 5100,
		oldPrice: 63000,
		image: 'https://cdn.youcan.shop/stores/46531e5bc7544a1150ec527772dc9ac3/products/EbiqmjMcH1jKMcUXROWnWrb30X0XXEFYyiVbuWzd_md.png',
		href: `${SHOP}/products/mullein-gummies`,
	},
	{
		name: 'Milk Thistle Dietary Supplement',
		price: 4900,
		oldPrice: 5800,
		image: 'https://cdn.youcan.shop/stores/46531e5bc7544a1150ec527772dc9ac3/products/KZ58BN6yxy46Z1DcQLfaDYOkFvIcM2WIB4xvldyP_md.png',
		href: `${SHOP}/products/milk-thistle-dietary-supplement-1`,
	},
	{
		name: 'Smart photochromic aviator sunglasses',
		price: 4390,
		oldPrice: 5900,
		image: 'https://cdn.youcan.shop/stores/46531e5bc7544a1150ec527772dc9ac3/products/t5QkQ754lDTJWk0Dc9WxV6WW0PIIzbJfLKY6V08e_md.png',
		href: `${SHOP}/products/smart-photochromic-aviator-sunglasses`,
	},
	{
		name: 'BATANA OIL HAIR',
		price: 4400,
		oldPrice: 5400,
		image: 'https://cdn.youcan.shop/stores/46531e5bc7544a1150ec527772dc9ac3/products/LXLFt9Jjf9WMyW82NEBnhSdHA34h6mFdsayKChdU_md.png',
		href: `${SHOP}/products/batana-oil`,
	},
	{
		name: 'Vapeur Quotidienne™',
		price: 265000,
		oldPrice: 355000,
		image: 'https://cdn.youcan.shop/stores/46531e5bc7544a1150ec527772dc9ac3/products/K6hcpE8rH0RPJfkqkWVKCtsIjlL7PWnIwLbUqzQm_md.png',
		href: `${SHOP}/products/vapeur-quotidienne`,
	},
	{
		name: 'Orange Enzymes Exfoliating Brightening Gel',
		price: 3600,
		oldPrice: 4900,
		image: 'https://cdn.youcan.shop/stores/46531e5bc7544a1150ec527772dc9ac3/products/QR8Pm20c9vIIe3KKgW0pN57n6c5L7BSpTGqnNJF2_md.png',
		href: `${SHOP}/products/exfoliating-brightening-gel`,
	},
	{
		name: 'Kitabu cha Mazoezi ya Uchawi wa Sank',
		price: 3900,
		oldPrice: 4800,
		image: 'https://cdn.youcan.shop/stores/46531e5bc7544a1150ec527772dc9ac3/products/HzgCrIqqonMdGEsQ0VUmOliac5jWu3gxL4YM58Z9.webp',
		href: `${SHOP}/products/kitabu-cha-mazoezi-ya-uchawi-wa-sank`,
	},
	{
		name: 'Milk Thistle Dietary Supplement',
		price: 3900,
		image: 'https://cdn.youcan.shop/stores/46531e5bc7544a1150ec527772dc9ac3/products/shN3TQ1KzzpSbDH7HiXqjeXvSeQpKUolOhg0LtV6_md.png',
		href: `${SHOP}/products/milk-thistle-dietary-supplement`,
	},
	{
		name: 'Body Magic🍀',
		price: 4400,
		oldPrice: 5400,
		image: 'https://cdn.youcan.shop/stores/46531e5bc7544a1150ec527772dc9ac3/products/FXvrCRxGyboOWebQqoo3zR6pZuFxZ2pDI1v5CHXK.webp',
		href: `${SHOP}/products/body-magic-1`,
	},
	{
		name: 'BODY MAGIC',
		price: 4400,
		oldPrice: 5400,
		image: 'https://cdn.youcan.shop/stores/46531e5bc7544a1150ec527772dc9ac3/products/1Z48NDTgQV8MiWfcToFzesqtRk2l0sGvIfqavPr1_md.png',
		href: `${SHOP}/products/body-magic`,
	},
	{
		name: '360° Rotating Adjustable Water Sprinkler',
		price: 3200,
		oldPrice: 4990,
		image: 'https://cdn.youcan.shop/stores/46531e5bc7544a1150ec527772dc9ac3/products/e7syhgwFsHJK9zui3hFhwt7wGsGAKhUUMUAD2pcE.webp',
		href: `${SHOP}/products/360-rotating-adjustable-water-sprinkler`,
	},
	// Add more products as needed
];

const money = (amount) => `${amount.toLocaleString('en-KE')} KSh`;

function App() {
	const [menuOpen, setMenuOpen] = useState(false);
	const [searchOpen, setSearchOpen] = useState(false);
	const [cartOpen, setCartOpen] = useState(false);
	const [query, setQuery] = useState('');

	const filteredProducts = useMemo(
		() => products.filter((product) => product.name.toLowerCase().includes(query.trim().toLowerCase())),
		[query]
	);

	return (
		<div className="storefront">
			<header className="store-header">
				<button
					className="header-icon menu-button"
					type="button"
					aria-label={menuOpen ? 'Close menu' : 'Open menu'}
					onClick={() => setMenuOpen(!menuOpen)}
				>
					{menuOpen ? <X size={23} /> : <Menu size={24} />}
				</button>
				<a className="store-logo" href={SHOP} aria-label="JamboShop home">
					<img src={LOGO} alt="JamboShop" />
				</a>
				<div className="header-tools">
					<button
						className="header-icon search-button"
						type="button"
						aria-label={searchOpen ? 'Close search' : 'Search products'}
						onClick={() => {
							setSearchOpen(!searchOpen);
							setQuery('');
						}}
					>
						{searchOpen ? <X size={22} /> : <Search size={22} />}
					</button>
					<button
						className="cart-button"
						type="button"
						onClick={() => setCartOpen(true)}
						aria-label="Open cart, 0 items"
					>
						<ShoppingCart size={25} />
						<span className="cart-count">0</span>
						<strong>
							0 <small>KSh</small>
						</strong>
					</button>
				</div>
			</header>

			{menuOpen && (
				<>
					<button
						className="menu-backdrop"
						type="button"
						aria-label="Close menu"
						onClick={() => setMenuOpen(false)}
					/>
					<nav className="store-menu" aria-label="Store navigation">
						<a href={SHOP}>
							Home <ChevronRight size={16} />
						</a>
						<a href={`${SHOP}/pages/contact-us`}>
							Contact us <ChevronRight size={16} />
						</a>
						<a href={`${SHOP}/collections`}>
							Collections <ChevronRight size={16} />
						</a>
					</nav>
				</>
			)}

			{searchOpen && (
				<form
					className="search-panel"
					onSubmit={(event) => {
						event.preventDefault();
						document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' });
					}}
				>
					<input
						autoFocus
						aria-label="Search product"
						placeholder="Search product"
						value={query}
						onChange={(event) => setQuery(event.target.value)}
					/>
					<button type="submit" aria-label="Submit search">
						<Search size={20} />
					</button>
				</form>
			)}

			<main>
				<a className="hero-banner" href={`${SHOP}/collections`} aria-label="Shop JamboShop collections">
					<img src={BANNER} alt="Welcome to JamboShop — smart choices, better life" />
				</a>

				<section className="featured" id="featured">
					<div className="featured-title">
						<span>FEATURED COLLECTION</span>
						<h1>Find everything you want</h1>
					</div>
					{filteredProducts.length ? (
						<div className="product-grid">
							{filteredProducts.map((product) => (
								<a className="product-card" href={product.href} key={product.name} target="_blank" rel="noreferrer">
									<div className="product-image">
										<img src={product.image} alt={product.name} />
									</div>
									<h2>{product.name}</h2>
									<div className="product-prices">
										{product.oldPrice && <s>{money(product.oldPrice)}</s>}
										<strong>{money(product.price)}</strong>
									</div>
								</a>
							))}
						</div>
					) : (
						<p className="no-results">No products found. Try another search.</p>
					)}
					<a className="view-all" href={`${SHOP}/collections`}>
						View all products
					</a>
				</section>
			</main>

			<footer className="store-footer">
				<a href={SHOP}>
					<img src={LOGO} alt="JamboShop" />
				</a>
				<nav aria-label="Footer navigation">
					<a href={SHOP}>Home</a>
					<a href={`${SHOP}/collections`}>Collections</a>
					<a href={`${SHOP}/pages/contact-us`}>Contact us</a>
				</nav>
				<span>© {new Date().getFullYear()} JamboShop</span>
			</footer>

			{cartOpen && (
				<div
					className="cart-overlay"
					role="presentation"
					onMouseDown={(event) => {
						if (event.target === event.currentTarget) setCartOpen(false);
					}}
				>
					<section
						className="cart-drawer"
						role="dialog"
						aria-modal="true"
						aria-labelledby="cart-title"
					>
						<div className="cart-heading">
							<h2 id="cart-title">
								My Cart <span>0 Items</span>
							</h2>
							<button
								className="drawer-close"
								type="button"
								aria-label="Close cart"
								onClick={() => setCartOpen(false)}
							>
								<X size={20} />
							</button>
						</div>
						<p className="empty-cart">Your shopping cart is empty!</p>
						<div className="cart-subtotal">
							<strong>Cart Subtotal</strong>
							<span>
								0 <small>KSh</small>
							</span>
						</div>
						<a className="cart-shop" href={`${SHOP}/collections`}>
							Shop now
						</a>
						<button
							className="continue-shopping"
							type="button"
							onClick={() => setCartOpen(false)}
						>
							Continue shopping
						</button>
					</section>
				</div>
			)}
		</div>
	);
}

export default App;
