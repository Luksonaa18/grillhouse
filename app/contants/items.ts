import { MenuCategory, MenuItem } from "../types/menuItems";

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 1,
    name: {
      ka: "ყველი",
      en: "Cheeses",
      ru: "Сыры",
    },
  },
  {
    id: 2,
    name: {
      ka: "წვნიანები",
      en: "Soups",
      ru: "Супы",
    },
  },
  {
    id: 3,
    name: {
      ka: "ქაბაბები",
      en: "Kebabs",
      ru: "Кебаб",
    },
  },
  {
    id: 4,
    name: {
      ka: "სოუსები",
      en: "Sauces",
      ru: "Соусы",
    },
  },
  {
    id: 5,
    name: {
      ka: "ცხელი კერძები",
      en: "Hot Dishes",
      ru: "Горячие блюда",
    },
  },
  {
    id: 6,
    name: {
      ka: "დესერტი",
      en: "Desserts",
      ru: "Десерты",
    },
  },
  {
    id: 7,
    name: {
      ka: "პური",
      en: "Bread",
      ru: "Хлеб",
    },
  },
  {
    id: 8,
    name: {
      ka: "გარნირები",
      en: "Side Dishes",
      ru: "Гарниры",
    },
  },
  {
    id: 9,
    name: {
      ka: "მაყალი",
      en: "Grill",
      ru: "Мангал",
    },
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // CHEESES
  {
    id: 1,
    categoryId: 1,
    name: {
      ka: "ქართული ყველის ასორტი",
      en: "Georgian Cheese Assortment",
      ru: "Грузинское сырное ассорти",
    },
    price: 22,
    description: {
      ka: "იმერული ყველი, სულგუნი, ქართული ყველი და შებოლილი სულგუნი. 350 გ",
      en: "Imeretian cheese, sulguni, Georgian cheese and smoked sulguni. 350 g",
      ru: "Имеретинский сыр, сулугуни, грузинский сыр и копченый сулугуни. 350 г",
    },
    itemImage: "/images/menu/cheese-assortment.jpg",
  },
  {
    id: 2,
    categoryId: 1,
    name: {
      ka: "ყველი იმერული",
      en: "Imeretian Cheese",
      ru: "Сыр Имеретинский",
    },
    price: 12,
    description: {
      ka: "იმერული ყველი. 200 გ",
      en: "Imeretian cheese. 200 g",
      ru: "Имеретинский сыр. 200 г",
    },
    itemImage: "/images/menu/imeretian-cheese.jpg",
  },
  {
    id: 3,
    categoryId: 1,
    name: {
      ka: "ყველი სულგუნი",
      en: "Sulguni Cheese",
      ru: "Сыр Сулугуни",
    },
    price: 13,
    description: {
      ka: "სულგუნის ყველი. 200 გ",
      en: "Sulguni cheese. 200 g",
      ru: "Сыр сулугуни. 200 г",
    },
    itemImage: "/images/menu/sulguni-cheese.jpg",
  },
  {
    id: 4,
    categoryId: 1,
    name: {
      ka: "ყველი შებოლილი სულგუნი",
      en: "Smoked Sulguni",
      ru: "Копченый сулугуни",
    },
    price: 11,
    description: {
      ka: "შებოლილი სულგუნი. 200 გ",
      en: "Smoked sulguni. 200 g",
      ru: "Копченый сулугуни. 200 г",
    },
    itemImage: "/images/menu/smoked-sulguni.jpg",
  },

  // SOUPS
  {
    id: 5,
    categoryId: 2,
    name: {
      ka: "სუპ-ხარჩო",
      en: "Soup Kharcho",
      ru: "Суп Харчо",
    },
    price: 18,
    description: {
      ka: "საქონლის ხორცი, ხახვი, წითელი ბულგარული წიწაკა, კარტოფილი, ბრინჯი, მწვანილი. 300 გ",
      en: "Beef, onion, red bell pepper, potatoes, rice and herbs. 300 g",
      ru: "Говядина, лук, красный перец, картофель, рис и зелень. 300 г",
    },
    itemImage: "/images/menu/kharcho.jpg",
  },
  {
    id: 6,
    categoryId: 2,
    name: {
      ka: "ჩიხირთმა",
      en: "Chikhirtma",
      ru: "Чихиртма",
    },
    price: 15,
    description: {
      ka: "ქათამი, კვერცხი, ნიორი, ხახვი, ძმარი და მწვანილი. 300 გ",
      en: "Chicken, eggs, garlic, onion, vinegar and herbs. 300 g",
      ru: "Курица, яйца, чеснок, лук, уксус и зелень. 300 г",
    },
    itemImage: "/images/menu/chikhirtma.jpg",
  },
  {
    id: 7,
    categoryId: 2,
    name: {
      ka: "ხაშლამა",
      en: "Khashlama",
      ru: "Хашлама",
    },
    price: 18,
    description: {
      ka: "მოხარშული საქონლის ხორცი, ხახვი, ბულგარული წიწაკა, მწვანილი. 450 გ",
      en: "Boiled beef, onion, bell pepper and herbs. 450 g",
      ru: "Отварная говядина, лук, болгарский перец и зелень. 450 г",
    },
    itemImage: "/images/menu/khashlama.jpg",
  },

  // KEBABS
  {
    id: 8,
    categoryId: 3,
    name: {
      ka: "ქაბაბი",
      en: "Kebab",
      ru: "Кебаб",
    },
    price: 18,
    description: {
      ka: "მაყალზე შემწვარი ქაბაბი. 280 გ",
      en: "Grilled kebab. 280 g",
      ru: "Кебаб на мангале. 280 г",
    },
    itemImage: "/images/menu/kebab.jpg",
  },
  {
    id: 9,
    categoryId: 3,
    name: {
      ka: "ქაბაბი სულგუნით",
      en: "Kebab with Sulguni Cheese",
      ru: "Кебаб с сулугуни",
    },
    price: 20,
    description: {
      ka: "მაყალზე შემწვარი ქაბაბი სულგუნით. 300 გ",
      en: "Grilled kebab with sulguni cheese. 300 g",
      ru: "Кебаб на мангале с сулугуни. 300 г",
    },
    itemImage: "/images/menu/kebab-sulguni.jpg",
  },
  {
    id: 10,
    categoryId: 3,
    name: {
      ka: "მწვადი ქათმის",
      en: "Chicken Mtsvadi",
      ru: "Шашлык из курицы",
    },
    price: 16,
    description: {
      ka: "ტრადიციული ქართული ქათმის მწვადი. 250 გ",
      en: "Traditional Georgian grilled chicken. 250 g",
      ru: "Традиционный грузинский шашлык из курицы. 250 г",
    },
    itemImage: "/images/menu/chicken-mtsvadi.jpg",
  },
  {
    id: 11,
    categoryId: 3,
    name: {
      ka: "ქათმის ფრთები",
      en: "Chicken Wings",
      ru: "Куриные крылышки",
    },
    price: 16,
    description: {
      ka: "მაყალზე შემწვარი ქათმის ფრთები. 500 გ",
      en: "Grilled chicken wings. 500 g",
      ru: "Куриные крылышки на мангале. 500 г",
    },
    itemImage: "/images/menu/chicken-wings.jpg",
  },
  {
    id: 12,
    categoryId: 3,
    name: {
      ka: "კალმახი",
      en: "Trout",
      ru: "Форель",
    },
    price: 16,
    description: {
      ka: "მაყალზე შემწვარი კალმახი. 250 გ",
      en: "Grilled trout. 250 g",
      ru: "Форель на мангале. 250 г",
    },
    itemImage: "/images/menu/trout.jpg",
  },

  // SAUCES
  {
    id: 13,
    categoryId: 4,
    name: {
      ka: "ტყემალი",
      en: "Tkemali",
      ru: "Ткемали",
    },
    price: 2.5,
    description: {
      ka: "ტყემლის სოუსი. 100 გ",
      en: "Traditional Georgian plum sauce. 100 g",
      ru: "Традиционный грузинский сливовый соус. 100 г",
    },
    itemImage: "/images/menu/tkemali.jpg",
  },
  {
    id: 14,
    categoryId: 4,
    name: {
      ka: "საწებელი",
      en: "Tomato Sauce",
      ru: "Сацебели",
    },
    price: 2.5,
    description: {
      ka: "პომიდვრის სოუსი. 100 გ",
      en: "Tomato sauce. 100 g",
      ru: "Томатный соус. 100 г",
    },
    itemImage: "/images/menu/satsebeli.jpg",
  },
  {
    id: 15,
    categoryId: 4,
    name: {
      ka: "მექსიკური სოუსი",
      en: "Mexican Sauce",
      ru: "Мексиканский соус",
    },
    price: 3.5,
    description: {
      ka: "მაიონეზი, ორეგანო, პაპრიკა და ნიორი. 100 გ",
      en: "Mayonnaise, oregano, paprika and garlic. 100 g",
      ru: "Майонез, орегано, паприка и чеснок. 100 г",
    },
    itemImage: "/images/menu/mexican-sauce.jpg",
  },
  {
    id: 16,
    categoryId: 4,
    name: {
      ka: "კეჩუპი",
      en: "Ketchup",
      ru: "Кетчуп",
    },
    price: 2.5,
    description: {
      ka: "კლასიკური პომიდვრის კეტჩუპი. 100 გ",
      en: "Classic tomato ketchup. 100 g",
      ru: "Классический томатный кетчуп. 100 г",
    },
    itemImage: "/images/menu/ketchup.jpg",
  },
  {
    id: 17,
    categoryId: 4,
    name: {
      ka: "მაიონეზი",
      en: "Mayonnaise",
      ru: "Майонез",
    },
    price: 2,
    description: {
      ka: "კლასიკური მაიონეზი. 100 გ",
      en: "Classic mayonnaise. 100 g",
      ru: "Классический майонез. 100 г",
    },
    itemImage: "/images/menu/mayonnaise.jpg",
  },

  // HOT DISHES
  {
    id: 18,
    categoryId: 5,
    name: {
      ka: "ღორის ნეკნი კახურად",
      en: "Pork Ribs",
      ru: "Свиные ребрышки",
    },
    price: 22,
    description: {
      ka: "ნაზი ღორის ნეკნები ტკბილ-ცხარე სოუსში. 420 გ",
      en: "Tender pork ribs in a sweet and spicy sauce. 420 g",
      ru: "Нежные свиные ребрышки в сладко-остром соусе. 420 г",
    },
    itemImage: "/images/menu/pork-ribs.jpg",
  },
  {
    id: 19,
    categoryId: 5,
    name: {
      ka: "კატლეტი",
      en: "Chicken Cutlet",
      ru: "Котлета",
    },
    price: 18,
    description: {
      ka: "ნაზი ქათმის კატლეტი ხრაშუნა ორთოსფერი ქერქით და კარტოფილის პიურეთი. 390 გ",
      en: "Tender chicken cutlet with crispy coating and mashed potatoes. 390 g",
      ru: "Нежная куриная котлета с хрустящей корочкой и картофельным пюре. 390 г",
    },
    itemImage: "/images/menu/chicken-cutlet.jpg",
  },
  {
    id: 20,
    categoryId: 5,
    name: {
      ka: "ლობიო ქოთანში (ასორტი)",
      en: "Pot Beans (Assorted)",
      ru: "Лобио в горшочке (ассорти)",
    },
    price: 23,
    description: {
      ka: "ჯონჯოლი, კიტრის მწნილი, თეთრი კომბოსტოს მწნილი, წითელი კომბოსტოს მწნილი, მჭადი. 900 გ",
      en: "Beans with assorted pickles and mchadi. 900 g",
      ru: "Лобио с ассорти из солений и мчади. 900 г",
    },
    itemImage: "/images/menu/pot-beans-assorted.jpg",
  },
  {
    id: 21,
    categoryId: 5,
    name: {
      ka: "ლობიო ქოთანში",
      en: "Pot Beans",
      ru: "Лобио в горшочке",
    },
    price: 11,
    description: {
      ka: "მოხარშული ლობიო, ხახვი, ზეთი, მწვანილი, წითელი წიწაკა და ნიორი. 250 გ",
      en: "Traditional beans with onion, oil, herbs, red pepper and garlic. 250 g",
      ru: "Традиционное лобио с луком, маслом, зеленью, красным перцем и чесноком. 250 г",
    },
    itemImage: "/images/menu/pot-beans.jpg",
  },
  {
    id: 22,
    categoryId: 5,
    name: {
      ka: "ოსტრი",
      en: "Ostri",
      ru: "Остри",
    },
    price: 16,
    description: {
      ka: "საქონლის ხორცი, ხახვი, პომიდორი, წითელი წიწაკა, ნიორი, ქართული სანელებლები და მწვანილი. 250 გ",
      en: "Beef, onion, tomatoes, red pepper, garlic, Georgian spices and herbs. 250 g",
      ru: "Говядина, лук, помидоры, красный перец, чеснок, грузинские специи и зелень. 250 г",
    },
    itemImage: "/images/menu/ostri.jpg",
  },
  {
    id: 23,
    categoryId: 5,
    name: {
      ka: "ოჯახური ღორის",
      en: "Ojakhuri with Pork",
      ru: "Оджахури со свининой",
    },
    price: 18,
    description: {
      ka: "ღორის ხორცი, ბულგარული წიწაკა, ნიორი, ხახვი, მწვანილი და ზეთი. 350 გ",
      en: "Pork, bell pepper, garlic, onion, herbs and oil. 350 g",
      ru: "Свинина, болгарский перец, чеснок, лук, зелень и масло. 350 г",
    },
    itemImage: "/images/menu/ojakhuri-pork.jpg",
  },
  {
    id: 24,
    categoryId: 5,
    name: {
      ka: "შებოლილი ნეკნი",
      en: "Smoked Ribs",
      ru: "Копченые ребрышки",
    },
    price: 17,
    description: {
      ka: "ნაზი ღორის ნეკნები. 400 გ",
      en: "Smoked pork ribs. 400 g",
      ru: "Копченые свиные ребрышки. 400 г",
    },
    itemImage: "/images/menu/smoked-ribs.jpg",
  },

  // DESSERTS
  {
    id: 25,
    categoryId: 6,
    name: {
      ka: "ხილის ასორტი",
      en: "Assorted Fruit Platter",
      ru: "Фруктовое ассорти",
    },
    price: 24,
    description: {
      ka: "ფორთოხალი, ვაშლი, ბანანი, მსხალი და ყურძენი. 500 გ",
      en: "Orange, apple, banana, pear and grapes. 500 g",
      ru: "Апельсин, яблоко, банан, груша и виноград. 500 г",
    },
    itemImage: "/images/menu/fruit-platter.jpg",
  },

  // BREAD
  {
    id: 26,
    categoryId: 7,
    name: {
      ka: "პური",
      en: "Bread",
      ru: "Хлеб",
    },
    price: 3,
    description: {
      ka: "",
      en: "",
      ru: "",
    },
    itemImage: "/images/menu/bread.jpg",
  },
  {
    id: 27,
    categoryId: 7,
    name: {
      ka: "მჭადი",
      en: "Mchadi",
      ru: "Мчади",
    },
    price: 3,
    description: {
      ka: "",
      en: "",
      ru: "",
    },
    itemImage: "/images/menu/mchadi.jpg",
  },

  // SIDE DISHES
  {
    id: 28,
    categoryId: 8,
    name: {
      ka: "ფრი ნივრით და მწვანილით",
      en: "Fries with Garlic and Herbs",
      ru: "Картофель фри с чесноком и зеленью",
    },
    price: 11,
    description: {
      ka: "ხრაშუნა კარტოფილი ფრი არომატული ნიორითა და ახალი მწვანილით. 200 გ",
      en: "Crispy fries with aromatic garlic and fresh herbs. 200 g",
      ru: "Хрустящий картофель фри с ароматным чесноком и свежей зеленью. 200 г",
    },
    itemImage: "/images/menu/garlic-fries.jpg",
  },
  {
    id: 29,
    categoryId: 8,
    name: {
      ka: "ფრი",
      en: "French Fries",
      ru: "Картофель фри",
    },
    price: 7,
    description: {
      ka: "ხრაშუნა კარტოფილი ფრი. 200 გ",
      en: "Crispy French fries. 200 g",
      ru: "Хрустящий картофель фри. 200 г",
    },
    itemImage: "/images/menu/french-fries.jpg",
  },
  {
    id: 30,
    categoryId: 8,
    name: {
      ka: "კარტოფილი მექსიკურად",
      en: "Mexican Potatoes",
      ru: "Картофель по-мексикански",
    },
    price: 11,
    description: {
      ka: "შემწვარი კარტოფილი ცხარე სანელებლებით და მექსიკური სოუსით. 250 გ",
      en: "Fried potatoes with spicy seasonings and Mexican sauce. 250 g",
      ru: "Жареный картофель с острыми специями и мексиканским соусом. 250 г",
    },
    itemImage: "/images/menu/mexican-potatoes.jpg",
  },
  {
    id: 31,
    categoryId: 8,
    name: {
      ka: "კარტოფილი ოჯახურად",
      en: "Ojakhuri Potatoes",
      ru: "Картофель по-оджахурски",
    },
    price: 10,
    description: {
      ka: "შემწვარი კარტოფილი ხახვით, წითელი წიწაკით, ნიორით და მწვანილით. 250 გ",
      en: "Fried potatoes with onion, red pepper, garlic and herbs. 250 g",
      ru: "Жареный картофель с луком, красным перцем, чесноком и зеленью. 250 г",
    },
    itemImage: "/images/menu/ojakhuri-potatoes.jpg",
  },

  // GRILL
  {
    id: 32,
    categoryId: 9,
    name: {
      ka: "ბოსტნეული გრილზე",
      en: "Grilled Vegetables",
      ru: "Овощи на гриле",
    },
    price: 15,
    description: {
      ka: "მაყალზე შემწვარი ბადრიჯანი, პომიდორი, სოკო, წითელი და მწვანე ბულგარული წიწაკა. 300 გ",
      en: "Grilled eggplant, tomatoes, mushrooms, red and green bell peppers. 300 g",
      ru: "Баклажаны, помидоры, грибы, красный и зеленый болгарский перец на гриле. 300 г",
    },
    itemImage: "/images/menu/grilled-vegetables.jpg",
  },
  {
    id: 33,
    categoryId: 9,
    name: {
      ka: "მწვადის ასორტი",
      en: "Mixed Grill",
      ru: "Ассорти из шашлыка",
    },
    price: 120,
    priceOptions: [
      { size: "1 kg", price: 120 },
      { size: "1.5 kg", price: 180 },
    ],
    description: {
      ka: "მაყალზე შემწვარი ხორცისა და ბოსტნეულის ასორტი.",
      en: "Assorted grilled meats and vegetables.",
      ru: "Ассорти из мяса и овощей на мангале.",
    },
    itemImage: "/images/menu/mixed-grill.jpg",
  },
  {
    id: 34,
    categoryId: 9,
    name: {
      ka: "ღორის მწვადი",
      en: "Pork Mtsvadi",
      ru: "Шашлык из свинины",
    },
    price: 18,
    description: {
      ka: "ახალი ღორის ხორცი მაყალზე შემწვარი. 250 გ",
      en: "Fresh pork grilled over charcoal. 250 g",
      ru: "Свежая свинина, приготовленная на мангале. 250 г",
    },
    itemImage: "/images/menu/pork-mtsvadi.jpg",
  },
];
