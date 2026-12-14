"use strict";

/* =====================================================================
   PART 1: YOUR BUSINESS SETTINGS  (edit the text between the quotes)
   ===================================================================== */
const CONFIG = {
  businessName: "Beyba Enterprise",
  whatsappNumber: "60197999222",      // country code + number, NO "+", NO spaces
  email: "beyba.enterprise@gmail.com",          // placeholder: change to your real email
  address: "Your business address here", // placeholder: change to your real address
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  tiktok: "https://www.tiktok.com/",
  // OPTIONAL automatic translation. Leave "" to switch it off.
  // It must be the address of YOUR secure server/proxy. NEVER put a private API key here.
  translateEndpoint: ""
};

/* =====================================================================
   PART 2: YOUR PRODUCTS  (to add a product, copy one block and change it)
   - id: a unique short name, no spaces
   - category: original, premium, cheese or gift (matches the filter buttons)
   - price: number only (25 means RM25.00)
   - sizes: keys from the dictionary below (size_small, size_large, size_pack, size_box)
   - name / desc: write "en" at least. Add ms, zh, ta for other languages.
     A missing language falls back to English (or the optional translation service).
   ===================================================================== */
const PRODUCTS = [
  { id: "original", category: "original", price: 25, image: "image/kek batik original.png",
    sizes: ["size_small", "size_large"],
    name: { en: "Original Kek Batik", ms: "Kek Batik Original", zh: "原味巧克力饼干蛋糕", ta: "ஒரிஜினல் கேக் பாட்டிக்" },
    desc: { en: "Classic homemade Kek Batik with rich chocolate flavour and biscuit layers.",
            ms: "Kek Batik klasik buatan sendiri dengan perisa coklat yang pekat dan lapisan biskut.",
            zh: "经典手工巧克力饼干蛋糕，巧克力味浓郁，层层饼干。",
            ta: "செறிந்த சாக்லேட் சுவையும் பிஸ்கட் அடுக்குகளும் கொண்ட பாரம்பரிய வீட்டுத் தயாரிப்பு கேக் பாட்டிக்." } },
  { id: "chocolate", category: "premium", price: 35, image: "image/images.jpg",
    sizes: ["size_small", "size_large"],
    name: { en: "Premium Chocolate Kek Batik", ms: "Kek Batik Coklat Premium", zh: "精选巧克力饼干蛋糕", ta: "பிரீமியம் சாக்லேட் கேக் பாட்டிக்" },
    desc: { en: "Rich chocolate indulgence with a deliciously smooth texture.",
            ms: "Kemanjaan coklat pekat dengan tekstur yang lembut dan lazat.",
            zh: "浓郁巧克力享受，口感顺滑美味。",
            ta: "செறிந்த சாக்லேட் சுவையும் மென்மையான அமைப்பும் கொண்ட இன்பம்." } },
  { id: "cheese", category: "cheese", price: 38, image: "assets/products/cheese.jpg",
    sizes: ["size_small", "size_large"],
    name: { en: "Kek Batik Cheese", ms: "Kek Batik Keju", zh: "芝士巧克力饼干蛋糕", ta: "சீஸ் கேக் பாட்டிக்" },
    desc: { en: "A delicious combination of chocolate Kek Batik and creamy cheese.",
            ms: "Gabungan lazat Kek Batik coklat dan keju yang berkrim.",
            zh: "巧克力饼干蛋糕与奶香芝士的美味结合。",
            ta: "சாக்லேட் கேக் பாட்டிக்கும் கிரீமி சீஸும் இணைந்த சுவையான கலவை." } },
  { id: "indulgence", category: "premium", price: 45, image: "assets/products/indulgence.jpg",
    sizes: ["size_large"],
    name: { en: "Kek Batik Indulgence", ms: "Kek Batik Indulgence", zh: "尊享巧克力饼干蛋糕", ta: "கேக் பாட்டிக் இன்டல்ஜென்ஸ்" },
    desc: { en: "An indulgent chocolate dessert for special occasions.",
            ms: "Pencuci mulut coklat yang memanjakan untuk majlis istimewa.",
            zh: "适合特别场合的奢享巧克力甜点。",
            ta: "சிறப்பு நிகழ்வுகளுக்கான இன்பமூட்டும் சாக்லேட் இனிப்பு." } },
  { id: "mini", category: "original", price: 15, image: "assets/products/mini.jpg",
    sizes: ["size_pack"],
    name: { en: "Mini Kek Batik", ms: "Kek Batik Mini", zh: "迷你巧克力饼干蛋糕", ta: "மினி கேக் பாட்டிக்" },
    desc: { en: "Bite-sized Kek Batik, perfect for sharing.",
            ms: "Kek Batik bersaiz sekali gigit, sesuai untuk dikongsi.",
            zh: "一口大小的巧克力饼干蛋糕，适合分享。",
            ta: "ஒரு கடி அளவு கேக் பாட்டிக், பகிர்ந்து உண்ண ஏற்றது." } },
  { id: "giftbox", category: "gift", price: 55, image: "assets/collections/gift-box.jpg",
    sizes: ["size_box"],
    name: { en: "Premium Gift Box", ms: "Kotak Hadiah Premium", zh: "精选礼盒", ta: "பிரீமியம் பரிசுப் பெட்டி" },
    desc: { en: "Beautifully presented Kek Batik, suitable for gifting and celebrations.",
            ms: "Kek Batik yang dihidangkan dengan cantik, sesuai untuk hadiah dan perayaan.",
            zh: "精美包装的巧克力饼干蛋糕，适合送礼和庆祝。",
            ta: "அழகாக வழங்கப்பட்ட கேக் பாட்டிக், பரிசுகளுக்கும் கொண்டாட்டங்களுக்கும் ஏற்றது." } }
];

