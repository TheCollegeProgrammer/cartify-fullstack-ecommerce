import { Product, Coupon, Order, User } from "@/types";

export const MOCK_PRODUCTS: Product[] = [
  {
    "name": "MacBook Pro 16-inch (M3 Max)",
    "description": "The ultimate pro laptop. Featuring the M3 Max chip for extreme workflows, a stunning Liquid Retina XDR display, and up to 22 hours of battery life.",
    "price": 3499,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80"
    ],
    "featured": true,
    "trending": true,
    "stock": 15,
    "rating": 4.9,
    "reviews": 342,
    "tags": [
      "laptop",
      "apple",
      "pro",
      "m3"
    ],
    "id": "p1"
  },
  {
    "name": "Sony WH-1000XM5 Wireless Headphones",
    "description": "Industry-leading noise cancellation, exceptionally clear calls, and up to 30 hours of battery life. Experience premium sound quality in unparalleled comfort.",
    "price": 348,
    "originalPrice": 398,
    "discountPercentage": 12,
    "dealOfTheDay": true,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80"
    ],
    "featured": true,
    "stock": 45,
    "rating": 4.8,
    "reviews": 1205,
    "tags": [
      "headphones",
      "audio",
      "sony",
      "wireless",
      "noise-cancelling"
    ],
    "id": "p2"
  },
  {
    "name": "Samsung Odyssey G9 49\" Curved Monitor",
    "description": "Immersive 49-inch curved display with 240Hz refresh rate and 1ms response time. Unrivaled gaming and productivity experience.",
    "price": 1299.99,
    "originalPrice": 1499.99,
    "discountPercentage": 13,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80"
    ],
    "stock": 8,
    "rating": 4.7,
    "reviews": 432,
    "tags": [
      "monitor",
      "gaming",
      "curved",
      "samsung"
    ],
    "id": "p3"
  },
  {
    "name": "Apple iPad Pro 12.9-inch (M2)",
    "description": "The ultimate iPad experience with the astonishing performance of the M2 chip, superfast wireless connectivity, and next-generation Apple Pencil experience.",
    "price": 1099,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80"
    ],
    "trending": true,
    "stock": 24,
    "rating": 4.9,
    "reviews": 890,
    "tags": [
      "tablet",
      "apple",
      "ipad",
      "m2"
    ],
    "id": "p4"
  },
  {
    "name": "Logitech MX Master 3S Wireless Mouse",
    "description": "Feel every moment of your workflow with even more precision, tactility, and performance, thanks to Quiet Clicks and an 8,000 DPI track-on-glass sensor.",
    "price": 99.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80"
    ],
    "stock": 120,
    "rating": 4.8,
    "reviews": 3211,
    "tags": [
      "mouse",
      "wireless",
      "logitech",
      "productivity"
    ],
    "id": "p5"
  },
  {
    "name": "Keychron Q1 Pro Wireless Custom Keyboard",
    "description": "A full metal QMK/VIA wireless custom mechanical keyboard. Experience a premium typing feel with a double-gasket design.",
    "price": 199,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80"
    ],
    "stock": 32,
    "rating": 4.7,
    "reviews": 184,
    "tags": [
      "keyboard",
      "mechanical",
      "wireless",
      "custom"
    ],
    "id": "p6"
  },
  {
    "name": "DJI Mini 4 Pro Drone",
    "description": "Mini 4 Pro is DJI's most advanced mini-camera drone to date. It integrates powerful imaging capabilities, omnidirectional obstacle sensing, and ActiveTrack 360°.",
    "price": 759,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80"
    ],
    "featured": true,
    "stock": 14,
    "rating": 4.9,
    "reviews": 512,
    "tags": [
      "drone",
      "camera",
      "dji",
      "photography"
    ],
    "id": "p7"
  },
  {
    "name": "LG C3 Series 65-Inch OLED TV",
    "description": "Experience the brilliance of LG OLED. The C3 features the a9 AI Processor Gen6 for superior picture and sound quality, with an ultra-slim design.",
    "price": 1696.99,
    "originalPrice": 2499.99,
    "discountPercentage": 32,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80"
    ],
    "stock": 5,
    "rating": 4.8,
    "reviews": 1254,
    "tags": [
      "tv",
      "oled",
      "lg",
      "4k"
    ],
    "id": "p8"
  },
  {
    "name": "GoPro HERO12 Black",
    "description": "Incredible image quality, even better HyperSmooth video stabilization and a huge boost in battery life come together in the latest and greatest GoPro.",
    "price": 399.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1500634245200-e5245c7574ef?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1500634245200-e5245c7574ef?w=800&q=80"
    ],
    "stock": 45,
    "rating": 4.6,
    "reviews": 843,
    "tags": [
      "camera",
      "action",
      "gopro",
      "video"
    ],
    "id": "p9"
  },
  {
    "name": "Nintendo Switch OLED Model",
    "description": "Play at home on the TV or on-the-go with a vibrant 7-inch OLED screen with the Nintendo Switch system - OLED Model.",
    "price": 349.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1578287019808-16447c1a8bd3?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1578287019808-16447c1a8bd3?w=800&q=80"
    ],
    "trending": true,
    "stock": 0,
    "rating": 4.9,
    "reviews": 15430,
    "tags": [
      "gaming",
      "console",
      "nintendo"
    ],
    "id": "p10"
  },
  {
    "name": "Canon EOS R5 Mirrorless Camera",
    "description": "A professional-grade mirrorless camera featuring 45 Megapixel resolution, 8K video recording, and exceptional in-body image stabilization.",
    "price": 3899,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80"
    ],
    "stock": 10,
    "rating": 4.9,
    "reviews": 420,
    "tags": [
      "camera",
      "photography",
      "canon",
      "mirrorless"
    ],
    "id": "p11"
  },
  {
    "name": "Amazon Echo Studio",
    "description": "High-fidelity smart speaker with 3D audio and Alexa. Adapts to any room and delivers immersive, studio-quality sound.",
    "price": 199.99,
    "originalPrice": 249.99,
    "discountPercentage": 20,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&q=80"
    ],
    "stock": 85,
    "rating": 4.6,
    "reviews": 3210,
    "tags": [
      "speaker",
      "smart home",
      "audio",
      "amazon"
    ],
    "id": "p12"
  },
  {
    "name": "Samsung Galaxy S24 Ultra",
    "description": "The ultimate smartphone experience. Featuring the new Galaxy AI, an epic 200MP camera, and the built-in S Pen.",
    "price": 1299.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80"
    ],
    "featured": true,
    "stock": 60,
    "rating": 4.8,
    "reviews": 2100,
    "tags": [
      "smartphone",
      "samsung",
      "galaxy",
      "android"
    ],
    "id": "p13"
  },
  {
    "name": "Bose QuietComfort Ultra Earbuds",
    "description": "Breakthrough spatial audio for immersive listening that makes your music feel more real than ever before.",
    "price": 299,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80"
    ],
    "stock": 40,
    "rating": 4.7,
    "reviews": 890,
    "tags": [
      "earbuds",
      "audio",
      "bose",
      "wireless"
    ],
    "id": "p14"
  },
  {
    "name": "Oculus Quest 3 Advanced VR Headset",
    "description": "Dive into mixed reality with the most powerful Quest yet. Featuring breakthrough high-resolution color passthrough.",
    "price": 499.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80"
    ],
    "trending": true,
    "stock": 25,
    "rating": 4.8,
    "reviews": 1100,
    "tags": [
      "vr",
      "gaming",
      "meta",
      "quest"
    ],
    "id": "p15"
  },
  {
    "name": "Premium Cashmere Overcoat",
    "description": "Crafted from 100% pure Mongolian cashmere, this tailored overcoat offers unparalleled warmth and a sleek, modern silhouette.",
    "price": 595,
    "originalPrice": 850,
    "discountPercentage": 30,
    "dealOfTheDay": true,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80"
    ],
    "featured": true,
    "stock": 12,
    "rating": 4.9,
    "reviews": 84,
    "tags": [
      "coat",
      "winter",
      "luxury",
      "cashmere"
    ],
    "id": "p16"
  },
  {
    "name": "Organic Cotton Heavyweight Tee",
    "description": "A meticulously crafted t-shirt using 100% organic cotton. Features a relaxed fit and a durable, heavyweight feel.",
    "price": 45,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80"
    ],
    "stock": 350,
    "rating": 4.8,
    "reviews": 1205,
    "tags": [
      "t-shirt",
      "cotton",
      "basics",
      "organic"
    ],
    "id": "p17"
  },
  {
    "name": "Selvedge Denim Straight Fit Jeans",
    "description": "Premium Japanese selvedge denim woven on vintage shuttle looms. Designed to fade beautifully over time.",
    "price": 185,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1542272604-780c8d52a5ce?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1542272604-780c8d52a5ce?w=800&q=80"
    ],
    "trending": true,
    "stock": 85,
    "rating": 4.7,
    "reviews": 312,
    "tags": [
      "jeans",
      "denim",
      "selvedge",
      "pants"
    ],
    "id": "p18"
  },
  {
    "name": "Merino Wool V-Neck Sweater",
    "description": "A versatile wardrobe essential. Knitted from extra-fine Merino wool for a soft, breathable, and temperature-regulating finish.",
    "price": 110,
    "originalPrice": 150,
    "discountPercentage": 26,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80"
    ],
    "stock": 64,
    "rating": 4.6,
    "reviews": 156,
    "tags": [
      "sweater",
      "wool",
      "winter",
      "knitwear"
    ],
    "id": "p19"
  },
  {
    "name": "Waterproof Trench Coat",
    "description": "A modern take on the classic trench. Features advanced waterproofing technology while maintaining a breathable and lightweight profile.",
    "price": 275,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80"
    ],
    "stock": 22,
    "rating": 4.8,
    "reviews": 98,
    "tags": [
      "coat",
      "trench",
      "waterproof",
      "outerwear"
    ],
    "id": "p20"
  },
  {
    "name": "Athletic Performance Joggers",
    "description": "Designed for movement. These joggers feature four-way stretch, moisture-wicking fabric, and secure zip pockets.",
    "price": 78,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80"
    ],
    "stock": 140,
    "rating": 4.7,
    "reviews": 432,
    "tags": [
      "joggers",
      "athletic",
      "pants",
      "workout"
    ],
    "id": "p21"
  },
  {
    "name": "Silk Blend Oxford Shirt",
    "description": "The classic Oxford elevated with a touch of silk for an incredibly smooth drape and a subtle, luxurious sheen.",
    "price": 145,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=800&q=80"
    ],
    "stock": 55,
    "rating": 4.9,
    "reviews": 112,
    "tags": [
      "shirt",
      "oxford",
      "silk",
      "formal"
    ],
    "id": "p22"
  },
  {
    "name": "Vintage Leather Biker Jacket",
    "description": "Hand-distressed premium full-grain leather. This iconic biker jacket only gets better with age and wear.",
    "price": 495,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1520975954732-57dd22299614?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1520975954732-57dd22299614?w=800&q=80"
    ],
    "featured": true,
    "stock": 18,
    "rating": 4.9,
    "reviews": 245,
    "tags": [
      "jacket",
      "leather",
      "biker",
      "outerwear"
    ],
    "id": "p23"
  },
  {
    "name": "Linen Summer Trousers",
    "description": "Lightweight and highly breathable 100% linen trousers. Perfect for staying cool and stylish in warmer climates.",
    "price": 95,
    "originalPrice": 120,
    "discountPercentage": 20,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80"
    ],
    "stock": 110,
    "rating": 4.5,
    "reviews": 88,
    "tags": [
      "trousers",
      "linen",
      "summer",
      "pants"
    ],
    "id": "p24"
  },
  {
    "name": "Classic Canvas Sneakers",
    "description": "Timeless design meets modern comfort. Features a vulcanized rubber sole and a cushioned OrthoLite insole.",
    "price": 65,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80"
    ],
    "trending": true,
    "stock": 200,
    "rating": 4.8,
    "reviews": 1890,
    "tags": [
      "sneakers",
      "shoes",
      "canvas",
      "footwear"
    ],
    "id": "p25"
  },
  {
    "name": "Hand-Poured Soy Wax Candle",
    "description": "Create a calming atmosphere with our signature cedarwood and vanilla scent. 60-hour burn time in a minimalist ceramic jar.",
    "price": 38,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80"
    ],
    "trending": true,
    "stock": 150,
    "rating": 4.8,
    "reviews": 420,
    "tags": [
      "candle",
      "decor",
      "scent",
      "home"
    ],
    "id": "p26"
  },
  {
    "name": "Ceramic Pour-Over Coffee Maker",
    "description": "Elegant matte black ceramic design for optimal heat retention and precise brewing control. Includes 100 paper filters.",
    "price": 45,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80"
    ],
    "featured": true,
    "stock": 34,
    "rating": 4.8,
    "reviews": 185,
    "tags": [
      "coffee",
      "kitchen",
      "ceramic",
      "brewing"
    ],
    "id": "p27"
  },
  {
    "name": "Egyptian Cotton Bed Sheet Set",
    "description": "Experience hotel luxury at home with our 800-thread-count, 100% long-staple Egyptian cotton sheets. Sateen weave for a silky finish.",
    "price": 189,
    "originalPrice": 250,
    "discountPercentage": 24,
    "dealOfTheDay": true,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1522771731478-44fb9f7da558?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1522771731478-44fb9f7da558?w=800&q=80"
    ],
    "stock": 45,
    "rating": 4.9,
    "reviews": 1250,
    "tags": [
      "bedding",
      "cotton",
      "sheets",
      "bedroom"
    ],
    "id": "p28"
  },
  {
    "name": "Mid-Century Modern Lounge Chair",
    "description": "A timeless accent piece. Features a sculpted solid walnut frame and premium top-grain leather upholstery.",
    "price": 895,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1506439063557-b1842b10ab78?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1506439063557-b1842b10ab78?w=800&q=80"
    ],
    "stock": 6,
    "rating": 4.9,
    "reviews": 42,
    "tags": [
      "furniture",
      "chair",
      "leather",
      "mid-century"
    ],
    "id": "p29"
  },
  {
    "name": "Handwoven Persian Area Rug",
    "description": "Add warmth and character to any room. Expertly hand-knotted from 100% wool featuring intricate traditional motifs. 8'x10'.",
    "price": 1250,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1528318269466-6b22c079ad5f?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1528318269466-6b22c079ad5f?w=800&q=80"
    ],
    "stock": 3,
    "rating": 5,
    "reviews": 18,
    "tags": [
      "rug",
      "decor",
      "wool",
      "living room"
    ],
    "id": "p30"
  },
  {
    "name": "Cast Iron Dutch Oven",
    "description": "The ultimate culinary workhorse. Enameled cast iron delivers superior heat distribution and retention. 5.5 Quart capacity.",
    "price": 295,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=800&q=80"
    ],
    "featured": true,
    "stock": 28,
    "rating": 4.9,
    "reviews": 3105,
    "tags": [
      "kitchen",
      "cooking",
      "cast iron",
      "cookware"
    ],
    "id": "p31"
  },
  {
    "name": "Minimalist Stoneware Dinner Set",
    "description": "A 16-piece dinnerware set featuring an organic, hand-glazed finish. Microwave and dishwasher safe.",
    "price": 145,
    "originalPrice": 185,
    "discountPercentage": 21,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80"
    ],
    "stock": 60,
    "rating": 4.7,
    "reviews": 214,
    "tags": [
      "dining",
      "plates",
      "stoneware",
      "kitchen"
    ],
    "id": "p32"
  },
  {
    "name": "Smart Wi-Fi Air Purifier",
    "description": "True HEPA filter captures 99.97% of airborne particles. Control settings and monitor air quality remotely via our mobile app.",
    "price": 220,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80"
    ],
    "trending": true,
    "stock": 45,
    "rating": 4.8,
    "reviews": 512,
    "tags": [
      "appliance",
      "air purifier",
      "smart home",
      "health"
    ],
    "id": "p33"
  },
  {
    "name": "Brass Table Lamp",
    "description": "A sleek, industrial-inspired design. Features a solid brass base, adjustable arm, and an energy-efficient LED bulb.",
    "price": 115,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80"
    ],
    "stock": 35,
    "rating": 4.6,
    "reviews": 89,
    "tags": [
      "lighting",
      "lamp",
      "decor",
      "brass"
    ],
    "id": "p34"
  },
  {
    "name": "Linen Waffle Bath Towel Set",
    "description": "Ultra-absorbent and fast-drying. This set of 4 waffle weave towels is crafted from a premium blend of European linen and cotton.",
    "price": 85,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=80"
    ],
    "stock": 120,
    "rating": 4.7,
    "reviews": 145,
    "tags": [
      "bathroom",
      "towels",
      "linen",
      "home"
    ],
    "id": "p35"
  },
  {
    "name": "Classic Aviator Sunglasses",
    "description": "Polarized lenses with 100% UV protection, lightweight metal frame, and comfortable nose pads. A timeless silhouette.",
    "price": 125,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80"
    ],
    "stock": 45,
    "rating": 4.5,
    "reviews": 342,
    "tags": [
      "sunglasses",
      "eyewear",
      "summer",
      "classic"
    ],
    "id": "p36"
  },
  {
    "name": "Minimalist Leather Cardholder",
    "description": "Slim profile designed to carry just the essentials. Crafted from full-grain Italian leather with RFID blocking technology.",
    "price": 45,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1601646700683-11da483ebec5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1601646700683-11da483ebec5?w=800&q=80"
    ],
    "trending": true,
    "stock": 210,
    "rating": 4.8,
    "reviews": 890,
    "tags": [
      "wallet",
      "leather",
      "cardholder",
      "everyday carry"
    ],
    "id": "p37"
  },
  {
    "name": "Automatic Chronograph Watch",
    "description": "Precision Swiss automatic movement housed in a surgical-grade stainless steel case with a scratch-resistant sapphire crystal.",
    "price": 850,
    "originalPrice": 1100,
    "discountPercentage": 22,
    "dealOfTheDay": true,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80"
    ],
    "featured": true,
    "stock": 15,
    "rating": 4.9,
    "reviews": 124,
    "tags": [
      "watch",
      "timepiece",
      "automatic",
      "luxury"
    ],
    "id": "p38"
  },
  {
    "name": "Urban Explorer Backpack",
    "description": "Water-resistant, durable canvas with multiple compartments, a 15-inch laptop sleeve, and ergonomic padded straps.",
    "price": 110,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80"
    ],
    "stock": 120,
    "rating": 4.6,
    "reviews": 410,
    "tags": [
      "backpack",
      "bag",
      "travel",
      "canvas"
    ],
    "id": "p39"
  },
  {
    "name": "Sterling Silver Cuff Bracelet",
    "description": "A minimalist, hand-forged 925 sterling silver cuff. Features a subtly hammered texture that catches the light beautifully.",
    "price": 165,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80"
    ],
    "stock": 32,
    "rating": 4.7,
    "reviews": 56,
    "tags": [
      "jewelry",
      "bracelet",
      "silver",
      "accessories"
    ],
    "id": "p40"
  },
  {
    "name": "Performance Running Shoes",
    "description": "Breathable engineered mesh upper, highly responsive foam cushioning, and a durable rubber outsole for superior traction.",
    "price": 140,
    "originalPrice": 175,
    "discountPercentage": 20,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
    ],
    "trending": true,
    "stock": 85,
    "rating": 4.7,
    "reviews": 672,
    "tags": [
      "shoes",
      "running",
      "athletic",
      "footwear"
    ],
    "id": "p41"
  },
  {
    "name": "Adjustable Dumbbell Set",
    "description": "Space-saving design allows you to adjust weights from 5 to 52.5 lbs with a simple turn of a dial. Perfect for home workouts.",
    "price": 349,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1586401700818-1c4b7ec882ee?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1586401700818-1c4b7ec882ee?w=800&q=80"
    ],
    "featured": true,
    "stock": 12,
    "rating": 4.9,
    "reviews": 2154,
    "tags": [
      "fitness",
      "weights",
      "workout",
      "home gym"
    ],
    "id": "p42"
  },
  {
    "name": "Non-Slip Yoga Mat",
    "description": "Eco-friendly, 6mm thick premium yoga mat providing excellent cushioning and a textured surface for unparalleled grip.",
    "price": 68,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80"
    ],
    "stock": 150,
    "rating": 4.8,
    "reviews": 840,
    "tags": [
      "yoga",
      "fitness",
      "mat",
      "exercise"
    ],
    "id": "p43"
  },
  {
    "name": "Carbon Fiber Tennis Racquet",
    "description": "Professional-grade racquet offering the perfect balance of power and control. Lightweight carbon fiber construction.",
    "price": 210,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&q=80"
    ],
    "stock": 25,
    "rating": 4.6,
    "reviews": 132,
    "tags": [
      "tennis",
      "racquet",
      "sports equipment"
    ],
    "id": "p44"
  },
  {
    "name": "Smart Fitness Watch",
    "description": "Track your workouts, monitor heart rate, analyze sleep patterns, and receive notifications with this advanced fitness tracker.",
    "price": 199.99,
    "originalPrice": 249.99,
    "discountPercentage": 20,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80"
    ],
    "stock": 75,
    "rating": 4.7,
    "reviews": 950,
    "tags": [
      "watch",
      "fitness",
      "smartwatch",
      "tracker"
    ],
    "id": "p45"
  },
  {
    "name": "Pro MacBook Pro 16-inch (M3 Max)",
    "description": "The ultimate pro laptop. Featuring the M3 Max chip for extreme workflows, a stunning Liquid Retina XDR display, and up to 22 hours of battery life.",
    "price": 4198.8,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80"
    ],
    "featured": false,
    "trending": true,
    "stock": 69,
    "rating": 4,
    "reviews": 706,
    "tags": [
      "laptop",
      "apple",
      "pro",
      "m3"
    ],
    "id": "p46",
    "dealOfTheDay": false
  },
  {
    "name": "Pro Sony WH-1000XM5 Wireless Headphones",
    "description": "Industry-leading noise cancellation, exceptionally clear calls, and up to 30 hours of battery life. Experience premium sound quality in unparalleled comfort.",
    "price": 417.6,
    "dealOfTheDay": false,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80"
    ],
    "featured": false,
    "stock": 89,
    "rating": 4.8,
    "reviews": 359,
    "tags": [
      "headphones",
      "audio",
      "sony",
      "wireless",
      "noise-cancelling"
    ],
    "id": "p47",
    "trending": true
  },
  {
    "name": "Pro Samsung Odyssey G9 49\" Curved Monitor",
    "description": "Immersive 49-inch curved display with 240Hz refresh rate and 1ms response time. Unrivaled gaming and productivity experience.",
    "price": 1060.79,
    "originalPrice": 1559.99,
    "discountPercentage": 32,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80"
    ],
    "stock": 20,
    "rating": 4.6,
    "reviews": 174,
    "tags": [
      "monitor",
      "gaming",
      "curved",
      "samsung"
    ],
    "id": "p48",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Pro Apple iPad Pro 12.9-inch (M2)",
    "description": "The ultimate iPad experience with the astonishing performance of the M2 chip, superfast wireless connectivity, and next-generation Apple Pencil experience.",
    "price": 1173.73,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80"
    ],
    "trending": false,
    "stock": 22,
    "rating": 4.3,
    "reviews": 110,
    "tags": [
      "tablet",
      "apple",
      "ipad",
      "m2"
    ],
    "id": "p49",
    "originalPrice": 1318.8,
    "discountPercentage": 11,
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Pro Logitech MX Master 3S Wireless Mouse",
    "description": "Feel every moment of your workflow with even more precision, tactility, and performance, thanks to Quiet Clicks and an 8,000 DPI track-on-glass sensor.",
    "price": 76.79,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80"
    ],
    "stock": 85,
    "rating": 4.8,
    "reviews": 342,
    "tags": [
      "mouse",
      "wireless",
      "logitech",
      "productivity"
    ],
    "id": "p50",
    "originalPrice": 119.99,
    "discountPercentage": 36,
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Pro Keychron Q1 Pro Wireless Custom Keyboard",
    "description": "A full metal QMK/VIA wireless custom mechanical keyboard. Experience a premium typing feel with a double-gasket design.",
    "price": 152.83,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80"
    ],
    "stock": 26,
    "rating": 4.3,
    "reviews": 138,
    "tags": [
      "keyboard",
      "mechanical",
      "wireless",
      "custom"
    ],
    "id": "p51",
    "originalPrice": 238.8,
    "discountPercentage": 36,
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Pro DJI Mini 4 Pro Drone",
    "description": "Mini 4 Pro is DJI's most advanced mini-camera drone to date. It integrates powerful imaging capabilities, omnidirectional obstacle sensing, and ActiveTrack 360°.",
    "price": 719.53,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80"
    ],
    "featured": false,
    "stock": 90,
    "rating": 4.5,
    "reviews": 101,
    "tags": [
      "drone",
      "camera",
      "dji",
      "photography"
    ],
    "id": "p52",
    "originalPrice": 910.8,
    "discountPercentage": 21,
    "dealOfTheDay": false,
    "trending": true
  },
  {
    "name": "Pro LG C3 Series 65-Inch OLED TV",
    "description": "Experience the brilliance of LG OLED. The C3 features the a9 AI Processor Gen6 for superior picture and sound quality, with an ultra-slim design.",
    "price": 2036.39,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80"
    ],
    "stock": 92,
    "rating": 5,
    "reviews": 233,
    "tags": [
      "tv",
      "oled",
      "lg",
      "4k"
    ],
    "id": "p53",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Pro GoPro HERO12 Black",
    "description": "Incredible image quality, even better HyperSmooth video stabilization and a huge boost in battery life come together in the latest and greatest GoPro.",
    "price": 479.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1500634245200-e5245c7574ef?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1500634245200-e5245c7574ef?w=800&q=80"
    ],
    "stock": 17,
    "rating": 4,
    "reviews": 263,
    "tags": [
      "camera",
      "action",
      "gopro",
      "video"
    ],
    "id": "p54",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Pro Nintendo Switch OLED Model",
    "description": "Play at home on the TV or on-the-go with a vibrant 7-inch OLED screen with the Nintendo Switch system - OLED Model.",
    "price": 230.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1578287019808-16447c1a8bd3?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1578287019808-16447c1a8bd3?w=800&q=80"
    ],
    "trending": false,
    "stock": 21,
    "rating": 4.8,
    "reviews": 227,
    "tags": [
      "gaming",
      "console",
      "nintendo"
    ],
    "id": "p55",
    "originalPrice": 419.99,
    "discountPercentage": 45,
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Pro Canon EOS R5 Mirrorless Camera",
    "description": "A professional-grade mirrorless camera featuring 45 Megapixel resolution, 8K video recording, and exceptional in-body image stabilization.",
    "price": 4678.8,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80"
    ],
    "stock": 70,
    "rating": 4.8,
    "reviews": 1753,
    "tags": [
      "camera",
      "photography",
      "canon",
      "mirrorless"
    ],
    "id": "p56",
    "dealOfTheDay": false,
    "featured": true,
    "trending": false
  },
  {
    "name": "Pro Amazon Echo Studio",
    "description": "High-fidelity smart speaker with 3D audio and Alexa. Adapts to any room and delivers immersive, studio-quality sound.",
    "price": 239.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&q=80"
    ],
    "stock": 72,
    "rating": 4.4,
    "reviews": 1987,
    "tags": [
      "speaker",
      "smart home",
      "audio",
      "amazon"
    ],
    "id": "p57",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Pro Samsung Galaxy S24 Ultra",
    "description": "The ultimate smartphone experience. Featuring the new Galaxy AI, an epic 200MP camera, and the built-in S Pen.",
    "price": 1559.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80"
    ],
    "featured": false,
    "stock": 61,
    "rating": 4.6,
    "reviews": 254,
    "tags": [
      "smartphone",
      "samsung",
      "galaxy",
      "android"
    ],
    "id": "p58",
    "dealOfTheDay": false,
    "trending": true
  },
  {
    "name": "Pro Bose QuietComfort Ultra Earbuds",
    "description": "Breakthrough spatial audio for immersive listening that makes your music feel more real than ever before.",
    "price": 358.8,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80"
    ],
    "stock": 82,
    "rating": 4.1,
    "reviews": 444,
    "tags": [
      "earbuds",
      "audio",
      "bose",
      "wireless"
    ],
    "id": "p59",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Pro Oculus Quest 3 Advanced VR Headset",
    "description": "Dive into mixed reality with the most powerful Quest yet. Featuring breakthrough high-resolution color passthrough.",
    "price": 599.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80"
    ],
    "trending": false,
    "stock": 54,
    "rating": 4.1,
    "reviews": 1820,
    "tags": [
      "vr",
      "gaming",
      "meta",
      "quest"
    ],
    "id": "p60",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Pro Premium Cashmere Overcoat",
    "description": "Crafted from 100% pure Mongolian cashmere, this tailored overcoat offers unparalleled warmth and a sleek, modern silhouette.",
    "price": 714,
    "dealOfTheDay": false,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80"
    ],
    "featured": true,
    "stock": 55,
    "rating": 4.8,
    "reviews": 1569,
    "tags": [
      "coat",
      "winter",
      "luxury",
      "cashmere"
    ],
    "id": "p61",
    "trending": false
  },
  {
    "name": "Pro Organic Cotton Heavyweight Tee",
    "description": "A meticulously crafted t-shirt using 100% organic cotton. Features a relaxed fit and a durable, heavyweight feel.",
    "price": 54,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80"
    ],
    "stock": 62,
    "rating": 4,
    "reviews": 1733,
    "tags": [
      "t-shirt",
      "cotton",
      "basics",
      "organic"
    ],
    "id": "p62",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Pro Selvedge Denim Straight Fit Jeans",
    "description": "Premium Japanese selvedge denim woven on vintage shuttle looms. Designed to fade beautifully over time.",
    "price": 190.92,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1542272604-780c8d52a5ce?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1542272604-780c8d52a5ce?w=800&q=80"
    ],
    "trending": true,
    "stock": 46,
    "rating": 4.6,
    "reviews": 1246,
    "tags": [
      "jeans",
      "denim",
      "selvedge",
      "pants"
    ],
    "id": "p63",
    "originalPrice": 222,
    "discountPercentage": 14,
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Pro Merino Wool V-Neck Sweater",
    "description": "A versatile wardrobe essential. Knitted from extra-fine Merino wool for a soft, breathable, and temperature-regulating finish.",
    "price": 132,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80"
    ],
    "stock": 64,
    "rating": 4.7,
    "reviews": 252,
    "tags": [
      "sweater",
      "wool",
      "winter",
      "knitwear"
    ],
    "id": "p64",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Pro Waterproof Trench Coat",
    "description": "A modern take on the classic trench. Features advanced waterproofing technology while maintaining a breathable and lightweight profile.",
    "price": 330,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80"
    ],
    "stock": 26,
    "rating": 4,
    "reviews": 607,
    "tags": [
      "coat",
      "trench",
      "waterproof",
      "outerwear"
    ],
    "id": "p65",
    "dealOfTheDay": false,
    "featured": true,
    "trending": false
  },
  {
    "name": "Pro Athletic Performance Joggers",
    "description": "Designed for movement. These joggers feature four-way stretch, moisture-wicking fabric, and secure zip pockets.",
    "price": 55.22,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80"
    ],
    "stock": 35,
    "rating": 4.7,
    "reviews": 1504,
    "tags": [
      "joggers",
      "athletic",
      "pants",
      "workout"
    ],
    "id": "p66",
    "originalPrice": 93.6,
    "discountPercentage": 41,
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Pro Silk Blend Oxford Shirt",
    "description": "The classic Oxford elevated with a touch of silk for an incredibly smooth drape and a subtle, luxurious sheen.",
    "price": 174,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=800&q=80"
    ],
    "stock": 28,
    "rating": 4,
    "reviews": 874,
    "tags": [
      "shirt",
      "oxford",
      "silk",
      "formal"
    ],
    "id": "p67",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Pro Vintage Leather Biker Jacket",
    "description": "Hand-distressed premium full-grain leather. This iconic biker jacket only gets better with age and wear.",
    "price": 338.58,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1520975954732-57dd22299614?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1520975954732-57dd22299614?w=800&q=80"
    ],
    "featured": false,
    "stock": 29,
    "rating": 4,
    "reviews": 1694,
    "tags": [
      "jacket",
      "leather",
      "biker",
      "outerwear"
    ],
    "id": "p68",
    "originalPrice": 594,
    "discountPercentage": 43,
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Pro Linen Summer Trousers",
    "description": "Lightweight and highly breathable 100% linen trousers. Perfect for staying cool and stylish in warmer climates.",
    "price": 71.82,
    "originalPrice": 114,
    "discountPercentage": 37,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80"
    ],
    "stock": 78,
    "rating": 4.8,
    "reviews": 1496,
    "tags": [
      "trousers",
      "linen",
      "summer",
      "pants"
    ],
    "id": "p69",
    "dealOfTheDay": true,
    "featured": false,
    "trending": false
  },
  {
    "name": "Pro Classic Canvas Sneakers",
    "description": "Timeless design meets modern comfort. Features a vulcanized rubber sole and a cushioned OrthoLite insole.",
    "price": 67.08,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80"
    ],
    "trending": false,
    "stock": 23,
    "rating": 4.4,
    "reviews": 1625,
    "tags": [
      "sneakers",
      "shoes",
      "canvas",
      "footwear"
    ],
    "id": "p70",
    "originalPrice": 78,
    "discountPercentage": 14,
    "dealOfTheDay": false,
    "featured": true
  },
  {
    "name": "Pro Hand-Poured Soy Wax Candle",
    "description": "Create a calming atmosphere with our signature cedarwood and vanilla scent. 60-hour burn time in a minimalist ceramic jar.",
    "price": 45.6,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80"
    ],
    "trending": true,
    "stock": 73,
    "rating": 4.1,
    "reviews": 1074,
    "tags": [
      "candle",
      "decor",
      "scent",
      "home"
    ],
    "id": "p71",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Pro Ceramic Pour-Over Coffee Maker",
    "description": "Elegant matte black ceramic design for optimal heat retention and precise brewing control. Includes 100 paper filters.",
    "price": 32.4,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80"
    ],
    "featured": false,
    "stock": 81,
    "rating": 5,
    "reviews": 66,
    "tags": [
      "coffee",
      "kitchen",
      "ceramic",
      "brewing"
    ],
    "id": "p72",
    "originalPrice": 54,
    "discountPercentage": 40,
    "dealOfTheDay": false,
    "trending": true
  },
  {
    "name": "Pro Egyptian Cotton Bed Sheet Set",
    "description": "Experience hotel luxury at home with our 800-thread-count, 100% long-staple Egyptian cotton sheets. Sateen weave for a silky finish.",
    "price": 226.8,
    "dealOfTheDay": false,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1522771731478-44fb9f7da558?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1522771731478-44fb9f7da558?w=800&q=80"
    ],
    "stock": 58,
    "rating": 4.9,
    "reviews": 912,
    "tags": [
      "bedding",
      "cotton",
      "sheets",
      "bedroom"
    ],
    "id": "p73",
    "featured": false,
    "trending": true
  },
  {
    "name": "Pro Mid-Century Modern Lounge Chair",
    "description": "A timeless accent piece. Features a sculpted solid walnut frame and premium top-grain leather upholstery.",
    "price": 1074,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1506439063557-b1842b10ab78?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1506439063557-b1842b10ab78?w=800&q=80"
    ],
    "stock": 32,
    "rating": 4.6,
    "reviews": 77,
    "tags": [
      "furniture",
      "chair",
      "leather",
      "mid-century"
    ],
    "id": "p74",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Pro Handwoven Persian Area Rug",
    "description": "Add warmth and character to any room. Expertly hand-knotted from 100% wool featuring intricate traditional motifs. 8'x10'.",
    "price": 1500,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1528318269466-6b22c079ad5f?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1528318269466-6b22c079ad5f?w=800&q=80"
    ],
    "stock": 94,
    "rating": 4.1,
    "reviews": 425,
    "tags": [
      "rug",
      "decor",
      "wool",
      "living room"
    ],
    "id": "p75",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Pro Cast Iron Dutch Oven",
    "description": "The ultimate culinary workhorse. Enameled cast iron delivers superior heat distribution and retention. 5.5 Quart capacity.",
    "price": 354,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=800&q=80"
    ],
    "featured": false,
    "stock": 47,
    "rating": 4.8,
    "reviews": 1157,
    "tags": [
      "kitchen",
      "cooking",
      "cast iron",
      "cookware"
    ],
    "id": "p76",
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Pro Minimalist Stoneware Dinner Set",
    "description": "A 16-piece dinnerware set featuring an organic, hand-glazed finish. Microwave and dishwasher safe.",
    "price": 174,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80"
    ],
    "stock": 66,
    "rating": 4.6,
    "reviews": 1345,
    "tags": [
      "dining",
      "plates",
      "stoneware",
      "kitchen"
    ],
    "id": "p77",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Pro Smart Wi-Fi Air Purifier",
    "description": "True HEPA filter captures 99.97% of airborne particles. Control settings and monitor air quality remotely via our mobile app.",
    "price": 264,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80"
    ],
    "trending": false,
    "stock": 52,
    "rating": 4.6,
    "reviews": 1341,
    "tags": [
      "appliance",
      "air purifier",
      "smart home",
      "health"
    ],
    "id": "p78",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Pro Brass Table Lamp",
    "description": "A sleek, industrial-inspired design. Features a solid brass base, adjustable arm, and an energy-efficient LED bulb.",
    "price": 138,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80"
    ],
    "stock": 82,
    "rating": 4.6,
    "reviews": 1674,
    "tags": [
      "lighting",
      "lamp",
      "decor",
      "brass"
    ],
    "id": "p79",
    "dealOfTheDay": false,
    "featured": true,
    "trending": true
  },
  {
    "name": "Pro Linen Waffle Bath Towel Set",
    "description": "Ultra-absorbent and fast-drying. This set of 4 waffle weave towels is crafted from a premium blend of European linen and cotton.",
    "price": 102,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=80"
    ],
    "stock": 91,
    "rating": 4.3,
    "reviews": 1703,
    "tags": [
      "bathroom",
      "towels",
      "linen",
      "home"
    ],
    "id": "p80",
    "dealOfTheDay": false,
    "featured": true,
    "trending": false
  },
  {
    "name": "Pro Classic Aviator Sunglasses",
    "description": "Polarized lenses with 100% UV protection, lightweight metal frame, and comfortable nose pads. A timeless silhouette.",
    "price": 94.5,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80"
    ],
    "stock": 30,
    "rating": 4.3,
    "reviews": 1187,
    "tags": [
      "sunglasses",
      "eyewear",
      "summer",
      "classic"
    ],
    "id": "p81",
    "originalPrice": 150,
    "discountPercentage": 37,
    "dealOfTheDay": true,
    "featured": false,
    "trending": true
  },
  {
    "name": "Pro Minimalist Leather Cardholder",
    "description": "Slim profile designed to carry just the essentials. Crafted from full-grain Italian leather with RFID blocking technology.",
    "price": 54,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1601646700683-11da483ebec5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1601646700683-11da483ebec5?w=800&q=80"
    ],
    "trending": false,
    "stock": 0,
    "rating": 4.5,
    "reviews": 256,
    "tags": [
      "wallet",
      "leather",
      "cardholder",
      "everyday carry"
    ],
    "id": "p82",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Pro Automatic Chronograph Watch",
    "description": "Precision Swiss automatic movement housed in a surgical-grade stainless steel case with a scratch-resistant sapphire crystal.",
    "price": 632.4,
    "originalPrice": 1020,
    "discountPercentage": 38,
    "dealOfTheDay": false,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80"
    ],
    "featured": false,
    "stock": 94,
    "rating": 4.2,
    "reviews": 597,
    "tags": [
      "watch",
      "timepiece",
      "automatic",
      "luxury"
    ],
    "id": "p83",
    "trending": true
  },
  {
    "name": "Pro Urban Explorer Backpack",
    "description": "Water-resistant, durable canvas with multiple compartments, a 15-inch laptop sleeve, and ergonomic padded straps.",
    "price": 132,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80"
    ],
    "stock": 25,
    "rating": 4.7,
    "reviews": 1898,
    "tags": [
      "backpack",
      "bag",
      "travel",
      "canvas"
    ],
    "id": "p84",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Pro Sterling Silver Cuff Bracelet",
    "description": "A minimalist, hand-forged 925 sterling silver cuff. Features a subtly hammered texture that catches the light beautifully.",
    "price": 198,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80"
    ],
    "stock": 83,
    "rating": 4.4,
    "reviews": 434,
    "tags": [
      "jewelry",
      "bracelet",
      "silver",
      "accessories"
    ],
    "id": "p85",
    "dealOfTheDay": false,
    "featured": true,
    "trending": false
  },
  {
    "name": "Pro Performance Running Shoes",
    "description": "Breathable engineered mesh upper, highly responsive foam cushioning, and a durable rubber outsole for superior traction.",
    "price": 168,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
    ],
    "trending": false,
    "stock": 16,
    "rating": 4.2,
    "reviews": 981,
    "tags": [
      "shoes",
      "running",
      "athletic",
      "footwear"
    ],
    "id": "p86",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Pro Adjustable Dumbbell Set",
    "description": "Space-saving design allows you to adjust weights from 5 to 52.5 lbs with a simple turn of a dial. Perfect for home workouts.",
    "price": 418.8,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1586401700818-1c4b7ec882ee?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1586401700818-1c4b7ec882ee?w=800&q=80"
    ],
    "featured": true,
    "stock": 0,
    "rating": 4.6,
    "reviews": 759,
    "tags": [
      "fitness",
      "weights",
      "workout",
      "home gym"
    ],
    "id": "p87",
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Pro Non-Slip Yoga Mat",
    "description": "Eco-friendly, 6mm thick premium yoga mat providing excellent cushioning and a textured surface for unparalleled grip.",
    "price": 81.6,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80"
    ],
    "stock": 78,
    "rating": 4.6,
    "reviews": 1875,
    "tags": [
      "yoga",
      "fitness",
      "mat",
      "exercise"
    ],
    "id": "p88",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Pro Carbon Fiber Tennis Racquet",
    "description": "Professional-grade racquet offering the perfect balance of power and control. Lightweight carbon fiber construction.",
    "price": 252,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&q=80"
    ],
    "stock": 92,
    "rating": 4.1,
    "reviews": 993,
    "tags": [
      "tennis",
      "racquet",
      "sports equipment"
    ],
    "id": "p89",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Pro Smart Fitness Watch",
    "description": "Track your workouts, monitor heart rate, analyze sleep patterns, and receive notifications with this advanced fitness tracker.",
    "price": 239.99,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80"
    ],
    "stock": 48,
    "rating": 4.4,
    "reviews": 572,
    "tags": [
      "watch",
      "fitness",
      "smartwatch",
      "tracker"
    ],
    "id": "p90",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra MacBook Pro 16-inch (M3 Max)",
    "description": "The ultimate pro laptop. Featuring the M3 Max chip for extreme workflows, a stunning Liquid Retina XDR display, and up to 22 hours of battery life.",
    "price": 4146.32,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80"
    ],
    "featured": false,
    "trending": false,
    "stock": 53,
    "rating": 4.3,
    "reviews": 1691,
    "tags": [
      "laptop",
      "apple",
      "pro",
      "m3"
    ],
    "id": "p91",
    "originalPrice": 5248.5,
    "discountPercentage": 21,
    "dealOfTheDay": false
  },
  {
    "name": "Ultra Sony WH-1000XM5 Wireless Headphones",
    "description": "Industry-leading noise cancellation, exceptionally clear calls, and up to 30 hours of battery life. Experience premium sound quality in unparalleled comfort.",
    "price": 459.36,
    "originalPrice": 522,
    "discountPercentage": 12,
    "dealOfTheDay": true,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80"
    ],
    "featured": false,
    "stock": 17,
    "rating": 4.1,
    "reviews": 706,
    "tags": [
      "headphones",
      "audio",
      "sony",
      "wireless",
      "noise-cancelling"
    ],
    "id": "p92",
    "trending": true
  },
  {
    "name": "Ultra Samsung Odyssey G9 49\" Curved Monitor",
    "description": "Immersive 49-inch curved display with 240Hz refresh rate and 1ms response time. Unrivaled gaming and productivity experience.",
    "price": 994.49,
    "originalPrice": 1949.99,
    "discountPercentage": 49,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80"
    ],
    "stock": 4,
    "rating": 4.1,
    "reviews": 1469,
    "tags": [
      "monitor",
      "gaming",
      "curved",
      "samsung"
    ],
    "id": "p93",
    "dealOfTheDay": true,
    "featured": false,
    "trending": true
  },
  {
    "name": "Ultra Apple iPad Pro 12.9-inch (M2)",
    "description": "The ultimate iPad experience with the astonishing performance of the M2 chip, superfast wireless connectivity, and next-generation Apple Pencil experience.",
    "price": 1648.5,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80"
    ],
    "trending": false,
    "stock": 7,
    "rating": 4.9,
    "reviews": 356,
    "tags": [
      "tablet",
      "apple",
      "ipad",
      "m2"
    ],
    "id": "p94",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Ultra Logitech MX Master 3S Wireless Mouse",
    "description": "Feel every moment of your workflow with even more precision, tactility, and performance, thanks to Quiet Clicks and an 8,000 DPI track-on-glass sensor.",
    "price": 149.98,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80"
    ],
    "stock": 85,
    "rating": 4,
    "reviews": 1034,
    "tags": [
      "mouse",
      "wireless",
      "logitech",
      "productivity"
    ],
    "id": "p95",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Keychron Q1 Pro Wireless Custom Keyboard",
    "description": "A full metal QMK/VIA wireless custom mechanical keyboard. Experience a premium typing feel with a double-gasket design.",
    "price": 298.5,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80"
    ],
    "stock": 33,
    "rating": 4.6,
    "reviews": 1479,
    "tags": [
      "keyboard",
      "mechanical",
      "wireless",
      "custom"
    ],
    "id": "p96",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Ultra DJI Mini 4 Pro Drone",
    "description": "Mini 4 Pro is DJI's most advanced mini-camera drone to date. It integrates powerful imaging capabilities, omnidirectional obstacle sensing, and ActiveTrack 360°.",
    "price": 1138.5,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80"
    ],
    "featured": false,
    "stock": 72,
    "rating": 4.4,
    "reviews": 867,
    "tags": [
      "drone",
      "camera",
      "dji",
      "photography"
    ],
    "id": "p97",
    "dealOfTheDay": false,
    "trending": true
  },
  {
    "name": "Ultra LG C3 Series 65-Inch OLED TV",
    "description": "Experience the brilliance of LG OLED. The C3 features the a9 AI Processor Gen6 for superior picture and sound quality, with an ultra-slim design.",
    "price": 2265.49,
    "originalPrice": 2545.49,
    "discountPercentage": 11,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80"
    ],
    "stock": 6,
    "rating": 4.2,
    "reviews": 413,
    "tags": [
      "tv",
      "oled",
      "lg",
      "4k"
    ],
    "id": "p98",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra GoPro HERO12 Black",
    "description": "Incredible image quality, even better HyperSmooth video stabilization and a huge boost in battery life come together in the latest and greatest GoPro.",
    "price": 599.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1500634245200-e5245c7574ef?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1500634245200-e5245c7574ef?w=800&q=80"
    ],
    "stock": 60,
    "rating": 4.8,
    "reviews": 1651,
    "tags": [
      "camera",
      "action",
      "gopro",
      "video"
    ],
    "id": "p99",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Nintendo Switch OLED Model",
    "description": "Play at home on the TV or on-the-go with a vibrant 7-inch OLED screen with the Nintendo Switch system - OLED Model.",
    "price": 377.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1578287019808-16447c1a8bd3?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1578287019808-16447c1a8bd3?w=800&q=80"
    ],
    "trending": false,
    "stock": 88,
    "rating": 4,
    "reviews": 1675,
    "tags": [
      "gaming",
      "console",
      "nintendo"
    ],
    "id": "p100",
    "originalPrice": 524.99,
    "discountPercentage": 28,
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Ultra Canon EOS R5 Mirrorless Camera",
    "description": "A professional-grade mirrorless camera featuring 45 Megapixel resolution, 8K video recording, and exceptional in-body image stabilization.",
    "price": 5848.5,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80"
    ],
    "stock": 5,
    "rating": 4.7,
    "reviews": 1152,
    "tags": [
      "camera",
      "photography",
      "canon",
      "mirrorless"
    ],
    "id": "p101",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Ultra Amazon Echo Studio",
    "description": "High-fidelity smart speaker with 3D audio and Alexa. Adapts to any room and delivers immersive, studio-quality sound.",
    "price": 299.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&q=80"
    ],
    "stock": 30,
    "rating": 4.2,
    "reviews": 926,
    "tags": [
      "speaker",
      "smart home",
      "audio",
      "amazon"
    ],
    "id": "p102",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Samsung Galaxy S24 Ultra",
    "description": "The ultimate smartphone experience. Featuring the new Galaxy AI, an epic 200MP camera, and the built-in S Pen.",
    "price": 1949.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80"
    ],
    "featured": false,
    "stock": 34,
    "rating": 4.7,
    "reviews": 484,
    "tags": [
      "smartphone",
      "samsung",
      "galaxy",
      "android"
    ],
    "id": "p103",
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Ultra Bose QuietComfort Ultra Earbuds",
    "description": "Breakthrough spatial audio for immersive listening that makes your music feel more real than ever before.",
    "price": 367.77,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80"
    ],
    "stock": 11,
    "rating": 4.4,
    "reviews": 1606,
    "tags": [
      "earbuds",
      "audio",
      "bose",
      "wireless"
    ],
    "id": "p104",
    "originalPrice": 448.5,
    "discountPercentage": 18,
    "dealOfTheDay": true,
    "featured": true,
    "trending": false
  },
  {
    "name": "Ultra Oculus Quest 3 Advanced VR Headset",
    "description": "Dive into mixed reality with the most powerful Quest yet. Featuring breakthrough high-resolution color passthrough.",
    "price": 749.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80"
    ],
    "trending": true,
    "stock": 37,
    "rating": 4.3,
    "reviews": 653,
    "tags": [
      "vr",
      "gaming",
      "meta",
      "quest"
    ],
    "id": "p105",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Ultra Premium Cashmere Overcoat",
    "description": "Crafted from 100% pure Mongolian cashmere, this tailored overcoat offers unparalleled warmth and a sleek, modern silhouette.",
    "price": 892.5,
    "dealOfTheDay": false,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80"
    ],
    "featured": true,
    "stock": 83,
    "rating": 4.4,
    "reviews": 379,
    "tags": [
      "coat",
      "winter",
      "luxury",
      "cashmere"
    ],
    "id": "p106",
    "trending": false
  },
  {
    "name": "Ultra Organic Cotton Heavyweight Tee",
    "description": "A meticulously crafted t-shirt using 100% organic cotton. Features a relaxed fit and a durable, heavyweight feel.",
    "price": 67.5,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80"
    ],
    "stock": 75,
    "rating": 4.3,
    "reviews": 728,
    "tags": [
      "t-shirt",
      "cotton",
      "basics",
      "organic"
    ],
    "id": "p107",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Selvedge Denim Straight Fit Jeans",
    "description": "Premium Japanese selvedge denim woven on vintage shuttle looms. Designed to fade beautifully over time.",
    "price": 152.63,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1542272604-780c8d52a5ce?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1542272604-780c8d52a5ce?w=800&q=80"
    ],
    "trending": false,
    "stock": 85,
    "rating": 4.3,
    "reviews": 895,
    "tags": [
      "jeans",
      "denim",
      "selvedge",
      "pants"
    ],
    "id": "p108",
    "originalPrice": 277.5,
    "discountPercentage": 45,
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Ultra Merino Wool V-Neck Sweater",
    "description": "A versatile wardrobe essential. Knitted from extra-fine Merino wool for a soft, breathable, and temperature-regulating finish.",
    "price": 85.8,
    "originalPrice": 165,
    "discountPercentage": 48,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80"
    ],
    "stock": 51,
    "rating": 4.1,
    "reviews": 1848,
    "tags": [
      "sweater",
      "wool",
      "winter",
      "knitwear"
    ],
    "id": "p109",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Waterproof Trench Coat",
    "description": "A modern take on the classic trench. Features advanced waterproofing technology while maintaining a breathable and lightweight profile.",
    "price": 412.5,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80"
    ],
    "stock": 7,
    "rating": 4.7,
    "reviews": 141,
    "tags": [
      "coat",
      "trench",
      "waterproof",
      "outerwear"
    ],
    "id": "p110",
    "dealOfTheDay": false,
    "featured": true,
    "trending": true
  },
  {
    "name": "Ultra Athletic Performance Joggers",
    "description": "Designed for movement. These joggers feature four-way stretch, moisture-wicking fabric, and secure zip pockets.",
    "price": 63.18,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80"
    ],
    "stock": 86,
    "rating": 4.2,
    "reviews": 21,
    "tags": [
      "joggers",
      "athletic",
      "pants",
      "workout"
    ],
    "id": "p111",
    "originalPrice": 117,
    "discountPercentage": 46,
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Silk Blend Oxford Shirt",
    "description": "The classic Oxford elevated with a touch of silk for an incredibly smooth drape and a subtle, luxurious sheen.",
    "price": 217.5,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=800&q=80"
    ],
    "stock": 55,
    "rating": 4.1,
    "reviews": 1716,
    "tags": [
      "shirt",
      "oxford",
      "silk",
      "formal"
    ],
    "id": "p112",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Vintage Leather Biker Jacket",
    "description": "Hand-distressed premium full-grain leather. This iconic biker jacket only gets better with age and wear.",
    "price": 415.8,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1520975954732-57dd22299614?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1520975954732-57dd22299614?w=800&q=80"
    ],
    "featured": false,
    "stock": 35,
    "rating": 4.8,
    "reviews": 785,
    "tags": [
      "jacket",
      "leather",
      "biker",
      "outerwear"
    ],
    "id": "p113",
    "originalPrice": 742.5,
    "discountPercentage": 44,
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Ultra Linen Summer Trousers",
    "description": "Lightweight and highly breathable 100% linen trousers. Perfect for staying cool and stylish in warmer climates.",
    "price": 142.5,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80"
    ],
    "stock": 65,
    "rating": 4.7,
    "reviews": 743,
    "tags": [
      "trousers",
      "linen",
      "summer",
      "pants"
    ],
    "id": "p114",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Classic Canvas Sneakers",
    "description": "Timeless design meets modern comfort. Features a vulcanized rubber sole and a cushioned OrthoLite insole.",
    "price": 97.5,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80"
    ],
    "trending": false,
    "stock": 41,
    "rating": 4.2,
    "reviews": 1647,
    "tags": [
      "sneakers",
      "shoes",
      "canvas",
      "footwear"
    ],
    "id": "p115",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Ultra Hand-Poured Soy Wax Candle",
    "description": "Create a calming atmosphere with our signature cedarwood and vanilla scent. 60-hour burn time in a minimalist ceramic jar.",
    "price": 38.19,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80"
    ],
    "trending": false,
    "stock": 16,
    "rating": 4.3,
    "reviews": 750,
    "tags": [
      "candle",
      "decor",
      "scent",
      "home"
    ],
    "id": "p116",
    "originalPrice": 57,
    "discountPercentage": 33,
    "dealOfTheDay": false,
    "featured": true
  },
  {
    "name": "Ultra Ceramic Pour-Over Coffee Maker",
    "description": "Elegant matte black ceramic design for optimal heat retention and precise brewing control. Includes 100 paper filters.",
    "price": 67.5,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80"
    ],
    "featured": false,
    "stock": 74,
    "rating": 4.9,
    "reviews": 1355,
    "tags": [
      "coffee",
      "kitchen",
      "ceramic",
      "brewing"
    ],
    "id": "p117",
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Ultra Egyptian Cotton Bed Sheet Set",
    "description": "Experience hotel luxury at home with our 800-thread-count, 100% long-staple Egyptian cotton sheets. Sateen weave for a silky finish.",
    "price": 283.5,
    "dealOfTheDay": false,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1522771731478-44fb9f7da558?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1522771731478-44fb9f7da558?w=800&q=80"
    ],
    "stock": 39,
    "rating": 4.2,
    "reviews": 1647,
    "tags": [
      "bedding",
      "cotton",
      "sheets",
      "bedroom"
    ],
    "id": "p118",
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Mid-Century Modern Lounge Chair",
    "description": "A timeless accent piece. Features a sculpted solid walnut frame and premium top-grain leather upholstery.",
    "price": 751.8,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1506439063557-b1842b10ab78?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1506439063557-b1842b10ab78?w=800&q=80"
    ],
    "stock": 29,
    "rating": 4.1,
    "reviews": 1476,
    "tags": [
      "furniture",
      "chair",
      "leather",
      "mid-century"
    ],
    "id": "p119",
    "originalPrice": 1342.5,
    "discountPercentage": 44,
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Handwoven Persian Area Rug",
    "description": "Add warmth and character to any room. Expertly hand-knotted from 100% wool featuring intricate traditional motifs. 8'x10'.",
    "price": 1481.25,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1528318269466-6b22c079ad5f?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1528318269466-6b22c079ad5f?w=800&q=80"
    ],
    "stock": 18,
    "rating": 4.5,
    "reviews": 621,
    "tags": [
      "rug",
      "decor",
      "wool",
      "living room"
    ],
    "id": "p120",
    "originalPrice": 1875,
    "discountPercentage": 21,
    "dealOfTheDay": true,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Cast Iron Dutch Oven",
    "description": "The ultimate culinary workhorse. Enameled cast iron delivers superior heat distribution and retention. 5.5 Quart capacity.",
    "price": 442.5,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=800&q=80"
    ],
    "featured": false,
    "stock": 78,
    "rating": 4,
    "reviews": 842,
    "tags": [
      "kitchen",
      "cooking",
      "cast iron",
      "cookware"
    ],
    "id": "p121",
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Ultra Minimalist Stoneware Dinner Set",
    "description": "A 16-piece dinnerware set featuring an organic, hand-glazed finish. Microwave and dishwasher safe.",
    "price": 150.07,
    "originalPrice": 217.5,
    "discountPercentage": 31,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80"
    ],
    "stock": 14,
    "rating": 4.8,
    "reviews": 1107,
    "tags": [
      "dining",
      "plates",
      "stoneware",
      "kitchen"
    ],
    "id": "p122",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Smart Wi-Fi Air Purifier",
    "description": "True HEPA filter captures 99.97% of airborne particles. Control settings and monitor air quality remotely via our mobile app.",
    "price": 277.2,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80"
    ],
    "trending": false,
    "stock": 40,
    "rating": 4.9,
    "reviews": 1912,
    "tags": [
      "appliance",
      "air purifier",
      "smart home",
      "health"
    ],
    "id": "p123",
    "originalPrice": 330,
    "discountPercentage": 16,
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Ultra Brass Table Lamp",
    "description": "A sleek, industrial-inspired design. Features a solid brass base, adjustable arm, and an energy-efficient LED bulb.",
    "price": 172.5,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80"
    ],
    "stock": 8,
    "rating": 4.2,
    "reviews": 751,
    "tags": [
      "lighting",
      "lamp",
      "decor",
      "brass"
    ],
    "id": "p124",
    "dealOfTheDay": false,
    "featured": true,
    "trending": false
  },
  {
    "name": "Ultra Linen Waffle Bath Towel Set",
    "description": "Ultra-absorbent and fast-drying. This set of 4 waffle weave towels is crafted from a premium blend of European linen and cotton.",
    "price": 107.1,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=80"
    ],
    "stock": 38,
    "rating": 4.2,
    "reviews": 1878,
    "tags": [
      "bathroom",
      "towels",
      "linen",
      "home"
    ],
    "id": "p125",
    "originalPrice": 127.5,
    "discountPercentage": 16,
    "dealOfTheDay": false,
    "featured": true,
    "trending": false
  },
  {
    "name": "Ultra Classic Aviator Sunglasses",
    "description": "Polarized lenses with 100% UV protection, lightweight metal frame, and comfortable nose pads. A timeless silhouette.",
    "price": 187.5,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80"
    ],
    "stock": 64,
    "rating": 4.2,
    "reviews": 1409,
    "tags": [
      "sunglasses",
      "eyewear",
      "summer",
      "classic"
    ],
    "id": "p126",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Minimalist Leather Cardholder",
    "description": "Slim profile designed to carry just the essentials. Crafted from full-grain Italian leather with RFID blocking technology.",
    "price": 41.17,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1601646700683-11da483ebec5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1601646700683-11da483ebec5?w=800&q=80"
    ],
    "trending": false,
    "stock": 67,
    "rating": 4.6,
    "reviews": 465,
    "tags": [
      "wallet",
      "leather",
      "cardholder",
      "everyday carry"
    ],
    "id": "p127",
    "originalPrice": 67.5,
    "discountPercentage": 39,
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Ultra Automatic Chronograph Watch",
    "description": "Precision Swiss automatic movement housed in a surgical-grade stainless steel case with a scratch-resistant sapphire crystal.",
    "price": 892.5,
    "originalPrice": 1275,
    "discountPercentage": 30,
    "dealOfTheDay": true,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80"
    ],
    "featured": false,
    "stock": 68,
    "rating": 4.7,
    "reviews": 308,
    "tags": [
      "watch",
      "timepiece",
      "automatic",
      "luxury"
    ],
    "id": "p128",
    "trending": false
  },
  {
    "name": "Ultra Urban Explorer Backpack",
    "description": "Water-resistant, durable canvas with multiple compartments, a 15-inch laptop sleeve, and ergonomic padded straps.",
    "price": 165,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80"
    ],
    "stock": 12,
    "rating": 4.5,
    "reviews": 524,
    "tags": [
      "backpack",
      "bag",
      "travel",
      "canvas"
    ],
    "id": "p129",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Sterling Silver Cuff Bracelet",
    "description": "A minimalist, hand-forged 925 sterling silver cuff. Features a subtly hammered texture that catches the light beautifully.",
    "price": 247.5,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80"
    ],
    "stock": 58,
    "rating": 4.8,
    "reviews": 1745,
    "tags": [
      "jewelry",
      "bracelet",
      "silver",
      "accessories"
    ],
    "id": "p130",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Ultra Performance Running Shoes",
    "description": "Breathable engineered mesh upper, highly responsive foam cushioning, and a durable rubber outsole for superior traction.",
    "price": 210,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
    ],
    "trending": false,
    "stock": 83,
    "rating": 4.1,
    "reviews": 1993,
    "tags": [
      "shoes",
      "running",
      "athletic",
      "footwear"
    ],
    "id": "p131",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Ultra Adjustable Dumbbell Set",
    "description": "Space-saving design allows you to adjust weights from 5 to 52.5 lbs with a simple turn of a dial. Perfect for home workouts.",
    "price": 429.27,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1586401700818-1c4b7ec882ee?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1586401700818-1c4b7ec882ee?w=800&q=80"
    ],
    "featured": false,
    "stock": 49,
    "rating": 4.1,
    "reviews": 171,
    "tags": [
      "fitness",
      "weights",
      "workout",
      "home gym"
    ],
    "id": "p132",
    "originalPrice": 523.5,
    "discountPercentage": 18,
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Ultra Non-Slip Yoga Mat",
    "description": "Eco-friendly, 6mm thick premium yoga mat providing excellent cushioning and a textured surface for unparalleled grip.",
    "price": 102,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80"
    ],
    "stock": 96,
    "rating": 4.5,
    "reviews": 454,
    "tags": [
      "yoga",
      "fitness",
      "mat",
      "exercise"
    ],
    "id": "p133",
    "dealOfTheDay": false,
    "featured": true,
    "trending": true
  },
  {
    "name": "Ultra Carbon Fiber Tennis Racquet",
    "description": "Professional-grade racquet offering the perfect balance of power and control. Lightweight carbon fiber construction.",
    "price": 315,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&q=80"
    ],
    "stock": 65,
    "rating": 4.7,
    "reviews": 1544,
    "tags": [
      "tennis",
      "racquet",
      "sports equipment"
    ],
    "id": "p134",
    "dealOfTheDay": false,
    "featured": true,
    "trending": true
  },
  {
    "name": "Ultra Smart Fitness Watch",
    "description": "Track your workouts, monitor heart rate, analyze sleep patterns, and receive notifications with this advanced fitness tracker.",
    "price": 299.99,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80"
    ],
    "stock": 19,
    "rating": 4.9,
    "reviews": 376,
    "tags": [
      "watch",
      "fitness",
      "smartwatch",
      "tracker"
    ],
    "id": "p135",
    "dealOfTheDay": false,
    "featured": true,
    "trending": false
  },
  {
    "name": "Essential MacBook Pro 16-inch (M3 Max)",
    "description": "The ultimate pro laptop. Featuring the M3 Max chip for extreme workflows, a stunning Liquid Retina XDR display, and up to 22 hours of battery life.",
    "price": 2799.2,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80"
    ],
    "featured": false,
    "trending": false,
    "stock": 1,
    "rating": 4.3,
    "reviews": 594,
    "tags": [
      "laptop",
      "apple",
      "pro",
      "m3"
    ],
    "id": "p136",
    "dealOfTheDay": false
  },
  {
    "name": "Essential Sony WH-1000XM5 Wireless Headphones",
    "description": "Industry-leading noise cancellation, exceptionally clear calls, and up to 30 hours of battery life. Experience premium sound quality in unparalleled comfort.",
    "price": 278.4,
    "dealOfTheDay": false,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80"
    ],
    "featured": true,
    "stock": 71,
    "rating": 4.5,
    "reviews": 940,
    "tags": [
      "headphones",
      "audio",
      "sony",
      "wireless",
      "noise-cancelling"
    ],
    "id": "p137",
    "trending": false
  },
  {
    "name": "Essential Samsung Odyssey G9 49\" Curved Monitor",
    "description": "Immersive 49-inch curved display with 240Hz refresh rate and 1ms response time. Unrivaled gaming and productivity experience.",
    "price": 1039.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80"
    ],
    "stock": 24,
    "rating": 4.7,
    "reviews": 172,
    "tags": [
      "monitor",
      "gaming",
      "curved",
      "samsung"
    ],
    "id": "p138",
    "dealOfTheDay": false,
    "featured": true,
    "trending": false
  },
  {
    "name": "Essential Apple iPad Pro 12.9-inch (M2)",
    "description": "The ultimate iPad experience with the astonishing performance of the M2 chip, superfast wireless connectivity, and next-generation Apple Pencil experience.",
    "price": 720.94,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80"
    ],
    "trending": true,
    "stock": 63,
    "rating": 4.2,
    "reviews": 126,
    "tags": [
      "tablet",
      "apple",
      "ipad",
      "m2"
    ],
    "id": "p139",
    "originalPrice": 879.2,
    "discountPercentage": 18,
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Essential Logitech MX Master 3S Wireless Mouse",
    "description": "Feel every moment of your workflow with even more precision, tactility, and performance, thanks to Quiet Clicks and an 8,000 DPI track-on-glass sensor.",
    "price": 79.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80"
    ],
    "stock": 2,
    "rating": 4.3,
    "reviews": 452,
    "tags": [
      "mouse",
      "wireless",
      "logitech",
      "productivity"
    ],
    "id": "p140",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Essential Keychron Q1 Pro Wireless Custom Keyboard",
    "description": "A full metal QMK/VIA wireless custom mechanical keyboard. Experience a premium typing feel with a double-gasket design.",
    "price": 141.69,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80"
    ],
    "stock": 65,
    "rating": 4.4,
    "reviews": 1350,
    "tags": [
      "keyboard",
      "mechanical",
      "wireless",
      "custom"
    ],
    "id": "p141",
    "originalPrice": 159.2,
    "discountPercentage": 11,
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Essential DJI Mini 4 Pro Drone",
    "description": "Mini 4 Pro is DJI's most advanced mini-camera drone to date. It integrates powerful imaging capabilities, omnidirectional obstacle sensing, and ActiveTrack 360°.",
    "price": 607.2,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80"
    ],
    "featured": false,
    "stock": 61,
    "rating": 4.1,
    "reviews": 246,
    "tags": [
      "drone",
      "camera",
      "dji",
      "photography"
    ],
    "id": "p142",
    "dealOfTheDay": false,
    "trending": true
  },
  {
    "name": "Essential LG C3 Series 65-Inch OLED TV",
    "description": "Experience the brilliance of LG OLED. The C3 features the a9 AI Processor Gen6 for superior picture and sound quality, with an ultra-slim design.",
    "price": 1357.59,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80"
    ],
    "stock": 99,
    "rating": 4.2,
    "reviews": 1626,
    "tags": [
      "tv",
      "oled",
      "lg",
      "4k"
    ],
    "id": "p143",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Essential GoPro HERO12 Black",
    "description": "Incredible image quality, even better HyperSmooth video stabilization and a huge boost in battery life come together in the latest and greatest GoPro.",
    "price": 319.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1500634245200-e5245c7574ef?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1500634245200-e5245c7574ef?w=800&q=80"
    ],
    "stock": 46,
    "rating": 4.8,
    "reviews": 1581,
    "tags": [
      "camera",
      "action",
      "gopro",
      "video"
    ],
    "id": "p144",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Essential Nintendo Switch OLED Model",
    "description": "Play at home on the TV or on-the-go with a vibrant 7-inch OLED screen with the Nintendo Switch system - OLED Model.",
    "price": 279.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1578287019808-16447c1a8bd3?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1578287019808-16447c1a8bd3?w=800&q=80"
    ],
    "trending": true,
    "stock": 77,
    "rating": 4.8,
    "reviews": 937,
    "tags": [
      "gaming",
      "console",
      "nintendo"
    ],
    "id": "p145",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Essential Canon EOS R5 Mirrorless Camera",
    "description": "A professional-grade mirrorless camera featuring 45 Megapixel resolution, 8K video recording, and exceptional in-body image stabilization.",
    "price": 3119.2,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80"
    ],
    "stock": 57,
    "rating": 4.2,
    "reviews": 109,
    "tags": [
      "camera",
      "photography",
      "canon",
      "mirrorless"
    ],
    "id": "p146",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Essential Amazon Echo Studio",
    "description": "High-fidelity smart speaker with 3D audio and Alexa. Adapts to any room and delivers immersive, studio-quality sound.",
    "price": 91.19,
    "originalPrice": 159.99,
    "discountPercentage": 43,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&q=80"
    ],
    "stock": 75,
    "rating": 4.9,
    "reviews": 687,
    "tags": [
      "speaker",
      "smart home",
      "audio",
      "amazon"
    ],
    "id": "p147",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Essential Samsung Galaxy S24 Ultra",
    "description": "The ultimate smartphone experience. Featuring the new Galaxy AI, an epic 200MP camera, and the built-in S Pen.",
    "price": 1039.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80"
    ],
    "featured": true,
    "stock": 11,
    "rating": 4,
    "reviews": 102,
    "tags": [
      "smartphone",
      "samsung",
      "galaxy",
      "android"
    ],
    "id": "p148",
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Essential Bose QuietComfort Ultra Earbuds",
    "description": "Breakthrough spatial audio for immersive listening that makes your music feel more real than ever before.",
    "price": 203.32,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80"
    ],
    "stock": 2,
    "rating": 4.4,
    "reviews": 315,
    "tags": [
      "earbuds",
      "audio",
      "bose",
      "wireless"
    ],
    "id": "p149",
    "originalPrice": 239.2,
    "discountPercentage": 15,
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Essential Oculus Quest 3 Advanced VR Headset",
    "description": "Dive into mixed reality with the most powerful Quest yet. Featuring breakthrough high-resolution color passthrough.",
    "price": 347.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80"
    ],
    "trending": true,
    "stock": 23,
    "rating": 4.5,
    "reviews": 1542,
    "tags": [
      "vr",
      "gaming",
      "meta",
      "quest"
    ],
    "id": "p150",
    "originalPrice": 399.99,
    "discountPercentage": 13,
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Essential Premium Cashmere Overcoat",
    "description": "Crafted from 100% pure Mongolian cashmere, this tailored overcoat offers unparalleled warmth and a sleek, modern silhouette.",
    "price": 476,
    "dealOfTheDay": false,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80"
    ],
    "featured": false,
    "stock": 88,
    "rating": 4.5,
    "reviews": 77,
    "tags": [
      "coat",
      "winter",
      "luxury",
      "cashmere"
    ],
    "id": "p151",
    "trending": false
  },
  {
    "name": "Essential Organic Cotton Heavyweight Tee",
    "description": "A meticulously crafted t-shirt using 100% organic cotton. Features a relaxed fit and a durable, heavyweight feel.",
    "price": 36,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80"
    ],
    "stock": 32,
    "rating": 4.8,
    "reviews": 442,
    "tags": [
      "t-shirt",
      "cotton",
      "basics",
      "organic"
    ],
    "id": "p152",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Essential Selvedge Denim Straight Fit Jeans",
    "description": "Premium Japanese selvedge denim woven on vintage shuttle looms. Designed to fade beautifully over time.",
    "price": 148,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1542272604-780c8d52a5ce?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1542272604-780c8d52a5ce?w=800&q=80"
    ],
    "trending": false,
    "stock": 25,
    "rating": 4.3,
    "reviews": 222,
    "tags": [
      "jeans",
      "denim",
      "selvedge",
      "pants"
    ],
    "id": "p153",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Essential Merino Wool V-Neck Sweater",
    "description": "A versatile wardrobe essential. Knitted from extra-fine Merino wool for a soft, breathable, and temperature-regulating finish.",
    "price": 88,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80"
    ],
    "stock": 63,
    "rating": 5,
    "reviews": 230,
    "tags": [
      "sweater",
      "wool",
      "winter",
      "knitwear"
    ],
    "id": "p154",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Essential Waterproof Trench Coat",
    "description": "A modern take on the classic trench. Features advanced waterproofing technology while maintaining a breathable and lightweight profile.",
    "price": 220,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80"
    ],
    "stock": 60,
    "rating": 4.5,
    "reviews": 1935,
    "tags": [
      "coat",
      "trench",
      "waterproof",
      "outerwear"
    ],
    "id": "p155",
    "dealOfTheDay": false,
    "featured": true,
    "trending": true
  },
  {
    "name": "Essential Athletic Performance Joggers",
    "description": "Designed for movement. These joggers feature four-way stretch, moisture-wicking fabric, and secure zip pockets.",
    "price": 62.4,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80"
    ],
    "stock": 96,
    "rating": 4.7,
    "reviews": 309,
    "tags": [
      "joggers",
      "athletic",
      "pants",
      "workout"
    ],
    "id": "p156",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Essential Silk Blend Oxford Shirt",
    "description": "The classic Oxford elevated with a touch of silk for an incredibly smooth drape and a subtle, luxurious sheen.",
    "price": 116,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=800&q=80"
    ],
    "stock": 4,
    "rating": 4.8,
    "reviews": 1100,
    "tags": [
      "shirt",
      "oxford",
      "silk",
      "formal"
    ],
    "id": "p157",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Essential Vintage Leather Biker Jacket",
    "description": "Hand-distressed premium full-grain leather. This iconic biker jacket only gets better with age and wear.",
    "price": 396,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1520975954732-57dd22299614?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1520975954732-57dd22299614?w=800&q=80"
    ],
    "featured": false,
    "stock": 67,
    "rating": 4.9,
    "reviews": 1273,
    "tags": [
      "jacket",
      "leather",
      "biker",
      "outerwear"
    ],
    "id": "p158",
    "dealOfTheDay": false,
    "trending": true
  },
  {
    "name": "Essential Linen Summer Trousers",
    "description": "Lightweight and highly breathable 100% linen trousers. Perfect for staying cool and stylish in warmer climates.",
    "price": 41.04,
    "originalPrice": 76,
    "discountPercentage": 46,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80"
    ],
    "stock": 93,
    "rating": 4.2,
    "reviews": 47,
    "tags": [
      "trousers",
      "linen",
      "summer",
      "pants"
    ],
    "id": "p159",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Essential Classic Canvas Sneakers",
    "description": "Timeless design meets modern comfort. Features a vulcanized rubber sole and a cushioned OrthoLite insole.",
    "price": 32.24,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80"
    ],
    "trending": false,
    "stock": 63,
    "rating": 4.2,
    "reviews": 792,
    "tags": [
      "sneakers",
      "shoes",
      "canvas",
      "footwear"
    ],
    "id": "p160",
    "originalPrice": 52,
    "discountPercentage": 38,
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Essential Hand-Poured Soy Wax Candle",
    "description": "Create a calming atmosphere with our signature cedarwood and vanilla scent. 60-hour burn time in a minimalist ceramic jar.",
    "price": 30.4,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80"
    ],
    "trending": false,
    "stock": 81,
    "rating": 4.8,
    "reviews": 635,
    "tags": [
      "candle",
      "decor",
      "scent",
      "home"
    ],
    "id": "p161",
    "dealOfTheDay": false,
    "featured": true
  },
  {
    "name": "Essential Ceramic Pour-Over Coffee Maker",
    "description": "Elegant matte black ceramic design for optimal heat retention and precise brewing control. Includes 100 paper filters.",
    "price": 36,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80"
    ],
    "featured": false,
    "stock": 67,
    "rating": 4.1,
    "reviews": 1221,
    "tags": [
      "coffee",
      "kitchen",
      "ceramic",
      "brewing"
    ],
    "id": "p162",
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Essential Egyptian Cotton Bed Sheet Set",
    "description": "Experience hotel luxury at home with our 800-thread-count, 100% long-staple Egyptian cotton sheets. Sateen weave for a silky finish.",
    "price": 151.2,
    "dealOfTheDay": false,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1522771731478-44fb9f7da558?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1522771731478-44fb9f7da558?w=800&q=80"
    ],
    "stock": 2,
    "rating": 4.5,
    "reviews": 574,
    "tags": [
      "bedding",
      "cotton",
      "sheets",
      "bedroom"
    ],
    "id": "p163",
    "featured": false,
    "trending": false
  },
  {
    "name": "Essential Mid-Century Modern Lounge Chair",
    "description": "A timeless accent piece. Features a sculpted solid walnut frame and premium top-grain leather upholstery.",
    "price": 716,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1506439063557-b1842b10ab78?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1506439063557-b1842b10ab78?w=800&q=80"
    ],
    "stock": 74,
    "rating": 4,
    "reviews": 1643,
    "tags": [
      "furniture",
      "chair",
      "leather",
      "mid-century"
    ],
    "id": "p164",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Essential Handwoven Persian Area Rug",
    "description": "Add warmth and character to any room. Expertly hand-knotted from 100% wool featuring intricate traditional motifs. 8'x10'.",
    "price": 690,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1528318269466-6b22c079ad5f?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1528318269466-6b22c079ad5f?w=800&q=80"
    ],
    "stock": 55,
    "rating": 4.1,
    "reviews": 229,
    "tags": [
      "rug",
      "decor",
      "wool",
      "living room"
    ],
    "id": "p165",
    "originalPrice": 1000,
    "discountPercentage": 31,
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Essential Cast Iron Dutch Oven",
    "description": "The ultimate culinary workhorse. Enameled cast iron delivers superior heat distribution and retention. 5.5 Quart capacity.",
    "price": 191.16,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=800&q=80"
    ],
    "featured": false,
    "stock": 52,
    "rating": 4.9,
    "reviews": 435,
    "tags": [
      "kitchen",
      "cooking",
      "cast iron",
      "cookware"
    ],
    "id": "p166",
    "originalPrice": 236,
    "discountPercentage": 19,
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Essential Minimalist Stoneware Dinner Set",
    "description": "A 16-piece dinnerware set featuring an organic, hand-glazed finish. Microwave and dishwasher safe.",
    "price": 116,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80"
    ],
    "stock": 27,
    "rating": 4.9,
    "reviews": 1023,
    "tags": [
      "dining",
      "plates",
      "stoneware",
      "kitchen"
    ],
    "id": "p167",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Essential Smart Wi-Fi Air Purifier",
    "description": "True HEPA filter captures 99.97% of airborne particles. Control settings and monitor air quality remotely via our mobile app.",
    "price": 158.4,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80"
    ],
    "trending": false,
    "stock": 14,
    "rating": 4.1,
    "reviews": 857,
    "tags": [
      "appliance",
      "air purifier",
      "smart home",
      "health"
    ],
    "id": "p168",
    "originalPrice": 176,
    "discountPercentage": 10,
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Essential Brass Table Lamp",
    "description": "A sleek, industrial-inspired design. Features a solid brass base, adjustable arm, and an energy-efficient LED bulb.",
    "price": 92,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80"
    ],
    "stock": 51,
    "rating": 4.4,
    "reviews": 1034,
    "tags": [
      "lighting",
      "lamp",
      "decor",
      "brass"
    ],
    "id": "p169",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Essential Linen Waffle Bath Towel Set",
    "description": "Ultra-absorbent and fast-drying. This set of 4 waffle weave towels is crafted from a premium blend of European linen and cotton.",
    "price": 68,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=80"
    ],
    "stock": 54,
    "rating": 4.8,
    "reviews": 1024,
    "tags": [
      "bathroom",
      "towels",
      "linen",
      "home"
    ],
    "id": "p170",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Essential Classic Aviator Sunglasses",
    "description": "Polarized lenses with 100% UV protection, lightweight metal frame, and comfortable nose pads. A timeless silhouette.",
    "price": 100,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80"
    ],
    "stock": 71,
    "rating": 5,
    "reviews": 195,
    "tags": [
      "sunglasses",
      "eyewear",
      "summer",
      "classic"
    ],
    "id": "p171",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Essential Minimalist Leather Cardholder",
    "description": "Slim profile designed to carry just the essentials. Crafted from full-grain Italian leather with RFID blocking technology.",
    "price": 36,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1601646700683-11da483ebec5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1601646700683-11da483ebec5?w=800&q=80"
    ],
    "trending": true,
    "stock": 85,
    "rating": 4,
    "reviews": 1599,
    "tags": [
      "wallet",
      "leather",
      "cardholder",
      "everyday carry"
    ],
    "id": "p172",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Essential Automatic Chronograph Watch",
    "description": "Precision Swiss automatic movement housed in a surgical-grade stainless steel case with a scratch-resistant sapphire crystal.",
    "price": 680,
    "dealOfTheDay": false,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80"
    ],
    "featured": false,
    "stock": 6,
    "rating": 4.9,
    "reviews": 465,
    "tags": [
      "watch",
      "timepiece",
      "automatic",
      "luxury"
    ],
    "id": "p173",
    "trending": false
  },
  {
    "name": "Essential Urban Explorer Backpack",
    "description": "Water-resistant, durable canvas with multiple compartments, a 15-inch laptop sleeve, and ergonomic padded straps.",
    "price": 88,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80"
    ],
    "stock": 43,
    "rating": 4.8,
    "reviews": 522,
    "tags": [
      "backpack",
      "bag",
      "travel",
      "canvas"
    ],
    "id": "p174",
    "dealOfTheDay": false,
    "featured": true,
    "trending": false
  },
  {
    "name": "Essential Sterling Silver Cuff Bracelet",
    "description": "A minimalist, hand-forged 925 sterling silver cuff. Features a subtly hammered texture that catches the light beautifully.",
    "price": 132,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80"
    ],
    "stock": 14,
    "rating": 4.2,
    "reviews": 1496,
    "tags": [
      "jewelry",
      "bracelet",
      "silver",
      "accessories"
    ],
    "id": "p175",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Essential Performance Running Shoes",
    "description": "Breathable engineered mesh upper, highly responsive foam cushioning, and a durable rubber outsole for superior traction.",
    "price": 64.96,
    "originalPrice": 112,
    "discountPercentage": 42,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
    ],
    "trending": false,
    "stock": 3,
    "rating": 4.4,
    "reviews": 758,
    "tags": [
      "shoes",
      "running",
      "athletic",
      "footwear"
    ],
    "id": "p176",
    "dealOfTheDay": true,
    "featured": false
  },
  {
    "name": "Essential Adjustable Dumbbell Set",
    "description": "Space-saving design allows you to adjust weights from 5 to 52.5 lbs with a simple turn of a dial. Perfect for home workouts.",
    "price": 279.2,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1586401700818-1c4b7ec882ee?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1586401700818-1c4b7ec882ee?w=800&q=80"
    ],
    "featured": false,
    "stock": 83,
    "rating": 4.2,
    "reviews": 958,
    "tags": [
      "fitness",
      "weights",
      "workout",
      "home gym"
    ],
    "id": "p177",
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Essential Non-Slip Yoga Mat",
    "description": "Eco-friendly, 6mm thick premium yoga mat providing excellent cushioning and a textured surface for unparalleled grip.",
    "price": 54.4,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80"
    ],
    "stock": 62,
    "rating": 4.6,
    "reviews": 1213,
    "tags": [
      "yoga",
      "fitness",
      "mat",
      "exercise"
    ],
    "id": "p178",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Essential Carbon Fiber Tennis Racquet",
    "description": "Professional-grade racquet offering the perfect balance of power and control. Lightweight carbon fiber construction.",
    "price": 168,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&q=80"
    ],
    "stock": 1,
    "rating": 4.2,
    "reviews": 1382,
    "tags": [
      "tennis",
      "racquet",
      "sports equipment"
    ],
    "id": "p179",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Essential Smart Fitness Watch",
    "description": "Track your workouts, monitor heart rate, analyze sleep patterns, and receive notifications with this advanced fitness tracker.",
    "price": 159.99,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80"
    ],
    "stock": 28,
    "rating": 4.1,
    "reviews": 112,
    "tags": [
      "watch",
      "fitness",
      "smartwatch",
      "tracker"
    ],
    "id": "p180",
    "dealOfTheDay": false,
    "featured": true,
    "trending": false
  },
  {
    "name": "Signature MacBook Pro 16-inch (M3 Max)",
    "description": "The ultimate pro laptop. Featuring the M3 Max chip for extreme workflows, a stunning Liquid Retina XDR display, and up to 22 hours of battery life.",
    "price": 4548.7,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80"
    ],
    "featured": true,
    "trending": true,
    "stock": 52,
    "rating": 4.4,
    "reviews": 158,
    "tags": [
      "laptop",
      "apple",
      "pro",
      "m3"
    ],
    "id": "p181",
    "dealOfTheDay": false
  },
  {
    "name": "Signature Sony WH-1000XM5 Wireless Headphones",
    "description": "Industry-leading noise cancellation, exceptionally clear calls, and up to 30 hours of battery life. Experience premium sound quality in unparalleled comfort.",
    "price": 452.4,
    "dealOfTheDay": false,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80"
    ],
    "featured": false,
    "stock": 73,
    "rating": 4.8,
    "reviews": 975,
    "tags": [
      "headphones",
      "audio",
      "sony",
      "wireless",
      "noise-cancelling"
    ],
    "id": "p182",
    "trending": false
  },
  {
    "name": "Signature Samsung Odyssey G9 49\" Curved Monitor",
    "description": "Immersive 49-inch curved display with 240Hz refresh rate and 1ms response time. Unrivaled gaming and productivity experience.",
    "price": 1166.09,
    "originalPrice": 1689.99,
    "discountPercentage": 31,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80"
    ],
    "stock": 90,
    "rating": 4,
    "reviews": 1234,
    "tags": [
      "monitor",
      "gaming",
      "curved",
      "samsung"
    ],
    "id": "p183",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Apple iPad Pro 12.9-inch (M2)",
    "description": "The ultimate iPad experience with the astonishing performance of the M2 chip, superfast wireless connectivity, and next-generation Apple Pencil experience.",
    "price": 1428.7,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80"
    ],
    "trending": false,
    "stock": 24,
    "rating": 4.9,
    "reviews": 38,
    "tags": [
      "tablet",
      "apple",
      "ipad",
      "m2"
    ],
    "id": "p184",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Signature Logitech MX Master 3S Wireless Mouse",
    "description": "Feel every moment of your workflow with even more precision, tactility, and performance, thanks to Quiet Clicks and an 8,000 DPI track-on-glass sensor.",
    "price": 129.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80"
    ],
    "stock": 9,
    "rating": 4.7,
    "reviews": 621,
    "tags": [
      "mouse",
      "wireless",
      "logitech",
      "productivity"
    ],
    "id": "p185",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Keychron Q1 Pro Wireless Custom Keyboard",
    "description": "A full metal QMK/VIA wireless custom mechanical keyboard. Experience a premium typing feel with a double-gasket design.",
    "price": 209.55,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80"
    ],
    "stock": 83,
    "rating": 4.4,
    "reviews": 1312,
    "tags": [
      "keyboard",
      "mechanical",
      "wireless",
      "custom"
    ],
    "id": "p186",
    "originalPrice": 258.7,
    "discountPercentage": 19,
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature DJI Mini 4 Pro Drone",
    "description": "Mini 4 Pro is DJI's most advanced mini-camera drone to date. It integrates powerful imaging capabilities, omnidirectional obstacle sensing, and ActiveTrack 360°.",
    "price": 986.7,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80"
    ],
    "featured": true,
    "stock": 73,
    "rating": 4.6,
    "reviews": 1609,
    "tags": [
      "drone",
      "camera",
      "dji",
      "photography"
    ],
    "id": "p187",
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Signature LG C3 Series 65-Inch OLED TV",
    "description": "Experience the brilliance of LG OLED. The C3 features the a9 AI Processor Gen6 for superior picture and sound quality, with an ultra-slim design.",
    "price": 2206.09,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80"
    ],
    "stock": 46,
    "rating": 4.1,
    "reviews": 717,
    "tags": [
      "tv",
      "oled",
      "lg",
      "4k"
    ],
    "id": "p188",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature GoPro HERO12 Black",
    "description": "Incredible image quality, even better HyperSmooth video stabilization and a huge boost in battery life come together in the latest and greatest GoPro.",
    "price": 519.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1500634245200-e5245c7574ef?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1500634245200-e5245c7574ef?w=800&q=80"
    ],
    "stock": 84,
    "rating": 4.2,
    "reviews": 729,
    "tags": [
      "camera",
      "action",
      "gopro",
      "video"
    ],
    "id": "p189",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Nintendo Switch OLED Model",
    "description": "Play at home on the TV or on-the-go with a vibrant 7-inch OLED screen with the Nintendo Switch system - OLED Model.",
    "price": 454.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1578287019808-16447c1a8bd3?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1578287019808-16447c1a8bd3?w=800&q=80"
    ],
    "trending": true,
    "stock": 46,
    "rating": 4,
    "reviews": 1777,
    "tags": [
      "gaming",
      "console",
      "nintendo"
    ],
    "id": "p190",
    "dealOfTheDay": false,
    "featured": true
  },
  {
    "name": "Signature Canon EOS R5 Mirrorless Camera",
    "description": "A professional-grade mirrorless camera featuring 45 Megapixel resolution, 8K video recording, and exceptional in-body image stabilization.",
    "price": 5068.7,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80"
    ],
    "stock": 41,
    "rating": 4.5,
    "reviews": 1508,
    "tags": [
      "camera",
      "photography",
      "canon",
      "mirrorless"
    ],
    "id": "p191",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Signature Amazon Echo Studio",
    "description": "High-fidelity smart speaker with 3D audio and Alexa. Adapts to any room and delivers immersive, studio-quality sound.",
    "price": 259.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&q=80"
    ],
    "stock": 41,
    "rating": 4.8,
    "reviews": 1800,
    "tags": [
      "speaker",
      "smart home",
      "audio",
      "amazon"
    ],
    "id": "p192",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Samsung Galaxy S24 Ultra",
    "description": "The ultimate smartphone experience. Featuring the new Galaxy AI, an epic 200MP camera, and the built-in S Pen.",
    "price": 1689.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80"
    ],
    "featured": false,
    "stock": 23,
    "rating": 4.6,
    "reviews": 1057,
    "tags": [
      "smartphone",
      "samsung",
      "galaxy",
      "android"
    ],
    "id": "p193",
    "dealOfTheDay": false,
    "trending": true
  },
  {
    "name": "Signature Bose QuietComfort Ultra Earbuds",
    "description": "Breakthrough spatial audio for immersive listening that makes your music feel more real than ever before.",
    "price": 388.7,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80"
    ],
    "stock": 6,
    "rating": 4,
    "reviews": 764,
    "tags": [
      "earbuds",
      "audio",
      "bose",
      "wireless"
    ],
    "id": "p194",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Oculus Quest 3 Advanced VR Headset",
    "description": "Dive into mixed reality with the most powerful Quest yet. Featuring breakthrough high-resolution color passthrough.",
    "price": 649.99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80"
    ],
    "trending": true,
    "stock": 43,
    "rating": 4.4,
    "reviews": 43,
    "tags": [
      "vr",
      "gaming",
      "meta",
      "quest"
    ],
    "id": "p195",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Signature Premium Cashmere Overcoat",
    "description": "Crafted from 100% pure Mongolian cashmere, this tailored overcoat offers unparalleled warmth and a sleek, modern silhouette.",
    "price": 773.5,
    "dealOfTheDay": false,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80"
    ],
    "featured": false,
    "stock": 84,
    "rating": 4.8,
    "reviews": 1862,
    "tags": [
      "coat",
      "winter",
      "luxury",
      "cashmere"
    ],
    "id": "p196",
    "trending": false
  },
  {
    "name": "Signature Organic Cotton Heavyweight Tee",
    "description": "A meticulously crafted t-shirt using 100% organic cotton. Features a relaxed fit and a durable, heavyweight feel.",
    "price": 58.5,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80"
    ],
    "stock": 90,
    "rating": 4.9,
    "reviews": 1848,
    "tags": [
      "t-shirt",
      "cotton",
      "basics",
      "organic"
    ],
    "id": "p197",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Selvedge Denim Straight Fit Jeans",
    "description": "Premium Japanese selvedge denim woven on vintage shuttle looms. Designed to fade beautifully over time.",
    "price": 240.5,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1542272604-780c8d52a5ce?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1542272604-780c8d52a5ce?w=800&q=80"
    ],
    "trending": false,
    "stock": 1,
    "rating": 4.3,
    "reviews": 1978,
    "tags": [
      "jeans",
      "denim",
      "selvedge",
      "pants"
    ],
    "id": "p198",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Signature Merino Wool V-Neck Sweater",
    "description": "A versatile wardrobe essential. Knitted from extra-fine Merino wool for a soft, breathable, and temperature-regulating finish.",
    "price": 75.79,
    "originalPrice": 143,
    "discountPercentage": 47,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80"
    ],
    "stock": 7,
    "rating": 4.7,
    "reviews": 81,
    "tags": [
      "sweater",
      "wool",
      "winter",
      "knitwear"
    ],
    "id": "p199",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Signature Waterproof Trench Coat",
    "description": "A modern take on the classic trench. Features advanced waterproofing technology while maintaining a breathable and lightweight profile.",
    "price": 357.5,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80"
    ],
    "stock": 59,
    "rating": 4.6,
    "reviews": 784,
    "tags": [
      "coat",
      "trench",
      "waterproof",
      "outerwear"
    ],
    "id": "p200",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Athletic Performance Joggers",
    "description": "Designed for movement. These joggers feature four-way stretch, moisture-wicking fabric, and secure zip pockets.",
    "price": 101.4,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80"
    ],
    "stock": 18,
    "rating": 4.1,
    "reviews": 814,
    "tags": [
      "joggers",
      "athletic",
      "pants",
      "workout"
    ],
    "id": "p201",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Silk Blend Oxford Shirt",
    "description": "The classic Oxford elevated with a touch of silk for an incredibly smooth drape and a subtle, luxurious sheen.",
    "price": 188.5,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=800&q=80"
    ],
    "stock": 71,
    "rating": 4.9,
    "reviews": 1577,
    "tags": [
      "shirt",
      "oxford",
      "silk",
      "formal"
    ],
    "id": "p202",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Vintage Leather Biker Jacket",
    "description": "Hand-distressed premium full-grain leather. This iconic biker jacket only gets better with age and wear.",
    "price": 643.5,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1520975954732-57dd22299614?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1520975954732-57dd22299614?w=800&q=80"
    ],
    "featured": false,
    "stock": 5,
    "rating": 4.2,
    "reviews": 9,
    "tags": [
      "jacket",
      "leather",
      "biker",
      "outerwear"
    ],
    "id": "p203",
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Signature Linen Summer Trousers",
    "description": "Lightweight and highly breathable 100% linen trousers. Perfect for staying cool and stylish in warmer climates.",
    "price": 123.5,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80"
    ],
    "stock": 50,
    "rating": 4.6,
    "reviews": 1694,
    "tags": [
      "trousers",
      "linen",
      "summer",
      "pants"
    ],
    "id": "p204",
    "dealOfTheDay": false,
    "featured": true,
    "trending": false
  },
  {
    "name": "Signature Classic Canvas Sneakers",
    "description": "Timeless design meets modern comfort. Features a vulcanized rubber sole and a cushioned OrthoLite insole.",
    "price": 84.5,
    "category": "clothing",
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80"
    ],
    "trending": true,
    "stock": 5,
    "rating": 4.4,
    "reviews": 1435,
    "tags": [
      "sneakers",
      "shoes",
      "canvas",
      "footwear"
    ],
    "id": "p205",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Signature Hand-Poured Soy Wax Candle",
    "description": "Create a calming atmosphere with our signature cedarwood and vanilla scent. 60-hour burn time in a minimalist ceramic jar.",
    "price": 49.4,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80"
    ],
    "trending": false,
    "stock": 97,
    "rating": 4.9,
    "reviews": 325,
    "tags": [
      "candle",
      "decor",
      "scent",
      "home"
    ],
    "id": "p206",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Signature Ceramic Pour-Over Coffee Maker",
    "description": "Elegant matte black ceramic design for optimal heat retention and precise brewing control. Includes 100 paper filters.",
    "price": 58.5,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80"
    ],
    "featured": false,
    "stock": 87,
    "rating": 4.5,
    "reviews": 536,
    "tags": [
      "coffee",
      "kitchen",
      "ceramic",
      "brewing"
    ],
    "id": "p207",
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Signature Egyptian Cotton Bed Sheet Set",
    "description": "Experience hotel luxury at home with our 800-thread-count, 100% long-staple Egyptian cotton sheets. Sateen weave for a silky finish.",
    "price": 245.7,
    "dealOfTheDay": false,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1522771731478-44fb9f7da558?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1522771731478-44fb9f7da558?w=800&q=80"
    ],
    "stock": 53,
    "rating": 4.8,
    "reviews": 1811,
    "tags": [
      "bedding",
      "cotton",
      "sheets",
      "bedroom"
    ],
    "id": "p208",
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Mid-Century Modern Lounge Chair",
    "description": "A timeless accent piece. Features a sculpted solid walnut frame and premium top-grain leather upholstery.",
    "price": 1163.5,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1506439063557-b1842b10ab78?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1506439063557-b1842b10ab78?w=800&q=80"
    ],
    "stock": 51,
    "rating": 4.7,
    "reviews": 661,
    "tags": [
      "furniture",
      "chair",
      "leather",
      "mid-century"
    ],
    "id": "p209",
    "dealOfTheDay": false,
    "featured": true,
    "trending": false
  },
  {
    "name": "Signature Handwoven Persian Area Rug",
    "description": "Add warmth and character to any room. Expertly hand-knotted from 100% wool featuring intricate traditional motifs. 8'x10'.",
    "price": 1625,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1528318269466-6b22c079ad5f?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1528318269466-6b22c079ad5f?w=800&q=80"
    ],
    "stock": 71,
    "rating": 4.6,
    "reviews": 11,
    "tags": [
      "rug",
      "decor",
      "wool",
      "living room"
    ],
    "id": "p210",
    "dealOfTheDay": false,
    "featured": true,
    "trending": false
  },
  {
    "name": "Signature Cast Iron Dutch Oven",
    "description": "The ultimate culinary workhorse. Enameled cast iron delivers superior heat distribution and retention. 5.5 Quart capacity.",
    "price": 383.5,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=800&q=80"
    ],
    "featured": false,
    "stock": 97,
    "rating": 4.8,
    "reviews": 500,
    "tags": [
      "kitchen",
      "cooking",
      "cast iron",
      "cookware"
    ],
    "id": "p211",
    "dealOfTheDay": false,
    "trending": false
  },
  {
    "name": "Signature Minimalist Stoneware Dinner Set",
    "description": "A 16-piece dinnerware set featuring an organic, hand-glazed finish. Microwave and dishwasher safe.",
    "price": 103.68,
    "originalPrice": 188.5,
    "discountPercentage": 45,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80"
    ],
    "stock": 13,
    "rating": 4.4,
    "reviews": 719,
    "tags": [
      "dining",
      "plates",
      "stoneware",
      "kitchen"
    ],
    "id": "p212",
    "dealOfTheDay": false,
    "featured": false,
    "trending": true
  },
  {
    "name": "Signature Smart Wi-Fi Air Purifier",
    "description": "True HEPA filter captures 99.97% of airborne particles. Control settings and monitor air quality remotely via our mobile app.",
    "price": 214.5,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80"
    ],
    "trending": false,
    "stock": 36,
    "rating": 4.8,
    "reviews": 910,
    "tags": [
      "appliance",
      "air purifier",
      "smart home",
      "health"
    ],
    "id": "p213",
    "originalPrice": 286,
    "discountPercentage": 25,
    "dealOfTheDay": true,
    "featured": false
  },
  {
    "name": "Signature Brass Table Lamp",
    "description": "A sleek, industrial-inspired design. Features a solid brass base, adjustable arm, and an energy-efficient LED bulb.",
    "price": 82.23,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80"
    ],
    "stock": 18,
    "rating": 4.7,
    "reviews": 1458,
    "tags": [
      "lighting",
      "lamp",
      "decor",
      "brass"
    ],
    "id": "p214",
    "originalPrice": 149.5,
    "discountPercentage": 45,
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Linen Waffle Bath Towel Set",
    "description": "Ultra-absorbent and fast-drying. This set of 4 waffle weave towels is crafted from a premium blend of European linen and cotton.",
    "price": 110.5,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=80"
    ],
    "stock": 17,
    "rating": 4.8,
    "reviews": 985,
    "tags": [
      "bathroom",
      "towels",
      "linen",
      "home"
    ],
    "id": "p215",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Classic Aviator Sunglasses",
    "description": "Polarized lenses with 100% UV protection, lightweight metal frame, and comfortable nose pads. A timeless silhouette.",
    "price": 120.25,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80"
    ],
    "stock": 45,
    "rating": 4,
    "reviews": 449,
    "tags": [
      "sunglasses",
      "eyewear",
      "summer",
      "classic"
    ],
    "id": "p216",
    "originalPrice": 162.5,
    "discountPercentage": 26,
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Minimalist Leather Cardholder",
    "description": "Slim profile designed to carry just the essentials. Crafted from full-grain Italian leather with RFID blocking technology.",
    "price": 58.5,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1601646700683-11da483ebec5?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1601646700683-11da483ebec5?w=800&q=80"
    ],
    "trending": false,
    "stock": 70,
    "rating": 4.9,
    "reviews": 1393,
    "tags": [
      "wallet",
      "leather",
      "cardholder",
      "everyday carry"
    ],
    "id": "p217",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Signature Automatic Chronograph Watch",
    "description": "Precision Swiss automatic movement housed in a surgical-grade stainless steel case with a scratch-resistant sapphire crystal.",
    "price": 1105,
    "dealOfTheDay": false,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80"
    ],
    "featured": false,
    "stock": 45,
    "rating": 4,
    "reviews": 555,
    "tags": [
      "watch",
      "timepiece",
      "automatic",
      "luxury"
    ],
    "id": "p218",
    "trending": false
  },
  {
    "name": "Signature Urban Explorer Backpack",
    "description": "Water-resistant, durable canvas with multiple compartments, a 15-inch laptop sleeve, and ergonomic padded straps.",
    "price": 143,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80"
    ],
    "stock": 99,
    "rating": 4.3,
    "reviews": 1784,
    "tags": [
      "backpack",
      "bag",
      "travel",
      "canvas"
    ],
    "id": "p219",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Sterling Silver Cuff Bracelet",
    "description": "A minimalist, hand-forged 925 sterling silver cuff. Features a subtly hammered texture that catches the light beautifully.",
    "price": 160.88,
    "category": "accessories",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80"
    ],
    "stock": 68,
    "rating": 4.8,
    "reviews": 1648,
    "tags": [
      "jewelry",
      "bracelet",
      "silver",
      "accessories"
    ],
    "id": "p220",
    "originalPrice": 214.5,
    "discountPercentage": 25,
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Performance Running Shoes",
    "description": "Breathable engineered mesh upper, highly responsive foam cushioning, and a durable rubber outsole for superior traction.",
    "price": 182,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
    ],
    "trending": false,
    "stock": 34,
    "rating": 4.6,
    "reviews": 259,
    "tags": [
      "shoes",
      "running",
      "athletic",
      "footwear"
    ],
    "id": "p221",
    "dealOfTheDay": false,
    "featured": false
  },
  {
    "name": "Signature Adjustable Dumbbell Set",
    "description": "Space-saving design allows you to adjust weights from 5 to 52.5 lbs with a simple turn of a dial. Perfect for home workouts.",
    "price": 453.7,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1586401700818-1c4b7ec882ee?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1586401700818-1c4b7ec882ee?w=800&q=80"
    ],
    "featured": true,
    "stock": 67,
    "rating": 4.8,
    "reviews": 1199,
    "tags": [
      "fitness",
      "weights",
      "workout",
      "home gym"
    ],
    "id": "p222",
    "dealOfTheDay": false,
    "trending": true
  },
  {
    "name": "Signature Non-Slip Yoga Mat",
    "description": "Eco-friendly, 6mm thick premium yoga mat providing excellent cushioning and a textured surface for unparalleled grip.",
    "price": 88.4,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80"
    ],
    "stock": 21,
    "rating": 4.5,
    "reviews": 1370,
    "tags": [
      "yoga",
      "fitness",
      "mat",
      "exercise"
    ],
    "id": "p223",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Carbon Fiber Tennis Racquet",
    "description": "Professional-grade racquet offering the perfect balance of power and control. Lightweight carbon fiber construction.",
    "price": 273,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&q=80"
    ],
    "stock": 32,
    "rating": 4.5,
    "reviews": 527,
    "tags": [
      "tennis",
      "racquet",
      "sports equipment"
    ],
    "id": "p224",
    "dealOfTheDay": false,
    "featured": false,
    "trending": false
  },
  {
    "name": "Signature Smart Fitness Watch",
    "description": "Track your workouts, monitor heart rate, analyze sleep patterns, and receive notifications with this advanced fitness tracker.",
    "price": 215.79,
    "originalPrice": 259.99,
    "discountPercentage": 17,
    "category": "sports",
    "image": "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80"
    ],
    "stock": 10,
    "rating": 4.3,
    "reviews": 394,
    "tags": [
      "watch",
      "fitness",
      "smartwatch",
      "tracker"
    ],
    "id": "p225",
    "dealOfTheDay": false,
    "featured": true,
    "trending": true
  }
];

