const allProducts = [
  {
    id: 1,
    type: "clothing",
    name: "Women's Top and Mini Skirt Set",
    description: "Coordinated women's top and mini skirt co-ord set crafted for effortless styling at brunches, parties, weekend outings, and casual plans.",
    keywords: "top, mini skirt, co-ord set, women outfit, party wear, casual wear, skirt set, clothing",
    image: "/image/Inners_with_shorts_set_womens.png",
    price: 1499,
    discount: 1900
  },
  {
    id: 2,
    type: "electronics",
    name: "Apple Watch Series 7 GPS",
    description: "GPS smartwatch with continuous heart-rate monitoring, workout and activity rings, built-in route tracking, and wrist-level call and app alerts.",
    keywords: "apple watch, iwatch, series 7, gps, smartwatch, fitness tracker, heart rate, wearable",
    image: "/image/Apple_watch.png",
    price: 54899,
    discount: 60299
  },
  {
    id: 3,
    type: "mobile",
    name: "Apple iPhone 17 Pro Max",
    description: "Large-screen flagship iPhone built for high-frame-rate gaming, low-light photography, and heavy multitasking with an expansive Pro display.",
    keywords: "iphone, iphone 17, iphone 17 pro max, pro max, apple, smartphone, mobile, ios phone",
    image: "/image/Iphone_17_pro_max.png",
    price: 114999,
    discount: 133990
  },
  {
    id: 4,
    type: "electronics",
    name: "Lenovo IdeaPad Slim 3",
    description: "Slim everyday notebook engineered for spreadsheets, coding, lectures, and HD streaming without weighing down your commuter bag.",
    keywords: "lenovo, ideapad, slim 3, laptop, notebook, student laptop, office laptop, computer",
    image: "/image/Lenovo_laptop_slim3.png",
    price: 54999,
    discount: 60599
  },
  {
    id: 5,
    type: "electronics",
    name: "EvoFox RGB Gaming Mouse",
    description: "Responsive RGB desktop mouse with precision tracking and dedicated gaming controls for fast flicks, editing timelines, and daily work.",
    keywords: "evofox, gaming mouse, rgb mouse, wired mouse, pc gaming, computer mouse, gaming accessories",
    image: "/image/Evofox_gaming_mouse.png",
    price: 999,
    discount: 1050
  },
  {
    id: 6,
    type: "electronics",
    name: "Mechanical RGB Keyboard",
    description: "Tactile RGB desktop keyboard with per-key backlighting and a sturdy chassis built for marathon gaming sessions and fast typing.",
    keywords: "keyboard, mechanical keyboard, rgb keyboard, gaming keyboard, pc setup, gaming accessories",
    image: "/image/Gaming_keyboard.png",
    price: 1799,
    discount: 3090
  },
  {
    id: 7,
    type: "electronics",
    name: "JBL Bluetooth Speaker",
    description: "Grab-and-go wireless speaker delivering punchy portable sound for balcony hangouts, road trips, and room-to-room listening.",
    keywords: "jbl, bluetooth speaker, wireless speaker, portable speaker, party speaker, audio",
    image: "/image/Jbl_vibe_900.png",
    price: 1299,
    discount: 1899
  },
  {
    id: 8,
    type: "accessories",
    name: "Casual Backpack 14L",
    description: "Compact 14-litre daypack sized for a notebook, charger, bottle, and daily essentials on campus commutes or quick errands.",
    keywords: "backpack, bag, 14l bag, college bag, office bag, travel bag, daypack, accessories",
    image: "/image/Casual_backpack.png",
    price: 899,
    discount: 2099
  },
  {
    id: 9,
    type: "footwear",
    name: "Nike Air Monarch Shoes",
    description: "Supportive men's training sneakers with cushioned midsoles for brisk walks, gym circuits, and all-day standing comfort.",
    keywords: "nike, air monarch, shoes, sneakers, mens shoes, running shoes, gym shoes, footwear",
    image: "/image/Nike_air_monarch_shoes.png",
    price: 12999,
    discount: 23099
  },
  {
    id: 10,
    type: "mobile",
    name: "Apple iPhone 13",
    description: "Starlight White 128GB iPhone featuring a dual 12MP camera system for crisp portraits, 4K clips, and smooth everyday apps.",
    keywords: "iphone, iphone 13, apple, 128gb, starlight, white phone, smartphone, mobile",
    image: "/image/Iphone_13.png",
    price: 64190,
    discount: 70900
  },
  {
    id: 11,
    type: "electronics",
    name: "Amazon Echo Dot with Alexa",
    description: "Hands-free smart speaker with Alexa voice control and Bluetooth playback for timers, playlists, news, and smart-home routines.",
    keywords: "amazon, alexa, echo dot, ecodot, smart speaker, voice assistant, smart home",
    image: "/image/Amazon_alexa.png",
    price: 4190,
    discount: 5900
  },
  {
    id: 12,
    type: "clothing",
    name: "Men's Blue Checked Shirt",
    description: "Timeless blue plaid shirt for men that pairs easily with chinos or denim for classes, coffee runs, and laid-back Fridays.",
    keywords: "shirt, checked shirt, chequed shirt, blue shirt, mens shirt, casual shirt, plaid",
    image: "/image/Blue_cheques_shirt.png",
    price: 490,
    discount: 900
  },
  {
    id: 13,
    type: "electronics",
    name: "Wired Over-Ear Headphones",
    description: "Plug-and-play 3.5mm over-ear headset with zero charging needed—ideal for study sessions, laptops, and legacy audio jacks.",
    keywords: "headphones, wired headphones, 3.5mm, headset, audio, study headphones, pc audio",
    image: "/image/Wired_headphone.png",
    price: 260,
    discount: 400
  },
  {
    id: 14,
    type: "accessories",
    name: "Men's Black Analog Watch",
    description: "Monochrome men's wristwatch pairing a clean analog dial with a metal case to transition from boardrooms to evening dinners.",
    keywords: "watch, analog watch, analogue watch, mens watch, black watch, wrist watch, formal watch",
    image: "/image/Stainless_steel_analogue_watch.png",
    price: 1200,
    discount: 2100
  },
  {
    id: 15,
    type: "mobile",
    name: "Samsung Galaxy S26 Ultra",
    description: "Graphite Android flagship with 12GB RAM and 256GB storage, built for heavy multitasking, pro-grade photos, and fast app switching.",
    keywords: "samsung, galaxy s26, s26 ultra, graphite, 256gb, android phone, smartphone, mobile",
    image: "/image/Samsung_galaxy_s26_ultra.png",
    price: 114900,
    discount: 119000
  },
  {
    id: 16,
    type: "clothing",
    name: "Black & White Striped Sweatshirt",
    description: "Graphic striped pullover designed for easy layering over tees on breezy mornings, travel days, and casual hangouts.",
    keywords: "sweatshirt, striped sweatshirt, stripped sweatshirt, black white, pullover, winter wear, hoodie",
    image: "/image/Black_white_stripped_sweatshirt.png",
    price: 490,
    discount: 900
  },
  {
    id: 17,
    type: "electronics",
    name: "Realme Buds T110 Earbuds",
    description: "Lightweight TWS earbuds tuned with 11mm dynamic drivers for clear voice calls, podcasts, and daily Bluetooth listening.",
    keywords: "realme, buds t110, earbuds, earphones, tws, wireless earbuds, bluetooth earphones",
    image: "/image/Realme_buds_t110.png",
    price: 1490,
    discount: 1900
  },
  {
    id: 18,
    type: "electronics",
    name: "Realme Buds Air 7",
    description: "Dual-driver wireless earbuds with 40dB active noise cancellation, transparency mode, and low-latency audio for commutes and gaming.",
    keywords: "realme, buds air 7, anc earbuds, noise cancelling, tws, wireless earbuds, gaming earbuds",
    image: "/image/Realme_buds_air7.png",
    price: 3300,
    discount: 5900
  },
  {
    id: 19,
    type: "clothing",
    name: "White & Sky Blue Checked Shirt",
    description: "Crisp white and sky-blue plaid button-down that brightens smart-casual outfits for lectures, brunches, and travel.",
    keywords: "shirt, checked shirt, chequed shirt, sky blue shirt, white shirt, casual shirt, plaid",
    image: "/image/Chequed_white_and_sky_shirt.png",
    price: 499,
    discount: 900
  },
  {
    id: 20,
    type: "electronics",
    name: "White RGB Gaming Mouse",
    description: "Clean white gaming mouse with on-the-fly DPI adjustment for pinpoint aim in shooters and smooth scrolling across spreadsheets.",
    keywords: "gaming mouse, white mouse, dpi mouse, pc gaming, computer mouse, gaming accessories",
    image: "/image/Gaming_mouse_white.png",
    price: 1499,
    discount: 1900
  },
  {
    id: 21,
    type: "clothing",
    name: "Women's Red V-Neck Bodycon Mini Dress",
    description: "Figure-hugging crimson mini dress with a plunging V-neckline made to stand out at evening parties, dates, and celebrations.",
    keywords: "dress, mini dress, bodycon dress, red dress, v neck, party wear, womens dress",
    image: "/image/Red_deep_neck_minidress.png",
    price: 1099,
    discount: 1200
  },
  {
    id: 22,
    type: "clothing",
    name: "Men's Grey Baggy Fit Denim Jeans",
    description: "Relaxed grey-wash denim jeans with an oversized streetwear cut for unhindered movement and modern casual fits.",
    keywords: "jeans, denim, baggy jeans, grey jeans, mens jeans, streetwear, trousers, pants",
    image: "/image/Mens_baggy_grey_jeans.png",
    price: 999,
    discount: 1600
  },
  {
    id: 23,
    type: "clothing",
    name: "Men's Sky Blue Baggy Fit Denim Jeans",
    description: "Light-wash sky-blue denim jeans with a roomy baggy silhouette that pairs effortlessly with hoodies, tees, and sneakers.",
    keywords: "jeans, denim, baggy jeans, blue jeans, sky blue, mens jeans, streetwear, pants",
    image: "/image/Mens_baggy_sky_jeans.png",
    price: 999,
    discount: 1600
  },
  {
    id: 24,
    type: "accessories",
    name: "Multi-Utility Backpack 18L",
    description: "Versatile 18-litre commuter backpack organized for tech gear, notebooks, and short trips without feeling bulky.",
    keywords: "backpack, 18l bag, laptop bag, college bag, office bag, travel backpack, accessories",
    image: "/image/Multifunctional_backpack.png",
    price: 1999,
    discount: 2600
  },
  {
    id: 25,
    type: "electronics",
    name: "JBL Vibe 200 TWS Earbuds",
    description: "Pocket-sized true wireless earbuds delivering signature JBL sound for hands-free calls, workouts, and on-the-go playlists.",
    keywords: "jbl, vibe 200, tws, earbuds, wireless earbuds, bluetooth earphones, audio",
    image: "/image/Jbl_vibe_200_tws.png",
    price: 999,
    discount: 1600
  },
  {
    id: 26,
    type: "electronics",
    name: "JBL Flip 5 Bluetooth Speaker",
    description: "Portable 25W Bluetooth speaker engineered for fuller bass and louder outdoor playback at picnics, patios, and house parties.",
    keywords: "jbl, flip 5, bluetooth speaker, wireless speaker, 25w, portable speaker, audio",
    image: "/image/Jbl_flip_5_bluetooth_speaker.png",
    price: 2199,
    discount: 2600
  },
  {
    id: 27,
    type: "clothing",
    name: "Men's Cotton Formal Trousers",
    description: "Tailored cotton trousers offering breathable structure for office days, client meetings, and sharp smart-casual dressing.",
    keywords: "trousers, formal pants, office wear, mens pants, cotton trousers, chino, business wear",
    image: "/image/Mens_formal_trousers.png",
    price: 999,
    discount: 1600
  },
  {
    id: 28,
    type: "electronics",
    name: "JBL Sky Blue Wireless Headphones",
    description: "Sky-blue over-ear Bluetooth headphones with active noise cancellation to quiet flights, trains, and noisy workspaces.",
    keywords: "jbl, headphones, wireless headphones, anc, noise cancelling, sky blue, bluetooth",
    image: "/image/Jbl_wireless_headphones_sky.png",
    price: 2199,
    discount: 2600
  },
  {
    id: 29,
    type: "clothing",
    name: "Men's Brown Textured Casual Shirt",
    description: "Textured cotton shirt in warm brown that adds subtle depth to dinners, dates, and relaxed smart-casual outfits.",
    keywords: "shirt, brown shirt, textured shirt, mens shirt, cotton shirt, casual wear, smart casual",
    image: "/image/Brown_textured_shirt.png",
    price: 999,
    discount: 1600
  },
  {
    id: 30,
    type: "mobile",
    name: "Apple iPhone 16 Pro Max",
    description: "Desert Titanium 512GB flagship iPhone with generous storage for ProRes video, RAW photos, large games, and all-day workflows.",
    keywords: "iphone, iphone 16, iphone 16 pro max, pro max, 512gb, desert titanium, apple, mobile",
    image: "/image/Iphone_16_pro_max.png",
    price: 99090,
    discount: 110900
  },
  {
    id: 31,
    type: "mobile",
    name: "Apple iPhone 16",
    description: "Black 128GB iPhone balancing everyday speed, dependable camera capture, and seamless iOS connectivity for work and play.",
    keywords: "iphone, iphone 16, 128gb, black phone, apple, smartphone, mobile",
    image: "/image/Iphone_16.png",
    price: 69000,
    discount: 79000
  },
  {
    id: 32,
    type: "clothing",
    name: "Men's Slim-Fit Brown Casual Shirt",
    description: "Streamlined slim-fit cotton-blend shirt with a subtle brown texture for clean silhouettes at work or evening outings.",
    keywords: "shirt, slim fit shirt, brown shirt, textured shirt, casual shirt, mens wear",
    image: "/image/Brown_textured_shirt.png",
    price: 600,
    discount: 780
  },
  {
    id: 33,
    type: "clothing",
    name: "Black & White Cotton Sweatshirt",
    description: "Soft-touch cotton pullover in monochrome stripes for breathable comfort during chilly commutes and casual layering.",
    keywords: "sweatshirt, cotton sweatshirt, black white, pullover, winter wear, casual top",
    image: "/image/Black_white_stripped_sweatshirt.png",
    price: 900,
    discount: 1000
  },
  {
    id: 34,
    type: "mobile",
    name: "Xiaomi 14 Ultra",
    description: "Imaging-focused Android flagship pairing a sharp high-res display with capable optics for detailed shots, gaming, and streaming.",
    keywords: "xiaomi, xiaomi 14 ultra, 14 ultra, camera phone, android, smartphone, mobile",
    image: "/image/Xiaomi_14_ultra.png",
    price: 99999,
    discount: 109999
  },
  {
    id: 35,
    type: "mobile",
    name: "Xiaomi 15 Ultra",
    description: "High-tier Android smartphone built for sustained gaming frame rates, versatile photography, and smooth media playback.",
    keywords: "xiaomi, xiaomi 15 ultra, 15 ultra, flagship phone, android, smartphone, mobile",
    image: "/image/Xiaomi_15_ultra.png",
    price: 69999,
    discount: 74999
  },
  {
    id: 36,
    type: "mobile",
    name: "Xiaomi 15",
    description: "Fluid-display Android phone combining responsive performance and capable cameras for social content, calls, and multitasking.",
    keywords: "xiaomi, xiaomi 15, android phone, smartphone, mobile, 5g phone",
    image: "/image/Xiaomi_15.png",
    price: 59999,
    discount: 64999
  },
  {
    id: 37,
    type: "mobile",
    name: "Redmi 15",
    description: "Value-focused smartphone with a roomy screen and battery-first endurance for messaging, maps, and everyday apps.",
    keywords: "redmi, redmi 15, xiaomi, budget phone, android, smartphone, mobile",
    image: "/image/Redmi_15.png",
    price: 14999,
    discount: 16999
  },
  {
    id: 38,
    type: "mobile",
    name: "iQOO 15 Ultra",
    description: "Performance-driven Android phone with a vivid display and multi-lens camera hardware tuned for competitive gaming and creators.",
    keywords: "iqoo, iqoo 15 ultra, gaming phone, android, smartphone, mobile",
    image: "/image/Iqoo_15_ultra.png",
    price: 69999,
    discount: 74999
  },
  {
    id: 39,
    type: "clothing",
    name: "Men's Striped Shirt with Black Inner",
    description: "Pre-layered men's striped shirt and black base top that saves styling time for casual meetups and weekend plans.",
    keywords: "shirt, striped shirt, stripped shirt, black inner, layered shirt, mens wear, casual",
    image: "/image/Mens_hoodie.png",
    price: 1199,
    discount: 1599
  },
  {
    id: 40,
    type: "mobile",
    name: "OnePlus 12",
    description: "Fast-paced Android flagship offering smooth display motion, snappy multitasking, and adaptable cameras for daily capture.",
    keywords: "oneplus, oneplus 12, android phone, flagship, smartphone, mobile",
    image: "/image/Oneplus_12.png",
    price: 59999,
    discount: 64999
  },
  {
    id: 41,
    type: "mobile",
    name: "Xiaomi Mi 13",
    description: "Pocketable Android handset packing a crisp display, strong silicon, and reliable cameras for one-handed daily use.",
    keywords: "mi 13, xiaomi 13, compact phone, android, smartphone, mobile",
    image: "/image/Mi_phone_13.png",
    price: 49999,
    discount: 54999
  },
  {
    id: 42,
    type: "mobile",
    name: "Google Pixel 9 Pro",
    description: "Computational-photography Android phone with a smooth display and responsive performance for sharp stills, video, and daily tasks.",
    keywords: "google, pixel, pixel 9 pro, camera phone, android, smartphone, mobile",
    image: "/image/Google_pixel_9_pro.png",
    price: 99999,
    discount: 109999
  },
  {
    id: 43,
    type: "footwear",
    name: "Nike Air Casual Sneakers",
    description: "Sport-inspired everyday sneakers offering cushioned steps for city walks, errands, and relaxed outfits.",
    keywords: "nike, nike air, sneakers, casual shoes, black white shoes, walking shoes, footwear",
    image: "/image/Nike_air_shoes_bw.png",
    price: 1999,
    discount: 3099
  },
  {
    id: 44,
    type: "clothing",
    name: "Women's Red Bodycon Mini Dress",
    description: "Contouring crimson mini dress tailored to flatter your silhouette at cocktail nights, dinners, and parties.",
    keywords: "bodycon, red dress, mini dress, party dress, womens dress, clothing",
    image: "/image/Womens_bodycon_red_minidress.png",
    price: 1690,
    discount: 3099
  },
  {
    id: 45,
    type: "clothing",
    name: "Women's Chocolate Brown Bodycon Dress",
    description: "Rich chocolate-brown fitted mini dress designed for evening drinks, birthdays, and statement nights out.",
    keywords: "brown dress, chocolate brown, bodycon, short dress, party wear, womens dress",
    image: "/image/Chocolate_brown_short_dress.png",
    price: 4999,
    discount: 5399
  },
  {
    id: 46,
    type: "clothing",
    name: "Women's Brown Bodycon One-Piece Dress",
    description: "Single-piece brown bodycon dress with a sleek, sculpted fit that dresses up easily with heels or stays casual with flats.",
    keywords: "one piece, brown dress, bodycon, womens dress, party wear, casual dress",
    image: "/image/Brown_bodycon_onepiece.png",
    price: 1399,
    discount: 1699
  },
  {
    id: 47,
    type: "clothing",
    name: "Women's Hot Pink Strapless Bodycon Dress",
    description: "Bold strapless hot-pink mini dress with a close-fitting cut built for club nights, rooftop parties, and celebrations.",
    keywords: "pink dress, hot pink, strapless dress, bodycon, mini dress, party wear, womens dress",
    image: "/image/Hotpink_minidress.png",
    price: 1099,
    discount: 1399
  },
  {
    id: 48,
    type: "electronics",
    name: "Silver & Black Analog Watch",
    description: "Two-tone silver and black analog wristwatch with an easy-read dial suited for office attire, weddings, and daily wear.",
    keywords: "watch, analog watch, analogue watch, silver watch, black watch, wrist watch, accessories",
    image: "/image/Silver_and_black_analogue_watch.png",
    price: 1999,
    discount: 2399
  },
  {
    id: 49,
    type: "clothing",
    name: "Women's Chocolate Brown Bodycon Mini Dress",
    description: "Form-fitting chocolate-brown mini dress combining party-ready polish with enough stretch for evening plans.",
    keywords: "brown dress, mini dress, bodycon, chocolate brown, party wear, womens dress",
    image: "/image/Chocolate_brown_bodycon_minidress.png",
    price: 1999,
    discount: 2399
  },
  {
    id: 50,
    type: "clothing",
    name: "Men's Red Shirt with White Inner",
    description: "Slim-fit red casual shirt layered with crisp white inner detail for sharp, low-effort weekend styling.",
    keywords: "red shirt, mens shirt, slim fit, white inner, layered shirt, casual wear",
    image: "/image/Red_shirt_with_inners.png",
    price: 1099,
    discount: 1599
  },
  {
    id: 51,
    type: "electronics",
    name: "Apple AirPods 2nd Generation",
    description: "Wireless earbuds for effortless pairing with iPhone, iPad, and Mac during calls, commutes, and music sessions.",
    keywords: "apple, airpods, airpods 2, 2nd gen, earbuds, wireless earphones, bluetooth",
    image: "/image/Apple_airpods_headphone.png",
    price: 1099,
    discount: 1599
  },
  {
    id: 52,
    type: "footwear",
    name: "Men's Casual White Sneakers",
    description: "Clean white men's sneakers with a cushioned footbed that anchor jeans, joggers, and smart-casual outfits.",
    keywords: "white shoes, sneakers, mens shoes, casual shoes, footwear, everyday sneakers",
    image: "/image/White_sneakers.png",
    price: 1899,
    discount: 2599
  },
  {
    id: 53,
    type: "clothing",
    name: "Unisex Hoodie for Men & Women",
    description: "Relaxed unisex pullover hoodie built for cozy lounging, cool evenings, and throw-on street style.",
    keywords: "hoodie, unisex hoodie, sweatshirt, winter wear, casual wear, pullover",
    image: "/image/Mens_hoodie.png",
    price: 1099,
    discount: 1599
  },
  {
    id: 54,
    type: "mobile",
    name: "Samsung Galaxy S25 Ultra",
    description: "Flagship Android phone delivering a bright display, strong sustained speed, and multi-lens cameras for creators and daily use.",
    keywords: "samsung, galaxy s25, s25 ultra, flagship, android, smartphone, mobile",
    image: "/image/Samsung_galaxy_s25_ultra.png",
    price: 104900,
    discount: 119000
  },
  {
    id: 55,
    type: "electronics",
    name: "Apple AirPods Pro 2nd Generation",
    description: "Wireless earbuds with intuitive touch controls and refined Apple-ecosystem audio for calls, focus time, and travel.",
    keywords: "apple, airpods pro, airpods pro 2, 2nd gen, earbuds, anc, wireless earphones",
    image: "/image/Apple_airpods_pro_2.png",
    price: 24099,
    discount: 25900
  },
  {
    id: 56,
    type: "electronics",
    name: "Apple 20W USB-C Power Adapter",
    description: "Compact USB-C wall charger supplying up to 20W for fast top-ups on iPhone 8 and newer compatible models.",
    keywords: "apple, 20w charger, power adapter, iphone charger, fast charger, usb-c, electronics",
    image: "/image/Apple_charger.png",
    price: 1799,
    discount: 2000
  },
  {
    id: 57,
    type: "clothing",
    name: "Women's Long Wide-Bottom Frock",
    description: "Flowy full-length frock with a wide hem for breezy movement during daytime outings, vacations, and casual wear.",
    keywords: "frock, long dress, wide bottom, womens dress, maxi dress, casual wear",
    image: "/image/Womens_onepiece_frock.png",
    price: 1099,
    discount: 1599
  },
  {
    id: 58,
    type: "clothing",
    name: "Men's Light Blue Striped Shirt",
    description: "Airy light-blue striped shirt for men that keeps warm-weather outfits crisp from desk hours to weekend plans.",
    keywords: "shirt, striped shirt, light blue, sky blue, mens shirt, casual",
    image: "/image/Sky_stripped_shirt.png",
    price: 800,
    discount: 1299
  },
  {
    id: 59,
    type: "beauty",
    name: "Lakme Perfecting Liquid Foundation",
    description: "Blendable liquid face base that smooths texture and evens skin tone for a natural, camera-ready finish.",
    keywords: "lakme, foundation, liquid foundation, makeup, face makeup, base, beauty",
    image: "/image/Lakme_liquid_foundation.png",
    price: 499,
    discount: 650
  },
  {
    id: 60,
    type: "beauty",
    name: "Maybelline Fit Me Compact Powder",
    description: "Pressed face powder that tames midday shine and sets makeup with a soft matte finish for humid days.",
    keywords: "maybelline, fit me, compact powder, face powder, matte, makeup, beauty",
    image: "/image/Maybelline_fitme_compact_powder.png",
    price: 299,
    discount: 449
  },
  {
    id: 61,
    type: "beauty",
    name: "Mamaearth Vitamin C Face Serum",
    description: "Daily Vitamin C facial serum formulated to boost radiance, support hydration, and refresh dull-looking skin.",
    keywords: "mamaearth, vitamin c, face serum, serum, skincare, glow, hydration, beauty",
    image: "/image/Mamaearth_vitamine_c_serum.png",
    price: 599,
    discount: 699
  },
  {
    id: 62,
    type: "beauty",
    name: "Nivea Soft Moisturizing Cream",
    description: "Fast-absorbing face and body cream that locks in moisture for supple, non-greasy skin year-round.",
    keywords: "nivea, moisturizer, moisturizing cream, cream, lotion, skincare, hydration, beauty",
    image: "/image/Nivea_soft_moisturiser.png",
    price: 249,
    discount: 350
  },
  {
    id: 63,
    type: "beauty",
    name: "Maybelline Lash Sensational Mascara",
    description: "Volumizing mascara that separates, lifts, and coats lashes for fuller definition without heavy clumping.",
    keywords: "maybelline, mascara, eye makeup, lashes, volume, makeup, beauty",
    image: "/image/Maybelline_sensational_maskara.png",
    price: 449,
    discount: 689
  }
];

// ============= Top Selling Products =============

const topSellingProducts = allProducts.slice(0, 10);

// ============= New Arrival Products =============

const newArrivalProducts = allProducts.slice(20, 25);

export { allProducts, topSellingProducts, newArrivalProducts };