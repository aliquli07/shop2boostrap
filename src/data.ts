import krovatTatran from "./assets/images/Rectangle 24 (1).png"
import kresloVilora from "./assets/images/Rectangle 22.png"
import stolMenu from "./assets/images/Rectangle 23 (1).png"
import divanAskesta from "./assets/images/Rectangle 23.png"
import kresloLunar from "./assets/images/Rectangle 24 (1).png"
import shkafNastan from "./assets/images/Rectangle 24.png"
import type { PropsItem } from "./types"

export const productsArr: PropsItem[] = [
  {
    product_name: "Krovat Tatran",
    product_price: "120000",
    product_description: "Polished steel base and a modern floating furniture effect.",
    url: krovatTatran,
    id: 1,
  },
  {
    product_name: "Kreslo Vilora",
    product_price: "21000",
    product_description: "Soft, comfortable armchair with supportive cushions and pleasant fabric.",
    url: kresloVilora,
    id: 2,
  },
  {
    product_name: "Stol Menu",
    product_price: "34000",
    product_description: "Durable oak table with a stable shape for everyday dining.",
    url: stolMenu,
    id: 3,
  },
  {
    product_name: "Divan Askesta",
    product_price: "68000",
    product_description: "Practical sofa that opens into a comfortable sleeping place.",
    url: divanAskesta,
    id: 4,
  },
  {
    product_name: "Kreslo Lunar",
    product_price: "40000",
    product_description: "Weather-resistant chair designed for light, humidity, and daily use.",
    url: kresloLunar,
    id: 5,
  },
  {
    product_name: "Shkaf Nastan",
    product_price: "80000",
    product_description: "Spacious wardrobe that can be combined with different lighting systems.",
    url: shkafNastan,
    id: 6,
  },
]