export const MOCK_COUPONS: Coupon[] = [
  { code: "SAVE20", discountType: "percentage", discountValue: 20 },
  { code: "MINUS50", discountType: "fixed", discountValue: 50, minPurchase: 150 },
  { code: "WELCOME10", discountType: "percentage", discountValue: 10 },
  { code: "LUXURY25", discountType: "percentage", discountValue: 25, minPurchase: 500 }
];

export const MOCK_USER: User = {
  id: "u1",
  name: "Jane Doe",
  email: "user@example.com",
  role: "user",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
};

export const MOCK_ADMIN: User = {
  id: "a1",
  name: "Admin User",
  email: "admin@example.com",
  role: "admin",
};

export const MOCK_ORDERS: Order[] = [
  {
    id: "ORD-12345",
    userId: "u1",
    items: [
      { product: MOCK_PRODUCTS[0], quantity: 1 },
    ],
    total: MOCK_PRODUCTS[0].price,
    status: "delivered",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    shippingAddress: {
      fullName: "Jane Doe",
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA",
    }
  },
  {
    id: "ORD-67890",
    userId: "u1",
    items: [
      { product: MOCK_PRODUCTS[2], quantity: 2 },
    ],
    total: MOCK_PRODUCTS[2].price * 2,
    status: "processing",
    createdAt: new Date().toISOString(),
    shippingAddress: {
      fullName: "Jane Doe",
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA",
    }
  }
];
