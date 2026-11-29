/*
  THE MENU LIVES HERE.
  Edit this file to change items, prices, stories or ingredients. The page builds itself from it.

  Each item:
    name        English name
    native      Persian (fa) or French (fr) name shown under it
    tagline     one short line on the card
    price       e.g. "$34"   unit: "/ kg", "each", "/ 400 g" (optional)
    story       2 or 3 sentences of heritage, shown when someone taps the item
    ingredients list shown as small tags
    contains    allergens. IMPORTANT: confirm these with the owner against the real recipes.
    photo       file name in images/menu/ (optional; a soft placeholder shows until it exists)

  Prices are suggested starting points based on Persian bakeries in the GTA (late 2026).
*/

const MENU = [
  {
    id: "syrup",
    title: "Syrup sweets",
    native: "شیرینی شربتی", lang: "fa",
    intro: "Soaked in light syrup scented with rosewater, saffron or cardamom.",
    layout: "cards",
    items: [
      {
        name: "Baklava", native: "باقلوا",
        tagline: "Paper-thin layers, rosewater, and a lot of patience.",
        price: "$34", unit: "/ kg", tag: "House favourite", photo: "baklava.jpg",
        story: "Layered nut pastries were a pride of the Ottoman palace kitchens, and every region that loved them made them its own. The Persian style, famous in Yazd and Qazvin, is lighter and smaller: almond and pistachio, a touch of cardamom, and syrup perfumed with rosewater instead of heavy honey.",
        ingredients: ["Filo pastry", "Almonds", "Pistachios", "Butter", "Sugar", "Rosewater", "Cardamom"],
        contains: ["Wheat", "Tree nuts", "Milk"]
      },
      {
        name: "Bamieh", native: "بامیه",
        tagline: "Named after okra. Loved for the crunch.",
        price: "$15", unit: "/ 400 g", photo: "bamieh.jpg",
        story: "Bamieh means okra in Persian, after its ridged shape. The dough is piped into hot oil, fried until golden, then dropped into saffron and rosewater syrup while still warm. In Iran it fills the table at iftar during Ramadan and at Nowruz.",
        ingredients: ["Flour", "Eggs", "Butter", "Sugar", "Saffron", "Rosewater"],
        contains: ["Wheat", "Eggs", "Milk"]
      },
      {
        name: "Zoolbia", native: "زولبیا",
        tagline: "A thousand-year-old sweet in lacy golden rings.",
        price: "$15", unit: "/ 400 g", photo: "zoolbia.jpg",
        story: "Fried lattice sweets called zalabiya already appear in a Baghdad cookbook from the 10th century. In Iran, zoolbia is drizzled freehand into lacy rings, so no two look alike. Bamieh and zoolbia are usually sold side by side, and most people buy both.",
        ingredients: ["Yogurt", "Starch", "Flour", "Sugar", "Saffron", "Rosewater"],
        contains: ["Wheat", "Milk"]
      }
    ]
  },
  {
    id: "fresh",
    title: "Cream pastries",
    native: "شیرینی تر", lang: "fa",
    intro: "Made with fresh cream and custard. Best enjoyed the same day.",
    layout: "cards",
    note: "Mixed cream pastry tray: <b>$42 / kg</b>",
    items: [
      {
        name: "Napoleon", native: "ناپلئونی",
        tagline: "A thousand leaves, one perfect bite.",
        price: "$3.25", unit: "each", photo: "napoleon.jpg",
        story: "The French call it mille-feuille, a thousand leaves. Iranian bakeries adopted it so completely that every qanadi in Tehran has its own Napoleoni: crisp puff pastry, cool vanilla custard, and a snowfall of powdered sugar on top.",
        ingredients: ["Puff pastry", "Butter", "Milk", "Eggs", "Vanilla", "Sugar"],
        contains: ["Wheat", "Milk", "Eggs"]
      },
      {
        name: "Cream puff", native: "نان خامه‌ای",
        tagline: "Light as air. Gone in one bite.",
        price: "$2.25", unit: "each", photo: "cream-puff.jpg",
        story: "Nan-e khamei is the French choux puff, Persian style. It is the sweet no Iranian birthday tray is complete without, and the one children reach for first.",
        ingredients: ["Flour", "Butter", "Eggs", "Fresh cream", "Sugar", "Vanilla"],
        contains: ["Wheat", "Milk", "Eggs"]
      },
      {
        name: "Rolet", native: "رولت",
        tagline: "Soft sponge and fresh cream in every slice.",
        price: "$4.50", unit: "slice", photo: "rolet.jpg",
        story: "A cousin of the European Swiss roll, rolet is a staple of Iranian bakeries and the classic thing to bring when visiting family. Whole rolls are $24.",
        ingredients: ["Eggs", "Flour", "Sugar", "Fresh cream", "Vanilla"],
        contains: ["Wheat", "Milk", "Eggs"]
      },
      {
        name: "Danmarki", native: "دانمارکی",
        tagline: "Breakfast with tea, the Tehran way.",
        price: "$2.75", unit: "each", photo: "danmarki.jpg",
        story: "Danmarki simply means Danish in Persian. The Iranian version is softer and sweeter, swirled with cinnamon and cardamom, and eaten warm with a glass of black tea.",
        ingredients: ["Flour", "Butter", "Milk", "Eggs", "Sugar", "Cinnamon", "Cardamom"],
        contains: ["Wheat", "Milk", "Eggs"]
      }
    ]
  },
  {
    id: "dry",
    title: "Dry sweets",
    native: "شیرینی خشک", lang: "fa",
    intro: "Delicate cookies that keep for weeks. The classic Nowruz table and the perfect gift box.",
    layout: "list",
    items: [
      {
        name: "Nan-e berenji", native: "نان برنجی",
        tagline: "Rice flour and rosewater. Melts on your tongue.",
        price: "$28", unit: "/ kg",
        story: "A Nowruz classic linked to the city of Qazvin. Made with rice flour instead of wheat, so it crumbles the moment you bite. The poppy seeds on top are tradition.",
        ingredients: ["Rice flour", "Butter", "Powdered sugar", "Rosewater", "Cardamom", "Poppy seeds"],
        contains: ["Milk"]
      },
      {
        name: "Nan-e nokhodchi", native: "نان نخودچی",
        tagline: "Little clovers of roasted chickpea.",
        price: "$28", unit: "/ kg",
        story: "Made from roasted chickpea flour and pressed into four-leaf clover shapes, each topped with a sliver of pistachio. Naturally wheat-free, and always on the Nowruz table.",
        ingredients: ["Roasted chickpea flour", "Butter", "Powdered sugar", "Cardamom", "Pistachios"],
        contains: ["Milk", "Tree nuts"]
      },
      {
        name: "Nan-e badami", native: "نان بادامی",
        tagline: "Crisp outside, chewy almond inside.",
        price: "$32", unit: "/ kg",
        story: "A simple cookie of ground almonds and whipped egg whites. With no flour at all, it has been the gluten-free treat of Persian kitchens for generations.",
        ingredients: ["Almonds", "Egg whites", "Sugar", "Rosewater"],
        contains: ["Tree nuts", "Eggs"]
      },
      {
        name: "Koloocheh", native: "کلوچه",
        tagline: "Walnut and cinnamon from Iran's green north.",
        price: "$2", unit: "each",
        story: "Koloocheh comes from Fuman in Gilan, by the Caspian Sea, where travellers stop just to buy it. The soft pastry is stamped with a pattern and filled with walnuts, cinnamon and cardamom.",
        ingredients: ["Flour", "Butter", "Walnuts", "Sugar", "Cinnamon", "Cardamom"],
        contains: ["Wheat", "Milk", "Tree nuts"]
      },
      {
        name: "Zaban", native: "زبان",
        tagline: "Caramelized, crisp, and impossible to eat just one.",
        price: "$26", unit: "/ kg",
        story: "Zaban means tongue, after its long shape. It is puff pastry rolled in sugar and baked until it caramelizes, a cousin of the French palmier.",
        ingredients: ["Puff pastry", "Butter", "Sugar"],
        contains: ["Wheat", "Milk"]
      }
    ]
  },
  {
    id: "european",
    title: "European pastries",
    native: "Viennoiserie", lang: "fr",
    intro: "Buttery French and Danish classics, served warm.",
    layout: "cards",
    items: [
      {
        name: "Croissant", native: "Croissant au beurre",
        tagline: "Butter, folded in again and again.",
        price: "$3.75", photo: "croissant.jpg",
        story: "Inspired by the Austrian kipferl and perfected in Paris. Real butter is folded into the dough over and over to create dozens of flaky layers. Chocolate $4.25, almond $4.75.",
        ingredients: ["Flour", "Butter", "Milk", "Yeast", "Sugar", "Salt"],
        contains: ["Wheat", "Milk"]
      },
      {
        name: "Danish", native: "Viennoiserie",
        tagline: "In Denmark, they call it Vienna bread.",
        price: "$4.25", photo: "danish.jpg",
        story: "Austrian bakers brought this pastry to Copenhagen in the 1800s, which is why Danes call it wienerbrød, Vienna bread. Ours is filled with seasonal fruit or sweet cream cheese.",
        ingredients: ["Flour", "Butter", "Milk", "Eggs", "Sugar", "Fruit or cream cheese"],
        contains: ["Wheat", "Milk", "Eggs"]
      }
    ]
  },
  {
    id: "cake-menu",
    title: "Cakes",
    native: "Gâteaux", lang: "fr",
    intro: "Fresh cream, chocolate and fruit cakes. Ask what's in the case today.",
    layout: "list",
    items: [
      { name: "Cake by the slice", tagline: "Rotating flavours, cut fresh.", price: "$6.50" },
      { name: "Whole cake, 8 inch", tagline: "Serves 10 to 12. Ready to take home.", price: "from $45" },
      { name: "Custom celebration cake", tagline: "Your design and message. Order ahead.", price: "from $65" }
    ]
  },
  {
    id: "drinks",
    title: "To drink",
    native: "قهوه", lang: "fa",
    intro: "Simple and good, the way it should be with something sweet.",
    layout: "list",
    items: [
      {
        name: "Coffee", tagline: "Small or large, freshly brewed.", price: "$2.75 / $3.25",
        story: "Coffee houses, qahveh-khaneh, became gathering places in Isfahan in the 1600s, where people met for poetry, storytelling and conversation. Pull up a chair."
      },
      { name: "Bottled water", tagline: "", price: "$2" }
    ]
  }
];
