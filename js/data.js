/* ==========================================================================
   BUN IN A MILLION — STRUCTURED MENU, GALLERY & HERO DATA
   Address: 303, Mall Rd, South Civil Lines, Jabalpur, MP 482001
   100% Local Brand Visuals (Zero Stock Images)
   ========================================================================== */

const BUN_DATA = {
  business: {
    name: "Bun in a Million",
    tagline: "Big Buns. Thick Shakes. Zero Boring Bites.",
    address: "303, Mall Rd, South Civil Lines, Jabalpur, Madhya Pradesh 482001",
    phone: "+91 99674 12613",
    phoneRaw: "919967412613",
    hours: "Mon – Sun: 11:30 AM – 11:30 PM",
    instagram: "https://www.instagram.com/bun.in.a.million/?hl=en",
    instagramHandle: "@bun.in.a.million",
    mapsUrl: "https://maps.app.goo.gl/CeYvcRKA2i21X98h9",
    rating: "4.3 ★ (2,600+ Ratings)"
  },

  heroSlides: [
    {
      id: "hero-1",
      badge: "Jabalpur's #1 Bestseller",
      title: "Butter Chicken Crunch Burger",
      price: "₹189",
      desc: "Crispy golden fried chicken fillet glazed in rich makhani gravy, pickled onions, and mint mayo inside a toasted brioche bun.",
      imageFile: "butter-chicken-burger.svg"
    },
    {
      id: "hero-2",
      badge: "Veg Crowd Favorite",
      title: "Mac N Cheese Overload Burger",
      price: "₹189",
      desc: "Crunchy golden mac & cheese patty stacked with caramelized onions, Roma tomatoes, crisp lettuce, and melted cheddar sauce.",
      imageFile: "mac-n-cheese-burger.svg"
    },
    {
      id: "hero-3",
      badge: "Thick & Creamy",
      title: "Kit Kat Crunch Thick Shake",
      price: "₹185",
      desc: "Hand-spun thick ice cream shake blended with crushed Kit Kat wafers, chocolate drizzle, and whipped cream.",
      imageFile: "kitkat-shake.svg"
    }
  ],

  menuItems: [
    // BURGERS
    {
      id: "spicy-paneer-burger",
      name: "Spicy Paneer Crunch Burger",
      category: "burgers",
      diet: "veg",
      price: 169,
      prepTime: "12 min",
      popular: true,
      tags: ["Bestseller", "Desi Twist", "Extra Cheesy"],
      desc: "Thick spiced cottage cheese slab, crisp lettuce, jalapeños, and smoky tandoori mayo on a butter-toasted sesame bun.",
      imageFile: "spicy-paneer-burger.svg"
    },
    {
      id: "classic-fried-chicken-burger",
      name: "Classic Fried Chicken Burger",
      category: "burgers",
      diet: "nonveg",
      price: 179,
      prepTime: "14 min",
      popular: true,
      tags: ["Signature", "Crunchy Fillet"],
      desc: "Juicy buttermilk-marinated crispy chicken breast, melted cheese slice, iceberg lettuce, and house garlic aioli.",
      imageFile: "fried-chicken-burger.svg"
    },
    {
      id: "mac-n-cheese-burger",
      name: "Mac N Cheese Burger",
      category: "burgers",
      diet: "veg",
      price: 189,
      prepTime: "14 min",
      popular: true,
      tags: ["Cheesy", "Youth Favorite"],
      desc: "Golden-fried creamy macaroni & cheddar patty topped with caramelized onions, crisp lettuce, and warm cheese drizzle.",
      imageFile: "mac-n-cheese-burger.svg"
    },
    {
      id: "butter-chicken-burger",
      name: "Butter Chicken Burger",
      category: "burgers",
      diet: "nonveg",
      price: 189,
      prepTime: "15 min",
      popular: true,
      tags: ["Jabalpur Hit", "Makhani Glaze"],
      desc: "Crispy fried chicken drenched in velvety Delhi-style butter chicken gravy with pickled pink onions and cool mint mayo.",
      imageFile: "butter-chicken-burger.svg"
    },
    {
      id: "mexican-bean-burger",
      name: "Veg Mexican Bean Patty Burger",
      category: "burgers",
      diet: "veg",
      price: 160,
      prepTime: "12 min",
      popular: false,
      tags: ["Zesty Salsa", "Crunchy"],
      desc: "Spiced red kidney bean & sweet corn patty layered with chunky tomato salsa, nacho crunch, and cheddar cheese.",
      imageFile: "mexican-bean-burger.svg"
    },
    {
      id: "bbq-grilled-chicken-burger",
      name: "Smoky BBQ Chicken Burger",
      category: "burgers",
      diet: "nonveg",
      price: 189,
      prepTime: "14 min",
      popular: false,
      tags: ["Flame Grilled", "Sweet & Smoky"],
      desc: "Char-grilled chicken patty glazed in hickory BBQ sauce with sautéed bell peppers, caramelized onions, and cheddar.",
      imageFile: "bbq-chicken-burger.svg"
    },

    // WRAPS
    {
      id: "crispy-chicken-wrap",
      name: "Crispy Chicken Peri-Peri Wrap",
      category: "wraps",
      diet: "nonveg",
      price: 160,
      prepTime: "10 min",
      popular: true,
      tags: ["On-The-Go", "Spicy Kick"],
      desc: "Crunchy spiced chicken tenders rolled in a warm tortilla with shredded lettuce, pico de gallo, and fiery peri-peri mayo.",
      imageFile: "crispy-chicken-wrap.svg"
    },
    {
      id: "cheesy-mushroom-wrap",
      name: "Cheesy Herb Mushroom Wrap",
      category: "wraps",
      diet: "veg",
      price: 180,
      prepTime: "11 min",
      popular: false,
      tags: ["Creamy", "Grilled Tortilla"],
      desc: "Garlic-butter sautéed button mushrooms, sweet corn, mozzarella melt, and cracked pepper aioli toasted crisp.",
      imageFile: "mushroom-wrap.svg"
    },
    {
      id: "paneer-tikka-wrap",
      name: "Tandoori Paneer Tikka Wrap",
      category: "wraps",
      diet: "veg",
      price: 165,
      prepTime: "11 min",
      popular: true,
      tags: ["Desi Classic", "Mint Chutney"],
      desc: "Charred cottage cheese cubes tossed with crunchy onions, capsicum, and creamy mint yogurt dressing.",
      imageFile: "paneer-tikka-wrap.svg"
    },

    // APPETIZERS
    {
      id: "double-cheese-fries",
      name: "Double Cheese Overload Fries",
      category: "appetizers",
      diet: "veg",
      price: 160,
      prepTime: "8 min",
      popular: true,
      tags: ["Shareable", "Melted Cheddar"],
      desc: "Crispy skin-on golden fries drenched in warm liquid cheddar, jalapeño slices, and house herb seasoning.",
      imageFile: "double-cheese-fries.svg"
    },
    {
      id: "peri-peri-fries",
      name: "Peri Peri Masala Fries",
      category: "appetizers",
      diet: "veg",
      price: 120,
      prepTime: "7 min",
      popular: false,
      tags: ["Crispy", "Tangy Spice"],
      desc: "Hot shoestring fries tossed straight from the fryer in our signature African bird's-eye peri-peri spice dust.",
      imageFile: "peri-peri-fries.svg"
    },
    {
      id: "chicken-popcorn-wings",
      name: "Crunchy Chicken Popcorn & Wings",
      category: "appetizers",
      diet: "nonveg",
      price: 175,
      prepTime: "12 min",
      popular: true,
      tags: ["Squad Favorite", "Dip Included"],
      desc: "Bite-sized crispy golden chicken popcorn served with smoky chipotle dip and zesty garlic ranch.",
      imageFile: "chicken-popcorn.svg"
    },
    {
      id: "loaded-nachos",
      name: "Loaded Salsa & Cheese Nachos",
      category: "appetizers",
      diet: "veg",
      price: 165,
      prepTime: "9 min",
      popular: false,
      tags: ["Crunchy", "Party Starter"],
      desc: "Crisp corn tortilla chips piled high with warm queso, refried beans, fresh salsa, olives, and sour cream.",
      imageFile: "loaded-nachos.svg"
    },

    // SHAKES & COMBOS
    {
      id: "kit-kat-shake",
      name: "Kit Kat Crunch Thick Shake",
      category: "shakes",
      diet: "veg",
      price: 185,
      prepTime: "6 min",
      popular: true,
      tags: ["Bestseller", "Rich Chocolate"],
      desc: "Velvety Belgian chocolate ice cream blended with crispy Kit Kat fingers, topped with whipped cream and wafer crumbs.",
      imageFile: "kitkat-shake.svg"
    },
    {
      id: "salted-caramel-shake",
      name: "Salted Caramel Pretzel Shake",
      category: "shakes",
      diet: "veg",
      price: 185,
      prepTime: "6 min",
      popular: true,
      tags: ["Sweet & Salty", "Creamy"],
      desc: "Slow-cooked golden caramel ribboned into vanilla bean gelato with a pinch of sea salt and caramel drizzle.",
      imageFile: "salted-caramel-shake.svg"
    },
    {
      id: "oreo-brownie-shake",
      name: "Oreo Fudge Brownie Shake",
      category: "shakes",
      diet: "veg",
      price: 195,
      prepTime: "7 min",
      popular: false,
      tags: ["Decadent", "Thick Shake"],
      desc: "Crushed Oreo cookies and warm fudgy brownie chunks spun into an ultra-thick chocolate milkshake.",
      imageFile: "oreo-brownie-shake.svg"
    },
    {
      id: "squad-buddy-combo",
      name: "Civil Lines Squad Feast (For 2)",
      category: "combos",
      diet: "nonveg",
      price: 459,
      prepTime: "16 min",
      popular: true,
      tags: ["Value Combo", "2 Burgers + Fries"],
      desc: "1 Spicy Paneer Burger + 1 Classic Fried Chicken Burger + 1 Peri Peri Fries + 2 Chilled Sodas or Mini Shakes.",
      imageFile: "squad-combo.svg"
    }
  ],

  galleryItems: [
    {
      id: "gal-1",
      category: "burgers",
      title: "Butter Chicken Burger Stack",
      caption: "Freshly toasted brioche, crispy chicken, and rich makhani glaze at 303 Mall Rd.",
      imageFile: "butter-chicken-burger.svg"
    },
    {
      id: "gal-2",
      category: "ambience",
      title: "Evening Hangout Vibes — South Civil Lines",
      caption: "Charcoal-and-gold neon aesthetic, cozy booths, and chill playlists for after-college catchups.",
      imageFile: "cafe-ambience.svg"
    },
    {
      id: "gal-3",
      category: "shakes",
      title: "Kit Kat & Caramel Thick Shakes",
      caption: "Blended to order with real ice cream and loaded toppings.",
      imageFile: "kitkat-shake.svg"
    },
    {
      id: "gal-4",
      category: "appetizers",
      title: "Double Cheese Fries & Loaded Nachos",
      caption: "Made for sharing across the table with your entire crew.",
      imageFile: "double-cheese-fries.svg"
    },
    {
      id: "gal-5",
      category: "burgers",
      title: "Mac N Cheese Crunch Patty",
      caption: "Golden crust outside, molten cheddar macaroni inside.",
      imageFile: "mac-n-cheese-burger.svg"
    },
    {
      id: "gal-6",
      category: "ambience",
      title: "Civil Lines Squad Feast Table",
      caption: "Celebrate birthdays, exam wins, and late-night burger runs till 11:30 PM.",
      imageFile: "squad-combo.svg"
    },
    {
      id: "gal-7",
      category: "burgers",
      title: "Peri-Peri Wraps & Crispy Tenders",
      caption: "Hot off the grill and wrapped tight for maximum crunch.",
      imageFile: "crispy-chicken-wrap.svg"
    },
    {
      id: "gal-8",
      category: "shakes",
      title: "Oreo Fudge Brownie Jar",
      caption: "Dessert in a glass — Jabalpur's sweet tooth obsession.",
      imageFile: "oreo-brownie-shake.svg"
    }
  ]
};
