export interface Product {
    id: string;
    name: string;
    price: number;
    currency: string;
    brand: string;
    category: string;
    image: string;
    available: boolean;
}

export const PRODUCTS: Product[] = [
    { id: "1", name: "Hermès Birkin 30 Togo Gold", price: 28500, currency: "EUR", brand: "Hermès", category: "Bags", image: "/placeholder-birkin.jpg", available: true },
    { id: "2", name: "Rolex Cosmo Daytona Panda", price: 32900, currency: "EUR", brand: "Rolex", category: "Watches", image: "/placeholder-rolex.jpg", available: true },
    { id: "3", name: "LV Keepall Bandoulière 55", price: 2450, currency: "EUR", brand: "Louis Vuitton", category: "Bags", image: "/placeholder-lv.jpg", available: true },
    { id: "4", name: "Patek Philippe Nautilus 5711", price: 110000, currency: "EUR", brand: "Patek Philippe", category: "Watches", image: "/placeholder-patek.jpg", available: false },
    { id: "5", name: "Moncler Maya Puffer", price: 1250, currency: "EUR", brand: "Moncler", category: "Apparel", image: "/placeholder-moncler.jpg", available: true },
    { id: "6", name: "Cartier Love Bracelet", price: 6800, currency: "EUR", brand: "Cartier", category: "Accessories", image: "/placeholder-cartier.jpg", available: true },
    { id: "7", name: "Audemars Piguet Royal Oak", price: 55000, currency: "EUR", brand: "Audemars Piguet", category: "Watches", image: "/placeholder-ap.jpg", available: true },
    { id: "8", name: "Chanel Classic Flap Medium", price: 10200, currency: "EUR", brand: "Chanel", category: "Bags", image: "/placeholder-chanel.jpg", available: true },
];

export const BRANDS = ["Hermès", "Rolex", "Louis Vuitton", "Patek Philippe", "Moncler", "Cartier", "Audemars Piguet", "Chanel", "Dior", "Balenciaga"];
export const CATEGORIES = ["Bags", "Watches", "Apparel", "Accessories", "Shoes"];
