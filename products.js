// Shirt list for product.html. Each shirt's page is product.html?id=<id>.
// images: add more photos to a shirt's list and the gallery arrows appear.
// isNew: true shows the orange NEW! badge.
// type sets the sizes: shirt S-XXL; boots men 7-13 / women 5-11; hat 6 3/4-7 5/8;
// belt men 32-44 / women S-XL; accessory has no size picker.
// store 'both' (hats) shows on both store pages; links from women.html add &from=women for the breadcrumb.
// soldOut: sizes to show crossed out, e.g. soldOut: ['7.5'].
window.GRIFS_PRODUCTS = [
  // Men's
  { id: 'vaquero-grey',       store: 'men', name: 'Vaquero Signature Printed Shirts - Grey',        price: 44.99,  images: ['product-images/grey.png'] },
  { id: 'vaquero-light-brown',store: 'men', name: 'Vaquero Signature Printed Shirts - Light Brown', price: 164.99, images: ['product-images/lightbrown.png'] },
  { id: 'vaquero-charcoal',   store: 'men', name: 'Vaquero Signature Printed Shirts - Charcoal',    price: 149.99, images: ['product-images/charcoal.png'] },
  { id: 'vaquero-white',      store: 'men', name: 'Vaquero Signature Printed Shirts - White',       price: 69.99,  images: ['product-images/white.png'] },
  { id: 'vaquero-black',      store: 'men', name: 'Vaquero Signature Printed Shirts - Black',       price: 64.99,  images: ['product-images/black.png'] },
  { id: 'vaquero-burgundy',   store: 'men', name: 'Vaquero Signature Printed Shirts - Burgundy',    price: 34.99,  images: ['product-images/burgundy.png'] },
  { id: 'vaquero-brown',      store: 'men', name: 'Vaquero Signature Printed Shirts - Brown',       price: 54.99,  images: ['product-images/brown.png'] },
  { id: 'vaquero-light-gray', store: 'men', name: 'Vaquero Signature Printed Shirts - Light Gray',  price: 54.99,  images: ['product-images/lightgray.png'] },
  { id: 'vaquero-ocean-blue', store: 'men', name: 'Vaquero Signature Printed Shirts - Ocean Blue',  price: 54.99,  images: ['product-images/oceanblue.png'] },
  // Men's boots
  { id: 'vaquero-signature-boots', store: 'men', type: 'boots', name: 'Vaquero Signature Boots', price: 89.99,  images: ['product-images/vaquero.jpg'] },
  { id: 'vaquero-wide-toe-boots',  store: 'men', type: 'boots', name: 'Vaquero Wide Toe Boots',  price: 74.99,  images: ['product-images/widetoe.jpg'] },
  { id: 'vaquero-rodeo-toe-boots', store: 'men', type: 'boots', name: 'Vaquero Rodeo Toe Boots', price: 189.99, images: ['product-images/rodeotoe.jpg'] },
  { id: 'vaquero-snip-toe-boots',  store: 'men', type: 'boots', name: 'Vaquero Snip Toe Boots',  price: 59.99,  images: ['product-images/sniptoe.jpg'] },
  { id: 'vaquero-dubai-toe-boots', store: 'men', type: 'boots', name: 'Vaquero Dubai Toe Boots', price: 54.99,  images: ['product-images/dubaitoe.jpg'] },
  { id: 'vaquero-j-toe-boots',     store: 'men', type: 'boots', name: 'Vaquero J-toe Boots',     price: 39.99,  images: ['product-images/jtoe.jpg'] },
  // Women's
  { id: 'ariat-tint-nina',          store: 'women', name: 'Ariat Tint Nina Western Shirt - Black',                        price: 74.99, images: ['product-images/ariatnina.avif'] },
  { id: 'wrangler-lainey-wilson',   store: 'women', name: 'Wrangler Lainey Wilson Shirt - Rose Gold',                     price: 76.99, images: ['product-images/laineywilson.avif'] },
  { id: 'ariat-stretch-tan',        store: 'women', name: 'Ariat Stretch Shirt - Tan',                                    price: 59.99, images: ['product-images/ariatstretch.avif'] },
  { id: 'ariat-emma-denim',         store: 'women', name: 'Ariat Emma Denim Top - Dark Blue',                             price: 54.99, images: ['product-images/ariatemma.avif'] },
  { id: 'ariat-cayo-aztec',         store: 'women', name: 'Ariat Cayo Aztec Shirt - Blue',                                price: 59.99, images: ['product-images/ariataztec.avif'] },
  { id: 'ariat-coastal',            store: 'women', name: 'Ariat Coastal Button Up Shirt - White and Blue Striped',       price: 54.99, images: ['product-images/ariatcoastal.avif'] },
  { id: 'wrangler-folk-snap',       store: 'women', name: 'Wrangler Lainey Wilson Folk Snap Shirt - Black Floral Print', price: 74.99, images: ['product-images/wranglerfolk.avif'] },
  { id: 'ariat-billie-jean-canyon', store: 'women', name: 'Ariat Billie Jean Canyon Shirt - Maroon',                      price: 69.99, images: ['product-images/billiejean.avif'] },
  { id: 'ariat-billie-jean-chambray',store: 'women', name: 'Ariat Billie Jean Western Shirt - Chambray',                 price: 64.99, images: ['product-images/ariatchambray.avif'] },
  // Women's boots
  { id: 'justin-gypsy-inji',      store: 'women', type: 'boots', name: 'Justin Gypsy Inji Boots',                    price: 134.99, images: ['product-images/justingypsy.avif'] },
  { id: 'justin-rein-waxy-tan',   store: 'women', type: 'boots', name: 'Justin Rein Waxy Tan Leather Boots',         price: 59.99,  images: ['product-images/justintan.webp'] },
  { id: 'ariat-powder-brown',     store: 'women', type: 'boots', name: 'Ariat Powder Brown Square Toe Boots',        price: 179.99, images: ['product-images/ariatpowder.jpg'] },
  { id: 'laredo-maddie-tan',      store: 'women', type: 'boots', name: 'Laredo Maddie Distressed Tan Leather Boots', price: 144.99, images: ['product-images/laredotan.webp'] },
  { id: 'dan-post-bluebird',      store: 'women', type: 'boots', name: 'Dan Post Vintage Bluebird Brown Boots',      price: 309.99, images: ['product-images/danpost.webp'] },
  { id: 'ariat-round-up-remuda',  store: 'women', type: 'boots', name: 'Ariat Round Up Remuda Boots',                price: 199.99, images: ['product-images/ariatremuda.avif'] },
  // Cowboy hats (shown on both Men's and Women's pages)
  { id: 'cody-james-ponderosa-hat', store: 'both', type: 'hat', name: "Cody James Ponderosa Cowboy Hat", price: 59.99, images: ['product-images/ponderosahat.avif'] },
  { id: 'cody-james-ruidosa-hat', store: 'both', type: 'hat', name: "Cody James Ruidosa Cowboy Hat", price: 99.99, images: ['product-images/ruidosahat.avif'] },
  { id: 'resistol-fur-felt-hat', store: 'both', type: 'hat', name: "Resistol Fur Felt Cowboy Hat", price: 379.99, images: ['product-images/resistolhat.avif'] },
  { id: 'george-strait-all-my-exs-hat', store: 'both', type: 'hat', name: "George Strait by Resistol “All My Ex’s” Cowboy Hat", price: 209.99, images: ['product-images/georgestraithat.avif'] },
  { id: 'stetson-seminole-hat', store: 'both', type: 'hat', name: "Stetson Seminole Felt Cowboy Hat", price: 179.99, images: ['product-images/stetsonhat.avif'] },
  // Men's accessories
  { id: 'ariat-triple-stitched-belt', store: 'men', type: 'belt', name: "Ariat Triple Stitched Leather Belt", price: 47.99, images: ['product-images/ariattriplestitch.avif'] },
  { id: 'ariat-bump-belt', store: 'men', type: 'belt', name: "Ariat Bump Leather Belt", price: 54.99, images: ['product-images/ariatbump.avif'] },
  { id: 'montana-silversmiths-buckle', store: 'men', type: 'accessory', name: "Montana Silversmiths Belt Buckle", price: 49.99, images: ['product-images/montanabuckle.avif'] },
  { id: 'ariat-rodeo-wallet', store: 'men', type: 'accessory', name: "Ariat Rodeo Wallet", price: 57.99, images: ['product-images/ariatwallet.avif'] },
  { id: 'cody-james-croc-wallet', store: 'men', type: 'accessory', name: "Cody James Croc Embossed Wallet", price: 49.99, images: ['product-images/codyjameswallet.avif'] },
  { id: 'cody-james-ostrich-belt', store: 'men', type: 'belt', name: "Cody James Ostrich Print Belt", price: 64.99, images: ['product-images/ostrichbelt.avif'] },
  // Women's accessories
  { id: 'ariat-turquoise-floral-belt', store: 'women', type: 'belt', name: "Ariat Brown and Turquoise Floral Belt", price: 74.99, images: ['product-images/ariatturquoise.webp'] },
  { id: 'nocona-daisy-belt', store: 'women', type: 'belt', name: "Nocona Brown Daisy Belt", price: 79.99, images: ['product-images/nocona.avif'] },
  { id: 'nocona-floral-belt', store: 'women', type: 'belt', name: "Nocona Brown Floral Belt", price: 59.99, images: ['product-images/noconafloral.webp'] },
  { id: 'montana-flower-jewelry-set', store: 'women', type: 'accessory', name: "Montana Silversmiths Flower Jewelry Set", price: 74.99, images: ['product-images/montana.avif'] },
  { id: 'lecce-python-suede-bag', store: 'women', type: 'accessory', name: "Lecce Italian Python-Embossed Suede Bag", price: 94.99, images: ['product-images/lecce.avif'] },
  { id: 'piacenza-leather-tote', store: 'women', type: 'accessory', name: "Piacenza Italian Leather Tote Bag", price: 249.99, images: ['product-images/piacenza.avif'] }
];