/* =====================================================================
   PART 3: TRANSLATIONS (the dictionary)
   Each key (like nav_home) has 4 languages. In index.html, an element with
   data-i18n="nav_home" shows the matching text. To change a word, edit it here.
   To add a new sentence: add the same new key to ALL four languages,
   then use data-i18n="your_key" in index.html.
   ===================================================================== */
const I18N = {
  en: {
    nav_home: "Home", nav_about: "About Us", nav_products: "Products", nav_specialties: "Our Specialties", nav_reviews: "Customer Reviews", nav_contact: "Contact Us",
    hero_title: "Indulge in Every Layer of Happiness",
    hero_text: "Discover the irresistible taste of homemade Kek Batik, handcrafted with love, rich chocolate flavours, and the perfect balance of sweetness.",
    btn_order: "Order Now", btn_explore: "Explore Our Products",
    about_title: "Made with Love, Crafted for Happiness",
    about_p1: "Beyba Enterprise is a Malaysian homemade dessert business specialising in Kek Batik. (Replace this text with your own brand story.)",
    about_p2: "We care about how every Kek Batik is prepared and presented, so each order feels special for you and your loved ones.",
    btn_menu: "Explore Our Menu",
    prod_title: "Our Products", prod_note: "Sample products and placeholder prices.",
    f_all: "All Products", f_original: "Original", f_premium: "Premium", f_cheese: "Cheese", f_gift: "Gift Sets",
    size_small: "Small box", size_large: "Large box", size_pack: "Sharing pack", size_box: "Gift box",
    lbl_size: "Size", lbl_qty: "Quantity", btn_details: "Details", btn_add: "Add to Cart", added: "Added to cart",
    spec_title: "Why Choose Beyba Enterprise",
    sp1t: "Homemade Goodness", sp1d: "Delicious desserts prepared with care.",
    sp2t: "Rich Chocolate Flavour", sp2d: "Enjoy the irresistible taste of chocolate.",
    sp3t: "Beautiful Presentation", sp3d: "Perfect for gifts and special occasions.",
    sp4t: "Made for Sharing", sp4d: "Enjoy memorable dessert moments with family and friends.",
    rev_title: "Customer Reviews", rev_note: "Sample reviews for layout only. Replace with real customer feedback.",
    rev1: "Rich chocolate taste, perfect for family gatherings.", rev2: "A thoughtful gift that looked beautiful.", rev3: "Easy to order through WhatsApp.",
    rev_name: "Customer name", rev_sample: "Sample review",
    cart_title: "Your Cart", cart_empty: "Your cart is empty.", subtotal: "Subtotal", total: "Total", clear: "Clear Cart", continue: "Continue Shopping",
    checkout: "Send Order via WhatsApp", remove: "Remove",
    co_name: "Your name", co_phone: "Phone number", co_method: "Pickup or delivery", co_pickup: "Pickup", co_delivery: "Delivery", co_address: "Delivery address", co_notes: "Order notes",
    err_name: "Please enter your name.", err_address: "Please enter a delivery address.",
    wa_note: "Your order is not confirmed until we reply on WhatsApp. No payment is taken on this website.",
    contact_title: "Contact Us", c_wa: "WhatsApp", c_email: "Email", c_loc: "Location",
    f_name: "Name", f_email: "Email", f_phone: "Phone", f_msg: "Message", f_send: "Submit",
    err_required: "This field is required.", err_email: "Enter a valid email.", err_phone: "Enter a valid phone number.",
    f_ok: "Details checked. This form is not connected to a server yet, so nothing was sent. Please message us on WhatsApp.",
    btn_wa: "Order on WhatsApp",
    foot_text: "Homemade Kek Batik, made with care in Malaysia.", foot_links: "Quick Links", foot_cats: "Categories", rights: "All rights reserved.", close: "Close"
  },
  ms: {
    nav_home: "Utama", nav_about: "Tentang Kami", nav_products: "Produk", nav_specialties: "Keistimewaan Kami", nav_reviews: "Ulasan Pelanggan", nav_contact: "Hubungi Kami",
    hero_title: "Nikmati Setiap Lapisan Kebahagiaan",
    hero_text: "Rasai kelazatan Kek Batik buatan sendiri yang dihasilkan dengan penuh kasih sayang, dengan perisa coklat yang pekat dan kemanisan yang seimbang.",
    btn_order: "Tempah Sekarang", btn_explore: "Terokai Produk Kami",
    about_title: "Dibuat dengan Kasih, Dihasilkan untuk Kebahagiaan",
    about_p1: "Beyba Enterprise ialah perniagaan pencuci mulut buatan sendiri di Malaysia yang mengkhusus dalam Kek Batik. (Gantikan teks ini dengan kisah jenama anda.)",
    about_p2: "Kami mengambil berat tentang cara setiap Kek Batik disediakan dan dihidangkan, supaya setiap tempahan terasa istimewa untuk anda dan orang tersayang.",
    btn_menu: "Terokai Menu Kami",
    prod_title: "Produk Kami", prod_note: "Produk contoh dan harga sementara.",
    f_all: "Semua Produk", f_original: "Original", f_premium: "Premium", f_cheese: "Keju", f_gift: "Set Hadiah",
    size_small: "Kotak kecil", size_large: "Kotak besar", size_pack: "Pek perkongsian", size_box: "Kotak hadiah",
    lbl_size: "Saiz", lbl_qty: "Kuantiti", btn_details: "Butiran", btn_add: "Tambah ke Troli", added: "Ditambah ke troli",
    spec_title: "Mengapa Pilih Beyba Enterprise",
    sp1t: "Kebaikan Buatan Sendiri", sp1d: "Pencuci mulut yang lazat disediakan dengan penuh teliti.",
    sp2t: "Perisa Coklat Pekat", sp2d: "Nikmati keenakan coklat yang sukar ditolak.",
    sp3t: "Hidangan Yang Cantik", sp3d: "Sesuai untuk hadiah dan majlis istimewa.",
    sp4t: "Untuk Dikongsi", sp4d: "Nikmati detik pencuci mulut yang tidak dilupakan bersama keluarga dan rakan.",
    rev_title: "Ulasan Pelanggan", rev_note: "Ulasan contoh untuk susun atur sahaja. Gantikan dengan maklum balas sebenar pelanggan.",
    rev1: "Rasa coklat yang pekat, sesuai untuk perjumpaan keluarga.", rev2: "Hadiah bermakna yang kelihatan cantik.", rev3: "Mudah ditempah melalui WhatsApp.",
    rev_name: "Nama pelanggan", rev_sample: "Ulasan contoh",
    cart_title: "Troli Anda", cart_empty: "Troli anda kosong.", subtotal: "Jumlah kecil", total: "Jumlah", clear: "Kosongkan Troli", continue: "Teruskan Membeli-belah",
    checkout: "Hantar Tempahan melalui WhatsApp", remove: "Buang",
    co_name: "Nama anda", co_phone: "Nombor telefon", co_method: "Ambil sendiri atau penghantaran", co_pickup: "Ambil sendiri", co_delivery: "Penghantaran", co_address: "Alamat penghantaran", co_notes: "Nota tempahan",
    err_name: "Sila masukkan nama anda.", err_address: "Sila masukkan alamat penghantaran.",
    wa_note: "Tempahan anda belum disahkan sehingga kami membalas di WhatsApp. Tiada pembayaran dibuat di laman web ini.",
    contact_title: "Hubungi Kami", c_wa: "WhatsApp", c_email: "E-mel", c_loc: "Lokasi",
    f_name: "Nama", f_email: "E-mel", f_phone: "Telefon", f_msg: "Mesej", f_send: "Hantar",
    err_required: "Ruangan ini wajib diisi.", err_email: "Masukkan e-mel yang sah.", err_phone: "Masukkan nombor telefon yang sah.",
    f_ok: "Butiran disemak. Borang ini belum disambungkan ke pelayan, jadi tiada mesej dihantar. Sila hubungi kami di WhatsApp.",
    btn_wa: "Tempah di WhatsApp",
    foot_text: "Kek Batik buatan sendiri, dibuat dengan penuh kasih di Malaysia.", foot_links: "Pautan Pantas", foot_cats: "Kategori", rights: "Hak cipta terpelihara.", close: "Tutup"
  },
  zh: {
    nav_home: "首页", nav_about: "关于我们", nav_products: "产品", nav_specialties: "我们的特色", nav_reviews: "客户评价", nav_contact: "联系我们",
    hero_title: "尽享每一层幸福滋味",
    hero_text: "品尝手工制作的巧克力饼干蛋糕，用心制作，浓郁巧克力风味，甜度恰到好处。",
    btn_order: "立即订购", btn_explore: "浏览我们的产品",
    about_title: "用爱制作，为幸福而生",
    about_p1: "Beyba Enterprise 是一家马来西亚手工甜点商家，专营巧克力饼干蛋糕（Kek Batik）。（请用您自己的品牌故事替换此文字。）",
    about_p2: "我们用心对待每一块蛋糕的制作与呈现，让每份订单对您和家人都特别。",
    btn_menu: "浏览我们的菜单",
    prod_title: "我们的产品", prod_note: "示例产品与暂定价格。",
    f_all: "全部产品", f_original: "原味", f_premium: "精选", f_cheese: "芝士", f_gift: "礼盒",
    size_small: "小盒", size_large: "大盒", size_pack: "分享装", size_box: "礼盒",
    lbl_size: "规格", lbl_qty: "数量", btn_details: "详情", btn_add: "加入购物车", added: "已加入购物车",
    spec_title: "为什么选择 Beyba Enterprise",
    sp1t: "手工好味道", sp1d: "用心制作的美味甜点。",
    sp2t: "浓郁巧克力风味", sp2d: "享受无法抗拒的巧克力美味。",
    sp3t: "精美呈现", sp3d: "非常适合送礼和特别场合。",
    sp4t: "为分享而做", sp4d: "与家人朋友共享难忘的甜点时光。",
    rev_title: "客户评价", rev_note: "示例评价仅用于展示版面，请替换为真实客户反馈。",
    rev1: "巧克力味浓郁，很适合家庭聚会。", rev2: "贴心的礼物，外观精美。", rev3: "通过 WhatsApp 订购很方便。",
    rev_name: "客户姓名", rev_sample: "示例评价",
    cart_title: "您的购物车", cart_empty: "购物车是空的。", subtotal: "小计", total: "合计", clear: "清空购物车", continue: "继续购物",
    checkout: "通过 WhatsApp 发送订单", remove: "删除",
    co_name: "您的姓名", co_phone: "电话号码", co_method: "自取或送货", co_pickup: "自取", co_delivery: "送货", co_address: "送货地址", co_notes: "订单备注",
    err_name: "请输入您的姓名。", err_address: "请输入送货地址。",
    wa_note: "在我们通过 WhatsApp 回复之前，订单尚未确认。本网站不处理付款。",
    contact_title: "联系我们", c_wa: "WhatsApp", c_email: "电子邮件", c_loc: "地址",
    f_name: "姓名", f_email: "电子邮件", f_phone: "电话", f_msg: "留言", f_send: "提交",
    err_required: "此项为必填。", err_email: "请输入有效的电子邮件。", err_phone: "请输入有效的电话号码。",
    f_ok: "信息已检查。此表单尚未连接服务器，因此没有发送任何内容。请通过 WhatsApp 联系我们。",
    btn_wa: "通过 WhatsApp 订购",
    foot_text: "马来西亚用心手工制作的巧克力饼干蛋糕。", foot_links: "快速链接", foot_cats: "分类", rights: "版权所有。", close: "关闭"
  },
  ta: {
    nav_home: "முகப்பு", nav_about: "எங்களைப் பற்றி", nav_products: "தயாரிப்புகள்", nav_specialties: "எங்கள் சிறப்புகள்", nav_reviews: "வாடிக்கையாளர் மதிப்புரைகள்", nav_contact: "தொடர்புக்கு",
    hero_title: "ஒவ்வொரு அடுக்கிலும் மகிழ்ச்சியை சுவையுங்கள்",
    hero_text: "அன்புடன் கைவினையாகத் தயாரிக்கப்பட்ட வீட்டுத் தயாரிப்பு கேக் பாட்டிக்கின் அற்புத சுவையை, செறிந்த சாக்லேட் சுவையுடனும் சரியான இனிப்புடனும் அனுபவியுங்கள்.",
    btn_order: "இப்போதே ஆர்டர் செய்யுங்கள்", btn_explore: "எங்கள் தயாரிப்புகளைப் பாருங்கள்",
    about_title: "அன்புடன் உருவானது, மகிழ்ச்சிக்காக உருவாக்கப்பட்டது",
    about_p1: "Beyba Enterprise என்பது கேக் பாட்டிக்கில் சிறப்புப் பெற்ற மலேசிய வீட்டுத் தயாரிப்பு இனிப்பு வணிகமாகும். (இந்த உரையை உங்கள் சொந்த கதையால் மாற்றவும்.)",
    about_p2: "ஒவ்வொரு கேக் பாட்டிக்கும் எப்படித் தயாரிக்கப்பட்டு வழங்கப்படுகிறது என்பதில் நாங்கள் கவனம் செலுத்துகிறோம்; ஒவ்வொரு ஆர்டரும் உங்களுக்கும் உங்கள் அன்புக்குரியவர்களுக்கும் சிறப்பாக அமையும்.",
    btn_menu: "எங்கள் மெனுவைப் பாருங்கள்",
    prod_title: "எங்கள் தயாரிப்புகள்", prod_note: "மாதிரி தயாரிப்புகள் மற்றும் தற்காலிக விலைகள்.",
    f_all: "அனைத்து தயாரிப்புகள்", f_original: "ஒரிஜினல்", f_premium: "பிரீமியம்", f_cheese: "சீஸ்", f_gift: "பரிசுத் தொகுப்புகள்",
    size_small: "சிறிய பெட்டி", size_large: "பெரிய பெட்டி", size_pack: "பகிர்வுப் பொதி", size_box: "பரிசுப் பெட்டி",
    lbl_size: "அளவு", lbl_qty: "எண்ணிக்கை", btn_details: "விவரங்கள்", btn_add: "கூடையில் சேர்", added: "கூடையில் சேர்க்கப்பட்டது",
    spec_title: "ஏன் Beyba Enterprise",
    sp1t: "வீட்டுத் தயாரிப்பின் சுவை", sp1d: "அக்கறையுடன் தயாரிக்கப்பட்ட சுவையான இனிப்புகள்.",
    sp2t: "செறிந்த சாக்லேட் சுவை", sp2d: "தவிர்க்க முடியாத சாக்லேட் சுவையை அனுபவியுங்கள்.",
    sp3t: "அழகான வழங்கல்", sp3d: "பரிசுகளுக்கும் சிறப்பு நிகழ்வுகளுக்கும் ஏற்றது.",
    sp4t: "பகிர்ந்து உண்ண", sp4d: "குடும்பத்தினருடனும் நண்பர்களுடனும் மறக்க முடியாத இனிப்பு தருணங்களை அனுபவியுங்கள்.",
    rev_title: "வாடிக்கையாளர் மதிப்புரைகள்", rev_note: "இவை அமைப்பைக் காட்டும் மாதிரி மதிப்புரைகள் மட்டுமே. உண்மையான கருத்துகளால் மாற்றவும்.",
    rev1: "செறிந்த சாக்லேட் சுவை, குடும்பக் கூடுகைகளுக்கு ஏற்றது.", rev2: "அழகாகத் தோன்றிய அக்கறையான பரிசு.", rev3: "WhatsApp மூலம் ஆர்டர் செய்வது எளிது.",
    rev_name: "வாடிக்கையாளர் பெயர்", rev_sample: "மாதிரி மதிப்புரை",
    cart_title: "உங்கள் கூடை", cart_empty: "உங்கள் கூடை காலியாக உள்ளது.", subtotal: "துணை மொத்தம்", total: "மொத்தம்", clear: "கூடையை காலி செய்", continue: "தொடர்ந்து வாங்குங்கள்",
    checkout: "WhatsApp மூலம் ஆர்டரை அனுப்பு", remove: "நீக்கு",
    co_name: "உங்கள் பெயர்", co_phone: "தொலைபேசி எண்", co_method: "நேரில் எடுத்தல் அல்லது டெலிவரி", co_pickup: "நேரில் எடுத்தல்", co_delivery: "டெலிவரி", co_address: "டெலிவரி முகவரி", co_notes: "ஆர்டர் குறிப்புகள்",
    err_name: "உங்கள் பெயரை உள்ளிடவும்.", err_address: "டெலிவரி முகவரியை உள்ளிடவும்.",
    wa_note: "WhatsApp-இல் நாங்கள் பதிலளிக்கும் வரை உங்கள் ஆர்டர் உறுதியாகாது. இந்த இணையதளத்தில் பணம் செலுத்தப்படாது.",
    contact_title: "தொடர்புக்கு", c_wa: "WhatsApp", c_email: "மின்னஞ்சல்", c_loc: "இடம்",
    f_name: "பெயர்", f_email: "மின்னஞ்சல்", f_phone: "தொலைபேசி", f_msg: "செய்தி", f_send: "சமர்ப்பி",
    err_required: "இந்த புலம் அவசியம்.", err_email: "சரியான மின்னஞ்சலை உள்ளிடவும்.", err_phone: "சரியான தொலைபேசி எண்ணை உள்ளிடவும்.",
    f_ok: "விவரங்கள் சரிபார்க்கப்பட்டன. இந்தப் படிவம் இன்னும் சேவையகத்துடன் இணைக்கப்படவில்லை, எனவே எதுவும் அனுப்பப்படவில்லை. WhatsApp-இல் எங்களைத் தொடர்பு கொள்ளவும்.",
    btn_wa: "WhatsApp-இல் ஆர்டர் செய்யுங்கள்",
    foot_text: "மலேசியாவில் அக்கறையுடன் தயாரிக்கப்படும் வீட்டுத் தயாரிப்பு கேக் பாட்டிக்.", foot_links: "விரைவு இணைப்புகள்", foot_cats: "வகைகள்", rights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.", close: "மூடு"
  }
};

