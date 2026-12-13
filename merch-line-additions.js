/* Holy Guilt collection expansion. Load after catalog.js and before store.js.
   Adds 22 concepts without replacing existing IDs or store configuration. */
(function(){
  'use strict';
  if (!window.STORE || !Array.isArray(window.STORE.products)) {
    console.error('Holy Guilt: load catalog.js before merch-line-additions.js.');
    return;
  }
  const additions = [
  {
    "id": "signature-tee-white",
    "name": "Signature Tee",
    "category": "tees",
    "collection": "Signature",
    "color": "White",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/signature-tee-white.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/signature-tee-white.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "The original Holy Guilt script. Quiet on the chest, expressive across the back, with a beautiful contradiction at its core.",
    "details": [
      "Signature script lockup",
      "Small front placement and larger back graphic",
      "Relaxed short-sleeve silhouette"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "block-tee-black",
    "name": "Block Identity Tee",
    "category": "tees",
    "collection": "Block Identity",
    "color": "Black",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/block-tee-black.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/block-tee-black.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "A bold expression of Holy Guilt. The block identity pairs strong lettering with the crimson halo face.",
    "details": [
      "Block Holy Guilt identity",
      "Crimson face and halo accent",
      "Relaxed short-sleeve silhouette"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "halo-type-tee-black",
    "name": "Contradiction Tee",
    "category": "tees",
    "collection": "Contradiction",
    "color": "Black",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/halo-type-tee-black.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/halo-type-tee-black.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "Holy above, Guilt below. The yellow halo and red horns bring the brand's beautiful contradiction into focus.",
    "details": [
      "Stacked Holy Guilt lettering",
      "Yellow halo and red horn accents",
      "Relaxed short-sleeve silhouette"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "halo-type-tee-cream",
    "name": "Contradiction Tee",
    "category": "tees",
    "collection": "Contradiction",
    "color": "Cream",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/halo-type-tee-cream.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/halo-type-tee-cream.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "Holy above, Guilt below. The yellow halo and red horns bring the brand's beautiful contradiction into focus.",
    "details": [
      "Stacked Holy Guilt lettering",
      "Yellow halo and red horn accents",
      "Relaxed short-sleeve silhouette"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "crimson-icon-tee-white",
    "name": "Crimson Halo Tee",
    "category": "tees",
    "collection": "Crimson Halo",
    "color": "White",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/crimson-icon-tee-white.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 0.75
      },
      {
        "src": "assets/full-line/crimson-icon-tee-white.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 0.75
      }
    ],
    "description": "A singular mark with two sides. The crimson face and tilted halo carry the Holy Guilt identity with a direct graphic statement.",
    "details": [
      "Crimson face and matching tilted halo",
      "Black eye and frown details",
      "Relaxed short-sleeve silhouette"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "crimson-icon-tee-black",
    "name": "Crimson Halo Tee",
    "category": "tees",
    "collection": "Crimson Halo",
    "color": "Black",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/crimson-icon-tee-black.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 0.75
      },
      {
        "src": "assets/full-line/crimson-icon-tee-black.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 0.75
      }
    ],
    "description": "A singular mark with two sides. The crimson face and tilted halo carry the Holy Guilt identity with a direct graphic statement.",
    "details": [
      "Crimson face and matching tilted halo",
      "Black eye and frown details",
      "Relaxed short-sleeve silhouette"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "golden-character-tee-black",
    "name": "Golden Halo Tee",
    "category": "tees",
    "collection": "Golden Halo",
    "color": "Black",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/golden-character-tee-black.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/golden-character-tee-black.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "Original character art with a golden halo and an unmistakable expression. Red and gold bring a different energy to the collection.",
    "details": [
      "Original red character illustration",
      "Golden halo and yellow collar artwork",
      "Relaxed short-sleeve silhouette"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "golden-character-tee-cream",
    "name": "Golden Halo Tee",
    "category": "tees",
    "collection": "Golden Halo",
    "color": "Cream",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/golden-character-tee-cream.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/golden-character-tee-cream.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "Original character art with a golden halo and an unmistakable expression. Red and gold bring a different energy to the collection.",
    "details": [
      "Original red character illustration",
      "Golden halo and yellow collar artwork",
      "Relaxed short-sleeve silhouette"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "loser-tee-ash",
    "name": "Live Life Loser Tee",
    "category": "tees",
    "collection": "Live Life Loser",
    "color": "Ash",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/loser-tee-ash.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/loser-tee-ash.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "Live Life Loser, an original illustration made for individual expression. Three characters, one unapologetic statement.",
    "details": [
      "Live Life Loser trio illustration",
      "Black graphic with garment-tone negative space",
      "Relaxed short-sleeve silhouette"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "block-hoodie-black",
    "name": "Block Identity Hoodie",
    "category": "hoodies",
    "collection": "Block Identity",
    "color": "Black",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/block-hoodie-black.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 0.75
      },
      {
        "src": "assets/full-line/block-hoodie-black.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 0.75
      }
    ],
    "description": "A bold expression of Holy Guilt. The block identity pairs strong lettering with the crimson halo face.",
    "details": [
      "Block Holy Guilt identity",
      "Crimson face and halo accent",
      "Pullover silhouette with a kangaroo pouch"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "halo-type-hoodie-black",
    "name": "Contradiction Hoodie",
    "category": "hoodies",
    "collection": "Contradiction",
    "color": "Black",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/halo-type-hoodie-black.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/halo-type-hoodie-black.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "Holy above, Guilt below. The yellow halo and red horns bring the brand's beautiful contradiction into focus.",
    "details": [
      "Stacked Holy Guilt lettering",
      "Yellow halo and red horn accents",
      "Pullover silhouette with a kangaroo pouch"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "golden-character-hoodie-cream",
    "name": "Golden Halo Hoodie",
    "category": "hoodies",
    "collection": "Golden Halo",
    "color": "Cream",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/golden-character-hoodie-cream.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/golden-character-hoodie-cream.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "Original character art with a golden halo and an unmistakable expression. Red and gold bring a different energy to the collection.",
    "details": [
      "Original red character illustration",
      "Golden halo and yellow collar artwork",
      "Pullover silhouette with a kangaroo pouch"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "loser-hoodie-ash",
    "name": "Live Life Loser Hoodie",
    "category": "hoodies",
    "collection": "Live Life Loser",
    "color": "Ash",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/loser-hoodie-ash.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/loser-hoodie-ash.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "Live Life Loser, an original illustration made for individual expression. Three characters, one unapologetic statement.",
    "details": [
      "Live Life Loser trio illustration",
      "Black graphic with garment-tone negative space",
      "Pullover silhouette with a kangaroo pouch"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "signature-long-sleeve-white",
    "name": "Signature Long Sleeve",
    "category": "long-sleeves",
    "collection": "Signature",
    "color": "White",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/signature-long-sleeve-white.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.154545
      },
      {
        "src": "assets/full-line/signature-long-sleeve-white.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.154545
      }
    ],
    "description": "The original Holy Guilt script. Quiet on the chest, expressive across the back, with a beautiful contradiction at its core.",
    "details": [
      "Signature script lockup",
      "Small front placement and larger back graphic",
      "Long-sleeve silhouette with ribbed cuffs"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "crimson-icon-long-sleeve-charcoal",
    "name": "Crimson Halo Long Sleeve",
    "category": "long-sleeves",
    "collection": "Crimson Halo",
    "color": "Charcoal",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/crimson-icon-long-sleeve-charcoal.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/crimson-icon-long-sleeve-charcoal.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "A singular mark with two sides. The crimson face and tilted halo carry the Holy Guilt identity with a direct graphic statement.",
    "details": [
      "Crimson face and matching tilted halo",
      "Black eye and frown details",
      "Long-sleeve silhouette with ribbed cuffs"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "golden-character-long-sleeve-black",
    "name": "Golden Halo Long Sleeve",
    "category": "long-sleeves",
    "collection": "Golden Halo",
    "color": "Black",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/golden-character-long-sleeve-black.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/golden-character-long-sleeve-black.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "Original character art with a golden halo and an unmistakable expression. Red and gold bring a different energy to the collection.",
    "details": [
      "Original red character illustration",
      "Golden halo and yellow collar artwork",
      "Long-sleeve silhouette with ribbed cuffs"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "signature-cap-white",
    "name": "Signature Cap",
    "category": "hats",
    "collection": "Signature",
    "color": "White",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "One size"
    ],
    "views": [
      {
        "src": "assets/full-line/signature-cap-white.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.154545
      },
      {
        "src": "assets/full-line/signature-cap-white.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.154545
      }
    ],
    "description": "The Holy Guilt signature in a compact black script on white headwear. A restrained finishing piece for the collection.",
    "details": [
      "Black script front embroidery concept",
      "Curved bill and adjustable rear closure",
      "Headwear design concept"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "block-snapback-black",
    "name": "Block Identity Snapback",
    "category": "hats",
    "collection": "Block Identity",
    "color": "Black",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "One size"
    ],
    "views": [
      {
        "src": "assets/full-line/block-snapback-black.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/block-snapback-black.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "A bold expression of Holy Guilt. The block identity pairs strong lettering with the crimson halo face.",
    "details": [
      "Block identity front embroidery concept",
      "Structured crown and flat bill",
      "Adjustable snap closure",
      "Headwear design concept"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "halo-type-beanie-black",
    "name": "Contradiction Beanie",
    "category": "hats",
    "collection": "Contradiction",
    "color": "Black",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "One size"
    ],
    "views": [
      {
        "src": "assets/full-line/halo-type-beanie-black.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/halo-type-beanie-black.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "Holy above, Guilt below. The yellow halo and red horns bring the brand's beautiful contradiction into focus.",
    "details": [
      "Stacked identity woven patch concept",
      "Folded cuff and rib knit silhouette",
      "Headwear design concept"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "signature-coach-jacket-black",
    "name": "Signature Coach Jacket",
    "category": "jackets",
    "collection": "Signature",
    "color": "Black",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/signature-coach-jacket-black.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/signature-coach-jacket-black.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "The original Holy Guilt script. Quiet on the chest, expressive across the back, with a beautiful contradiction at its core.",
    "details": [
      "Signature script lockup",
      "Small front placement and larger back graphic",
      "Snap-front coach silhouette and pointed collar",
      "Layering silhouette"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "block-track-jacket-cream",
    "name": "Block Identity Track Jacket",
    "category": "jackets",
    "collection": "Block Identity",
    "color": "Cream",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/block-track-jacket-cream.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/block-track-jacket-cream.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "A bold expression of Holy Guilt. The block identity pairs strong lettering with the crimson halo face.",
    "details": [
      "Block Holy Guilt identity",
      "Crimson face and halo accent",
      "Standing collar and front zip",
      "Black sleeve piping",
      "Layering silhouette"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  },
  {
    "id": "crimson-icon-varsity-black",
    "name": "Crimson Halo Varsity Jacket",
    "category": "jackets",
    "collection": "Crimson Halo",
    "color": "Black / Ivory",
    "price": null,
    "productionApproved": false,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "views": [
      {
        "src": "assets/full-line/crimson-icon-varsity-black.webp",
        "label": "Front",
        "x": 0,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      },
      {
        "src": "assets/full-line/crimson-icon-varsity-black.webp",
        "label": "Back",
        "x": 0.5,
        "y": 0,
        "w": 0.5,
        "h": 1,
        "ratio": 1.0
      }
    ],
    "description": "A singular mark with two sides. The crimson face and tilted halo carry the Holy Guilt identity with a direct graphic statement.",
    "details": [
      "Crimson face and matching tilted halo",
      "Black eye and frown details",
      "Black body and ivory sleeve concept",
      "Striped rib trim and snap-front silhouette",
      "Layering silhouette"
    ],
    "shopifyVariantIds": {},
    "paymentLinks": {}
  }
];
  const known = new Set(window.STORE.products.map(p=>p.id));
  for (const product of additions) {
    if (!known.has(product.id)) { window.STORE.products.push(product); known.add(product.id); }
  }
})();
