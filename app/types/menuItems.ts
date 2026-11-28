export type LocalizedText = {
  ka: string;
  en: string;
  ru: string;
};

export type MenuCategory = {
  id: number;
  name: LocalizedText;
};

export type MenuItem = {
  id: number;
  name: LocalizedText;
  price: number;
  priceOptions?: MenuPriceOption[];
  description: LocalizedText;
  itemImage: string;
  categoryId: number;
};
export type MenuPriceOption = {
  size: string;
  price: number;
};