/* =====================================================================
   PART 4: HELPERS (you normally do not need to edit below this line)
   ===================================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const rm = (n) => "RM" + n.toFixed(2);

// Safe localStorage (some browsers block it)
const store = {
  get(k, fallback) { try { const v = localStorage.getItem(k); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
};

/* ---------- Language system ---------- */
let lang = store.get("lang", "en");
if (!I18N[lang]) lang = "en";               // first visit = English

// t("key") = text for the current language, English if missing
const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
// L("key") = a ready-made <span> that stays translatable
const L = (key) => `<span data-i18n="${key}">${t(key)}</span>`;

// Product text: use the chosen language, else the optional translation service, else English
const trCache = store.get("trCache", {});
const trPending = new Set();
function pick(obj) {
  if (obj[lang]) return obj[lang];
  if (lang !== "en" && CONFIG.translateEndpoint) {
    const key = lang + "|" + obj.en;
    if (trCache[key]) return trCache[key];
    requestTranslation(obj.en, lang, key);
  }
  return obj.en;
}
async function requestTranslation(text, to, key) {
  if (trPending.has(key)) return;
  trPending.add(key);
  try {
    const res = await fetch(CONFIG.translateEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, to }) });
    const data = await res.json();
    if (data.translation) { trCache[key] = data.translation; store.set("trCache", trCache); renderProducts(); renderModal(); }
  } catch (e) { /* keep English fallback */ }
}

