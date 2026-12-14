# Grifs Western website: project notes

Folder: C:\Users\tony1\OneDrive\Documents\Grifs website (inside OneDrive Documents, not regular Documents)
Plain HTML + one shared stylesheet (style.css). No build tools. Fonts: Poppins (body), Cinzel (headings);
Style Roundup also loads Cormorant Garamond + EB Garamond. Colors: cream #f6f1e7, gold var(--gold) #b8935a, black.

## Pages
- index.html: home. Hero slider, shop category cards, top boots carousel, full-width Memorial Day banner
  (memorialsale-web.jpg) linking to events.html#memorial-day-sale, footer.
- men.html / women.html: store pages. Wood-plank banners (mensbanner-web.webp / womensbanner-web.webp).
  Sidebar filters work (Category, Shop For, Price) with real counts. 26 products each; the 5 cowboy hats appear on both.
- events.html: banner eventsnewbanner-web.webp; 3 alternating event sections (Tampa Bay Western Expo,
  Boots & Brews Night, Memorial Day Sale with id="memorial-day-sale").
- giftcards.html: banner giftcardsnewbanner-web.webp; gift card image (giftcard-web.webp) left, purchase panel right
  (amounts $25-$250, send-to toggle with recipient fields, qty, Add to cart). No real checkout or cart; the button only shows a message.
- styleroundup.html: banner thestyleroundupnewbanner-web.webp; "What's Trending in Western Wear" magazine grid,
  8 real articles (external links, open in new tab), sorted newest first. Thumbnails in roundup-images/ (4:3).
- product.html + products.js: one shared shirt page for all 18 shirts (9 men's Vaquero, 9 women's), opened as
  product.html?id=<id>. Shirt cards on men.html/women.html link there. Layout copied from a Shopify-style screenshot:
  gallery left (arrows only show if a shirt has 2+ images), brand line, Bebas Neue title, optional orange NEW! badge
  (isNew: true), price, sizes S-XXL, qty + orange Add to cart (message only, no real cart), pickup block, 3 perk lines.
  No Shop Pay button or Afterpay text (owner's choice). Styles: "Shirt product page" section at end of style.css.
  To add a shirt: add it to products.js and point its card links at product.html?id=<id>.
  Breadcrumb at top (home icon > Men's/Women's Shirts > shirt name). men.html/women.html accept ?category=shirts
  (or hats/boots/accessories) to open with that filter on.
  Men's boots (6 Vaquero styles) use the same page with type: 'boots': "Size Guide" link (goes nowhere yet) and
  sizes 7-13 in halves (no 12.5), 9 per row. soldOut: ['7.5'] in products.js crosses a size out. Breadcrumb says Men's Boots.
  Women's boots (6) work the same way with sizes 5-11 in halves (13 sizes, 9 + 4 rows). Breadcrumb says Women's Boots.
  Hats (5, type 'hat', store 'both', sizes 6 3/4-7 5/8) and accessories (12) also use product.html, so every product
  card on men.html/women.html now has a page (47 products). Belts: men 32-44, women S-XL. Wallets, buckle, jewelry set
  and bags (type 'accessory') have no size picker. Size Guide link shows on boots, hats and belts.
  Hat links from women.html add &from=women so the breadcrumb says Women's Hats. Tall items use the original
  (non-square) photo on their product page.
  Lightbox: clicking the product photo opens it centered over a dark overlay (never larger than the photo's own size);
  closes with the X, Esc, or clicking the dark area. Arrows appear in it when a product has 2+ photos.

## Nav bar (same on every page)
Cowboy Hats (plain link to men.html?category=hats), Western Boots (dropdown: Men's / Women's boots),
Mens and Womens (dropdowns: Cowboy Hats, Western Boots, Shirts, Accessories, each a filtered store page) /
The Style Roundup, Events, Gift Cards. Desktop: dropdowns open on hover. Phones: arrow buttons open them (nav.js,
loaded on every page). Styles: "Nav dropdown menus" section near end of style.css. Backups: *_backup_dropdown.html.
Dropdowns and the phone menu use a black frosted-glass look (see-through black + blur, cream text, gold hover);
"Black frosted-glass menus" section at the end of style.css (backup style_backup_glass.css).
Footer Shop column still has "#" for Western Boots and Cowboy Hats.

## How we work
- Product card: <article class="product-card" data-category="hats|boots|shirts|accessories" data-price="59.99">.
  Brand line always "GRIFS WESTERN". After adding/removing products, update the sidebar counts.
- Product photos go in product-images/. Thumbnails are square (object-fit: cover). Tall images get a padded square copy
  (name-square.avif) so the whole product shows. Always check the crop.
- Banners: trimmed to 2172x203 and saved as lighter -web.webp copies. Large images always get a -web copy; originals never edited.
- Before big edits, a backup copy is saved (e.g. men_backup_filters.html, men_backup_product.html, style_backup_product.css).
- Claude can't delete files; leftovers go in _to_delete/ for the owner to remove.
