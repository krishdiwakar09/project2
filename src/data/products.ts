import { Product } from "@/contexts/CartContext";
import headphonesImg from "@/assets/product-headphones.jpg";
import smartwatchImg from "@/assets/product-smartwatch.jpg";
import backpackImg from "@/assets/product-backpack.jpg";
import shoesImg from "@/assets/product-shoes.jpg";
import coffeeImg from "@/assets/product-coffee.jpg";
import yogamatImg from "@/assets/product-yogamat.jpg";
import lampImg from "@/assets/product-lamp.jpg";
import sunglassesImg from "@/assets/product-sunglasses.jpg";
import speakerImg from "@/assets/product-speaker.jpg";
import bottleImg from "@/assets/product-bottle.jpg";
import notebooksImg from "@/assets/product-notebooks.jpg";
import sneakersImg from "@/assets/product-sneakers.jpg";

export const products: Product[] = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 79.99,
    image: headphonesImg,
    category: "Electronics",
    description: "Premium wireless headphones with noise cancellation and 30-hour battery life."
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 199.99,
    image: smartwatchImg,
    category: "Electronics",
    description: "Feature-rich smartwatch with health tracking and notifications."
  },
  {
    id: 3,
    title: "Leather Backpack",
    price: 89.99,
    image: backpackImg,
    category: "Fashion",
    description: "Stylish leather backpack with laptop compartment and multiple pockets."
  },
  {
    id: 4,
    title: "Running Shoes",
    price: 129.99,
    image: shoesImg,
    category: "Sports",
    description: "Comfortable running shoes with advanced cushioning technology."
  },
  {
    id: 5,
    title: "Coffee Maker",
    price: 149.99,
    image: coffeeImg,
    category: "Home",
    description: "Automatic coffee maker with programmable settings and thermal carafe."
  },
  {
    id: 6,
    title: "Yoga Mat",
    price: 39.99,
    image: yogamatImg,
    category: "Sports",
    description: "Non-slip yoga mat with extra cushioning for comfortable practice."
  },
  {
    id: 7,
    title: "Desk Lamp",
    price: 49.99,
    image: lampImg,
    category: "Home",
    description: "LED desk lamp with adjustable brightness and color temperature."
  },
  {
    id: 8,
    title: "Sunglasses",
    price: 119.99,
    image: sunglassesImg,
    category: "Fashion",
    description: "Polarized sunglasses with UV protection and stylish design."
  },
  {
    id: 9,
    title: "Bluetooth Speaker",
    price: 59.99,
    image: speakerImg,
    category: "Electronics",
    description: "Portable Bluetooth speaker with 360-degree sound and waterproof design."
  },
  {
    id: 10,
    title: "Water Bottle",
    price: 24.99,
    image: bottleImg,
    category: "Sports",
    description: "Insulated water bottle that keeps drinks cold for 24 hours."
  },
  {
    id: 11,
    title: "Notebook Set",
    price: 19.99,
    image: notebooksImg,
    category: "Home",
    description: "Premium notebook set with dotted pages and hardcover binding."
  },
  {
    id: 12,
    title: "Casual Sneakers",
    price: 79.99,
    image: sneakersImg,
    category: "Fashion",
    description: "Versatile casual sneakers perfect for everyday wear."
  }
];

export const categories = ["All", "Electronics", "Fashion", "Sports", "Home"];
