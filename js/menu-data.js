/*
  THE MENU LIVES HERE.
  Edit this file to change items, prices, descriptions or ingredients. The page builds itself from it.
  The final product list is still being decided: add, remove or rename items freely.

  Each category shows as one tab on the menu. Each item:
    name        name shown on the card
    tagline     one short line on the card
    price       e.g. "$4.50"   unit: "/ kg", "each", "slice" (optional)
    story       1 or 2 sentences shown when someone taps the item
    ingredients list shown as small tags
    contains    allergens. IMPORTANT: confirm these with the owner against the real products.
    photo       file name in images/menu/ (optional; cards without a photo get a clean text-only style)

  Prices are suggested starting points based on pastry shops in the GTA (late 2026). Confirm with the owner.
  To hide all prices until they are confirmed, set showPrices: false in js/site-config.js.
*/

const MENU = [
  {
    id: "pastries",
    title: "Pastries",
    intro: "Creamy, flaky and buttery favourites. Fresh in the case every morning.",
    layout: "cards",
    items: [
      {
        name: "Cream puff",
        tagline: "Light as air. Gone in one bite.",
        price: "$2.25", unit: "each", photo: "cream-puff.jpg", tag: "Popular",
        story: "Light choux pastry filled with fresh whipped cream. Usually the first thing to disappear from the tray.",
        ingredients: ["Flour", "Butter", "Eggs", "Fresh cream", "Sugar", "Vanilla"],
        contains: ["Wheat", "Milk", "Eggs"]
      },
      {
        name: "Napoleon",
        tagline: "A thousand layers, one perfect bite.",
        price: "$3.25", unit: "each", photo: "napoleon.jpg",
        story: "Also known as mille-feuille: crisp layers of puff pastry, smooth vanilla cream and a dusting of powdered sugar.",
        ingredients: ["Puff pastry", "Butter", "Milk", "Eggs", "Vanilla", "Sugar"],
        contains: ["Wheat", "Milk", "Eggs"]
      },
      {
        name: "Roulette",
        tagline: "Soft sponge rolled around fresh cream.",
        price: "$4.50", unit: "slice", photo: "roulette.jpg",
        story: "A light, airy sponge rolled around a thick layer of fresh cream and finished with a dusting of powdered sugar. By the slice, or take a whole roll home ($24).",
        ingredients: ["Eggs", "Flour", "Sugar", "Fresh cream", "Vanilla", "Powdered sugar"],
        contains: ["Wheat", "Milk", "Eggs"]
      },
      {
        name: "Butter Danish",
        tagline: "Soft, glazed and topped with sesame or sunflower seeds.",
        price: "$2.75", unit: "each", photo: "butter-danish.jpg",
        story: "Soft, buttery pastry rolls with a shiny golden glaze, topped with sesame or sunflower seeds. Lovely warmed up with a coffee.",
        ingredients: ["Flour", "Butter", "Milk", "Eggs", "Sugar", "Yeast", "Sesame seeds", "Sunflower seeds"],
        contains: ["Wheat", "Milk", "Eggs", "Sesame"]
      },
      {
        name: "Croissant",
        tagline: "Flaky, buttery and served warm.",
        price: "$3.75", photo: "croissant.jpg",
        story: "Dozens of flaky, buttery layers, served warm. Plain, chocolate ($4.25) or almond ($4.75).",
        ingredients: ["Flour", "Butter", "Milk", "Yeast", "Sugar", "Salt"],
        contains: ["Wheat", "Milk"]
      }
    ]
  },
  {
    id: "baklava",
    title: "Baklava",
    intro: "Crisp layers, generous nuts and a light syrup. By the piece or by the box.",
    layout: "cards",
    items: [
      {
        name: "Pistachio baklava",
        tagline: "Our signature: paper-thin layers and green pistachio.",
        price: "$36", unit: "/ kg", tag: "Signature", photo: "baklava.jpg",
        story: "Many paper-thin layers of pastry with a generous pistachio filling and a light syrup that keeps every bite crisp.",
        ingredients: ["Filo pastry", "Pistachios", "Butter", "Sugar syrup"],
        contains: ["Wheat", "Tree nuts", "Milk"]
      },
      {
        name: "Walnut baklava",
        tagline: "The classic: walnut layers, crowned with a walnut half.",
        price: "$30", unit: "/ kg", photo: "baklava-walnut.jpg",
        story: "Diamond-cut baklava with layer after layer of crisp pastry and chopped walnuts, finished with a glossy syrup and a walnut half on top.",
        ingredients: ["Filo pastry", "Walnuts", "Butter", "Sugar", "Sugar syrup", "Lemon"],
        contains: ["Wheat", "Tree nuts", "Milk"]
      },
      {
        name: "Pistachio rolls",
        tagline: "Crisp rolled baklava packed with pistachio.",
        price: "$38", unit: "/ kg", photo: "baklava-rolls.jpg",
        story: "Thin pastry rolled around a pistachio filling, cut into bite-size pieces. Pretty in a gift box.",
        ingredients: ["Filo pastry", "Pistachios", "Butter", "Sugar", "Sugar syrup"],
        contains: ["Wheat", "Tree nuts", "Milk"]
      }
    ]
  },
  {
    id: "cakes-menu",
    title: "Cakes",
    intro: "Fresh cream, chocolate and fruit cakes. Ask what's in the case today.",
    layout: "cards",
    items: [
      {
        name: "Tiramisu cake",
        tagline: "Coffee-soaked sponge, mascarpone cream, cocoa.",
        price: "$6.50", unit: "slice", photo: "cake-slice.jpg", tag: "By the slice",
        story: "Layers of light sponge soaked in espresso, filled with whipped mascarpone cream and finished with cocoa and dark chocolate.",
        ingredients: ["Sponge cake", "Mascarpone", "Fresh cream", "Espresso", "Cocoa", "Dark chocolate", "Sugar", "Eggs"],
        contains: ["Wheat", "Milk", "Eggs"]
      },
      {
        name: "Raspberry cream cake",
        tagline: "Vanilla sponge, whipped cream and fresh raspberries.",
        price: "from $45", photo: "cake-whole.jpg", tag: "Whole cake",
        story: "Two layers of soft vanilla sponge with whipped cream in the middle and on top, finished with fresh raspberries. 8 inch, serves 10 to 12. Ask what other cakes are in the case today.",
        ingredients: ["Vanilla sponge", "Fresh cream", "Raspberries", "Sugar", "Eggs", "Flour", "Butter", "Vanilla"],
        contains: ["Wheat", "Milk", "Eggs"]
      }
    ]
  },
  {
    id: "drinks",
    title: "Drinks",
    intro: "",
    layout: "list",
    items: [
      { name: "Coffee", price: "$2.75 / $3.25" },
      { name: "Tea", price: "$2.50" },
      { name: "Water", price: "$2" }
    ]
  }
];

/* Customer favourites shown on the Home page (use the exact item names above). */
const FEATURED = ["Pistachio baklava", "Tiramisu cake", "Cream puff", "Croissant"];
