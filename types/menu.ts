export type Category = "coffee" | "tea" | "bakery" | "juice";

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  isNew?: boolean;
  soldOut?: boolean;
}
