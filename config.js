/* ENDEAVOR storefront catalogue. Keep this in sync with functions/api/initialize.js. */
window.STORE_CONFIG = {
  brand: "ENDEAVOR",
  contactEmail: "YOUR-EMAIL@example.com",
  currency: "NGN",
  sizes: ["S", "M", "L", "XL", "XXL"],
  products: [
    {
      id: "swag-right-way",
      name: "SWAG THE RIGHT WAY TEE",
      price: 15000,
      sizes: ["S", "M", "L", "XL", "XXL"],
      image: "assets/swag-right-way-tee.webp",
      description: "ENDEAVOR — Swag the right way"
    },
    {
      id: "legacy-polo",
      name: "ENDEAVOR LEGACY POLO",
      price: 32500,
      sizes: ["S", "M", "L", "XL", "XXL"],
      image: "",
      description: "Legacy collection"
    },
    {
      id: "swag-right-way-polo",
      name: "ENDEAVOR SWAG THE RIGHT WAY POLO",
      price: 35000,
      sizes: ["S", "M", "L", "XL", "XXL"],
      description: "Swag the right way — three colour options",
      colors: [
        { name: "Green", image: "assets/swag-polo-green.webp" },
        { name: "Blue", image: "assets/swag-polo-blue.webp" },
        { name: "Red", image: "assets/swag-polo-red.webp" }
      ]
    },
    {
      id: "first-lady-polo",
      name: "ENDEAVOR FIRST LADY POLO",
      price: 34500,
      sizes: ["S", "M", "L", "XL", "XXL"],
      description: "First Lady collection — three colour options",
      colors: [
        { name: "Black & White", image: "assets/first-lady-black-white.webp" },
        { name: "Pink & White", image: "assets/first-lady-pink-white.webp" },
        { name: "Pink & Black", image: "assets/first-lady-pink-black.webp" }
      ]
    },
    {
      id: "angellic-rebellion-shorts",
      name: "ENDEAVOR ANGELLIC REBELLION JOGGER SHORTS",
      price: 17500,
      sizes: ["S", "M", "L", "XL", "XXL"],
      image: "assets/angellic-rebellion-shorts-black.webp",
      description: "Angellic Rebellion — three colour options",
      colors: [
        { name: "Black", image: "assets/angellic-rebellion-shorts-black.webp" },
        { name: "Red", image: "assets/angellic-rebellion-shorts-red.webp" },
        { name: "Blue", image: "assets/angellic-rebellion-shorts-blue.webp" }
      ]
    }
  ]
};