// Fill every [data-i18n] element inside "root" with the right text
function translateTree(root) {
  const list = root.matches && root.matches("[data-i18n]") ? [root] : [];
  list.push(...root.querySelectorAll("[data-i18n]"));
  list.forEach((el) => { const v = t(el.dataset.i18n); if (el.textContent !== v) el.textContent = v; });
}

// Watches for new content and translates it. It only reacts to ADDED elements,
// and translating only changes text, so it can never loop forever.
// (New content still needs a data-i18n key, or to go through the translation service.)
new MutationObserver((mutations) => {
  mutations.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) translateTree(n); }));
}).observe(document.body, { childList: true, subtree: true });

function setLanguage(code) {
  lang = I18N[code] ? code : "en";
  store.set("lang", lang);
  document.documentElement.lang = lang;
  $("#langSelect").value = lang;
  translateTree(document.body);
  renderProducts(); renderCart(); renderModal();
}

/* ---------- Business details on the page ---------- */
function fillBusinessInfo() {
  const phone = "+" + CONFIG.whatsappNumber;
  $("#cWa").textContent = phone; $("#fWa").textContent = phone;
  $("#cEmail").innerHTML = `<a href="mailto:${CONFIG.email}">${CONFIG.email}</a>`;
  $("#fEmail").textContent = CONFIG.email;
  $("#cAddr").textContent = CONFIG.address;
  $("#sIg").href = CONFIG.instagram; $("#sFb").href = CONFIG.facebook; $("#sTt").href = CONFIG.tiktok;
  $("#waBtn").href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent("Hello " + CONFIG.businessName + ", I would like to order Kek Batik.")}`;
  $("#year").textContent = new Date().getFullYear();
}

/* =====================================================================
   PART 5: PRODUCTS, FILTERS AND DETAILS POP-UP
   ===================================================================== */
let category = "all";
const sizeOptions = (p) => p.sizes.map((s) => `<option value="${s}" data-i18n="${s}">${t(s)}</option>`).join("");
const qtyBox = (n = 1) => `<span class="qty"><button type="button" data-act="minus" aria-label="-">−</button><span class="qv">${n}</span><button type="button" data-act="plus" aria-label="+">+</button></span>`;
const imgTag = (p, w, h) => `<div class="img-wrap"><img src="${p.image}" alt="${pick(p.name)}" loading="lazy" width="${w}" height="${h}" onerror="this.remove()"></div>`;

function renderProducts() {
  const list = PRODUCTS.filter((p) => category === "all" || p.category === category);
  $("#productGrid").innerHTML = list.map((p) => `
    <article class="card" data-id="${p.id}">
      ${imgTag(p, 400, 300)}
      <div class="card-body">
        <h3>${pick(p.name)}</h3>
        <p>${pick(p.desc)}</p>
        <div class="price">${rm(p.price)}</div>
        <div class="opts"><label>${L("lbl_size")} <select class="sizeSel">${sizeOptions(p)}</select></label>${qtyBox()}</div>
        <div class="btns">
          <button type="button" class="btn small outline" data-act="details" data-i18n="btn_details">${t("btn_details")}</button>
          <button type="button" class="btn small" data-act="add" data-i18n="btn_add">${t("btn_add")}</button>
        </div>
      </div>
    </article>`).join("");
}

function setCategory(cat) {
  category = cat;
  $$("#filters button").forEach((b) => b.classList.toggle("on", b.dataset.cat === cat));
  renderProducts();
}

// +/- buttons change the number shown
function changeQty(box, dir) {
  const v = $(".qv", box); v.textContent = Math.max(1, Math.min(99, Number(v.textContent) + dir));
}

$("#filters").addEventListener("click", (e) => { if (e.target.dataset.cat) setCategory(e.target.dataset.cat); });
$$("[data-cat-link]").forEach((a) => a.addEventListener("click", () => setCategory(a.dataset.catLink)));

$("#productGrid").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-act]"); if (!btn) return;
  const card = btn.closest(".card"); const id = card.dataset.id; const act = btn.dataset.act;
  if (act === "minus") changeQty(card, -1);
  if (act === "plus") changeQty(card, 1);
  if (act === "add") addToCart(id, $(".sizeSel", card).value, Number($(".qv", card).textContent));
  if (act === "details") openModal(id);
});

/* ---------- Product details pop-up ---------- */
const modal = $("#modal");
let modalId = null;
function openModal(id) { modalId = id; renderModal(); if (!modal.open) modal.showModal(); }
function renderModal() {
  const p = PRODUCTS.find((x) => x.id === modalId);
  if (!p || !modal.open && !modalId) return;
  const keepSize = $(".sizeSel", modal) ? $(".sizeSel", modal).value : null;
  modal.innerHTML = `<div class="modal-grid">
    <div class="modal-img img-wrap"><img src="${p.image}" alt="${pick(p.name)}" width="400" height="400" onerror="this.remove()"></div>
    <div class="modal-info">
      <button type="button" class="icon-btn" data-act="close" aria-label="Close">✕</button>
      <h2>${pick(p.name)}</h2><p>${pick(p.desc)}</p><div class="price">${rm(p.price)}</div>
      <label>${L("lbl_size")} <select class="sizeSel">${sizeOptions(p)}</select></label>
      <div class="opts">${L("lbl_qty")} ${qtyBox()}</div>
      <button type="button" class="btn" data-act="add" data-i18n="btn_add">${t("btn_add")}</button>
    </div></div>`;
  if (keepSize) $(".sizeSel", modal).value = keepSize;
}
modal.addEventListener("click", (e) => {
  if (e.target === modal) return modal.close();            // click outside = close
  const btn = e.target.closest("[data-act]"); if (!btn) return;
  const act = btn.dataset.act;
  if (act === "close") modal.close();
  if (act === "minus") changeQty(modal, -1);
  if (act === "plus") changeQty(modal, 1);
  if (act === "add") { addToCart(modalId, $(".sizeSel", modal).value, Number($(".qv", modal).textContent)); modal.close(); }
});
modal.addEventListener("close", () => { modalId = null; });

/* =====================================================================
   PART 6: SHOPPING CART (saved in localStorage so it survives refresh)
   Only the product id, size and quantity are saved. Names and prices are
   looked up again, so price/language changes always show correctly.
   ===================================================================== */
let cart = store.get("cart", []).filter((i) => PRODUCTS.some((p) => p.id === i.id));
const saveCart = () => store.set("cart", cart);

function addToCart(id, size, qty) {
  const found = cart.find((i) => i.id === id && i.size === size);
  if (found) found.qty = Math.min(99, found.qty + qty); else cart.push({ id, size, qty });
  saveCart(); renderCart();
  const b = $("#cartBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  toast(t("added"));
}

function renderCart() {
  let sum = 0, count = 0;
  const html = cart.map((item, idx) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    sum += p.price * item.qty; count += item.qty;
    return `<div class="cart-item">
      <div><b>${pick(p.name)}</b><small>${L(item.size)} · ${rm(p.price)}</small>
        <span class="qty" data-idx="${idx}"><button type="button" data-act="minus" aria-label="-">−</button><span>${item.qty}</span><button type="button" data-act="plus" aria-label="+">+</button></span></div>
      <div><b>${rm(p.price * item.qty)}</b><br><button type="button" class="link" data-act="remove" data-idx="${idx}" data-i18n="remove">${t("remove")}</button></div></div>`;
  }).join("");
  $("#cartItems").innerHTML = cart.length ? html : `<p data-i18n="cart_empty">${t("cart_empty")}</p><button type="button" class="link" data-act="close" data-i18n="continue">${t("continue")}</button>`;
  $("#cartFoot").hidden = !cart.length;
  $("#subtotal").textContent = rm(sum); $("#total").textContent = rm(sum);
  $("#cartCount").textContent = count;
}

$("#cartItems").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-act]"); if (!btn) return;
  const idx = Number(btn.dataset.idx ?? btn.parentElement.dataset.idx); const act = btn.dataset.act;
  if (act === "close") return closeCart();
  if (act === "plus") cart[idx].qty = Math.min(99, cart[idx].qty + 1);
  if (act === "minus") cart[idx].qty = Math.max(1, cart[idx].qty - 1);
  if (act === "remove") cart.splice(idx, 1);
  saveCart(); renderCart();
});
$("#clearCart").addEventListener("click", () => { cart = []; saveCart(); renderCart(); });
$("#keepShopping").addEventListener("click", closeCart);

function openCart() { $("#cart").classList.add("open"); $("#overlay").classList.add("open"); }
function closeCart() { $("#cart").classList.remove("open"); $("#overlay").classList.remove("open"); }
$("#cartBtn").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });

function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.classList.add("show");
  clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove("show"), 1800);
}

/* ---------- WhatsApp checkout ---------- */
const checkoutForm = $("#checkoutForm");
const showErr = (field, key) => {
  const s = field.parentElement.querySelector(".err"); if (!s) return;
  if (key) { s.dataset.i18n = key; s.textContent = t(key); } else { delete s.dataset.i18n; s.textContent = ""; }
};
checkoutForm.elements.method.addEventListener("change", (e) => { $("#addrRow").hidden = e.target.value !== "delivery"; });

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = checkoutForm.elements; let ok = true;
  const delivery = f.method.value === "delivery";
  showErr(f.name, f.name.value.trim() ? "" : "err_name"); if (!f.name.value.trim()) ok = false;
  showErr(f.address, delivery && !f.address.value.trim() ? "err_address" : ""); if (delivery && !f.address.value.trim()) ok = false;
  if (!ok || !cart.length) return;

  // The order message is always written in English so the shop owner can read it easily
  let sum = 0;
  const lines = cart.map((i, n) => {
    const p = PRODUCTS.find((x) => x.id === i.id); sum += p.price * i.qty;
    return `${n + 1}. ${p.name.en} (${I18N.en[i.size]}) x${i.qty} @ ${rm(p.price)} = ${rm(p.price * i.qty)}`;
  });
  const msg = [`*New order request - ${CONFIG.businessName}*`, `Name: ${f.name.value.trim()}`,
    f.phone.value.trim() ? `Phone: ${f.phone.value.trim()}` : "",
    `Pickup/Delivery: ${delivery ? "Delivery" : "Pickup"}`,
    delivery ? `Address: ${f.address.value.trim()}` : "", "", "*Items*", ...lines, "",
    `Subtotal: ${rm(sum)}`, `*Total: ${rm(sum)}*`,
    f.notes.value.trim() ? `Notes: ${f.notes.value.trim()}` : ""].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

/* =====================================================================
   PART 7: CONTACT FORM (checks the details; it does NOT send anywhere yet)
   ===================================================================== */
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target.elements; let ok = true;
  const check = (field, key) => { showErr(field, key); if (key) ok = false; };
  check(f.name, f.name.value.trim() ? "" : "err_required");
  check(f.email, !f.email.value.trim() ? "err_required" : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim()) ? "" : "err_email");
  check(f.phone, f.phone.value.trim() && !/^\+?[\d\s-]{8,16}$/.test(f.phone.value.trim()) ? "err_phone" : "");
  check(f.message, f.message.value.trim() ? "" : "err_required");
  const msg = $("#formMsg");
  if (ok) { msg.dataset.i18n = "f_ok"; msg.textContent = t("f_ok"); } else { delete msg.dataset.i18n; msg.textContent = ""; }
});

/* =====================================================================
   PART 8: MENU, ACTIVE LINK, SCROLL ANIMATIONS, START-UP
   ===================================================================== */
const menu = $("#menu"), burger = $("#burger");
burger.addEventListener("click", () => { const open = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", open); });
menu.addEventListener("click", (e) => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

// Highlight the menu link of the section on screen
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) $$("#menu a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id)); });
}, { rootMargin: "-40% 0px -55% 0px" });
$$("main section").forEach((s) => sectionObserver.observe(s));

// Fade-in when scrolling
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); revealObserver.unobserve(en.target); } });
}, { threshold: 0.15 });
$$(".reveal").forEach((el) => revealObserver.observe(el));

$("#langSelect").addEventListener("change", (e) => setLanguage(e.target.value));

fillBusinessInfo();
renderProducts();
renderCart();
setLanguage(lang);
