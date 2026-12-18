const categories = [
  {
    id: "food",
    name: "Food",
    description: "Order, pay, wait, and explain food needs.",
  },
  {
    id: "move",
    name: "Move",
    description: "Stations, trains, buses, IC cards, and lockers.",
  },
  {
    id: "relax",
    name: "Relax",
    description: "Rest, recover, onsen, and quiet spaces.",
  },
  {
    id: "culture",
    name: "Culture",
    description: "Shrines, photos, entry rules, and local manners.",
  },
  {
    id: "help",
    name: "Get Help",
    description: "Medicine, lost items, ticket machines, and feeling sick.",
  },
];

const guides = [
  {
    slug: "ramen-shop",
    title: "What to Do First at a Ramen Shop in Japan",
    category: "food",
    meta: "At a ramen shop in Japan, the first move is often not to sit down. Learn how to use the ticket machine, wait in line, and order without feeling lost.",
    intro: [
      "If you’re not sure whether to sit down, order, or wait, start here.",
      "Ramen shops move fast, but don’t worry—you only need to know what comes first.",
    ],
    firstMove: "Look near the entrance for a meal ticket machine before you sit down.",
    steps: [
      "Pause near the entrance.",
      "Look for a meal ticket machine.",
      "If there is one, choose your ramen and pay first.",
      "Hand the ticket to staff and wait to be guided.",
    ],
    dont: [
      {
        title: "Don’t sit down before checking the system.",
        body: "At many ramen shops, ordering happens before you take a seat. If you sit first, staff may point you back to the meal ticket machine.",
      },
      {
        title: "Don’t block the entrance while deciding.",
        body: "If there is a line, join the line first and watch what the person ahead of you does.",
      },
    ],
    sayShow: [
      {
        use: "Use when you can’t find the ticket machine.",
        romaji: "Kenbaiki wa doko desu ka?",
        japanese: "券売機はどこですか？",
        english: "Where is the meal ticket machine?",
      },
      {
        use: "Use when you don’t know how to use it.",
        romaji: "Tsukaikata ga wakarimasen.",
        japanese: "使い方がわかりません。",
        english: "I don’t know how to use this.",
      },
    ],
    staff: [
      {
        japanese: "券売機でお願いします。",
        romaji: "Kenbaiki de onegaishimasu.",
        means: "Please use the meal ticket machine.",
        move: "Buy your meal ticket first, then give it to staff.",
      },
      {
        japanese: "食券を買ってください。",
        romaji: "Shokken o katte kudasai.",
        means: "Please buy a meal ticket.",
        move: "Look for the machine near the entrance.",
      },
    ],
    stuck:
      "Look for photos on the machine. If there is no English, use camera translation. If the shop is busy and you want the simplest choice, choose a basic ramen option instead of a complicated topping set.",
    note:
      "Ramen shops are often designed for quick meals. Staff may not explain everything slowly, especially during busy hours. This is normal.",
  },
  {
    slug: "izakaya",
    title: "How to Order at an Izakaya Without Feeling Lost",
    category: "food",
    meta: "At an izakaya in Japan, staff may ask for your first drink before you are ready to order food. Learn what to do first, what otoshi means, and how to ask for the bill.",
    intro: [
      "If you just sat down at an izakaya and staff is already waiting for your order, don’t panic.",
      "Your first move is not to choose every dish. Start by choosing one drink.",
    ],
    firstMove: "Choose your first drink before choosing all your food.",
    steps: [
      "Wait for staff to show you to a seat.",
      "Choose your first drink.",
      "Don’t be surprised if a small starter arrives automatically.",
      "Order a few dishes to share.",
      "Ask for the bill when you are ready to leave.",
    ],
    dont: [
      {
        title: "Don’t wait too long before ordering anything.",
        body: "At many izakaya, staff may ask for your first drink soon after you sit down. You can take more time with the food menu after that.",
      },
      {
        title: "Don’t assume the small starter is free.",
        body: "Many izakaya serve a small dish called otoshi. It is usually part of the seating charge or table charge.",
      },
    ],
    sayShow: [
      {
        use: "Use when you want a draft beer first.",
        romaji: "Nama biiru onegaishimasu.",
        japanese: "生ビールお願いします。",
        english: "Draft beer, please.",
      },
      {
        use: "Use when you want a cola.",
        romaji: "Koora onegaishimasu.",
        japanese: "コーラお願いします。",
        english: "Cola, please.",
      },
      {
        use: "Use when you want ginger ale.",
        romaji: "Jinjaa eeru onegaishimasu.",
        japanese: "ジンジャーエールお願いします。",
        english: "Ginger ale, please.",
      },
      {
        use: "Use when you want to ask about non-alcoholic drinks.",
        romaji: "Arukooru nashi no nomimono wa arimasu ka?",
        japanese: "アルコールなしの飲み物はありますか？",
        english: "Do you have non-alcoholic drinks?",
      },
    ],
    staff: [
      {
        japanese: "お飲み物はいかがですか？",
        romaji: "Onomimono wa ikaga desu ka?",
        means: "What would you like to drink?",
        move: "Choose one drink first, even if you are still choosing food.",
      },
      {
        japanese: "お通しです。",
        romaji: "Otoshi desu.",
        means: "This is the small starter or table charge dish.",
        move: "This is often part of the table charge. If you cannot eat it, tell staff before touching it.",
      },
      {
        japanese: "ラストオーダーです。",
        romaji: "Rasuto oodaa desu.",
        means: "Last order.",
        move: "Order anything else now, or say you are okay.",
      },
    ],
    stuck:
      "If you drink alcohol, a draft beer is an easy first order. If not, cola, ginger ale, or another non-alcoholic drink is fine. For food, start with two or three simple dishes. You can order more later.",
    note:
      "An izakaya is more like a casual drinking restaurant than a quiet dinner spot. It is normal to order in rounds.",
  },
  {
    slug: "restaurant-full",
    title: "What to Do When a Japanese Restaurant Says “We’re Full”",
    category: "food",
    meta: "When a restaurant in Japan says it is full, it may not always be a simple invitation to wait. Learn what to do first, how to ask once, and when to move on.",
    intro: [
      "If a restaurant in Japan says it is full, it can be hard to know what they really mean.",
      "Sometimes it means you can wait. Sometimes it means they cannot take more customers today. If the answer is unclear, it may be easier to look for another option nearby.",
    ],
    firstMove: "Ask once if waiting is possible, then move on if the answer is unclear.",
    steps: [
      "Step away from the entrance so you are not blocking others.",
      "Ask if waiting is possible.",
      "If staff gives you a clear wait time, decide if you want to wait.",
      "If the answer is unclear, it may be easier to look for another option nearby.",
      "Thank them and find another option nearby.",
    ],
    dont: [
      {
        title: "Don’t keep asking again and again.",
        body: "If staff avoids giving a wait time or says it is difficult, they may not be able to seat you.",
      },
      {
        title: "Don’t stand directly in the doorway while deciding.",
        body: "Small restaurants often have narrow entrances. Step aside first, then check your next option.",
      },
    ],
    sayShow: [
      {
        use: "Use when you want to ask if waiting is okay.",
        romaji: "Matte mo ii desu ka?",
        japanese: "待ってもいいですか？",
        english: "Can we wait?",
      },
      {
        use: "Use when you want to ask how long it will take.",
        romaji: "Dono kurai kakarimasu ka?",
        japanese: "どのくらいかかりますか？",
        english: "How long will it take?",
      },
    ],
    staff: [
      {
        japanese: "満席です。",
        romaji: "Manseki desu.",
        means: "We’re full.",
        move: "Ask once if you can wait.",
      },
      {
        japanese: "ちょっと難しいです。",
        romaji: "Chotto muzukashii desu.",
        means: "It may be difficult.",
        move: "If they do not offer a wait time, it may be better to look for another option nearby.",
      },
      {
        japanese: "ご予約でいっぱいです。",
        romaji: "Goyoyaku de ippai desu.",
        means: "We are fully booked.",
        move: "Thank them and leave.",
      },
    ],
    stuck:
      "If staff gives a number like 20 minutes or 30 minutes, waiting is probably okay. If they do not give a wait time or offer a waiting option, it may be easier to look for another option nearby.",
    note:
      "At small restaurants, staff may use soft language when they cannot seat more customers. If the answer stays unclear, it is usually best to look for another option nearby.",
  },
  {
    slug: "how-to-pay",
    title: "How to Pay at Restaurants and Shops in Japan",
    category: "food",
    meta: "Not sure where to pay in Japan? Learn whether to pay at the register, at your seat, with a tray, by card, or in cash, and why you should not tip.",
    intro: [
      "If you finished eating or shopping in Japan and don’t know where to pay, look around before taking out your wallet.",
      "In many places, payment happens at the register. Some restaurants use a bill slip from your table.",
    ],
    firstMove: "Look for the register before trying to pay at your seat.",
    steps: [
      "Check if there is a bill slip on your table or tray.",
      "If there is one, take it to the register.",
      "If there is no bill slip, look for a register or ask staff.",
      "Place your cash or card on the payment tray if there is one.",
      "Take your receipt and change before you leave.",
    ],
    dont: [
      {
        title: "Don’t leave money on the table unless the system clearly works that way.",
        body: "In many restaurants and shops, payment should happen at the register.",
      },
      {
        title: "Don’t tip.",
        body: "Tipping is not expected in Japan and can confuse staff. A simple thank you is enough.",
      },
    ],
    sayShow: [
      {
        use: "Use when you want the bill.",
        romaji: "Okaikei onegaishimasu.",
        japanese: "お会計お願いします。",
        english: "The bill, please.",
      },
      {
        use: "Use when you want to ask if cards are accepted.",
        romaji: "Kaado wa tsukaemasu ka?",
        japanese: "カードは使えますか？",
        english: "Can I pay by card?",
      },
      {
        use: "Use when you want to ask if it is cash only.",
        romaji: "Genkin dake desu ka?",
        japanese: "現金だけですか？",
        english: "Is it cash only?",
      },
    ],
    staff: [
      {
        japanese: "お会計ですか？",
        romaji: "Okaikei desu ka?",
        means: "Are you paying?",
        move: "Say yes or show your bill slip.",
      },
      {
        japanese: "レジでお願いします。",
        romaji: "Reji de onegaishimasu.",
        means: "Please pay at the register.",
        move: "Take your bill slip or items to the register.",
      },
      {
        japanese: "現金のみです。",
        romaji: "Genkin nomi desu.",
        means: "Cash only.",
        move: "Pay with cash. If you do not have enough, ask staff what to do.",
      },
    ],
    stuck:
      "Look for the small tray or payment terminal near the register. Many places use a tray for cash, coins, and receipts. If you pay by card, staff may ask you to insert or tap it yourself.",
    note:
      "Payment in Japan is often quiet and structured. The tray helps make the exchange clear and polite.",
  },
  {
    slug: "oshibori",
    title: "Why Did They Give Me a Tiny Wet Towel?",
    categoryCardTitle: "Use an oshibori",
    categoryCardDescription: "A tiny wet towel arrives before the food.",
    category: "food",
    meta: "A small wet towel called an oshibori often arrives before your meal in Japan. Learn what it is for, how to use it, and why it may be warm or cold.",
    intro: [
      "Before your food arrives, the restaurant gives you a small rolled-up towel. It may be warm. It may be cold. It may arrive in a plastic wrapper or on a little tray.",
      "This is not the first course. It is an oshibori, and its official mission is to make your hands feel like they have also checked into the restaurant.",
    ],
    firstMove: "Use the oshibori to wipe your hands, then fold or roll it and place it beside you.",
    steps: [
      "Wipe your hands before eating.",
      "Fold the towel and leave it beside your plate.",
    ],
    staff: [
      {
        japanese: "おしぼり",
        romaji: "Oshibori",
        means: "A wet hand towel.",
        move: "Use it for your hands before eating.",
      },
      {
        japanese: "温かいおしぼり",
        romaji: "Atatakai oshibori",
        means: "A warm oshibori.",
        move: "Enjoy the tiny hand sauna.",
      },
      {
        japanese: "冷たいおしぼり",
        romaji: "Tsumetai oshibori",
        means: "A cold oshibori.",
        move: "On a hot day, this may be the best thing on the table—and the food has not even arrived yet.",
      },
    ],
    stuck:
      "A cloth oshibori may arrive on a tray. A disposable one may look like a small white packet. Its main job is simple: clean your hands. After that, leave it folded beside you.",
    note:
      "An oshibori is practical, but its temperature can also be part of the welcome. Warm towels feel comforting in winter. Cold towels feel refreshing in summer. It is a tiny piece of seasonal hospitality—delivered before you have ordered anything.",
  },
  {
    slug: "cook-at-table",
    title: "Why Am I Cooking My Own Dinner at a Restaurant?",
    categoryCardTitle: "Cook at the table",
    categoryCardDescription: "Sometimes dinner promotes you to chef.",
    category: "food",
    meta: "At some yakiniku, shabu-shabu, sukiyaki, and okonomiyaki restaurants in Japan, cooking is part of the meal. Learn how to tell when it is your turn.",
    intro: [
      "You order dinner. The restaurant brings raw ingredients, metal tongs, and a hot grill. Congratulations. You have been promoted to chef without an interview.",
      "At yakiniku, shabu-shabu, sukiyaki, and some okonomiyaki restaurants, cooking can be part of the meal. But the system changes from place to place.",
    ],
    firstMove: "Pause for a moment and check whether staff starts cooking or leaves the ingredients with you.",
    steps: [
      "Watch whether staff starts cooking or leaves the tools with you.",
      "If it is your turn, use the provided tongs for raw ingredients.",
      "Ask staff if you are unsure whether something is ready.",
    ],
    sayShow: [
      {
        use: "Use when you are unsure who cooks the food.",
        romaji: "Kore wa jibun de yakimasu ka?",
        japanese: "これは自分で焼きますか？",
        english: "Do I cook this myself?",
      },
      {
        use: "Use when you want to check if the food is ready.",
        romaji: "Mou taberaremasu ka?",
        japanese: "もう食べられますか？",
        english: "Can I eat this now?",
      },
      {
        use: "Use when you want staff to demonstrate.",
        romaji: "Yarikata o oshiete kudasai.",
        japanese: "やり方を教えてください。",
        english: "Please show me how to do it.",
      },
    ],
    staff: [
      {
        japanese: "こちらで焼きます。",
        romaji: "Kochira de yakimasu.",
        means: "We will cook it for you.",
        move: "Relax. You have been returned to customer status.",
      },
      {
        japanese: "ご自分で焼いてください。",
        romaji: "Gojibun de yaite kudasai.",
        means: "Please cook it yourself.",
        move: "Use the grill and tools provided.",
      },
      {
        japanese: "よく焼いてください。",
        romaji: "Yoku yaite kudasai.",
        means: "Please cook it thoroughly.",
        move: "Give the food more time on the grill.",
      },
    ],
    stuck:
      "Ask staff before improvising. They would usually prefer to demonstrate the system before your okonomiyaki becomes abstract art.",
    note:
      "At these restaurants, cooking is not unfinished service. It is part of the experience. The table becomes a small shared kitchen, and the meal gives everyone something to do while they talk. You did not accidentally enter the staff area. The staff area came to you.",
  },
  {
    slug: "three-step-onigiri",
    title: "Why Does an Onigiri Need Three Steps to Open?",
    categoryCardTitle: "Three-Step Onigiri",
    categoryCardDescription: "Open a rice ball without losing the seaweed—or your confidence.",
    category: "food",
    meta: "Why do some Japanese onigiri wrappers have three numbered steps? Learn how the package keeps the seaweed crisp and how to open it.",
    intro: [
      "You bought one of Japan’s simplest foods: rice, filling, and seaweed. So why does the wrapper look like a three-stage escape puzzle?",
      "The numbers keep the rice and seaweed apart until the last possible moment, so the seaweed stays crisp.",
    ],
    firstMove: "Find the numbers on the wrapper and follow them in order: 1, 2, then 3.",
    steps: [
      "Pull tab 1 down and around.",
      "Slide out sides 2 and 3.",
      "Fold the seaweed around the rice.",
    ],
    tip: "Packaging varies, so follow the arrows printed on the onigiri in front of you.",
    staff: [
      {
        japanese: "1・2・3",
        romaji: "Ichi, ni, san",
        means: "The order for opening the wrapper.",
        move: "Start with 1, even if tab 3 looks more interesting.",
      },
      {
        japanese: "こちらからお開けください",
        romaji: "Kochira kara oake kudasai",
        means: "Open from here.",
        move: "Look for the arrow beside it.",
      },
      {
        japanese: "のり",
        romaji: "Nori",
        means: "Seaweed.",
        move: "The wrapper may be keeping it separate from the rice.",
      },
      {
        japanese: "鮭",
        romaji: "Sake",
        means: "Salmon.",
        move: "A classic onigiri filling.",
      },
      {
        japanese: "ツナマヨ",
        romaji: "Tsuna mayo",
        means: "Tuna mayonnaise.",
        move: "One of the easiest fillings to recognize.",
      },
      {
        japanese: "梅",
        romaji: "Ume",
        means: "Pickled plum.",
        move: "Small, sour, salty, and much more dramatic than it looks.",
      },
    ],
    stuck:
      "Put the onigiri down and look for the printed numbers again. If the wrapper tears, simply wrap the seaweed around the rice yourself. It may no longer look engineered, but it will still taste like lunch.",
    note:
      "The wrapper solves a very specific problem: rice is moist, but many people want the seaweed crisp. Instead of choosing one texture, the package lets you combine them at the final moment. It is less like opening a snack and more like completing a tiny food project.",
  },
  {
    slug: "empty-coffee-cup",
    title: "Why Did the Cashier Give Me an Empty Coffee Cup?",
    categoryCardTitle: "Empty Coffee Cup",
    categoryCardDescription: "Turn the empty cup into convenience-store coffee.",
    category: "food",
    meta: "Why did a Japanese convenience store give you an empty coffee cup? Match the cup with the self-service machine and finish making your drink.",
    intro: [
      "You ordered coffee. You paid for coffee. The cashier handed you an empty cup.",
      "This may feel like the shortest café scam in history, but the coffee is usually waiting at a self-service machine nearby.",
    ],
    firstMove: "Check the drink type and size on your cup, then find the matching option on the coffee machine.",
    steps: [
      "Put the cup under the nozzle.",
      "Press the option that matches the drink and size printed on the cup.",
    ],
    tip:
      "For iced coffee, some stores have cups filled with ice in a freezer. The exact system varies, so let the cup and machine labels guide you.",
    sayShow: [
      {
        use: "Use while pointing to a machine option.",
        romaji: "Kono botan de ii desu ka?",
        japanese: "このボタンでいいですか？",
        english: "Is this the right button?",
      },
      {
        use: "Use at the register.",
        romaji: "Hotto koohii o hitotsu onegaishimasu.",
        japanese: "ホットコーヒーを一つお願いします。",
        english: "One hot coffee, please.",
      },
      {
        use: "Use when you have the cup but cannot find the coffee.",
        romaji: "Koohii mashin wa doko desu ka?",
        japanese: "コーヒーマシンはどこですか？",
        english: "Where is the coffee machine?",
      },
    ],
    staff: [
      {
        japanese: "ホット",
        romaji: "Hotto",
        means: "Hot.",
        move: "Match this with a hot-drink cup.",
      },
      {
        japanese: "アイス",
        romaji: "Aisu",
        means: "Iced.",
        move: "Look for a cup containing ice.",
      },
      {
        japanese: "レギュラー / R",
        romaji: "Regyuraa",
        means: "Regular size.",
        move: "Match the letter or size shown on your cup.",
      },
      {
        japanese: "ラージ / L",
        romaji: "Raaji",
        means: "Large size.",
        move: "Check that your cup is also marked L.",
      },
      {
        japanese: "カフェラテ",
        romaji: "Kafe rate",
        means: "Café latte.",
        move: "Check that this is the drink you ordered.",
      },
      {
        japanese: "濃いめ",
        romaji: "Koime",
        means: "Stronger.",
        move: "Choose this if you want a stronger taste.",
      },
    ],
    stuck:
      "Compare the words or symbols on the cup with the machine screen. If it is still unclear, show the cup to the cashier and point to the machine. Convenience-store coffee sometimes comes with two-step authentication: first the cashier, then the coffee machine.",
    note:
      "The cashier handles the purchase, the machine handles the brewing, and you perform the final step. The empty cup is not a mistake. It is an invitation to finish making your own coffee.",
  },
  {
    slug: "konbini-egg-sandwich",
    title: "Why Is Everyone Talking About the Konbini Egg Sandwich?",
    categoryCardTitle: "Konbini Egg Sandwich",
    categoryCardDescription: "Meet the quiet sandwich with the very loud fan club.",
    category: "food",
    meta: "Why is the Japanese convenience-store egg sandwich so popular? Find the classic version, recognize the label, and try the konbini favorite.",
    intro: [
      "You came to Japan expecting sushi, ramen, and perhaps a beautifully arranged traditional meal. Then someone tells you to visit a convenience store and buy a pale sandwich made with eggs.",
      "The egg sandwich may be one of the quietest-looking foods in the store, but its fan club is surprisingly loud.",
    ],
    firstMove: "Look for たまごサンド in the refrigerated sandwich section and start with the classic version.",
    steps: [
      "Find たまごサンド in the refrigerated case.",
      "Start with the classic creamy version.",
    ],
    staff: [
      {
        japanese: "たまごサンド",
        romaji: "Tamago sando",
        means: "Egg sandwich.",
        move: "This is the classic name to look for.",
      },
      {
        japanese: "たまご",
        romaji: "Tamago",
        means: "Egg.",
        move: "Useful when scanning the sandwich labels.",
      },
      {
        japanese: "厚焼き玉子",
        romaji: "Atsuyaki tamago",
        means: "Thick Japanese omelet.",
        move: "Expect a firmer, more omelet-like filling.",
      },
      {
        japanese: "だし巻き",
        romaji: "Dashimaki",
        means: "Rolled omelet made with dashi.",
        move: "It may be softer and more savory than a typical egg sandwich.",
      },
      {
        japanese: "消費期限",
        romaji: "Shoohi kigen",
        means: "Use-by date.",
        move: "Check this when buying refrigerated food.",
      },
    ],
    stuck:
      "Stock varies by store and time of day. If the egg sandwiches are gone, try another convenience store or return later. Opening a second branch of your egg-sandwich investigation is a perfectly valid travel decision.",
    note:
      "The egg sandwich shows how seriously Japanese convenience stores can take an ordinary food. There is no dramatic presentation or complicated eating method. The surprise is how much attention can fit between two very soft slices of bread.",
  },
  {
    slug: "hot-snacks",
    title: "Why Is the Best Snack Hiding Behind the Register?",
    categoryCardTitle: "Hot Snacks",
    categoryCardDescription: "Order fried chicken, croquettes, or steamed buns from the warm case.",
    category: "food",
    meta: "How do you order hot snacks from behind the register at a Japanese convenience store? Point, use one simple phrase, and enjoy fried chicken, croquettes, or steamed buns.",
    intro: [
      "You have already chosen your drink and snacks when you notice fried chicken, croquettes, and steamed buns sitting in a warm display beside the cashier.",
      "They look close enough to choose but just far enough away to create a new question: How do I get one of those?",
    ],
    firstMove: "Point to the item in the heated display and say, “Kore o hitotsu kudasai.”",
    steps: [
      "Point to the item you want.",
      "Say, “Kore o hitotsu kudasai.”",
    ],
    tip:
      "The selection changes by store, time, and season. An empty space may simply mean that today’s popular snack was faster than you.",
    sayShow: [
      {
        use: "Point to the item while saying it.",
        romaji: "Kore o hitotsu kudasai.",
        japanese: "これを一つください。",
        english: "One of these, please.",
      },
      {
        use: "Use when the item is easy to identify.",
        romaji: "Furaido chikin o hitotsu onegaishimasu.",
        japanese: "フライドチキンを一つお願いします。",
        english: "One fried chicken, please.",
      },
      {
        use: "Use when you cannot see one in the case.",
        romaji: "Nikuman wa arimasu ka?",
        japanese: "肉まんはありますか？",
        english: "Do you have nikuman?",
      },
      {
        use: "Use when one hot snack has somehow become two.",
        romaji: "Futatsu kudasai.",
        japanese: "二つください。",
        english: "Two, please.",
      },
    ],
    staff: [
      {
        japanese: "フライドチキン",
        romaji: "Furaido chikin",
        means: "Fried chicken.",
        move: "A classic convenience-store hot snack.",
      },
      {
        japanese: "からあげ",
        romaji: "Karaage",
        means: "Japanese fried chicken.",
        move: "Usually smaller pieces rather than one large fillet.",
      },
      {
        japanese: "肉まん",
        romaji: "Nikuman",
        means: "Steamed bun with a savory meat filling.",
        move: "Especially tempting on a cold day.",
      },
      {
        japanese: "コロッケ",
        romaji: "Korokke",
        means: "Croquette.",
        move: "Usually crispy outside and soft inside.",
      },
      {
        japanese: "売り切れ",
        romaji: "Urikire",
        means: "Sold out.",
        move: "Choose another snack and begin a new favorite.",
      },
    ],
    stuck:
      "Point through the display and hold up one finger. You do not need to know the product’s full Japanese name. At the hot-snack counter, pointing is not a backup plan. It is fully supported ordering technology.",
    note:
      "The hot display turns a convenience store into a tiny kitchen. You can walk in for a bottle of water and leave with hot fried chicken or a steamed bun you had not planned to meet. That is part of the danger—and the charm—of the Japanese konbini.",
  },
  {
    slug: "onsen-sento",
    title: "What to Do First at an Onsen or Sento",
    categoryCardTitle: "Use an onsen or sento",
    category: "relax",
    meta: "At an onsen or sento in Japan, the order matters: shoes, payment, changing, washing, and bathing. Learn what to do first and what not to do.",
    intro: [
      "If you arrive at an onsen or sento in Japan and suddenly feel unsure, you are not alone.",
      "The basic flow is easier once you know the order. The most important thing is to notice where shoes come off, where you pay, and where you wash before bathing.",
    ],
    firstMove: "Take off your shoes before entering the changing or bathing area.",
    steps: [
      "Remove your shoes where others do.",
      "Pay or show your ticket.",
      "Enter the correct changing room by checking the signs.",
      "Wash your body before entering the bath.",
      "Enter the bath without a towel or swimsuit unless the facility says otherwise.",
    ],
    dont: [
      {
        title: "Don’t enter the bath before washing.",
        body: "At Japanese baths, you wash your body first at the shower area. The bath itself is for soaking, not washing.",
      },
      {
        title: "Don’t put your towel in the bath water.",
        body: "Keep your small towel outside the water. You can place it on your head or leave it in a safe spot outside the bath.",
      },
      {
        title: "Don’t wear a swimsuit unless the facility clearly allows it.",
        body: "Most traditional onsens and sento are nude bathing spaces separated by gender.",
      },
    ],
    sayShow: [
      {
        use: "Use when it is your first time and you need help.",
        romaji: "Hajimete desu.",
        japanese: "初めてです。",
        english: "It’s my first time.",
      },
      {
        use: "Use when you need to check the tattoo policy before paying.",
        romaji: "Tattoo ga atte mo riyou dekimasu ka?",
        japanese: "タトゥーがあっても利用できますか？",
        english: "Can I use this facility if I have a tattoo?",
      },
      {
        use: "Use when you are unsure where shoes come off.",
        romaji: "Doko de kutsu o nugeba ii desu ka?",
        japanese: "どこで靴を脱げばいいですか？",
        english: "Where do I take off my shoes?",
      },
      {
        use: "Use when you need a towel.",
        romaji: "Taoru wa arimasu ka?",
        japanese: "タオルはありますか？",
        english: "Do you have towels?",
      },
    ],
    staff: [
      {
        japanese: "靴を脱いでください。",
        romaji: "Kutsu o nuide kudasai.",
        means: "Please take off your shoes.",
        move: "Look for the shoe area or shoe locker.",
      },
      {
        japanese: "体を洗ってから入ってください。",
        romaji: "Karada o aratte kara haitte kudasai.",
        means: "Please wash your body before entering the bath.",
        move: "Go to the shower area before entering the bath.",
      },
    ],
    stuck:
      "Watch the order of movement. Shoes come off first. Clothes come off in the changing room. Washing happens before the bath. The bath is for quiet soaking.",
    note:
      "Onsen and sento are shared quiet spaces. The rules keep the water clean and the space comfortable for everyone.",
  },
  {
    slug: "short-break",
    title: "Where to Take a Short Break in Japan",
    categoryCardTitle: "Take a short break",
    category: "relax",
    meta: "When Japan travel days get tiring, find a place to sit, cool down, and recover without blocking shops, paths, or entrances.",
    intro: [
      "Japan travel can mean long walking days. If you need a quick rest, look for places where sitting is clearly allowed.",
      "Choose a place meant for sitting—not an entrance or narrow walkway.",
    ],
    firstMove: "Look for a cafe, park, bench, or rest area where sitting is allowed.",
    steps: [
      "Step out of the main flow of people.",
      "Look for a cafe, bench, park, station seating area, or mall rest area.",
      "If it is a cafe, order before you sit unless signs show a different system.",
      "At shrines or temples, sit only where benches or rest areas are clearly provided.",
    ],
    dont: [
      {
        title: "Don’t sit for a long time in front of convenience stores or shop entrances unless seating is clearly provided.",
        body: "If you need a longer rest, look for a cafe, bench, park, station seating area, or mall seating area.",
      },
      {
        title: "Don’t block doors, narrow paths, stairs, or ticket gates.",
        body: "Move to the side and keep entrances clear.",
      },
    ],
    sayShow: [
      {
        use: "Use when you want to check if sitting is okay.",
        romaji: "Koko ni suwatte mo daijoubu desu ka?",
        japanese: "ここに座っても大丈夫ですか？",
        english: "Is it okay to sit here?",
      },
      {
        use: "Use when you need a nearby place to rest.",
        romaji: "Kyuukei dekiru basho wa arimasu ka?",
        japanese: "休憩できる場所はありますか？",
        english: "Is there a place where I can take a break?",
      },
      {
        use: "Use if you feel physically unwell.",
        romaji: "Kibun ga warui desu.",
        japanese: "気分が悪いです。",
        english: "I feel unwell.",
      },
    ],
    staff: [
      {
        japanese: "こちらで休憩できます。",
        romaji: "Kochira de kyuukei dekimasu.",
        means: "You can take a break here.",
        move: "Use the indicated area and keep bags close.",
      },
      {
        japanese: "店内をご利用の場合はご注文をお願いします。",
        romaji: "Tennai o goriyou no baai wa gochuumon o onegaishimasu.",
        means: "Please order if you use the seating inside.",
        move: "Order first, then sit down.",
      },
      {
        japanese: "ここは通路です。",
        romaji: "Koko wa tsuuro desu.",
        means: "This is a walkway.",
        move: "Move aside and find another rest spot.",
      },
    ],
    stuck:
      "Look for a department store, shopping mall, park, cafe, or station seating area. On very hot days, a staffed indoor place may be safer than resting outside. If you feel unwell, ask staff for help.",
    note:
      "In Japan, it is usually best to sit only where seating is clearly provided. If a spot looks like an entrance, walkway, or private step, keep moving and look for a clearer rest area.",
  },
  {
    slug: "japanese-toilet-buttons",
    title: "Go Ahead—Press the Buttons on a Japanese Toilet",
    categoryCardTitle: "Try a Japanese toilet",
    categoryCardDescription: "Find Stop and Call first—then try the buttons.",
    category: "relax",
    meta: "Japanese toilets are famous for heated seats, water jets, privacy sounds, and rows of buttons. Learn the two controls to find first, then enjoy trying the rest.",
    intro: [
      "Japanese toilets are famous for having more buttons than some elevators: heated seats, water jets, adjustable pressure, adjustable position, privacy sounds, and automatic flushing.",
      "You could ignore all of it and use the toilet normally. But where is the fun in that? Most of the buttons are there to make the experience more comfortable. Once you know two important controls, you can sit down and start experimenting.",
    ],
    firstMove: "Find 止 and 呼出 first. One stops the adventure. The other calls a real person. After that, try the buttons.",
    steps: [
      "Find 止. Leave 呼出 for situations where you really need help.",
      "Sit down, try the other buttons, and press 止 to stop.",
    ],
    staff: [
      {
        japanese: "止",
        romaji: "Tome",
        means: "Stop.",
        move: "Remember this one first. It stops the washing function.",
      },
      {
        japanese: "おしり",
        romaji: "Oshiri",
        means: "Rear wash.",
        move: "Press it while seated and meet the feature Japanese toilets are famous for.",
      },
      {
        japanese: "ビデ",
        romaji: "Bide",
        means: "Bidet wash.",
        move: "This provides a gentler front wash.",
      },
      {
        japanese: "弱 / 強",
        romaji: "Jaku / Kyou",
        means: "Weaker / Stronger.",
        move: "Adjust the water pressure. Starting with 弱 makes the surprise slightly less dramatic.",
      },
      {
        japanese: "前 / 後",
        romaji: "Mae / Ushiro",
        means: "Forward / Back.",
        move: "Adjust the position of the water jet.",
      },
      {
        japanese: "音 / 流水音",
        romaji: "Oto / Ryuusui-on",
        means: "Sound / Flushing-water sound.",
        move: "Press it for a little extra privacy. It plays water sounds but does not necessarily flush the toilet.",
      },
      {
        japanese: "流す",
        romaji: "Nagasu",
        means: "Flush.",
        move: "This is the actual flush control. It may also be a lever or wall sensor.",
      },
      {
        japanese: "呼出",
        romaji: "Yobidashi",
        means: "Call for assistance.",
        move: "This may alert staff or call for help. Save it for when you really need assistance.",
      },
    ],
    stuck:
      "Press 止. That is the universal escape button for the wash functions. If nothing happens when you press a wash button, sit properly on the seat; many toilets use a seat sensor. If you hear flushing sounds but the toilet has not actually flushed, you may have activated the privacy sound. Look for a separate 流す button, lever, or sensor.",
    note:
      "The privacy-sound feature is often associated with the name Otohime, or “Sound Princess.” It was developed because some people repeatedly flushed real water to cover bathroom sounds. Playing a recording provided the same privacy while using less water. A Japanese toilet may be the only travel experience where getting sprayed unexpectedly still counts as cultural discovery.",
  },
  {
    slug: "ryokan-futon",
    title: "Why Did a Futon Appear While You Were at Dinner?",
    categoryCardTitle: "Stay at a ryokan",
    categoryCardDescription: "Your room may turn into a bedroom while you eat.",
    category: "relax",
    meta: "A traditional ryokan room may have no bed when you arrive, then change while you are at dinner. Learn how meals, baths, yukata, and futon preparation fit together.",
    intro: [
      "When you first enter a ryokan room, you may wonder where the bed is. There is tatami flooring, a low table, tea, and perhaps a lovely view—but no bed.",
      "Then you leave for dinner and return to find futons waiting on the floor. Your room has changed genres while you were eating.",
    ],
    firstMove: "At check-in, confirm the meal and bath times. The room—and the futon—will usually follow the ryokan’s schedule.",
    steps: [
      "Confirm the meal and bath times at check-in.",
      "If the room has no bed yet, do nothing—staff may prepare the futon while you are at dinner.",
    ],
    sayShow: [
      {
        use: "Use when you want to confirm the dinner time.",
        romaji: "Yuushoku wa nanji desu ka?",
        japanese: "夕食は何時ですか？",
        english: "What time is dinner?",
      },
      {
        use: "Use when you want to check the bathing hours.",
        romaji: "Ofuro wa nanji made desu ka?",
        japanese: "お風呂は何時までですか？",
        english: "Until what time is the bath open?",
      },
      {
        use: "Use when the room system is unclear.",
        romaji: "Futon wa jibun de shikimasu ka?",
        japanese: "布団は自分で敷きますか？",
        english: "Do I lay out the futon myself?",
      },
    ],
    staff: [
      {
        japanese: "お食事の間にお布団を敷きます。",
        romaji: "Oshokuji no aida ni ofuton o shikimasu.",
        means: "We will prepare your futon while you are having dinner.",
        move: "Leave the room normally and enjoy your meal.",
      },
      {
        japanese: "浴衣はお部屋にあります。",
        romaji: "Yukata wa oheya ni arimasu.",
        means: "The yukata is in your room.",
        move: "Check the closet, drawer, or basket.",
      },
      {
        japanese: "夕食は六時からです。",
        romaji: "Yuushoku wa rokuji kara desu.",
        means: "Dinner starts at six.",
        move: "Arrive at the dining room or be ready in your room at that time.",
      },
    ],
    stuck:
      "Ryokan routines vary. Meals may be served in your room or in a dining area, and some places ask guests to prepare their own futons. Ask at check-in. This is not a test of whether you secretly understand traditional Japanese hospitality.",
    note:
      "A traditional tatami room is not permanently a bedroom. During the day it can be a sitting room. At dinner it may become a private dining room. At night, the table moves and the futons come out. The bed did not arrive late—the room simply was not finished becoming a bedroom yet.",
  },
  {
    slug: "local-bus",
    title: "How to Ride a Local Bus in Japan",
    categoryCardTitle: "Ride a local bus",
    category: "move",
    meta: "Local buses in Japan can be confusing because boarding doors and payment systems vary. Learn what to do first, when to take a ticket, and how to pay.",
    intro: [
      "If a local bus arrives in Japan and you don’t know whether to enter from the front or the back, pause for one second.",
      "The system can change depending on the city or bus company. Your best first move is to watch how other passengers board.",
    ],
    firstMove: "Watch where other passengers board, then use the same door.",
    steps: [
      "Check which door other passengers use.",
      "If you board from the back, take a numbered ticket if there is one.",
      "Press the stop button before your stop.",
      "Check the fare display near the driver.",
      "Prepare coins or an IC card before you pay.",
      "Pay when you get off, unless the local system is pay-first.",
    ],
    dont: [
      {
        title: "Don’t assume every bus works the same way.",
        body: "Some buses are pay-first. Some are pay-when-you-get-off. Some use a flat fare. Others use numbered tickets and fare zones.",
      },
      {
        title: "Don’t wait until the last second to press the stop button.",
        body: "Press it after your stop is announced or appears on the screen.",
      },
    ],
    sayShow: [
      {
        use: "Use when you want to confirm the destination. Replace Kyoto Station with your destination or stop.",
        romaji: "Kono basu wa Kyoto-eki ni ikimasu ka?",
        japanese: "このバスは京都駅に行きますか？",
        english: "Does this bus go to Kyoto Station?",
      },
      {
        use: "Use when you want to ask if IC cards work.",
        romaji: "IC kaado wa tsukaemasu ka?",
        japanese: "ICカードは使えますか？",
        english: "Can I use an IC card?",
      },
      {
        use: "Use when you want to ask if you pay when getting off.",
        romaji: "Oriru toki ni haraimasu ka?",
        japanese: "降りる時に払いますか？",
        english: "Do I pay when I get off?",
      },
    ],
    staff: [
      {
        japanese: "整理券を取ってください。",
        romaji: "Seiriken o totte kudasai.",
        means: "Please take a numbered ticket.",
        move: "Take the small ticket when you board.",
      },
      {
        japanese: "後払いです。",
        romaji: "Ato-barai desu.",
        means: "Pay when you get off.",
        move: "Keep your ticket and pay near the driver when leaving.",
      },
      {
        japanese: "前から乗ってください。",
        romaji: "Mae kara notte kudasai.",
        means: "Please board from the front.",
        move: "Use the front door.",
      },
    ],
    stuck:
      "Watch what boarding passengers do. If people tap an IC card when boarding, do the same. If they take a numbered ticket, take one too.",
    note:
      "Local buses in Japan are practical, not always beginner-friendly. Even Japanese travelers can feel unsure in a new city.",
  },
  {
    slug: "find-right-platform",
    title: "Find the right platform",
    category: "move",
    meta: "Find the right train platform in Japan by checking the line, destination, platform number, and train type before boarding.",
    intro: [
      "Use this when you are inside a station and need to know which platform or train to take.",
      "Check the line name, destination, and platform number first. If you ask for help, keep the question short and say your destination clearly.",
    ],
    firstMove: "Check the train line name, destination, and platform number before boarding.",
    steps: [
      "Check the train line name.",
      "Check the destination or direction.",
      "Check the platform number.",
      "Before boarding, confirm the train type if needed, such as local, rapid, or express.",
    ],
    dont: [
      {
        title: "Don’t board based only on the line color.",
        body: "Different services can share a platform. Check the destination and platform number too.",
      },
      {
        title: "Don’t assume every train stops at your destination.",
        body: "Local, rapid, and express trains may stop at different stations.",
      },
    ],
    sayShow: [
      {
        use: "Say the destination or place name first.",
        romaji: "[destination] ni iku ni wa, kono hoomu de atteimasu ka?",
        japanese: "〇〇に行くには、このホームで合っていますか？",
        english: "Is this the right platform for [destination]?",
        helper: "Replace 〇〇 / [destination] with the station or place name.",
        exampleRomaji: "Shibuya ni iku ni wa, kono hoomu de atteimasu ka?",
        exampleJapanese: "渋谷に行くには、このホームで合っていますか？",
      },
    ],
    staff: [
      {
        japanese: "ホーム",
        romaji: "Hoomu",
        means: "Platform.",
        move: "Check the platform number and destination shown nearby.",
      },
      {
        japanese: "番線",
        romaji: "Bansen",
        means: "Platform number.",
        move: "Follow the number on the station signs.",
      },
      {
        japanese: "各駅停車",
        romaji: "Kakueki teisha",
        means: "Local train.",
        move: "This train stops at every station on its route.",
      },
      {
        japanese: "快速",
        romaji: "Kaisoku",
        means: "Rapid.",
        move: "Check that your destination is one of its stops.",
      },
      {
        japanese: "急行",
        romaji: "Kyuukou",
        means: "Express.",
        move: "Check the stopping pattern before boarding.",
      },
      {
        japanese: "方面",
        romaji: "Houmen",
        means: "Direction.",
        move: "Follow the direction that includes your destination.",
      },
    ],
    stuck:
      "If you cannot find station staff, ask someone nearby. Keep the question short and show or say your destination clearly.",
    note:
      "Large stations can have several train companies and platforms. The destination on the nearest sign is more useful than the platform color alone.",
  },
  {
    slug: "find-right-exit",
    title: "Find the right exit",
    category: "move",
    meta: "Choose the right station exit in Japan by checking your map, exit name or number, and nearby signs before leaving the station.",
    intro: [
      "Use this when you are at a station and need to choose the right exit for your destination.",
      "Check your map before leaving the station area. If you ask for help, show or say the place name clearly.",
    ],
    firstMove: "Look for the exit name or number before leaving the station.",
    steps: [
      "Check your map app for the exit name or number.",
      "Look for signs such as East Exit, West Exit, Central Exit, or Exit A1.",
      "Confirm the exit before leaving the station area if possible.",
      "If you are unsure, ask station staff or someone nearby.",
    ],
    dont: [
      {
        title: "Don’t leave the station before checking the exit.",
        body: "At a large station, the wrong exit can put you far from your destination.",
      },
      {
        title: "Don’t ask only ‘Is this right?’",
        body: "Say the place name or show a map so the person knows which destination you mean.",
      },
    ],
    sayShow: [
      {
        use: "Say the destination or place name first.",
        romaji: "[place] ni iku ni wa, dono deguchi ga chikai desu ka?",
        japanese: "〇〇に行くには、どの出口が近いですか？",
        english: "Which exit should I use for [place]?",
        helper: "Replace 〇〇 / [place] with the station, hotel, shop, or place name.",
        exampleRomaji: "Tokyo Tower ni iku ni wa, dono deguchi ga chikai desu ka?",
        exampleJapanese: "東京タワーに行くには、どの出口が近いですか？",
      },
    ],
    staff: [
      {
        japanese: "出口",
        romaji: "Deguchi",
        means: "Exit.",
        move: "Follow the exit name or number on the signs.",
      },
      {
        japanese: "東口",
        romaji: "Higashi-guchi",
        means: "East Exit.",
        move: "Follow signs for the East Exit.",
      },
      {
        japanese: "西口",
        romaji: "Nishi-guchi",
        means: "West Exit.",
        move: "Follow signs for the West Exit.",
      },
      {
        japanese: "中央口",
        romaji: "Chuuou-guchi",
        means: "Central Exit.",
        move: "Follow signs for the Central Exit.",
      },
      {
        japanese: "改札",
        romaji: "Kaisatsu",
        means: "Ticket gate.",
        move: "Check the exit again before passing through the gate.",
      },
      {
        japanese: "地上",
        romaji: "Chijou",
        means: "Street level.",
        move: "Follow this sign to leave the underground station area.",
      },
    ],
    stuck:
      "In large stations, the wrong exit can put you far from your destination. If you cannot find station staff, ask someone nearby. Say the place name clearly, or show a map if you can.",
    note:
      "Exit names and numbers are practical navigation tools in Japan. Save the exit in your map app before you start walking.",
  },
  {
    slug: "charge-ic-card",
    title: "Charge an IC card",
    category: "move",
    meta: "Add money to a Japanese IC card by finding the Charge option on a ticket machine and checking the new balance before traveling.",
    intro: [
      "Use this when your IC card balance is low and you need to add money before riding a train or bus.",
      "Look for チャージ or Charge on a ticket machine. If you need help, ask station staff or someone nearby.",
    ],
    firstMove: "Look for “チャージ / Charge” on a ticket machine or ask for help.",
    steps: [
      "Look for a ticket machine that says チャージ or Charge.",
      "Place or insert your IC card as shown.",
      "Choose the amount.",
      "Pay and confirm the new balance before leaving.",
    ],
    tip: "Many convenience stores can also charge IC cards. Ask the cashier if you are not sure.",
    dont: [
      {
        title: "Don’t remove your card before the machine finishes.",
        body: "Wait for the updated balance and take any change or receipt.",
      },
      {
        title: "Don’t assume every machine accepts the same payment method.",
        body: "Some machines accept cash only for charging an IC card.",
      },
    ],
    sayShow: [
      {
        use: "Use when you need help charging your card.",
        romaji: "IC kaado ni chaaji shitai desu.",
        japanese: "ICカードにチャージしたいです。",
        english: "I want to charge my IC card.",
      },
    ],
    staff: [
      {
        japanese: "チャージ",
        romaji: "Chaaji",
        means: "Charge.",
        move: "Choose this option to add money to your IC card.",
      },
      {
        japanese: "入金",
        romaji: "Nyuukin",
        means: "Add money.",
        move: "Choose the amount you want to add.",
      },
      {
        japanese: "残高",
        romaji: "Zandaka",
        means: "Balance.",
        move: "Check the updated amount before leaving.",
      },
      {
        japanese: "現金のみ",
        romaji: "Genkin nomi",
        means: "Cash only.",
        move: "Use cash to charge the card at this machine.",
      },
      {
        japanese: "領収書",
        romaji: "Ryoushuusho",
        means: "Receipt.",
        move: "Choose this if you need a receipt.",
      },
    ],
    stuck:
      "If you cannot find station staff, ask someone nearby or try a ticket machine with an English button. Keep the question short and show your IC card.",
    note:
      "IC cards like Suica can be used on many trains and buses, but not everywhere.",
  },
  {
    slug: "coin-lockers",
    title: "How to Use Coin Lockers in Japan",
    categoryCardTitle: "Use coin lockers",
    categoryCardDescription: "Store your bag and remember where the locker is.",
    category: "move",
    meta: "Coin lockers in Japan can use keys, coins, IC cards, or touch screens. Learn what to do first, how to pay, and how to find your locker again.",
    intro: [
      "If you find coin lockers in Japan but don’t know how the system works, start with the locker itself.",
      "The hardest part is often finding the same locker area later.",
    ],
    firstMove: "Before you walk away, take a photo of the locker number, nearby signs, and the closest exit or landmark.",
    steps: [
      "Find an empty locker that fits your bag.",
      "Put your luggage inside before paying.",
      "Check whether it uses a key, coins, IC card, or touch screen.",
      "Pay, lock the door, and keep the key, receipt, QR code, or IC card safe.",
      "If you use an IC card, remember that the same card may be needed to reopen the locker.",
      "Take photos of the locker number, locker area, and nearby signs.",
    ],
    dont: [
      {
        title: "Don’t walk away without checking how to reopen the locker.",
        body: "Some lockers use a physical key. Some use a receipt or QR code. Some use the same IC card you paid with.",
      },
      {
        title: "Don’t trust your memory in a large station or big facility.",
        body: "Large stations and shopping complexes can have many locker areas that look similar.",
      },
    ],
    sayShow: [
      {
        use: "Use when you want to ask if lockers are available.",
        romaji: "Aiteiru rokkaa wa arimasu ka?",
        japanese: "空いているロッカーはありますか？",
        english: "Are there any available lockers?",
      },
      {
        use: "Use when you can’t find the locker area again.",
        romaji: "Rokkaa no basho ga wakarimasen.",
        japanese: "ロッカーの場所がわかりません。",
        english: "I can’t find the locker area.",
      },
      {
        use: "Use when you can show a photo or receipt.",
        romaji: "Kono rokkaa wa doko ni arimasu ka?",
        japanese: "このロッカーはどこにありますか？",
        english: "Where is this locker?",
      },
    ],
    staff: [
      {
        japanese: "空き",
        romaji: "Aki",
        means: "Available.",
        move: "You can choose this locker if it fits your bag.",
      },
      {
        japanese: "使用中",
        romaji: "Shiyouchuu",
        means: "In use.",
        move: "Look for another locker.",
      },
      {
        japanese: "ICカード専用",
        romaji: "IC kaado senyou",
        means: "IC card only.",
        move: "Use an IC card to pay. Keep the same card because it may be needed to reopen the locker.",
      },
    ],
    stuck:
      "Search your photos first. Look for the locker number, nearby signs, exit name, shop sign, or floor map in the background. If you still cannot find it, show your locker key, receipt, or photo to staff nearby.",
    note:
      "The hard part is not always locking your bag. It is finding the same locker area again later.",
  },
  {
    slug: "japanese-taxi",
    title: "Why Is an Available Taxi Showing a Red Sign?",
    categoryCardTitle: "Take a taxi",
    categoryCardDescription: "A red sign can mean available—and the rear door opens itself.",
    category: "move",
    meta: "In a Japanese taxi, a red sign can mean available and the rear door may open automatically. Learn how to spot a free taxi and let the driver handle the door.",
    intro: [
      "A taxi approaches with a red sign glowing in the window. Red usually means stop, closed, occupied, or something has gone wrong.",
      "In a Japanese taxi, it may mean exactly what you want: this taxi is available. Then the taxi stops and the rear door opens by itself. The sign is backwards. The door appears haunted. Everything is working normally.",
    ],
    firstMove: "Look for the characters 空車, often shown in red, then stand slightly back and let the driver open the rear door.",
    steps: [
      "Look for 空車, then raise your hand or wait at a taxi stand.",
      "Stand back and let the driver handle the rear door.",
      "Show your destination on a map or in Japanese.",
    ],
    sayShow: [
      {
        use: "Show the destination on your phone while saying this.",
        romaji: "Koko made onegaishimasu.",
        japanese: "ここまでお願いします。",
        english: "To here, please.",
      },
      {
        use: "Use when you want to check the payment method.",
        romaji: "Kaado wa tsukaemasu ka?",
        japanese: "カードは使えますか？",
        english: "Can I pay by card?",
      },
      {
        use: "Use when you want to get out at the current spot.",
        romaji: "Koko de daijoubu desu.",
        japanese: "ここで大丈夫です。",
        english: "Here is fine.",
      },
    ],
    staff: [
      {
        japanese: "空車",
        romaji: "Kuusha",
        means: "Available.",
        move: "This taxi can usually pick up passengers.",
      },
      {
        japanese: "迎車",
        romaji: "Geisha",
        means: "Reserved or on the way to collect someone.",
        move: "This taxi is already spoken for.",
      },
      {
        japanese: "賃走",
        romaji: "Chinsou",
        means: "Occupied and running on the meter.",
        move: "Another passenger got there first.",
      },
    ],
    stuck:
      "Check the characters instead of relying only on the color, as displays can vary. When the taxi stops, give the rear door some space. The driver controls it from the front. If you grab the door at the same moment, you and the taxi may begin a very polite argument.",
    note:
      "Japanese taxis remove two small decisions from the passenger: Is this taxi free? Read 空車. Should I open the door? No—the driver already has it. The strange part lasts about five seconds. After that, it feels wonderfully convenient.",
  },
  {
    slug: "luggage-forwarding",
    title: "Why Is Your Suitcase Traveling Without You?",
    categoryCardTitle: "Send luggage ahead",
    categoryCardDescription: "Let your suitcase travel to the next hotel without you.",
    category: "move",
    meta: "Luggage delivery services in Japan can send a suitcase from one hotel to another. Learn what to confirm before your bag begins its own journey.",
    intro: [
      "You leave Tokyo for Kyoto. Your suitcase leaves too—but not with you.",
      "While you ride the train with a small bag, your suitcase follows its own itinerary and arrives at the next hotel separately. It may travel more quietly, take up less platform space, and complain about fewer stairs.",
    ],
    firstMove: "Before your travel day, ask your hotel whether it can send your suitcase to your next accommodation.",
    steps: [
      "Ask the front desk if delivery is available and when the suitcase will arrive.",
      "Show your next accommodation’s name, address, and reservation details.",
      "Keep your passport, valuables, medicine, and overnight essentials with you.",
      "Keep the receipt or tracking number.",
    ],
    sayShow: [
      {
        use: "Use at the front desk before your travel day.",
        romaji: "Nimotsu o tsugi no hoteru ni okuremasu ka?",
        japanese: "荷物を次のホテルに送れますか？",
        english: "Can I send my luggage to my next hotel?",
      },
      {
        use: "Use when you need to confirm the delivery date.",
        romaji: "Itsu todokimasu ka?",
        japanese: "いつ届きますか？",
        english: "When will it arrive?",
      },
      {
        use: "Show the destination address while saying this.",
        romaji: "Kono juusho ni onegaishimasu.",
        japanese: "この住所にお願いします。",
        english: "To this address, please.",
      },
    ],
    staff: [
      {
        japanese: "宅配便 / 宅急便",
        romaji: "Takuhaibin / Takkyubin",
        means: "Luggage or parcel delivery service.",
        move: "Ask whether the service can deliver to your next accommodation.",
      },
      {
        japanese: "伝票",
        romaji: "Denpyou",
        means: "Delivery form.",
        move: "Add the destination, sender details, and requested arrival date with staff assistance.",
      },
      {
        japanese: "元払い",
        romaji: "Motobarai",
        means: "Paid by the sender.",
        move: "Pay the delivery fee when sending the suitcase.",
      },
      {
        japanese: "翌日",
        romaji: "Yokujitsu",
        means: "The following day.",
        move: "Prepare a small overnight bag in case your suitcase arrives tomorrow.",
      },
    ],
    stuck:
      "Show staff the next hotel’s reservation page rather than typing the address from memory. Delivery times, accepted items, and available destinations vary. Confirm the arrival date before letting your suitcase begin its independent journey.",
    note:
      "Luggage delivery turns travel into a small act of trust. Your suitcase disappears behind a hotel desk. Later, it reappears in another city as though it has learned teleportation. It has not. Japan’s delivery network is simply doing the difficult part of the trip for you.",
  },
  {
    slug: "ticket-gate-error",
    title: "Why Did the Ticket Gate Say No?",
    categoryCardTitle: "Fix an IC card gate error",
    categoryCardDescription: "The gate said no. It probably isn’t personal.",
    category: "move",
    meta: "If a Japanese ticket gate closes after you tap an IC card, the cause may be balance, card interference, or an incomplete journey record. Learn what to check first.",
    intro: [
      "You tap your IC card. Instead of the friendly beep you expected, the ticket gate closes in front of you.",
      "For one dramatic second, it feels as if Japan’s entire railway system has reviewed your application and rejected it. It has not. The gate may need more balance, a cleaner tap, or help completing the record of your journey.",
    ],
    firstMove: "Step back, move to the side, and check the message on the gate display.",
    steps: [
      "Move aside and read the gate display.",
      "If the balance is low, charge the card. If you have multiple cards, try one by itself.",
      "If it still fails, use the staffed gate.",
    ],
    sayShow: [
      {
        use: "Use at the staffed gate while showing the card.",
        romaji: "Kaado ga tsukaemasen.",
        japanese: "カードが使えません。",
        english: "My card isn’t working.",
      },
      {
        use: "Use when you need the next step.",
        romaji: "Dousureba ii desu ka?",
        japanese: "どうすればいいですか？",
        english: "What should I do?",
      },
      {
        use: "Use when you want to check the balance.",
        romaji: "Zandaka ga tarimasen ka?",
        japanese: "残高が足りませんか？",
        english: "Is the balance insufficient?",
      },
    ],
    staff: [
      {
        japanese: "残額不足",
        romaji: "Zangaku fusoku",
        means: "Insufficient balance.",
        move: "Add money to the card.",
      },
      {
        japanese: "精算",
        romaji: "Seisan",
        means: "Fare adjustment.",
        move: "Look for a fare-adjustment machine or ask staff.",
      },
      {
        japanese: "係員にお知らせください",
        romaji: "Kakariin ni oshirase kudasai",
        means: "Please contact a station attendant.",
        move: "Take the card to the staffed gate.",
      },
      {
        japanese: "入場記録",
        romaji: "Nyuujou kiroku",
        means: "Entry record.",
        move: "Staff may need to check or correct where your journey began.",
      },
    ],
    stuck:
      "Hand the card to station staff. The IC card stores information about your journey, so the problem is not always the balance. A previous entry or exit may not have recorded correctly, or another card in your wallet may have interfered with the reader. The gate often remembers more about your trip than you do.",
    note:
      "An automatic ticket gate is doing several jobs in a fraction of a second. It reads the card, checks the journey record, calculates the fare, updates the balance, and decides whether to open—all while a line of commuters approaches at walking speed. The closed gate is not judging you. It is doing very fast bookkeeping.",
  },
  {
    slug: "escalator-sides",
    title: "Tokyo Left, Osaka Right—So Where Should You Stand?",
    categoryCardTitle: "Use an escalator",
    categoryCardDescription: "Tokyo leans left, Osaka right—and safety guidance says stand.",
    category: "move",
    meta: "People have traditionally stood on different sides of escalators in Tokyo and Osaka. Learn why local habits vary and why current safety guidance says to stand still.",
    intro: [
      "Japan can run a train to the minute, guide you through a station with colored lines, and give a toilet more buttons than an elevator.",
      "But ask an escalator which side people stand on, and regional negotiations begin. In Tokyo, people have traditionally stood on the left. In Osaka, people have traditionally stood on the right. Then you reach another city and discover that the escalator has declined to join either team.",
    ],
    firstMove: "Treat left and right as local habits, not national laws. Check the signs, step on safely, and stand still while holding the handrail.",
    steps: [
      "Follow the signs or local flow, then stand still and hold the handrail.",
      "Use an elevator if you have large luggage.",
    ],
    staff: [
      {
        japanese: "歩かず立ち止まろう",
        romaji: "Arukazu tachidomarou",
        means: "Stand still instead of walking.",
        move: "Stay in place while the escalator moves you.",
      },
      {
        japanese: "手すりにつかまってください",
        romaji: "Tesuri ni tsukamatte kudasai",
        means: "Please hold the handrail.",
        move: "Hold the moving handrail beside you.",
      },
      {
        japanese: "二列でご利用ください",
        romaji: "Niretsu de goriyou kudasai",
        means: "Please use the escalator in two lines.",
        move: "Both sides may be intended for standing.",
      },
      {
        japanese: "エレベーター",
        romaji: "Erebeetaa",
        means: "Elevator.",
        move: "Choose it when traveling with a large suitcase or when you need more room.",
      },
    ],
    stuck:
      "Look at the signs before trying to decode the crowd. You may still see everyone standing on one side, but the official safety message increasingly asks passengers to stand still rather than preserve a walking lane. This is not an exam where Tokyo answers “left” and Osaka answers “right.” The safest answer may simply be: stand.",
    note:
      "The Tokyo-left and Osaka-right difference is one of Japan’s most famous regional habits, and no single origin story settles every argument. The newer twist is that transport operators in both regions are trying to move beyond the left-versus-right debate. After years of disagreeing about the correct side, Tokyo and Osaka may finally have found common ground: stop walking on the escalator.",
  },
  {
    slug: "shrine",
    title: "What to Do First at a Shrine in Japan",
    categoryCardTitle: "Visit a shrine",
    category: "culture",
    meta: "Visiting a shrine in Japan? Learn what to do first at the torii gate, how to purify your hands, how to pray, and what not to do.",
    intro: [
      "If you arrive at a shrine in Japan and don’t know what is respectful, slow down before you walk in.",
      "You do not need to perform every ritual perfectly. Your first move is to enter calmly and avoid blocking other people.",
    ],
    firstMove: "Pause before the torii gate and walk through calmly, slightly to the side.",
    steps: [
      "Pause briefly before the torii gate.",
      "Walk through calmly without blocking others.",
      "If there is a water basin, clean your hands.",
      "Offer a coin at the main shrine if you want to pray.",
      "Step aside after praying so others can approach.",
    ],
    dont: [
      {
        title: "Don’t stand in the middle of the path for photos.",
        body: "At many shrines, walking slightly to the side is a safer, more respectful move.",
      },
      {
        title: "Don’t drink directly from the water basin.",
        body: "Some people rinse their mouth as part of the ritual, but they are not drinking the water. If you are unsure, just clean your hands.",
      },
      {
        title: "Don’t take photos where signs say not to.",
        body: "Some shrine areas, objects, or ceremonies may restrict photography.",
      },
      {
        title: "Don’t treat the space only as a photo spot.",
        body: "A shrine can be a tourist spot and a religious place at the same time.",
      },
    ],
    sayShow: [
      {
        use: "Use when you want to check if photos are okay.",
        romaji: "Shashin o totte mo daijoubu desu ka?",
        japanese: "写真を撮っても大丈夫ですか？",
        english: "Can I take photos?",
      },
    ],
    staff: [
      {
        japanese: "撮影禁止",
        romaji: "Satsuei kinshi",
        means: "No photography.",
        move: "Put your camera away.",
      },
      {
        japanese: "撮影はご遠慮ください。",
        romaji: "Satsuei wa goenryo kudasai.",
        means: "Please refrain from taking photos.",
        move: "Put your camera away.",
      },
      {
        japanese: "静かにお願いします。",
        romaji: "Shizuka ni onegaishimasu.",
        means: "Please be quiet.",
        move: "Lower your voice and move calmly.",
      },
    ],
    stuck:
      "Copy the flow, not every detail. Watch where people walk, where they line up, and where they step aside. If you are unsure about a ritual, it is okay to simply observe respectfully.",
    note:
      "Shrines are part of everyday life in Japan. Respect matters more than perfect technique.",
  },
  {
    slug: "photo-manners",
    title: "What to Do First Before Taking Photos in Japan",
    categoryCardTitle: "Check before taking photos",
    category: "culture",
    meta: "Before taking photos in Japan, check signs, ask when unsure, avoid photographing people without permission, and stop quickly if staff says no.",
    intro: [
      "Photos are usually fine in many places, but some spots have rules.",
      "Before you take a photo, check for signs or ask if you are unsure.",
    ],
    firstMove: "Look for signs first, then ask if photos are okay.",
    steps: [
      "Look for no-photo or no-flash signs.",
      "Check before taking photos in shrines, temples, shops, or exhibitions.",
      "If people are close to your camera, ask first or avoid taking the photo.",
      "If staff asks you to stop, lower your camera right away.",
    ],
    dont: [
      {
        title: "Don’t ignore no-photo or no-flash signs.",
        body: "Some places allow photos without flash. Others do not allow photos at all.",
      },
      {
        title: "Don’t take close-up photos of people without permission.",
        body: "Be careful around people praying, staff, customers, children, or anyone close to your camera.",
      },
      {
        title: "Don’t block paths or entrances for a photo.",
        body: "Move to the side, especially in crowded places or near shrine and temple approaches.",
      },
    ],
    sayShow: [
      {
        use: "Use before taking photos in a shop, shrine, temple, or exhibit.",
        romaji: "Shashin o totte mo daijoubu desu ka?",
        japanese: "写真を撮っても大丈夫ですか？",
        english: "Can I take photos?",
      },
      {
        use: "Use when you want to photograph a specific item, display, or area.",
        romaji: "Kore o totte mo daijoubu desu ka?",
        japanese: "これを撮っても大丈夫ですか？",
        english: "Can I take a photo of this?",
      },
      {
        use: "Use if staff or someone nearby asks you to stop.",
        romaji: "Sumimasen, yamemasu.",
        japanese: "すみません、やめます。",
        english: "Sorry, I will stop.",
      },
    ],
    staff: [
      {
        japanese: "撮影禁止",
        romaji: "Satsuei kinshi",
        means: "No photography.",
        move: "Put your camera away.",
      },
      {
        japanese: "フラッシュ禁止",
        romaji: "Furasshu kinshi",
        means: "No flash photography.",
        move: "Turn off the flash, or skip the photo if you are unsure.",
      },
      {
        japanese: "撮影はご遠慮ください",
        romaji: "Satsuei wa goenryo kudasai.",
        means: "Please refrain from taking photos.",
        move: "Do not take photos here.",
      },
    ],
    stuck:
      "If you are not sure, ask staff or skip the photo. If someone corrects you, stop right away and lower your camera.",
    note:
      "Photo rules can change by room, object, or ceremony. A nearby sign matters more than what other people are doing.",
  },
  {
    slug: "irasshaimase",
    title: "You Don’t Have to Answer “Irasshaimase”",
    categoryCardTitle: "Hear “irasshaimase”",
    categoryCardDescription: "The shop greeting sounds like a question. It isn’t.",
    category: "culture",
    meta: "When shop staff in Japan call out irasshaimase, they are welcoming you—not waiting for an answer. Learn when to keep browsing and when a real conversation begins.",
    intro: [
      "You walk into a shop in Japan. Suddenly, someone calls out, “Irasshaimase!” Then another staff member says it. Then someone at the back says it too.",
      "You have not activated a side quest. Nobody is waiting for your answer.",
    ],
    firstMove: "Keep walking into the shop and look around. A small smile or nod is optional; a spoken reply is not required.",
    steps: [
      "Enter normally. You do not need to reply.",
      "Respond only when staff speaks to you directly.",
    ],
    sayShow: [
      {
        use: "Use if staff asks whether you need help.",
        romaji: "Mite iru dake desu.",
        japanese: "見ているだけです。",
        english: "I’m just looking.",
      },
      {
        use: "Point to the item while saying this.",
        romaji: "Kore o kudasai.",
        japanese: "これをください。",
        english: "This one, please.",
      },
      {
        use: "Use when staff helps you or completes your purchase.",
        romaji: "Arigatou gozaimasu.",
        japanese: "ありがとうございます。",
        english: "Thank you.",
      },
    ],
    staff: [
      {
        japanese: "いらっしゃいませ。",
        romaji: "Irasshaimase.",
        means: "Welcome.",
        move: "Enter and look around. No formal reply is expected.",
      },
      {
        japanese: "何かお探しですか？",
        romaji: "Nanika osagashi desu ka?",
        means: "Are you looking for something?",
        move: "Show the item, photo, or name—or say you are just looking.",
      },
      {
        japanese: "ごゆっくりご覧ください。",
        romaji: "Go-yukkuri goran kudasai.",
        means: "Please take your time looking around.",
        move: "Continue browsing. The conversation is finished for now.",
      },
    ],
    stuck:
      "If you cannot tell whether staff is speaking to you personally, look for eye contact or a direct question. “Irasshaimase” may float across the whole shop. A question usually lands on one customer.",
    note:
      "In English, a greeting often creates a tiny obligation: someone says hello, so you say hello back. “Irasshaimase” welcomes you without giving you homework. You may enter, hear it, say nothing, and continue peacefully toward the snacks.",
  },
  {
    slug: "sumimasen",
    title: "Why Does “Sumimasen” Mean So Many Things?",
    categoryCardTitle: "Use “sumimasen”",
    categoryCardDescription: "“Sorry,” “excuse me,” and sometimes even “thank you.”",
    category: "culture",
    meta: "Sumimasen can mean sorry, excuse me, or even carry a feeling of thanks. Learn why this useful Japanese word changes with the situation.",
    intro: [
      "In Japan, one word seems to follow you everywhere. Someone brushes past you: “Sumimasen.” You call a waiter: “Sumimasen.” A stranger helps with your suitcase: somehow, “sumimasen” appears again.",
      "Is it “sorry,” “excuse me,” or “thank you”? Conveniently, it can be all three.",
    ],
    firstMove: "When you need someone’s attention, begin with “sumimasen.” The situation will usually explain the rest.",
    steps: [
      "To get attention: “Sumimasen” + your request.",
      "For a small apology: “Sumimasen.”",
      "After someone helps you, add “Arigatou gozaimasu.”",
    ],
    sayShow: [
      {
        use: "Use it to get attention or acknowledge a small inconvenience.",
        romaji: "Sumimasen.",
        japanese: "すみません。",
        english: "Excuse me, or sorry.",
      },
      {
        use: "Show a name, photo, or map while asking.",
        romaji: "Sumimasen, kore wa doko desu ka?",
        japanese: "すみません、これはどこですか？",
        english: "Excuse me, where is this?",
      },
      {
        use: "Use when you did not understand what someone said.",
        romaji: "Sumimasen, mou ichido onegaishimasu.",
        japanese: "すみません、もう一度お願いします。",
        english: "Sorry, one more time, please.",
      },
      {
        use: "Use when someone goes out of their way to help.",
        romaji: "Sumimasen. Arigatou gozaimasu.",
        japanese: "すみません。ありがとうございます。",
        english: "Sorry for the trouble. Thank you.",
      },
    ],
    staff: [
      {
        japanese: "すみません、通ります。",
        romaji: "Sumimasen, toorimasu.",
        means: "Excuse me, I’m coming through.",
        move: "Make a little space if needed.",
      },
      {
        japanese: "お待たせしてすみません。",
        romaji: "Omatase shite sumimasen.",
        means: "Sorry to keep you waiting.",
        move: "Staff is acknowledging the wait. No special response is required.",
      },
      {
        japanese: "すみません、ちょっと……",
        romaji: "Sumimasen, chotto…",
        means: "Sorry, that may be difficult…",
        move: "The unfinished sentence may be a soft way of saying the request is not possible.",
      },
    ],
    stuck:
      "Do not worry about choosing the perfect English translation. The person, place, and timing do most of the work. At a counter it may mean “excuse me.” After a mistake it sounds like “sorry.” After someone helps, it can carry a feeling close to “thank you for the trouble.”",
    note:
      "“Sumimasen” is less like one English word and more like a small social cushion. It acknowledges that you have entered someone else’s space, attention, or effort. That is why the same word can open a question, soften an apology, and finish an act of kindness.",
  },
  {
    slug: "pharmacy",
    title: "How to Ask for Medicine at a Japanese Pharmacy",
    categoryCardTitle: "Ask for medicine",
    category: "help",
    meta: "Need medicine in Japan but don’t know what to ask for? Learn how to show your symptoms, mention allergies, ask the pharmacist, and avoid guessing.",
    intro: [
      "If you feel unwell in Japan and need medicine, you do not need to know the Japanese brand name.",
      "Your first move is to show your symptoms clearly and ask staff or a pharmacist for help choosing what is suitable.",
    ],
    firstMove: "Show your symptom, not a brand name.",
    steps: [
      "Go to the counter or ask a staff member for help.",
      "Show your symptom on your phone.",
      "Mention allergies, pregnancy, or medicine you cannot take.",
      "Confirm how often to take it.",
      "Keep the package and instructions.",
    ],
    dont: [
      {
        title: "Don’t choose medicine only by package design.",
        body: "Japanese medicine packaging can be hard to understand, and some products have similar-looking boxes.",
      },
      {
        title: "Don’t mix medicines without checking.",
        body: "If you are already taking medication, ask a pharmacist or doctor before taking something new.",
      },
      {
        title: "Don’t ignore serious symptoms.",
        body: "For severe pain, breathing trouble, allergic reactions, high fever, injury, or symptoms that feel urgent, seek medical help.",
      },
    ],
    sayShow: [
      {
        use: "Use when you have a headache.",
        romaji: "Atama ga itai desu.",
        japanese: "頭が痛いです。",
        english: "I have a headache.",
      },
      {
        use: "Use when you have a sore throat.",
        romaji: "Nodo ga itai desu.",
        japanese: "喉が痛いです。",
        english: "I have a sore throat.",
      },
      {
        use: "Use when you have stomach pain.",
        romaji: "Onaka ga itai desu.",
        japanese: "お腹が痛いです。",
        english: "I have a stomachache.",
      },
      {
        use: "Use when you have a fever.",
        romaji: "Netsu ga arimasu.",
        japanese: "熱があります。",
        english: "I have a fever.",
      },
      {
        use: "Use when you have an allergy.",
        romaji: "Arerugii ga arimasu.",
        japanese: "アレルギーがあります。",
        english: "I have allergies.",
      },
    ],
    staff: [
      {
        japanese: "どんな症状ですか？",
        romaji: "Donna shoujou desu ka?",
        means: "What symptoms do you have?",
        move: "Show your symptom on your phone or point to where you feel bad.",
      },
      {
        japanese: "アレルギーはありますか？",
        romaji: "Arerugii wa arimasu ka?",
        means: "Do you have any allergies?",
        move: "Tell them any allergies clearly.",
      },
      {
        japanese: "お薬手帳はありますか？",
        romaji: "Okusuri techou wa arimasu ka?",
        means: "Do you have a medicine record book?",
        move: "If you do not have one, show any current medicines or prescriptions you are taking.",
      },
    ],
    stuck:
      "Show the phrase on your phone instead of trying to pronounce everything. If you are not sure whether a symptom is serious, ask a pharmacist, hotel staff, or travel insurance support where to get medical help.",
    note:
      "Some medicines that are common in your country may not be available in the same form in Japan. Pharmacies can help with minor symptoms, but they are not a replacement for medical care when symptoms are serious.",
  },
  {
    slug: "ticket-machine-no-english",
    title: "What to Do When a Ticket Machine Has No English",
    categoryCardTitle: "Use a ticket machine with no English",
    category: "help",
    meta: "No English on a Japanese ticket machine? Learn what to do first, how to use camera translation, when to ask staff, and how to avoid pressing random buttons.",
    intro: [
      "If you are standing in front of a ticket machine in Japan and there is no English button, don’t start pressing random buttons.",
      "Ticket machines can appear at ramen shops, train stations, buses, museums, sento, and other everyday places.",
    ],
    firstMove: "Look for an English button first, then use camera translation if there isn’t one.",
    steps: [
      "Check the corners of the screen for English or language settings.",
      "If there is no English, use camera translation.",
      "Look for the simplest option that matches what you need.",
      "Ask staff before pressing random buttons.",
      "Keep the ticket or receipt if you make a mistake.",
      "After paying, check if there is a change button. Some machines do not return coins until you press it.",
    ],
    dont: [
      {
        title: "Don’t press random buttons just to move forward.",
        body: "Some machines are hard to cancel after payment, and staff may need the ticket or receipt to help you.",
      },
      {
        title: "Don’t block the machine while translating for too long.",
        body: "If people are waiting behind you, step aside for a moment and let someone else go first.",
      },
      {
        title: "Don’t throw away the ticket or receipt.",
        body: "Even if you bought the wrong thing, it may help staff understand what happened.",
      },
    ],
    sayShow: [
      {
        use: "Use when you want to ask if the machine can show English.",
        romaji: "Eigo ni dekimasu ka?",
        japanese: "英語にできますか？",
        english: "Can I switch this to English?",
      },
      {
        use: "Use when you don’t know how to use it.",
        romaji: "Tsukaikata ga wakarimasen.",
        japanese: "使い方がわかりません。",
        english: "I don’t know how to use this.",
      },
      {
        use: "Use when you can point to what you want to buy.",
        romaji: "Kore o kaitai desu.",
        japanese: "これを買いたいです。",
        english: "I want to buy this.",
      },
    ],
    staff: [
      {
        japanese: "English / Language / 言語",
        romaji: "English / Language / Gengo",
        means: "Language setting.",
        move: "Tap it first. If you cannot find a language option, use camera translation or ask staff.",
      },
      {
        japanese: "購入",
        romaji: "Kounyuu",
        means: "Purchase or buy.",
        move: "Press it when you have selected what you want and are ready to pay.",
      },
      {
        japanese: "おつり / 返却",
        romaji: "Otsuri / Henkyaku",
        means: "Change / return.",
        move: "Press it after buying if your change does not come out automatically.",
      },
      {
        japanese: "取消",
        romaji: "Torikeshi",
        means: "Cancel.",
        move: "Press it only if you want to cancel or go back.",
      },
      {
        japanese: "確認",
        romaji: "Kakunin",
        means: "Confirm.",
        move: "Press it when you are ready to confirm your choice.",
      },
    ],
    stuck:
      "Step aside and reset. Take a photo of the machine, translate it, and decide before you touch the screen again. If there is a staff member nearby, show your phone with a simple sentence.",
    note:
      "Many Japanese ticket machines are built for speed, not for first-time visitors. Stepping aside is often the smoothest move.",
  },
  {
    slug: "feeling-sick",
    title: "What to Do First When You Feel Sick in Japan",
    categoryCardTitle: "Get help when you feel sick",
    category: "help",
    meta: "Feeling sick while traveling in Japan? Learn how to tell nearby staff or your hotel, ask where to get help, and explain that you need assistance.",
    intro: [
      "If you feel sick during your trip, start by telling someone nearby instead of trying to handle everything alone.",
      "Staff at your hotel, a station, or a nearby facility may be able to help you find the right support.",
    ],
    firstMove: "Tell nearby staff or your hotel how you feel, then ask where to get help.",
    steps: [
      "Stop somewhere safe and tell nearby staff or your hotel that you feel sick.",
      "Use a short phrase and point to where you feel unwell if that helps.",
      "Ask where to get help, and contact your hotel or travel insurance if needed.",
      "For serious symptoms, ask for urgent help right away.",
    ],
    dont: [
      {
        title: "Don’t push yourself to keep moving.",
        body: "Stop in a safe place and tell someone nearby that you need help.",
      },
      {
        title: "Don’t guess about treatment or medicine.",
        body: "Ask staff, your hotel, travel insurance, or a medical professional where to get appropriate help.",
      },
      {
        title: "Don’t wait if symptoms feel serious or urgent.",
        body: "Ask staff or someone nearby to help you contact emergency services.",
      },
    ],
    sayShow: [
      {
        use: "Use when you need to tell someone that you feel unwell.",
        romaji: "Taichou ga warui desu.",
        japanese: "体調が悪いです。",
        english: "I feel sick.",
      },
      {
        use: "Use when you need immediate assistance.",
        romaji: "Tasukete kudasai.",
        japanese: "助けてください。",
        english: "I need help.",
      },
      {
        use: "Use when you need someone to contact help for you.",
        romaji: "Dareka tasuke o yonde moraemasu ka?",
        japanese: "誰か助けを呼んでもらえますか？",
        english: "Can you call someone for help?",
      },
    ],
    staff: [
      {
        japanese: "救急車を呼びますか？",
        romaji: "Kyuukyuusha o yobimasu ka?",
        means: "Should we call an ambulance?",
        move: "If it feels serious or urgent, say yes. If you are unsure, ask staff to help you get medical support.",
      },
      {
        japanese: "保険証はありますか？",
        romaji: "Hokenshou wa arimasu ka?",
        means: "Do you have health insurance information?",
        move: "Show your travel insurance information if you have it.",
      },
      {
        japanese: "病院に行きますか？",
        romaji: "Byouin ni ikimasu ka?",
        means: "Do you want to go to a hospital?",
        move: "Say yes if you need medical help.",
      },
    ],
    stuck:
      "Show the phrases on your phone and ask nearby staff or your hotel where to get help. Your travel insurance may also be able to direct you to appropriate support.",
    note:
      "Hotel, station, and facility staff may not provide medical advice, but they can often help you contact someone who can.",
    safetyNote:
      "Serious or urgent? Ask for help or call 119.",
  },
  {
    slug: "lost-something",
    title: "What to Do First If You Lose Something in Japan",
    categoryCardTitle: "Find a lost item",
    category: "help",
    meta: "Lost something while traveling in Japan? Learn what to do first, how to ask staff, and how to describe where and when you last had the item.",
    intro: [
      "If you notice that something is missing, act quickly while the last place you had it is still clear.",
      "Start with the shop, station, hotel, or facility where you last remember using or carrying it.",
    ],
    firstMove: "Go back to the last place you had it, then ask staff right away.",
    steps: [
      "Go back to the last place where you remember having the item.",
      "Ask staff right away and say what you lost.",
      "Tell them when and where you last had it. Show a photo if you have one.",
      "Ask whether there is a lost and found or another place you should check.",
    ],
    dont: [
      {
        title: "Don’t wait until the end of the day to ask.",
        body: "Staff can help more easily when you remember the place and time clearly.",
      },
      {
        title: "Don’t search staff-only or restricted areas yourself.",
        body: "Tell staff what is missing and let them check the appropriate area.",
      },
      {
        title: "Don’t leave without asking where to check next.",
        body: "The item may be sent to a station office, facility desk, or another lost and found.",
      },
    ],
    sayShow: [
      {
        use: "Use when you need to say that something is missing.",
        romaji: "Wasuremono o shimashita.",
        japanese: "忘れ物をしました。",
        english: "I lost something.",
      },
      {
        use: "Use when your bag is missing.",
        romaji: "Baggu o nakushimashita.",
        japanese: "バッグをなくしました。",
        english: "I lost my bag.",
      },
      {
        use: "Use when you need to find the lost and found desk.",
        romaji: "Wasuremono sentaa wa doko desu ka?",
        japanese: "忘れ物センターはどこですか？",
        english: "Where is the lost and found?",
      },
    ],
    staff: [
      {
        japanese: "何をなくしましたか？",
        romaji: "Nani o nakushimashita ka?",
        means: "What did you lose?",
        move: "Show a photo or describe the item.",
      },
      {
        japanese: "どこでなくしましたか？",
        romaji: "Doko de nakushimashita ka?",
        means: "Where did you lose it?",
        move: "Tell them the last place you remember having it.",
      },
      {
        japanese: "届いていません。",
        romaji: "Todoite imasen.",
        means: "It has not been turned in.",
        move: "Ask where else you can check, or when to check again.",
      },
    ],
    stuck:
      "Write down what the item looks like, when you last had it, and where you have already checked. Show this information to staff at the next lost and found desk.",
    note:
      "Lost items may stay at the shop or facility first, then move to another lost and found. Ask staff where and when to check again.",
    safetyNote:
      "If you lost a passport, wallet, phone, or other important item, ask your hotel or local staff what to do next. You may also need to contact the police, your embassy, or your card company.",
  },
];

const placeChoices = [
  {
    label: "Ramen shop",
    slug: "ramen-shop",
    description: "Ordering basics",
    iconSrc: "/assets/icons/place/icon-place-ramen.png",
  },
  {
    label: "Izakaya",
    slug: "izakaya",
    description: "Before ordering",
    iconSrc: "/assets/icons/place/icon-place-izakaya.png",
  },
  {
    label: "Station",
    href: "/move",
    category: "move",
    iconName: "categoryicon-move",
    description: "First steps",
    iconSrc: "/assets/icons/place/icon-place-station.png",
    largeIcon: true,
  },
  {
    label: "Bus stop",
    slug: "local-bus",
    description: "Boarding & payment",
    iconSrc: "/assets/icons/place/icon-place-bus-stop.png",
    largeIcon: true,
  },
  {
    label: "Coin lockers",
    slug: "coin-lockers",
    description: "Bag storage",
    iconSrc: "/assets/icons/place/icon-place-coin-locker.png",
    largeIcon: true,
  },
  {
    label: "Convenience store",
    slug: "convenience-store",
    href: "/food#convenience-store-guides",
    category: "food",
    description: "Food & drinks",
    iconSrc: "/assets/icons/guides/convenience-store.png?v=2",
    largeIcon: true,
  },
  {
    label: "Pharmacy",
    slug: "pharmacy",
    description: "Medicine help",
    iconSrc: "/assets/icons/place/icon-place-drugstore.png",
    largeIcon: true,
  },
  {
    label: "Onsen",
    slug: "onsen-sento",
    description: "Onsen basics",
    iconSrc: "/assets/icons/place/icon-place-onsen.png",
  },
];

const needChoices = [
  {
    label: "Order food",
    slug: "food",
    category: "food",
    href: "/food",
    track: "need_card_order_food",
    description: "Know what to check before ordering.",
    iconSrc: "/assets/icons/action/icon-action-order-food.png",
  },
  {
    label: "Pay correctly",
    slug: "how-to-pay",
    description: "Check where and how to pay.",
    iconSrc: "/assets/icons/action/icon-action-pay-correctly.png",
  },
  {
    label: "Explain food needs",
    slug: "food-cards",
    category: "food",
    href: "/food-cards",
    iconName: "categoryicon-food",
    iconSrc: "/assets/icons/action/icon-action-explain-food-needs.png",
    description: "Show allergies, dietary needs, or ingredients to check before ordering.",
  },
  {
    label: "Store luggage",
    slug: "coin-lockers",
    description: "Find a coin locker or storage option.",
    iconSrc: "/assets/icons/action/icon-action-store-luggage.png",
  },
  {
    label: "Ask for medicine",
    slug: "pharmacy",
    description: "Find the right words at a pharmacy.",
    iconSrc: "/assets/icons/action/icon-action-ask-medicine.png",
  },
  {
    label: "Use local transport",
    slug: "move",
    category: "move",
    href: "/move",
    track: "need_card_use_local_transport",
    description: "Use IC cards, routes, and stops with confidence.",
    iconSrc: "/assets/icons/action/icon-action-local-transport.png",
  },
];

const homeQuickPhrases = [
  {
    title: "Can I pay by card?",
    japanese: "カードで払えますか？",
    href: "/guides/how-to-pay",
  },
  {
    title: "Where is the meal ticket machine?",
    japanese: "券売機はどこですか？",
    href: "/guides/ramen-shop",
  },
  {
    title: "Do you have an English menu?",
    japanese: "英語のメニューはありますか？",
    href: "/food",
  },
  {
    title: "I have a food allergy.",
    japanese: "食物アレルギーがあります。",
    href: "/food-cards",
  },
];

const foodCards = [
  {
    id: "severe-allergy",
    title: "Severe peanut allergy",
    pageTitle: "Japanese Peanut Allergy Card for Japan",
    pageHeading: "Japanese card for severe peanut allergy",
    label: "Severe",
    englishText: "I have a severe peanut allergy. Even a small amount or cross-contact may be dangerous.",
    japaneseText: "重度のピーナッツアレルギーがあります。アレルギーのあるもの：落花生（ピーナッツ）。少量の混入や調理器具の共有でも危険です。対応が難しい場合は、無理に提供しなくて大丈夫です。",
    summary: "For a severe peanut allergy or cross-contact risk.",
    note: "Use when: you have a severe peanut allergy and cross-contact may be unsafe.",
    access: "free",
  },
  {
    id: "basic-food-allergy",
    title: "Egg allergy",
    pageTitle: "Japanese Egg Allergy Card for Japan",
    pageHeading: "Japanese egg allergy card",
    label: "Allergy",
    englishText: "I have an egg allergy. I cannot eat eggs or foods containing egg. Could you please check the ingredients and preparation?",
    japaneseText: "卵アレルギーがあります。卵（鶏卵）と卵を含む食品は食べられません。食材と調理方法を確認していただけますか？対応が難しい場合は、無理に提供しなくて大丈夫です。",
    summary: "For avoiding egg and foods containing egg.",
    note: "Use when: you have an egg allergy and need staff to check ingredients.",
    access: "free",
  },
  {
    id: "vegetarian",
    title: "Vegetarian",
    pageTitle: "Free Japanese Vegetarian Card",
    pageHeading: "Free Japanese vegetarian card",
    label: "Vegetarian",
    englishText: "I do not eat meat or seafood. Could you please check fish broth, meat broth, and hidden ingredients?",
    japaneseText: "肉と魚介類を食べません。だし、肉エキス、魚介エキスなどが入っていないか確認していただけますか？対応が難しい場合は、無理に提供しなくて大丈夫です。",
    summary: "For avoiding meat, seafood, and animal-based dashi.",
    note: "Show this free Japanese-English card before ordering to ask about meat, seafood, and animal-based dashi.",
    access: "free",
  },
  {
    id: "vegan",
    title: "Vegan",
    pageTitle: "Free Japanese Vegan Card",
    pageHeading: "Free Japanese vegan card",
    label: "Vegan",
    englishText: "I do not eat meat, seafood, eggs, dairy, or animal-based dashi. Could you please check dashi and hidden ingredients?",
    japaneseText: "肉、魚介類、卵、乳製品、動物性のだしを食べません。だしや調味料に動物性のものが入っていないか確認していただけますか？対応が難しい場合は、無理に提供しなくて大丈夫です。",
    summary: "For avoiding meat, seafood, eggs, dairy, and animal-based dashi.",
    note: "Show this free Japanese-English card before ordering. It lists meat, seafood, eggs, dairy, and animal-based dashi for staff to check.",
    access: "free",
  },
  {
    id: "no-pork",
    title: "No pork",
    pageTitle: "Japanese No-Pork Food Card for Japan",
    pageHeading: "Japanese no-pork food card",
    label: "No pork",
    englishText: "I do not eat pork. Could you please check pork, pork broth, lard, and pork extract?",
    japaneseText: "豚肉を食べません。豚肉、豚骨スープ、ラード、ポークエキスが入っていないか確認していただけますか？対応が難しい場合は、無理に提供しなくて大丈夫です。",
    summary: "For avoiding pork, ham, lard, or pork broth.",
    note: "Use when: you avoid pork, pork broth, lard, or extract.",
    access: "free",
  },
  {
    id: "no-alcohol",
    title: "No alcohol",
    pageTitle: "Japanese No-Alcohol Food Card for Japan",
    pageHeading: "Japanese no-alcohol food card",
    label: "No alcohol",
    englishText: "I cannot consume alcohol. Could you please check cooking sake, mirin, and alcohol-based ingredients?",
    japaneseText: "アルコールを摂取できません。料理酒、みりん、アルコールを含む調味料が使われていないか確認していただけますか？対応が難しい場合は、無理に提供しなくて大丈夫です。",
    summary: "For avoiding alcohol in drinks, sauces, or seasoning.",
    note: "Use when: you avoid alcohol in drinks, sauces, or seasoning.",
    access: "free",
  },
  {
    id: "ask-dashi",
    title: "Ask about dashi",
    pageTitle: "Is Dashi Vegetarian? Japanese Dashi Card",
    pageHeading: "Ask about dashi in Japanese",
    label: "Dashi",
    englishText: "Does this contain animal-based broth or dashi?",
    japaneseText: "これは動物性のだしが入っていますか？",
    summary: "For checking if a dish contains animal-based broth or dashi.",
    note: "Dashi can contain fish or plant ingredients. Use this free Japanese-English card to ask whether a dish contains animal-based broth or dashi.",
    access: "free",
  },
  {
    id: "shared-oil-tools",
    title: "Shared oil or tools",
    label: "Shared tools",
    englishText: "Is this cooked with shared oil or shared cooking tools?",
    japaneseText: "同じ油や調理器具を使っていますか？",
    summary: "For checking shared oil, pans, or cooking tools.",
    note: "Use when: you need to check shared oil or cooking tools.",
    access: "free",
  },
];

const freeFoodCards = foodCards.filter((card) => card.access === "free");

const foodCardDisclaimer = {
  english:
    "These cards help you communicate your food needs, but they do not guarantee food safety. Staff still need to confirm ingredients and preparation. If you have a severe allergy, please confirm carefully before eating.",
  japanese:
    "このカードは食事制限やアレルギーを伝えるための補助です。アレルゲンの完全除去や食品の安全性を保証するものではありません。食材や調理方法については、必ずお店の方にも確認してください。",
};

const foodCtaByGuide = {
  "ramen-shop":
    "Ramen soup often contains pork, chicken, or fish broth. If you have allergies or dietary restrictions, show a simple Japanese card before ordering.",
  izakaya:
    "Small dishes such as otoshi may contain fish, egg, meat, or alcohol. Use a simple Japanese card to explain what you need to avoid.",
  "restaurant-full":
    "If you choose another restaurant, show allergies, dietary needs, or ingredients to check before ordering. A short Japanese card can make the first check easier.",
  "how-to-pay":
    "After you order, it may be hard to change the dish. If you need to avoid ingredients, show a simple Japanese card before ordering.",
};

const foodPhraseCards = [
  {
    title: "Can I pay by card?",
    japanese: "カードで払えますか？",
    english: "Use before ordering or at the register.",
  },
  {
    title: "Can I wait here?",
    japanese: "ここで待ってもいいですか？",
    english: "Use when the line is unclear.",
  },
  {
    title: "Do you have an English menu?",
    japanese: "英語のメニューはありますか？",
    english: "Use before ordering.",
  },
  {
    title: "Is there a table charge?",
    japanese: "席料はありますか？",
    english: "Use at izakaya or small restaurants.",
  },
  {
    title: "Does this contain fish broth?",
    japanese: "これは魚のだしが入っていますか？",
    english: "Use before ordering soup or noodles.",
  },
  {
    title: "Does this contain pork?",
    japanese: "これは豚肉が入っていますか？",
    english: "Use for ramen, gyoza, curry, or sauces.",
  },
];

const helpPhraseCards = [
  {
    title: "I need help.",
    japanese: "助けてください。",
    english: "Use when you need immediate help.",
  },
  {
    title: "I’m lost.",
    japanese: "道に迷いました。",
    english: "Use when you need directions.",
  },
  {
    title: "I’m having trouble paying.",
    japanese: "支払いがうまくできません。",
    english: "Use when payment is not working.",
  },
  {
    title: "I feel sick.",
    japanese: "体調が悪いです。",
    english: "Use at a pharmacy, hotel, or station.",
  },
  {
    title: "I lost something.",
    japanese: "忘れ物をしました。",
    english: "Use when you left something behind.",
  },
  {
    title: "Can you write it down?",
    japanese: "書いていただけますか？",
    english: "Use when spoken Japanese is unclear.",
  },
  {
    title: "Is there someone who speaks English?",
    japanese: "英語を話せる人はいますか？",
    english: "Use when you need English support.",
  },
];

const customFoodCardTypes = [
  {
    id: "cannotEat",
    label: "I must not eat these items",
    subtext: "For allergies or intolerances.",
  },
  {
    id: "doNotEat",
    label: "I do not eat these items",
    subtext: "For dietary, religious, cultural, or personal choices.",
  },
  {
    id: "ingredientCheck",
    label: "Ask if these items are included",
    subtext: "Ask if the dish contains these items.",
  },
  {
    id: "preference",
    label: "I prefer not to eat these items",
    subtext: "For dislikes or preferences, not allergies.",
  },
];

const customFoodCardReasons = [
  { id: "severe", label: "Severe allergy" },
  { id: "allergy", label: "Allergy" },
  { id: "intolerance", label: "Intolerance" },
];

const customFoodCardCategoryMeta = {
  popular: "Popular in Japan",
  meat: "Meat & animal products",
  seafood: "Seafood & dashi",
  dairyEgg: "Dairy & egg",
  grains: "Grains & gluten",
  nutsSeeds: "Nuts & seeds",
  fruit: "Fruit",
  seasonings: "Seasonings & alcohol",
  preferences: "Other ingredients & requests",
};

const customFoodCardIngredientCategories = [
  "popular",
  "meat",
  "seafood",
  "dairyEgg",
  "grains",
  "nutsSeeds",
  "fruit",
  "seasonings",
  "preferences",
];

const customFoodCardPopularIngredientIds = [
  "pork",
  "fish-based-dashi",
  "animal-based-dashi",
  "bonito-flakes",
  "alcohol",
  "mirin-sake",
  "wheat-gluten",
  "soba",
  "soy-sauce",
  "sesame",
  "gelatin",
  "lard",
  "japanese-yam",
];

const ingredients = [
  {
    id: "meat",
    labelEn: "All meat",
    labelJa: "肉類全般",
    category: "meat",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "pork",
    labelEn: "Pork",
    labelJa: "豚肉",
    category: "meat",
    popular: true,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "beef",
    labelEn: "Beef",
    labelJa: "牛肉",
    category: "meat",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "chicken",
    labelEn: "Chicken",
    labelJa: "鶏肉",
    category: "meat",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "lamb",
    labelEn: "Lamb",
    labelJa: "羊肉",
    category: "meat",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "animal-fat",
    labelEn: "Animal fat",
    labelJa: "動物性脂肪",
    category: "meat",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "lard",
    labelEn: "Lard",
    labelJa: "ラード",
    category: "meat",
    popular: true,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "gelatin",
    labelEn: "Gelatin",
    labelJa: "ゼラチン",
    category: "meat",
    popular: true,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "animal-based-dashi",
    labelEn: "Animal-based dashi",
    labelJa: "動物性のだし",
    category: "meat",
    popular: true,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "fish",
    labelEn: "All fish",
    labelJa: "魚全般",
    category: "seafood",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "seafood",
    labelEn: "All seafood",
    labelJa: "魚介類全般",
    category: "seafood",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "shellfish",
    labelEn: "Shellfish",
    labelJa: "甲殻類・貝類",
    category: "seafood",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "shrimp-crab",
    labelEn: "Shrimp / crab",
    labelJa: "えび・かに",
    category: "seafood",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "squid-octopus",
    labelEn: "Squid / octopus",
    labelJa: "いか・たこ",
    category: "seafood",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "fish-based-dashi",
    labelEn: "Fish-based dashi",
    labelJa: "魚のだし",
    category: "seafood",
    popular: true,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "bonito-flakes",
    labelEn: "Bonito flakes",
    labelJa: "かつお節",
    category: "seafood",
    popular: true,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "fish-sauce",
    labelEn: "Fish sauce",
    labelJa: "魚醤",
    category: "seafood",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "roe",
    labelEn: "Roe / fish eggs",
    labelJa: "魚卵",
    category: "seafood",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "raw-fish",
    labelEn: "Raw fish",
    labelJa: "生魚",
    category: "seafood",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck", "preference"],
  },
  {
    id: "dairy-milk",
    labelEn: "Dairy / milk",
    labelJa: "乳製品・牛乳",
    category: "dairyEgg",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "cheese",
    labelEn: "Cheese",
    labelJa: "チーズ",
    category: "dairyEgg",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "butter",
    labelEn: "Butter",
    labelJa: "バター",
    category: "dairyEgg",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "cream",
    labelEn: "Cream",
    labelJa: "クリーム",
    category: "dairyEgg",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "egg",
    labelEn: "Egg",
    labelJa: "卵",
    category: "dairyEgg",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "raw-egg",
    labelEn: "Raw egg",
    labelJa: "生卵",
    category: "dairyEgg",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck", "preference"],
  },
  {
    id: "mayonnaise",
    labelEn: "Mayonnaise",
    labelJa: "マヨネーズ",
    category: "dairyEgg",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "wheat-gluten",
    labelEn: "Wheat / gluten",
    labelJa: "小麦・グルテン",
    category: "grains",
    popular: true,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "soba",
    labelEn: "Soba",
    labelJa: "そば",
    category: "grains",
    popular: true,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "barley",
    labelEn: "Barley",
    labelJa: "大麦",
    category: "grains",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "rye",
    labelEn: "Rye",
    labelJa: "ライ麦",
    category: "grains",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "peanuts",
    labelEn: "Peanuts",
    labelJa: "落花生（ピーナッツ）",
    category: "nutsSeeds",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "tree-nuts",
    labelEn: "Tree nuts",
    labelJa: "木の実類",
    category: "nutsSeeds",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "walnuts",
    labelEn: "Walnuts",
    labelJa: "くるみ",
    category: "nutsSeeds",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "almonds",
    labelEn: "Almonds",
    labelJa: "アーモンド",
    category: "nutsSeeds",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "cashews",
    labelEn: "Cashews",
    labelJa: "カシューナッツ",
    category: "nutsSeeds",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "sesame",
    labelEn: "Sesame",
    labelJa: "ごま",
    category: "nutsSeeds",
    popular: true,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "fruit",
    labelEn: "Fruit",
    labelJa: "果物",
    category: "fruit",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "peach",
    labelEn: "Peach",
    labelJa: "もも",
    category: "fruit",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "apple",
    labelEn: "Apple",
    labelJa: "りんご",
    category: "fruit",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "kiwi",
    labelEn: "Kiwi",
    labelJa: "キウイ",
    category: "fruit",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "banana",
    labelEn: "Banana",
    labelJa: "バナナ",
    category: "fruit",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "orange",
    labelEn: "Orange",
    labelJa: "オレンジ",
    category: "fruit",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "mango",
    labelEn: "Mango",
    labelJa: "マンゴー",
    category: "fruit",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "soy",
    labelEn: "Soy",
    labelJa: "大豆",
    category: "seasonings",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "soy-sauce",
    labelEn: "Soy sauce",
    labelJa: "醤油",
    category: "seasonings",
    popular: true,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "miso",
    labelEn: "Miso",
    labelJa: "味噌",
    category: "seasonings",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "alcohol",
    labelEn: "Alcohol",
    labelJa: "アルコール",
    category: "seasonings",
    popular: true,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "mirin-sake",
    labelEn: "Mirin / sake",
    labelJa: "みりん・酒",
    category: "seasonings",
    popular: true,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "honey",
    labelEn: "Honey",
    labelJa: "はちみつ",
    category: "seasonings",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck", "preference"],
  },
  {
    id: "vinegar",
    labelEn: "Vinegar",
    labelJa: "酢",
    category: "seasonings",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck"],
  },
  {
    id: "spicy-seasoning",
    labelEn: "Spicy seasoning",
    labelJa: "辛い調味料",
    category: "seasonings",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck", "preference"],
  },
  {
    id: "wasabi",
    labelEn: "Wasabi",
    labelJa: "わさび",
    category: "seasonings",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck", "preference"],
  },
  {
    id: "spicy-food",
    labelEn: "Spicy food",
    labelJa: "辛いもの",
    category: "preferences",
    popular: false,
    allowedTypes: ["preference"],
  },
  {
    id: "rare-raw-meat",
    labelEn: "Rare or raw meat",
    labelJa: "生肉・レア肉",
    category: "preferences",
    popular: false,
    allowedTypes: ["ingredientCheck", "preference"],
  },
  {
    id: "japanese-yam",
    labelEn: "Japanese yam",
    labelJa: "山芋・長芋",
    category: "popular",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck", "preference"],
  },
  {
    id: "raw-onion",
    labelEn: "Raw onion",
    labelJa: "生の玉ねぎ",
    category: "preferences",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck", "preference"],
  },
  {
    id: "green-onion",
    labelEn: "Green onion / scallion",
    labelJa: "ねぎ",
    category: "preferences",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck", "preference"],
  },
  {
    id: "garlic",
    labelEn: "Garlic",
    labelJa: "にんにく",
    category: "preferences",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck", "preference"],
  },
  {
    id: "cilantro",
    labelEn: "Cilantro / coriander",
    labelJa: "パクチー",
    category: "preferences",
    popular: false,
    allowedTypes: ["cannotEat", "ingredientCheck", "preference"],
  },
];

const customFoodCardState = {
  step: 1,
  cardType: "",
  reason: "",
  selectedIngredientIds: [],
  safetyAgreed: false,
  purchaseReviewAgreed: false,
  sampleMode: false,
  showMode: false,
  error: "",
  saveMessage: "",
  checkoutStatus: "",
  checkoutMessage: "",
  checkoutError: "",
  imagePreviewUrl: "",
  imagePreviewFile: null,
  openCategoryIds: ["popular"],
};

const customFoodCardPriceText = "One-time purchase: USD $7.99";
const customFoodCardDraftStorageKey = "jfmCustomFoodCardDraft";
const customFoodCardCheckoutStorageKey = "jfmCustomFoodCardCheckoutDraft";
const customFoodCardCheckoutCancelledReturnStorageKey = "jfmCustomFoodCardCheckoutCancelledReturn";
const customFoodCardCheckoutVerifiedReturnStorageKey = "jfmCustomFoodCardCheckoutVerifiedReturn";
const customFoodCardPurchaseTrackedStoragePrefix = "jfmCustomFoodCardPurchaseTracked:";
const customFoodCardCheckoutReturnSessionStorageKey = "jfmCheckoutReturnSessionId";
const customFoodCardHistoryViewKey = "customFoodCardView";
const customFoodCardHistoryResetView = "reset";
const customFoodCardHistoryVerifiedView = "verified";
let customFoodCardVerifiedReturnFinalizeTimer = 0;

const movePhraseCards = [
  {
    title: "How do I get here?",
    japanese: "ここに行きたいです。行き方を教えてください。",
    english: "Show a map, address, hotel, or station.",
  },
  {
    title: "Which exit should I use for ___?",
    japanese: "〇〇に行くには、どの出口が近いですか？",
    english: "Use before leaving the station. Replace ___ with your destination.",
  },
  {
    title: "Is this the right platform for ___?",
    japanese: "〇〇に行くには、このホームで合っていますか？",
    english: "Check before boarding. Replace ___ with your destination.",
  },
  {
    title: "Where is the bus stop?",
    japanese: "バス停はどこにありますか？",
    english: "Use when you cannot spot the stop.",
  },
  {
    title: "Where is the taxi stand?",
    japanese: "タクシー乗り場はどこにありますか？",
    english: "Use at stations, hotels, or airports.",
  },
  {
    title: "Can I use this ticket?",
    japanese: "このチケットは使えますか？",
    english: "Use for tickets, passes, or QR codes.",
  },
];

const relaxPhraseCards = [
  {
    title: "Are tattoos okay here?",
    japanese: "タトゥーがあっても利用できますか？",
    english: "Use before paying.",
  },
  {
    title: "Where do I take off my shoes?",
    japanese: "どこで靴を脱げばいいですか？",
    english: "Use before entering.",
  },
  {
    title: "Do I need a towel?",
    japanese: "タオルは必要ですか？",
    english: "Use before a bath, sauna, or changing room.",
  },
  {
    title: "Is it okay to sit here?",
    japanese: "ここに座っても大丈夫ですか？",
    english: "Use before sitting in a public or shared space.",
  },
  {
    title: "Can I leave my luggage here?",
    japanese: "荷物をここに置いても大丈夫ですか？",
    english: "Use at hotels, counters, or rest areas.",
  },
  {
    title: "Is there a place to rest nearby?",
    japanese: "近くに休憩できる場所はありますか？",
    english: "Ask at a station, shop, hotel, or information counter.",
  },
];

const culturePhraseCards = [
  {
    title: "Can I take photos?",
    japanese: "写真を撮っても大丈夫ですか？",
    english: "Use before taking photos.",
  },
  {
    title: "Is it okay to enter here?",
    japanese: "ここに入っても大丈夫ですか？",
    english: "Use before entering.",
  },
  {
    title: "Where should I line up?",
    japanese: "どこに並べばいいですか？",
    english: "Use when the line or waiting area is unclear.",
  },
  {
    title: "How do I pray here?",
    japanese: "お参りの仕方を教えてもらえますか？",
    english: "Use when you want to pray respectfully.",
  },
  {
    title: "Can I touch this?",
    japanese: "触っても大丈夫ですか？",
    english: "Use before touching objects or displays.",
  },
  {
    title: "Should I be quiet here?",
    japanese: "ここでは静かにした方がいいですか？",
    english: "Use in temples, shrines, or quiet spaces.",
  },
];

const partPngPath = "/assets/ui/PNG/";

const placeIconBySlug = {
  "ramen-shop": "icon-ramen",
  izakaya: "icon-izakaya",
  "onsen-sento": "icon-onsen",
  "local-bus": "icon-bus",
  shrine: "icon-shrine",
  pharmacy: "icon-pharmacy",
  "coin-lockers": "icon-locker",
  "ticket-machine-no-english": "icon-ticket",
};

const needIconBySlug = {
  "ramen-shop": "needtoicon_orderfood",
  izakaya: "needtoicon_orderdrink",
  "restaurant-full": "needtoicon_full",
  "how-to-pay": "needtoicon_pay",
  "local-bus": "needtoicon_bus",
  "coin-lockers": "needtoicon_luggage",
  pharmacy: "needtoicon_medicine",
  "ticket-machine-no-english": "needtoicon_noenglish",
};

const categoryIconById = {
  food: "categoryicon-food",
  move: "categoryicon-move",
  relax: "categoryicon-relax",
  culture: "categoryicon-culture",
  help: "categoryicon-help",
};

const foodGuideIconBySlug = {
  "ramen-shop": { src: "/assets/icons/place/icon-place-ramen.png" },
  izakaya: { src: "/assets/icons/place/icon-place-izakaya.png" },
  "restaurant-full": { src: "/assets/icons/place/icon-place-full.png" },
  "how-to-pay": { src: "/assets/icons/action/icon-action-pay-correctly.png" },
  oshibori: { src: "/assets/icons/guides/oshibori.png" },
  "cook-at-table": { src: "/assets/icons/guides/cook-at-table.png" },
  "three-step-onigiri": { src: "/assets/icons/guides/three-step-onigiri-white.png" },
  "empty-coffee-cup": { src: "/assets/icons/guides/empty-coffee-cup.png" },
  "konbini-egg-sandwich": { src: "/assets/icons/guides/konbini-egg-sandwich.png" },
  "hot-snacks": { src: "/assets/icons/guides/hot-snacks.png" },
  "food-cards": { src: "/assets/icons/action/icon-action-explain-food-needs.png" },
};

const categoryGuideIconBySlug = {
  "local-bus": { src: "/assets/icons/place/icon-place-bus-stop.png" },
  "find-right-platform": { src: "/assets/icons/action/icon-action-platform.png" },
  "find-right-exit": { src: "/assets/icons/action/icon-action-exit.png" },
  "charge-ic-card": { src: "/assets/icons/action/icon-action-IC-card.png" },
  "coin-lockers": { src: "/assets/icons/place/icon-place-coin-locker.png" },
  "japanese-taxi": { src: "/assets/icons/guides/japanese-taxi.png" },
  "luggage-forwarding": { src: "/assets/icons/guides/luggage-forwarding.png" },
  "ticket-gate-error": { src: "/assets/icons/guides/ticket-gate-error.png" },
  "escalator-sides": { src: "/assets/icons/guides/escalator-sides.png" },
  "ticket-machine-no-english": { src: "/assets/icons/place/icon-place-ticket-machine.png" },
  "onsen-sento": { src: "/assets/icons/place/icon-place-onsen.png" },
  "short-break": { src: "/assets/icons/action/icon-action-Short-Break.png" },
  "japanese-toilet-buttons": { src: "/assets/icons/guides/japanese-toilet-buttons.png" },
  "ryokan-futon": { src: "/assets/icons/guides/ryokan-futon.png" },
  shrine: { src: "/assets/icons/place/icon-place-shrine.png" },
  "photo-manners": { src: "/assets/icons/action/icon-action-Taking-Photos.png" },
  irasshaimase: { src: "/assets/icons/guides/irasshaimase.png" },
  sumimasen: { src: "/assets/icons/guides/sumimasen.png" },
  pharmacy: { src: "/assets/icons/place/icon-place-drugstore.png" },
  "feeling-sick": { src: "/assets/icons/action/icon-action-Feel-Sick-white.png" },
  "lost-something": { src: "/assets/icons/action/icon-action-Lost-Something.png" },
};

const categoryMap = Object.fromEntries(categories.map((category) => [category.id, category]));
const guideMap = Object.fromEntries(guides.map((guide) => [guide.slug, guide]));
const convenienceStoreGuideSlugs = new Set([
  "three-step-onigiri",
  "empty-coffee-cup",
  "konbini-egg-sandwich",
  "hot-snacks",
]);

function convenienceStoreGuideLabelMarkup(guide) {
  if (!guide || !convenienceStoreGuideSlugs.has(guide.slug)) return "";

  return `
    <span class="convenience-store-label">
      <svg class="convenience-store-label-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
        <path d="M3.2 7.8h13.6V17H3.2z" fill="currentColor" opacity="0.22"></path>
        <path d="M2.5 7.8 4.3 3h11.4l1.8 4.8M3.2 7.8h13.6V17H3.2zM7.3 17v-5.1h5.4V17M2.5 7.8h15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M4.1 7.8v1.1a1.6 1.6 0 0 0 3.2 0V7.8m0 0v1.1a1.6 1.6 0 0 0 3.2 0V7.8m0 0v1.1a1.6 1.6 0 0 0 3.2 0V7.8m0 0v1.1a1.6 1.6 0 0 0 3.2 0V7.8" fill="none" stroke="currentColor" stroke-width="1.4"></path>
      </svg>
      <span>Convenience store</span>
    </span>
  `;
}

const foodFirstMoveCards = [
  {
    ...guideMap["ramen-shop"],
    cardTitle: "Ramen shop",
    cardDescription: "Order ramen and know what to do first.",
  },
  {
    ...guideMap.izakaya,
    cardTitle: "Izakaya",
    cardDescription: "Order your first drink and small dishes.",
  },
  {
    ...guideMap["restaurant-full"],
    cardTitle: "Restaurant full",
    cardDescription: "Understand when a restaurant is full.",
  },
  {
    ...guideMap["how-to-pay"],
    cardTitle: "Pay correctly",
    cardDescription: "Check where and how to pay.",
  },
  {
    ...guideMap.oshibori,
    cardTitle: "Oshibori",
    cardDescription: "Use the small wet towel that arrives before your meal.",
  },
  {
    ...guideMap["cook-at-table"],
    cardTitle: "Cook at the table",
    cardDescription: "Check whether dinner has promoted you to chef.",
  },
  {
    ...guideMap["three-step-onigiri"],
    anchorId: "convenience-store-guides",
    cardTitle: "Three-Step Onigiri",
    cardDescription: "Open a rice ball without losing the seaweed—or your confidence.",
  },
  {
    ...guideMap["empty-coffee-cup"],
    cardTitle: "Empty Coffee Cup",
    cardDescription: "Turn the empty cup into convenience-store coffee.",
  },
  {
    ...guideMap["konbini-egg-sandwich"],
    cardTitle: "Konbini Egg Sandwich",
    cardDescription: "Meet the quiet sandwich with the very loud fan club.",
  },
  {
    ...guideMap["hot-snacks"],
    cardTitle: "Hot Snacks",
    cardDescription: "Order something warm from behind the register.",
  },
];

const foodNeedsFeaturedCard = {
  slug: "food-cards",
  category: "food",
  title: "Free Japanese food cards",
  description: "Show restaurant staff what to avoid or ask about before ordering.",
  href: "/food-cards/",
};

const foodCardMap = Object.fromEntries(foodCards.map((card) => [card.id, card]));
const app = document.querySelector("#app");
const siteHeader = document.querySelector(".site-header");
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const mobileSiteMenu = document.querySelector(".mobile-site-menu");
let currentRouteVisitId = 0;
let customFoodCardViewTrackedVisitId = 0;
let customFoodCardStartHandled = false;
let customFoodCardEntryPoint = "";
let customFoodCardLastTrackedStep = "";

function analyticsTrack(eventName, parameters = {}) {
  return window.jfmAnalytics?.track?.(eventName, parameters) === true;
}

// Diagnostics contain only fixed funnel labels, never card contents or error text.
function customFoodCardTrackDiagnostic(eventName, parameters = {}) {
  try {
    return analyticsTrack(eventName, {
      item_id: "custom-food-card",
      ...parameters,
    });
  } catch {
    // Optional measurement must never interrupt the builder or payment.
    return false;
  }
}

function customFoodCardTrackStep() {
  const pathname = window.location.pathname.replace(/\/+$/, "");
  if (pathname !== "/food-card/custom" && pathname !== "/food-card/custom/success") {
    return;
  }
  const stepNames = ["", "selection", "options", "review", "card_ready"];
  const step = customFoodCardState.step;
  if (!Number.isInteger(step) || step < 1 || step > 4) {
    return;
  }
  const stepKey = `${currentRouteVisitId}:${step}`;
  if (customFoodCardLastTrackedStep === stepKey) {
    return;
  }
  if (customFoodCardTrackDiagnostic("food_card_step_view", {
    step_number: step,
    step_name: stepNames[step],
  })) {
    customFoodCardLastTrackedStep = stepKey;
  }
}

function customFoodCardResolvedEntryPoint() {
  if (customFoodCardEntryPoint) {
    return customFoodCardEntryPoint;
  }
  const source = window.jfmAnalytics?.getAttribution?.().utm_source || "";
  return source ? `utm_${source}` : "direct_or_external";
}

function trackDataAttributeClick(event) {
  const trackedElement = event.target.closest?.("[data-track]");
  const trackId = trackedElement?.dataset.track || "";
  if (!trackId) {
    return;
  }

  const link = trackedElement.closest?.("a");
  let linkPath = "";
  if (link?.getAttribute("href")) {
    const url = new URL(link.getAttribute("href"), window.location.href);
    if (url.origin === window.location.origin) {
      linkPath = url.pathname;
      if (url.pathname.replace(/\/+$/, "") === "/food-card/custom") {
        customFoodCardEntryPoint = trackId;
      }
    }
  }

  analyticsTrack("tracked_click", {
    track_id: trackId,
    page_path: window.location.pathname,
    ...(linkPath ? { link_path: linkPath } : {}),
  });
}

function trackCurrentRoute() {
  window.jfmAnalytics?.captureAttribution?.();
  window.jfmAnalytics?.trackPageView?.();
  customFoodCardTrackStep();

  const pathname = window.location.pathname.replace(/\/+$/, "");
  const params = new URLSearchParams(window.location.search);
  const isBuilderView = pathname === "/food-card/custom"
    && !params.has("checkout")
    && customFoodCardState.step < 4;
  if (
    isBuilderView
    && customFoodCardViewTrackedVisitId !== currentRouteVisitId
    && analyticsTrack("food_card_view", {
      item_id: "custom-food-card",
      item_name: "Custom Food Card",
      entry_point: customFoodCardResolvedEntryPoint(),
    })
  ) {
    customFoodCardViewTrackedVisitId = currentRouteVisitId;
  }
}

window.addEventListener("jfm:analytics-ready", trackCurrentRoute);

function setMobileMenuOpen(isOpen) {
  if (!mobileMenuToggle || !mobileSiteMenu) {
    return;
  }

  mobileSiteMenu.hidden = !isOpen;
  mobileMenuToggle.classList.toggle("is-open", isOpen);
  mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
  mobileMenuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  document.body.classList.toggle("is-mobile-menu-open", isOpen);
}

function closeMobileMenu() {
  setMobileMenuOpen(false);
}

mobileMenuToggle?.addEventListener("click", () => {
  setMobileMenuOpen(mobileMenuToggle.getAttribute("aria-expanded") !== "true");
});

mobileSiteMenu?.addEventListener("click", (event) => {
  const link = event.target.closest?.("a");
  if (!link) {
    return;
  }

  closeMobileMenu();
});

document.addEventListener("click", (event) => {
  trackDataAttributeClick(event);
  const link = event.target.closest?.("a");
  if (link && shouldHandleAppLink(event, link)) {
    const destinationUrl = new URL(link.getAttribute("href"), window.location.href);
    const destinationPath = destinationUrl.pathname.replace(/\/+$/, "");
    if (destinationPath === "/food-card/custom" && !link.closest("[data-track]")) {
      customFoodCardEntryPoint = "site_navigation";
    } else if (destinationPath !== "/food-card/custom") {
      customFoodCardEntryPoint = "";
    }
    event.preventDefault();
    navigateToUrl(destinationUrl);
    return;
  }

  if (mobileMenuToggle?.getAttribute("aria-expanded") === "true" && !siteHeader?.contains(event.target)) {
    closeMobileMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMobileMenu();
  }
});

window.matchMedia("(min-width: 641px)").addEventListener("change", (event) => {
  if (event.matches) {
    closeMobileMenu();
  }
});

document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  app.focus();
});

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function trackAttr(value) {
  return `data-track="${escapeHtml(value)}"`;
}

function categoryName(id) {
  return categoryMap[id]?.name ?? id;
}

function categoryHref(id) {
  return `/${id}`;
}

function normalizeInternalPageLinks() {
  document.querySelectorAll('a[href^="/"]').forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("//")) {
      return;
    }

    const url = new URL(href, window.location.origin);
    const pathname = url.pathname;
    const lastSegment = pathname.split("/").filter(Boolean).at(-1) || "";
    const isFile = lastSegment.includes(".");
    const isRedirectShortcut = pathname === "/fc" || pathname.startsWith("/fc/");
    const isApiRoute = pathname === "/api" || pathname.startsWith("/api/");

    if (pathname === "/" || pathname.endsWith("/") || isFile || isRedirectShortcut || isApiRoute) {
      return;
    }

    link.setAttribute("href", `${pathname}/${url.search}${url.hash}`);
  });
}

function routePathFromUrl(url) {
  const pathname = url.pathname.replace(/\/+$/, "") || "/";
  return `${pathname}${url.search}`;
}

function routePartsFromPathname() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  if (pathname === "/") {
    return [];
  }

  return pathname.replace(/^\/+/, "").split("/").filter(Boolean).map((part) => decodeURIComponent(part));
}

function shouldHandleAppLink(event, link) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    link.hasAttribute("download")
  ) {
    return false;
  }

  const href = link.getAttribute("href");
  if (!href || href.startsWith("#")) {
    return false;
  }

  const target = link.getAttribute("target");
  if (target && target !== "_self") {
    return false;
  }

  const url = new URL(href, window.location.href);
  return url.origin === window.location.origin;
}

function navigateToUrl(url) {
  const nextRoutePath = routePathFromUrl(url);
  const currentRoutePath = routePathFromUrl(window.location);
  const nextHistoryPath = `${url.pathname}${url.search}${url.hash}`;
  const currentHistoryPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (nextRoutePath !== currentRoutePath || nextHistoryPath !== currentHistoryPath) {
    window.history.pushState({}, "", nextHistoryPath);
  }
  router({ restoreCustomFoodCardDraft: false });
}

function pngImage(name, className, alt = "") {
  return `<img class="${className}" src="${partPngPath}${name}.png" srcset="${partPngPath}${name}@2x.png 2x" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">`;
}

function assetImage(src, className) {
  return `<img class="${className}" src="${escapeHtml(src)}" alt="" loading="lazy" decoding="async">`;
}

function guideCard(guide) {
  return `
    <a class="guide-card category-${guide.category}" href="/guides/${guide.slug}">
      <span class="category-chip">${escapeHtml(categoryName(guide.category))}</span>
      <h3>${escapeHtml(guide.title)}</h3>
      <div>
        <span class="first-move-label">First move</span>
        <p>${escapeHtml(guide.firstMove)}</p>
      </div>
    </a>
  `;
}

function foodGuideIconMarkup(guide) {
  const icon = foodGuideIconBySlug[guide.slug];
  if (icon?.src) {
    return assetImage(icon.src, "food-guide-card-icon-img");
  }
  return pngImage(icon?.part ?? needIconBySlug[guide.slug] ?? categoryIconById[guide.category], "food-guide-card-icon-img");
}

function categoryGuideIconMarkup(guide) {
  const icon = categoryGuideIconBySlug[guide.slug];
  if (icon?.src) {
    return assetImage(icon.src, "category-guide-card-icon-img");
  }
  return pngImage(
    icon?.part ?? placeIconBySlug[guide.slug] ?? needIconBySlug[guide.slug] ?? categoryIconById[guide.category],
    "category-guide-card-icon-img",
  );
}

function guideIconConfig(guide) {
  return foodGuideIconBySlug[guide.slug] ?? categoryGuideIconBySlug[guide.slug];
}

function guideIntroIconMarkup(guide) {
  const icon = guideIconConfig(guide);
  if (icon?.src) {
    return assetImage(icon.src, "guide-intro-icon");
  }
  return pngImage(
    icon?.part ?? placeIconBySlug[guide.slug] ?? needIconBySlug[guide.slug] ?? categoryIconById[guide.category],
    "guide-intro-icon",
  );
}

function categoryTopGuideCard(guide) {
  const iconMarkup = categoryGuideIconMarkup(guide);
  const title = guide.categoryCardTitle ?? guide.title;
  const description = guide.categoryCardDescription ?? guide.firstMove;
  return `
    <a class="guide-card category-guide-card category-${guide.category} guide-${guide.slug}" href="/guides/${guide.slug}">
      <span class="category-guide-card-icon" aria-hidden="true">${iconMarkup}</span>
      <h3>${escapeHtml(title)}</h3>
      <div class="category-guide-card-first-move">
        <p>${escapeHtml(description)}</p>
      </div>
    </a>
  `;
}

function foodGuideCard(guide) {
  const iconMarkup = foodGuideIconMarkup(guide);
  const href = guide.href ?? `/guides/${guide.slug}`;
  const title = guide.cardTitle ?? guide.title;
  const description = guide.cardDescription ?? guide.firstMove;
  const anchorAttribute = guide.anchorId ? ` id="${escapeHtml(guide.anchorId)}"` : "";
  const convenienceStoreLabel = convenienceStoreGuideLabelMarkup(guide);
  const convenienceStoreClass = convenienceStoreLabel ? " is-convenience-store-guide" : "";
  return `
    <a${anchorAttribute} class="guide-card food-guide-card category-${guide.category} guide-${guide.slug}${convenienceStoreClass}" href="${href}">
      <span class="food-guide-card-icon" aria-hidden="true">${iconMarkup}</span>
      <span class="food-guide-card-heading">
        ${convenienceStoreLabel}
        <h3>${escapeHtml(title)}</h3>
      </span>
      <div class="food-guide-card-first-move">
        <p>${escapeHtml(description)}</p>
      </div>
    </a>
  `;
}

function foodNeedsFeaturedCardMarkup() {
  return `
    <a class="food-needs-featured-card" href="${foodNeedsFeaturedCard.href}" ${trackAttr("food_needs_featured_open")}>
      <span class="food-needs-featured-card-icon" aria-hidden="true">
        ${foodGuideIconMarkup(foodNeedsFeaturedCard)}
      </span>
      <div class="food-needs-featured-card-copy">
        <span class="food-needs-featured-card-kicker">Food support</span>
        <h3>${escapeHtml(foodNeedsFeaturedCard.title)}</h3>
        <p>${escapeHtml(foodNeedsFeaturedCard.description)}</p>
      </div>
    </a>
  `;
}

function categoryCard(category) {
  const count = guides.filter((guide) => guide.category === category.id).length;
  const homeDescriptions = {
    food: "Ordering, allergies, payment, and dining basics.",
    move: "Trains, buses, taxis, lockers, and stations.",
    relax: "Rest, recover, onsen, and quiet spaces.",
    culture: "Shrines, photos, entry rules, and local manners.",
    help: "Simple help for confusing travel moments.",
  };
  return `
    <a class="category-card category-${category.id}" href="${categoryHref(category.id)}">
      <span class="category-chip">${count} guide${count === 1 ? "" : "s"}</span>
      <h3>${escapeHtml(category.name)}</h3>
      <p>${escapeHtml(homeDescriptions[category.id] ?? category.description)}</p>
    </a>
  `;
}

function foodCardCtaPanel({
  context = "home",
  includeSamplesLink = true,
  headingOverride = "",
  descriptionOverride = "",
  buttonLabel = "Create my card",
} = {}) {
  const isGuide = context === "guide";
  const isFoodCategory = context === "food";
  const isFoodCardsPage = context === "foodCards";
  const titleId = context === "home"
    ? ' id="custom-food-card-title"'
    : isFoodCategory
      ? ' id="food-category-food-card-title"'
      : isFoodCardsPage
        ? ' id="food-card-builder-title"'
        : "";
  const createTrack = isGuide
    ? "guide_food_card_create"
    : isFoodCategory
      ? "food_custom_card_create"
      : isFoodCardsPage
        ? "food_cards_create"
        : "home_custom_food_card_create";
  const samplesTrack = isGuide ? "guide_food_card_samples" : isFoodCategory ? "food_sample_cards_view" : "home_custom_food_card_samples";
  const heading = headingOverride || (isFoodCardsPage ? "Need a different combination?" : "Create a food card for Japan");
  const description = descriptionOverride || (isFoodCardsPage
    ? "Need to avoid egg, dairy, and sesame together? Choose up to 5 ingredients and combine them on one Japanese-English card tailored to your needs."
    : context === "home"
      ? "Choose your food needs and specific ingredients, then show a clear Japanese card that helps restaurant staff understand and respond."
      : "Show allergies, dietary needs, or ingredients to check before ordering.");
  return `
    <div class="food-card-cta-panel shared-food-card-cta">
      <span class="food-card-ribbon">Food needs</span>
      <div class="food-card-cta-content">
        <h2${titleId}>${heading}</h2>
        <p>${description}</p>
        ${isFoodCardsPage ? "" : `<div class="food-card-benefits" aria-label="Food card benefits">
          <span>No app needed</span>
          <span>Save as image</span>
          <span>Point-to-reply answers</span>
        </div>`}
        <div class="section-actions">
          <p class="price-line">${customFoodCardPriceText}</p>
          <a class="button primary" href="/food-card/custom/" ${trackAttr(createTrack)}>${escapeHtml(buttonLabel)}</a>
          ${includeSamplesLink ? `<a class="food-card-sample-link" href="/food-cards/" ${trackAttr(samplesTrack)}>View free food cards</a>` : ""}
        </div>
      </div>
    </div>
  `;
}

function categoryExplorerSection(currentCategoryId) {
  const otherCategories = categories.filter((category) => category.id !== currentCategoryId);

  return `
    <section class="category-explorer" aria-labelledby="category-explorer-title">
      <div class="section-header">
        <div>
          <h2 id="category-explorer-title">Need something else?</h2>
        </div>
      </div>
      <div class="category-grid category-explorer-grid">
        ${otherCategories.map((category) => categoryCard(category)).join("")}
      </div>
    </section>
  `;
}

function renderHome() {
  document.title = "Japan First Move | Simple first-step guides for traveling in Japan";
  app.innerHTML = `
    <div class="page-shell home-page">
      <section class="hero poster-hero layout-container">
        <div class="poster-cover">
          <div class="poster-meta">
            <span>2026</span>
            <span>English guide / Real-life Japan / First moves</span>
          </div>
          <p class="eyebrow">Japan First Move</p>
          <h1 class="hero-title" aria-label="What’s your first move?">
            <span class="hero-title-line hero-title-line-first" aria-hidden="true">
              <span class="hero-title-word">
                <span class="hero-title-letter-w">W</span><span class="hero-title-letter-h">h</span><span class="hero-title-letter-a">a</span><span class="hero-title-letter-t">t</span><span class="hero-title-letter-apostrophe">’</span><span class="hero-title-letter-s">s</span>
              </span>
              <span class="hero-title-your">your</span>
            </span>
            <span class="hero-title-line hero-title-line-second" aria-hidden="true">first move?</span>
          </h1>
          <p class="lead">Simple first moves for real-life Japan moments.</p>
          <div class="hero-visual" aria-hidden="true">
            <img class="hero-visual-img hero-visual-img-1" src="/sozai/hero/hero-mobile-ramen-color-v1.webp" alt="" width="1080" height="1200" decoding="async" fetchpriority="high" />
            <img class="hero-visual-img hero-visual-img-2" src="/sozai/hero/hero-mobile-izakaya-color-v1.webp" alt="" width="1080" height="1200" decoding="async" fetchpriority="low" />
            <img class="hero-visual-img hero-visual-img-3" src="/sozai/hero/hero-mobile-onsen-color-v1.webp" alt="" width="1080" height="1200" decoding="async" fetchpriority="low" />
            <img class="hero-visual-img hero-visual-img-4" src="/sozai/hero/hero-mobile-torii-color-v1.webp" alt="" width="1080" height="1200" decoding="async" fetchpriority="low" />
          </div>
          <div class="poster-wordmark" aria-hidden="true">JAPAN</div>
        </div>
      </section>

      <section class="section finder-section layout-container" aria-label="Find your first move">
        <div class="finder-panel">
          <div class="finder-groups">
            <div class="finder-group finder-places" aria-labelledby="places-title">
              <div class="finder-group-header">
                <h3 id="places-title">I’m at...</h3>
                <p>Choose the closest place.</p>
              </div>
              <div class="choice-grid">
                ${placeChoices.map(choiceButton).join("")}
              </div>
            </div>

            <div class="finder-group finder-actions" aria-labelledby="needs-title">
              <div class="finder-group-header">
                <h3 id="needs-title">I need to...</h3>
                <p>Pick the action closest to your moment.</p>
              </div>
              <div class="need-grid">
                ${needChoices.map(needCard).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section food-card-cta-section card-container" aria-labelledby="custom-food-card-title">
        ${foodCardCtaPanel()}
      </section>

      <section class="section categories-section layout-container" aria-labelledby="categories-title">
        <div class="section-header">
          <div>
            <h2 id="categories-title">Explore more first moves</h2>
          </div>
          <p>Browse simple guides by topic.</p>
        </div>
        <div class="category-grid">
          ${categories.map(categoryCard).join("")}
        </div>
      </section>

      <section class="section everyday-home-section layout-container" aria-labelledby="everyday-home-title">
        <div class="everyday-home-panel">
          <div class="everyday-home-heading">
            <div class="everyday-home-copy">
              <p class="everyday-kicker">Everyday Japan</p>
              <h2 id="everyday-home-title">Understand the Japan around you</h2>
              <p>Look beyond the next step and discover what ordinary places, sounds, food, and routines reveal about daily life.</p>
            </div>
            <a class="everyday-text-link everyday-home-all-link everyday-home-all-link--desktop" href="/everyday-japan">View all stories <span aria-hidden="true">→</span></a>
          </div>
          <div class="everyday-home-story-grid">
            <a class="everyday-home-story" href="/everyday-japan/japanese-supermarkets">
              <picture class="everyday-home-story-picture">
                <source media="(min-width: 721px) and (max-width: 1020px)" srcset="/assets/everyday-japan/japanese-supermarkets-hero-mobile.jpg" width="1280" height="960" />
                <img class="everyday-home-story-image" src="/assets/everyday-japan/japanese-supermarkets-hero.jpg" alt="" width="1280" height="533" loading="lazy" decoding="async" />
              </picture>
              <span class="everyday-home-story-copy">
                <span class="everyday-home-story-number" aria-hidden="true">01</span>
                <strong>What Japanese Supermarkets Are Really Like</strong>
                <span class="everyday-home-story-summary">Fresh seafood, prepared meals, tea aisles, and small discoveries worth taking home.</span>
              </span>
              <span class="everyday-home-story-arrow" aria-hidden="true">→</span>
            </a>
            <a class="everyday-home-story" href="/everyday-japan/everyday-sounds">
              <picture class="everyday-home-story-picture">
                <source media="(min-width: 721px) and (max-width: 1020px)" srcset="/assets/everyday-japan/everyday-sounds-hero-mobile.jpg" width="1280" height="960" />
                <img class="everyday-home-story-image" src="/assets/everyday-japan/everyday-sounds-hero.jpg" alt="" width="1280" height="533" loading="lazy" decoding="async" />
              </picture>
              <span class="everyday-home-story-copy">
                <span class="everyday-home-story-number" aria-hidden="true">02</span>
                <strong>Why Japan Has So Many Everyday Sounds</strong>
                <span class="everyday-home-story-summary">Chimes, chirping crosswalks, station melodies, and the sounds that quietly guide daily life.</span>
              </span>
              <span class="everyday-home-story-arrow" aria-hidden="true">→</span>
            </a>
            <a class="everyday-home-story" href="/everyday-japan/why-people-walk-so-much-in-japan">
              <picture class="everyday-home-story-picture">
                <source media="(min-width: 721px) and (max-width: 1020px)" srcset="/assets/everyday-japan/why-people-walk-japan-hero-mobile.jpg" width="1280" height="960" />
                <img class="everyday-home-story-image" src="/assets/everyday-japan/why-people-walk-japan-hero.jpg" alt="" width="1280" height="533" loading="lazy" decoding="async" />
              </picture>
              <span class="everyday-home-story-copy">
                <span class="everyday-home-story-number" aria-hidden="true">03</span>
                <strong>Why People Walk So Much in Japan</strong>
                <span class="everyday-home-story-summary">Stations, neighborhood errands, and the everyday routes that quietly add thousands of steps.</span>
              </span>
              <span class="everyday-home-story-arrow" aria-hidden="true">→</span>
            </a>
          </div>
          <a class="everyday-text-link everyday-home-all-link everyday-home-all-link--mobile" href="/everyday-japan">View all stories <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section class="section quick-phrases-section layout-container" aria-labelledby="quick-phrases-title">
        <div class="section-header">
          <div>
            <h2 id="quick-phrases-title">Quick phrases</h2>
          </div>
          <p>Short phrases for quick checks.</p>
        </div>
        <div class="quick-phrase-grid">
          ${homeQuickPhrases.map(homeQuickPhraseCard).join("")}
        </div>
      </section>
    </div>
  `;
}

function renderEverydayJapanHub() {
  document.title = "Everyday Japan | Japan First Move";

  app.innerHTML = `
    <div class="page-shell everyday-hub-page layout-container">
      <header class="everyday-hub-header">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Everyday Japan</span></nav>
        <h1>Everyday Japan</h1>
        <p class="lead">Understand the ordinary places, sounds, food, and routines that make a trip to Japan more interesting.</p>
      </header>

      <section class="everyday-hub-intro" aria-labelledby="everyday-hub-intro-title">
        <h2 id="everyday-hub-intro-title">Not just what to do—what you are seeing</h2>
        <p>First Move guides help when you need an answer now. Everyday Japan stories slow down and look at the reason a place, sound, meal, or habit feels different.</p>
        <p>You do not need to understand everything before you enjoy it. Meeting something unfamiliar is one of the best parts of travel.</p>
      </section>

      <section class="everyday-stories-section" aria-labelledby="everyday-stories-title">
        <div class="section-header">
          <div>
            <p class="everyday-kicker">Start here</p>
            <h2 id="everyday-stories-title">Stories from everyday Japan</h2>
          </div>
        </div>
        <div class="everyday-story-list">
          <a class="everyday-story-card" href="/everyday-japan/japanese-supermarkets">
            <img class="everyday-story-image" src="/assets/everyday-japan/japanese-supermarkets-hero-mobile.jpg" alt="" width="1280" height="960" decoding="async" />
            <div class="everyday-story-copy">
              <div class="everyday-story-meta">
                <span class="everyday-story-number" aria-hidden="true">01</span>
                <span class="everyday-feature-label">Food &amp; daily life</span>
              </div>
              <h3>What Japanese Supermarkets Are Really Like</h3>
              <p>See how fresh seafood, prepared meals, tea, seasonal shelves, and unfamiliar ingredients reveal the rhythm of ordinary life.</p>
              <span class="everyday-text-link">Read the story <span aria-hidden="true">→</span></span>
            </div>
          </a>
          <a class="everyday-story-card" href="/everyday-japan/japanese-seasonings">
            <img class="everyday-story-image" src="/assets/everyday-japan/japanese-seasonings-hero-mobile.jpg" alt="" width="1280" height="960" decoding="async" />
            <div class="everyday-story-copy">
              <div class="everyday-story-meta">
                <span class="everyday-story-number" aria-hidden="true">02</span>
                <span class="everyday-feature-label">Food &amp; daily life</span>
              </div>
              <h3>Everyday Japanese Seasonings Explained</h3>
              <p>Meet dashi, ponzu, mentsuyu, mirin, miso, and the everyday flavors that make Japanese home cooking easier.</p>
              <span class="everyday-text-link">Read the story <span aria-hidden="true">→</span></span>
            </div>
          </a>
          <a class="everyday-story-card" href="/everyday-japan/everyday-sounds">
            <img class="everyday-story-image" src="/assets/everyday-japan/everyday-sounds-hero-mobile.jpg" alt="" width="1280" height="960" decoding="async" />
            <div class="everyday-story-copy">
              <div class="everyday-story-meta">
                <span class="everyday-story-number" aria-hidden="true">03</span>
                <span class="everyday-feature-label">Sounds &amp; daily life</span>
              </div>
              <h3>Why Japan Has So Many Everyday Sounds</h3>
              <p>Notice the chimes, chirping crosswalks, station melodies, and neighborhood announcements that quietly guide daily life.</p>
              <span class="everyday-text-link">Read the story <span aria-hidden="true">→</span></span>
            </div>
          </a>
          <a class="everyday-story-card" href="/everyday-japan/why-people-walk-so-much-in-japan">
            <img class="everyday-story-image" src="/assets/everyday-japan/why-people-walk-japan-hero-mobile.jpg" alt="" width="1280" height="960" decoding="async" />
            <div class="everyday-story-copy">
              <div class="everyday-story-meta">
                <span class="everyday-story-number" aria-hidden="true">04</span>
                <span class="everyday-feature-label">Walking &amp; daily life</span>
              </div>
              <h3>Why People Walk So Much in Japan</h3>
              <p>See how stations, neighborhood errands, and ordinary city routes make walking a natural part of everyday life.</p>
              <span class="everyday-text-link">Read the story <span aria-hidden="true">→</span></span>
            </div>
          </a>
        </div>
      </section>

      <aside class="everyday-first-move-bridge" aria-labelledby="everyday-first-move-title">
        <div>
          <p class="everyday-kicker">Need an answer now?</p>
          <h2 id="everyday-first-move-title">Go back to First Moves</h2>
          <p>Find quick help for restaurants, convenience stores, transport, onsen, and other real-life moments.</p>
        </div>
        <a class="everyday-text-link everyday-first-move-link" href="/">Find your first move <span aria-hidden="true">→</span></a>
      </aside>
    </div>
  `;
}

function renderJapaneseSupermarketsArticle() {
  document.title = "What Japanese Supermarkets Are Really Like | Japan First Move";

  app.innerHTML = `
    <div class="page-shell everyday-article-page">
      <header class="everyday-article-header layout-container" data-story-number="01">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span>
          <a href="/everyday-japan">Everyday Japan</a><span>/</span>
          <span>Japanese supermarkets</span>
        </nav>
        <p class="everyday-kicker">Food &amp; daily life</p>
        <h1>What Japanese Supermarkets Are Really Like</h1>
        <p class="lead">Fresh seafood, prepared meals, tea aisles, and the small discoveries that make an ordinary supermarket worth exploring.</p>
      </header>

      <picture class="everyday-article-hero">
        <source media="(max-width: 720px)" srcset="/assets/everyday-japan/japanese-supermarkets-hero-mobile.jpg" width="1280" height="960" />
        <img src="/assets/everyday-japan/japanese-supermarkets-hero.jpg" alt="A paper-crafted supermarket basket filled with vegetables, fish, tofu, and a bento." width="1280" height="533" fetchpriority="high" decoding="async" />
      </picture>

      <article class="everyday-prose content-container">
        <p class="everyday-opening">A Japanese supermarket is an ordinary place. That is exactly what makes it interesting.</p>
        <p>Nobody has arranged the shelves to explain Japan to visitors. The store is simply serving the people who live nearby. Walk through one slowly, and you can see how everyday meals come together: what is in season, which ingredients people use regularly, and what they cook—or decide not to cook—after a long day.</p>
        <p>Some products will look familiar. Others may leave you with no idea what you are looking at.</p>
        <p>That is not a problem to solve immediately. Meeting something unfamiliar is one of the best parts of travel.</p>

        <section>
          <h2>A supermarket is not just a bigger convenience store</h2>
          <p>Convenience stores are built for speed. They are useful when you need one drink, one meal, or one missing item without changing your plans.</p>
          <p>Supermarkets give you a wider view of daily food life. You will find fresh vegetables, seafood, meat, tofu, noodles, seasonings, frozen food, household ingredients, and a much larger prepared-food section.</p>
          <p>The difference is not about which one is better.</p>
          <blockquote>
            <p>A convenience store helps you solve the next few minutes. A supermarket lets you see how everyday meals come together.</p>
          </blockquote>
        </section>

        <section>
          <h2>The shelves tell a story</h2>
          <p>Some sections will feel familiar. Others may take longer to understand.</p>
          <p>Near the refrigerated shelves, you might find several kinds of tofu, natto, konnyaku, pickles, fish cakes, fresh noodles, miso, and small side dishes. The seasoning aisles can contain different types of soy sauce, vinegar, dashi, sesame dressing, cooking sake, and sauces designed for particular dishes.</p>
          <p>These are not necessarily special delicacies. Many are ordinary ingredients that make everyday cooking easier.</p>
          <p>You do not need to recognize everything. Look at the packaging, notice what takes up the most shelf space, and see what other shoppers put together.</p>
          <p>Sometimes not knowing is what makes the aisle interesting.</p>
        </section>

        <section class="everyday-observation">
          <p class="everyday-observation-label">A local observation</p>
          <h2>The seafood counter may surprise you</h2>
          <p>For me, the biggest difference between Japanese supermarkets and many supermarkets overseas is the seafood counter.</p>
          <p>The variety can be remarkable: whole fish, fillets, shellfish, sashimi, and cuts prepared for grilling, simmering, or other dishes. The selection changes with the season and region, so even familiar stores do not always look the same throughout the year.</p>
          <p>What may be even more surprising is the smell—or the lack of it.</p>
          <p>Even with so much fresh seafood on display, there is often very little fishy smell. It is one of those everyday details that people living in Japan may barely notice, but visitors might find genuinely impressive.</p>
          <p>You do not need to buy sashimi to appreciate the section. Simply looking at the range of fish and how each one has been prepared can tell you a great deal about everyday food in Japan.</p>
        </section>

        <section>
          <h2>Why there is so much prepared food</h2>
          <p>The prepared-food section is often one of the busiest and most colorful parts of the supermarket.</p>
          <p>You may see bento, sushi, grilled fish, karaage, croquettes, tempura, gyoza, salads, simmered vegetables, tamagoyaki, noodles, and small portions of side dishes.</p>
          <p>This does not simply mean that people do not cook. A shopper might make rice and soup at home, then buy one prepared side dish. Someone else might cook the main dish and pick up a salad. Cooking and prepared food are not opposites.</p>
          <p>In a <a href="https://www.maff.go.jp/j/syokuiku/ishiki/r06/3-2.html" target="_blank" rel="noopener noreferrer">2024 survey by Japan’s Ministry of Agriculture, Forestry and Fisheries</a>, 39.7% of respondents said they prepared meals while incorporating some commercially prepared food.</p>
          <p>Prepared food is not just an emergency option. It is part of how many everyday meals are assembled.</p>
        </section>

        <section>
          <h2>Freshness, seasons, and different-sized choices</h2>
          <p>Japanese supermarkets change noticeably with the seasons.</p>
          <p>Fruit, vegetables, fish, sweets, drinks, and prepared dishes may appear for only part of the year. Stores also build displays around seasonal events and local eating habits.</p>
          <p>Package sizes may be different from what you expect. Small portions for one meal can sit beside larger family packs. This is useful for travelers, but it also reflects the range of households the store serves.</p>
          <p>Not every supermarket follows the same pattern. A large suburban store, a compact supermarket near a station, a premium food hall, and a regional chain can feel very different.</p>
          <p>That means visiting another supermarket is not necessarily repeating the same experience.</p>
        </section>

        <section class="everyday-try-section">
          <p class="everyday-observation-label">Try it tonight</p>
          <h2>What to try at your hotel tonight</h2>
          <p>A supermarket is an easy place to create a small tasting experience without booking another restaurant.</p>
          <p>Look for food that can be eaten cold or needs very little preparation:</p>
          <ul>
            <li>Inari sushi or simple makizushi</li>
            <li>Tamagoyaki</li>
            <li>A small prepared side dish</li>
            <li>Karaage, croquettes, or grilled fish</li>
            <li>Seasonal fruit or dessert</li>
            <li>Bread or sweets from a local producer</li>
            <li>A regional milk drink, tea, or juice</li>
          </ul>
          <p>You do not need to build a perfect Japanese meal. Choose two or three things that look interesting.</p>
          <p>Before buying hot or refrigerated food, check whether your hotel has a refrigerator or microwave. Follow the storage instructions and use-by date on the package, and avoid carrying perishable food for a long time.</p>
          <p>The goal is not to find the “best” supermarket food. It is to try something that could be part of an ordinary evening in that neighborhood.</p>
        </section>

        <section>
          <h2>What might be in an everyday grocery basket?</h2>
          <p>There is no single typical Japanese grocery basket.</p>
          <p>A student living alone, a family with children, and an older couple will not shop in the same way. Region, budget, season, and available time also change what people buy.</p>
          <p>Still, one possible basket for a simple meal might contain:</p>
          <ul>
            <li>Rice</li>
            <li>Tofu or natto</li>
            <li>Seasonal vegetables</li>
            <li>Fish, meat, or eggs</li>
            <li>Ingredients for miso soup</li>
            <li>Pickles or another small side dish</li>
            <li>Tea, yogurt, or fruit</li>
            <li>One prepared item to save time</li>
          </ul>
          <p>The interesting part is often the combination.</p>
          <p>Instead of asking, “Is this what Japanese people eat?”, try asking, “How could these ingredients become tonight’s meal?”</p>
        </section>

        <section class="everyday-observation">
          <p class="everyday-observation-label">One more aisle</p>
          <h2>Then there is the tea aisle</h2>
          <p>The tea section can be a different kind of surprise.</p>
          <p>Sencha, hojicha, genmaicha, matcha blends, barley tea, tea bags, loose leaves, and bottled versions can fill an entire section.</p>
          <p>The choice is impressive—right up until you actually have to choose one.</p>
          <p>If I were visiting Japan for the first time, I would probably stand there for ten minutes wondering where to begin.</p>
          <p>You do not have to understand every label. Start with a tea you recognize, choose a small package, or simply pick one aroma or style that sounds interesting. Even an uncertain choice can become part of the trip.</p>
        </section>

        <section>
          <h2>Small discoveries worth taking home</h2>
          <p>A supermarket can be a good place to find items made for daily use rather than for the souvenir market.</p>
          <p>Look for small, shelf-stable products such as:</p>
          <ul>
            <li>Furikake rice seasoning</li>
            <li>Tea</li>
            <li>Instant miso soup</li>
            <li>Dashi packets</li>
            <li>Sesame, yuzu, or shichimi seasonings</li>
            <li>Local curry, noodles, or soup mixes</li>
            <li>Regional snacks</li>
            <li>A supermarket’s private-label products</li>
          </ul>
          <p>Seasonal and regional shelves are especially worth checking.</p>
          <p>The item does not need to be expensive or officially “rare.” Sometimes the most memorable discovery is an ordinary product you would never have noticed in a souvenir shop.</p>
          <p class="everyday-caution"><strong>Before packing food:</strong> Import rules depend on your destination. Check the customs and agricultural rules for meat products, fresh produce, seeds, and other potentially restricted foods. Liquids may also need to go in checked baggage.</p>
        </section>

        <section>
          <h2>Discount stickers and unfamiliar ingredients</h2>
          <p>Later in the day, you may notice discount stickers on prepared food, meat, fish, bakery items, or desserts.</p>
          <p>The timing and amount vary by store, so there is no guaranteed hour for finding a bargain. More interestingly, the stickers reveal which products are prepared fresh and expected to sell that day.</p>
          <p>Also notice the products that occupy a surprisingly large amount of shelf space. Several kinds of miso, tofu, seaweed, noodles, or bottled sauce may look repetitive at first. Look closer and you may find differences in region, flavor, ingredients, or intended use.</p>
          <p>Imported food is available in Japan, especially in larger or specialty stores. But an ordinary supermarket arranges its shelves for local customers. Familiar products from home may have less space than you expect, while something you have never seen before may have an entire section.</p>
          <p>That difference is part of the fun.</p>
        </section>

        <section class="everyday-notice-section">
          <h2>What to notice on your next visit</h2>
          <p>You do not need a detailed shopping list. Start with a few questions:</p>
          <ul>
            <li>What food is being promoted as seasonal?</li>
            <li>Which prepared dishes seem popular?</li>
            <li>What is sold in more varieties than you expected?</li>
            <li>Which products appear to be local?</li>
            <li>What do other shoppers combine in their baskets?</li>
            <li>What could you try tonight without needing a kitchen?</li>
          </ul>
          <p>Spend ten extra minutes looking instead of searching only for something familiar.</p>
        </section>

        <section>
          <h2>There is no single version of everyday Japan</h2>
          <p>A supermarket reflects its neighborhood.</p>
          <p>Stores near stations may emphasize small meals for commuters. Suburban stores may offer larger packs and wider household sections. Regional chains may carry local vegetables, seafood, seasonings, sweets, and prepared dishes that are difficult to find elsewhere.</p>
          <p>Prices, products, and shopping habits vary by household, region, generation, store, and season. No single supermarket can show you how everyone in Japan eats.</p>
          <p>But it can show you one small piece of daily life in that place.</p>
          <p>A Japanese supermarket will not explain itself like a museum. It will simply continue with the ordinary work of feeding the neighborhood.</p>
          <p class="everyday-closing">Walk in, choose something unfamiliar, and see where it takes you.</p>
        </section>
      </article>

      <aside class="everyday-related layout-container" aria-labelledby="everyday-related-title">
        <div>
          <p class="everyday-kicker">Back to First Moves</p>
          <h2 id="everyday-related-title">Need something more practical?</h2>
          <p>Use a quick guide when you need to act now.</p>
        </div>
        <div class="everyday-related-links">
          <a href="/everyday-japan/everyday-sounds">Why Japan has so many everyday sounds <span aria-hidden="true">→</span></a>
          <a href="/food#convenience-store-guides">Explore convenience-store guides <span aria-hidden="true">→</span></a>
          <a href="/guides/how-to-pay">How to pay at shops in Japan <span aria-hidden="true">→</span></a>
          <a href="/guides/three-step-onigiri">How to open a three-step onigiri <span aria-hidden="true">→</span></a>
        </div>
      </aside>
    </div>
  `;
}

function renderJapaneseSeasoningsArticle() {
  document.title = "Everyday Japanese Seasonings Explained | Japan First Move";

  app.innerHTML = `
    <div class="page-shell everyday-article-page">
      <header class="everyday-article-header layout-container" data-story-number="02">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span>
          <a href="/everyday-japan">Everyday Japan</a><span>/</span>
          <span>Japanese seasonings</span>
        </nav>
        <p class="everyday-kicker">Food &amp; daily life</p>
        <h1>Everyday Japanese Seasonings Explained</h1>
        <p class="lead">Dashi, ponzu, mentsuyu, mirin, miso, and the everyday flavors that make Japanese home cooking easier.</p>
      </header>

      <picture class="everyday-article-hero">
        <source media="(max-width: 720px)" srcset="/assets/everyday-japan/japanese-seasonings-hero-mobile.jpg" width="1280" height="960" />
        <img src="/assets/everyday-japan/japanese-seasonings-hero.jpg" alt="Paper-crafted bottles and packages representing everyday Japanese seasonings in a supermarket aisle." width="1280" height="533" fetchpriority="high" decoding="async" />
      </picture>

      <article class="everyday-prose content-container">
        <p class="everyday-opening">So many similar bottles—and that is part of the fun.</p>
        <p>The seasoning aisle is where a Japanese supermarket can suddenly feel much more difficult.</p>
        <p>Rows of bottles contain liquids in almost the same shade of brown. The labels say things like <em>tsuyu</em>, <em>dashi</em>, <em>ponzu</em>, and <em>shirodashi</em>. You may recognize some of the words and still have no idea what to buy.</p>
        <p>But this aisle is also a collection of everyday Japanese flavors.</p>
        <p>The broth from the noodles you had for lunch. The citrusy sauce served with tofu. The slightly sweet, glossy flavor of something in a bento. Many of the tastes you encounter during your trip are sitting here in ordinary bottles and little tubes.</p>
        <p>You do not need to understand everything on the shelf. Start with a few seasonings you are likely to see again and again.</p>

        <section class="seasoning-choice-tool" aria-labelledby="seasoning-choice-title">
          <p class="everyday-observation-label">Quick tool</p>
          <h2 id="seasoning-choice-title">Which seasoning should I buy?</h2>
          <p class="seasoning-choice-intro">Choose what you want to do. Each answer gives you a small shortlist, with the easiest place to start clearly marked.</p>

          <div class="seasoning-choice-list">
            <details class="seasoning-choice" name="seasoning-choice" data-seasoning-result="hotel" data-seasoning-recommendation="ponzu|yuzu-kosho|furikake|sesame-dressing">
              <summary>
                <span>Eat in my hotel—no kitchen</span>
                <span class="seasoning-choice-arrow" aria-hidden="true">→</span>
              </summary>
              <div class="seasoning-choice-result">
                <p class="seasoning-choice-result-label">Four easy hotel picks</p>
                <h3>Choose by what you are eating</h3>
                <ul class="seasoning-shortlist">
                  <li>
                    <strong>Ponzu <span lang="ja">ポン酢</span> <small>Easiest start</small></strong>
                    <span>For chilled tofu, salad, chicken, fish, or vegetables. Pour a little and taste.</span>
                  </li>
                  <li>
                    <strong>Yuzu kosho <span lang="ja">柚子胡椒</span></strong>
                    <span>For prepared chicken, fish, oden, ramen, or soup. Start with a rice-grain-sized amount.</span>
                  </li>
                  <li>
                    <strong>Furikake <span lang="ja">ふりかけ</span></strong>
                    <span>Sprinkle directly over plain rice or a simple onigiri.</span>
                  </li>
                  <li>
                    <strong>Sesame dressing <span lang="ja">ごまドレッシング</span></strong>
                    <span>Use with salad, chilled tofu, cold noodles, vegetables, or prepared meat.</span>
                  </li>
                </ul>
                <p class="seasoning-choice-check"><strong>Check before buying:</strong> Ingredients may include soy, wheat, sesame, fish, egg, or dairy. Opened bottles and tubes may need refrigeration.</p>
              </div>
            </details>

            <details class="seasoning-choice" name="seasoning-choice" data-seasoning-result="noodles" data-seasoning-recommendation="mentsuyu|shichimi|yuzu-kosho|sesame-dressing">
              <summary>
                <span>Make or eat noodles</span>
                <span class="seasoning-choice-arrow" aria-hidden="true">→</span>
              </summary>
              <div class="seasoning-choice-result">
                <p class="seasoning-choice-result-label">Choose by noodle style</p>
                <ul class="seasoning-shortlist">
                  <li><strong>Mentsuyu <span lang="ja">めんつゆ</span> <small>Easiest start</small></strong><span>For soba, udon, or somen. Check whether it is straight or concentrated.</span></li>
                  <li><strong>Shichimi <span lang="ja">七味唐辛子</span></strong><span>Shake a little over hot noodle soup for heat and aroma.</span></li>
                  <li><strong>Yuzu kosho <span lang="ja">柚子胡椒</span></strong><span>Stir a tiny amount into ramen or udon broth.</span></li>
                  <li><strong>Sesame dressing <span lang="ja">ごまドレッシング</span></strong><span>Try it with cold noodles and salad-style toppings.</span></li>
                </ul>
              </div>
            </details>

            <details class="seasoning-choice" name="seasoning-choice" data-seasoning-result="cooking" data-seasoning-recommendation="dashi-packets|soy-sauce|mirin|miso">
              <summary>
                <span>Cook something Japanese</span>
                <span class="seasoning-choice-arrow" aria-hidden="true">→</span>
              </summary>
              <div class="seasoning-choice-result">
                <p class="seasoning-choice-result-label">A compact starter set</p>
                <ul class="seasoning-shortlist">
                  <li><strong>Dashi packets <span lang="ja">だしパック</span> <small>Easiest start</small></strong><span>A simple base for soup, noodles, and simmered vegetables.</span></li>
                  <li><strong>Soy sauce <span lang="ja">醤油</span></strong><span>Adds saltiness and depth; a small bottle is enough.</span></li>
                  <li><strong>Mirin <span lang="ja">みりん</span></strong><span>Adds gentle sweetness and shine to cooked dishes.</span></li>
                  <li><strong>Miso <span lang="ja">味噌</span></strong><span>Use for soup, sauces, or vegetables; choose a small pack.</span></li>
                </ul>
                <p class="seasoning-choice-check"><strong>Check:</strong> Dashi and miso ingredients vary and may include fish, soy, wheat, or other allergens.</p>
              </div>
            </details>

            <details class="seasoning-choice" name="seasoning-choice" data-seasoning-result="rice" data-seasoning-recommendation="furikake|shichimi|yuzu-kosho">
              <summary>
                <span>Add flavor to rice or onigiri</span>
                <span class="seasoning-choice-arrow" aria-hidden="true">→</span>
              </summary>
              <div class="seasoning-choice-result">
                <p class="seasoning-choice-result-label">Three different directions</p>
                <ul class="seasoning-shortlist seasoning-shortlist--three">
                  <li><strong>Furikake <span lang="ja">ふりかけ</span> <small>Easiest start</small></strong><span>Sprinkle directly over plain rice; flavors and allergens vary.</span></li>
                  <li><strong>Shichimi <span lang="ja">七味唐辛子</span></strong><span>Add one light shake when you want dry heat and citrusy aroma.</span></li>
                  <li><strong>Yuzu kosho <span lang="ja">柚子胡椒</span></strong><span>Use a tiny amount with chicken, fish, or vegetables served over rice.</span></li>
                </ul>
                <p class="seasoning-choice-check"><strong>Check:</strong> Furikake can include fish, seafood, egg, sesame, soy, wheat, or dairy.</p>
              </div>
            </details>

            <details class="seasoning-choice" name="seasoning-choice" data-seasoning-result="souvenir" data-seasoning-recommendation="shichimi|furikake|yuzu-kosho|dashi-packets">
              <summary>
                <span>Take home a small food souvenir</span>
                <span class="seasoning-choice-arrow" aria-hidden="true">→</span>
              </summary>
              <div class="seasoning-choice-result">
                <p class="seasoning-choice-result-label">Small and easier to pack</p>
                <ul class="seasoning-shortlist">
                  <li><strong>Shichimi <span lang="ja">七味唐辛子</span> <small>Easiest start</small></strong><span>Small, dry, and useful with noodles, soup, grilled food, or rice.</span></li>
                  <li><strong>Furikake <span lang="ja">ふりかけ</span></strong><span>Light packets with many regional flavors; sprinkle over rice.</span></li>
                  <li><strong>Yuzu kosho <span lang="ja">柚子胡椒</span></strong><span>A small tube of citrus-and-chili flavor; mind carry-on liquid rules.</span></li>
                  <li><strong>Dashi packets <span lang="ja">だしパック</span></strong><span>Dry, lightweight, and enough for several soups or noodle meals.</span></li>
                </ul>
                <p class="seasoning-choice-check"><strong>Before packing food:</strong> Check ingredients, storage instructions, airline liquid rules, and the customs rules for your destination.</p>
              </div>
            </details>
          </div>

          <p class="seasoning-choice-note"><strong>This is a quick starting point.</strong> Always check the package for ingredients, allergens, storage instructions, and exact preparation directions.</p>
        </section>

        <section>
          <h2>Dashi is a flavor you have probably already tasted</h2>
          <p>Dashi can be difficult to describe if you do not already know what you are looking for.</p>
          <p>But if you have been eating in Japan, you have probably tasted it many times.</p>
          <p>It is behind the flavor of miso soup, udon, soba, simmered vegetables, and chawanmushi. It does not always announce itself. It simply helps everything taste more complete.</p>
          <p>Dashi can be made with kombu, dried bonito, dried sardines, shiitake mushrooms, or a combination of ingredients. Each one brings a slightly different flavor.</p>
          <p>At the supermarket, you will find dashi as powder, liquid concentrate, and tea-bag-style packets. You do not need to make a complicated traditional meal to use it. It can be added to a simple soup, noodles, or vegetables.</p>
          <p>Dashi packets are also light and easier to pack than a bottle, making them a practical item to take home. Just check the ingredients carefully, as some products contain fish, wheat, soy, or other ingredients you may need to avoid.</p>
        </section>

        <section>
          <h2>There is more than soy sauce next to the soy sauce</h2>
          <p>Soy sauce is easy to recognize. The bottles standing beside it may look very similar, but some of them are even easier to use while traveling.</p>

          <div class="seasoning-product-guide" aria-label="Real package examples for ponzu, mentsuyu, and shirodashi">
            <div class="seasoning-product-guide-heading">
              <p class="seasoning-product-guide-label">What to look for in the store</p>
              <p>These are real package examples. Brands and designs vary, so match the large Japanese words first.</p>
            </div>
            <div class="seasoning-product-strip">
              <figure class="seasoning-product-example">
                <div class="seasoning-product-image"><img src="/assets/everyday-japan/seasonings/ponzu-example.jpg" alt="Mizkan Ajipon ponzu bottle with the large Japanese text 味ぽん." width="413" height="1200" loading="lazy" decoding="async" /></div>
                <figcaption><strong>Ponzu</strong><span lang="ja">ポン酢・味ぽん</span></figcaption>
              </figure>
              <figure class="seasoning-product-example">
                <div class="seasoning-product-image"><img src="/assets/everyday-japan/seasonings/mentsuyu-example.jpg" alt="Kikkoman concentrated mentsuyu bottle with the large Japanese text 本つゆ." width="901" height="1200" loading="lazy" decoding="async" /></div>
                <figcaption><strong>Mentsuyu</strong><span lang="ja">めんつゆ・本つゆ</span></figcaption>
              </figure>
              <figure class="seasoning-product-example">
                <div class="seasoning-product-image"><img src="/assets/everyday-japan/seasonings/shirodashi-example.jpg" alt="Yamaki shirodashi bottle with the large Japanese text 割烹白だし." width="495" height="1200" loading="lazy" decoding="async" /></div>
                <figcaption><strong>Shirodashi</strong><span lang="ja">白だし</span></figcaption>
              </figure>
            </div>
            <p class="seasoning-product-source">Package photos: <a href="https://world.openfoodfacts.org/product/0000049685183" target="_blank" rel="noopener noreferrer">ponzu</a>, <a href="https://world.openfoodfacts.org/product/4901515363887" target="_blank" rel="noopener noreferrer">mentsuyu</a>, and <a href="https://world.openfoodfacts.org/product/4903065241004" target="_blank" rel="noopener noreferrer">shirodashi</a> via Open Food Facts (<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>); resized for display.</p>
          </div>

          <h3>Ponzu</h3>
          <p>Ponzu is a refreshing, citrusy, soy-based sauce.</p>
          <p>It is commonly used with hot pot, but it also works with tofu, salad, meat, fish, and vegetables.</p>
          <p>A small bottle of ponzu is one of the easiest seasonings to try during your trip. Pour a little over chilled tofu or supermarket chicken, and you already have something different to eat at the hotel.</p>

          <h3>Mentsuyu</h3>
          <p>Mentsuyu is a concentrated soup base made for noodles such as soba, udon, and somen.</p>
          <p>In Japanese homes, it is also used as a shortcut for simmered dishes, rice bowls, soups, and sauces. One bottle can do much more than its name suggests.</p>
          <p>The important thing to check is the concentration.</p>
          <p>Some products can be used directly. Others need to be diluted two, three, or four times. If you see a large number on the label, it is worth checking before you pour.</p>
          <p>Otherwise, your first taste may be much stronger than expected.</p>

          <h3>Shirodashi</h3>
          <p>Shirodashi looks gentle because of its pale color.</p>
          <p>That does not mean the flavor—or the salt level—is gentle. It is usually concentrated, and a small amount can be enough.</p>
          <p>It is used when people want to add dashi flavor without making the dish dark, including soups, udon broth, chawanmushi, and lightly colored simmered dishes.</p>
          <p>Mentsuyu and shirodashi can seem confusingly similar at first. You do not need to master the difference immediately. Finding both bottles on the shelf is already a small supermarket discovery.</p>
        </section>

        <section>
          <h2>Mirin and cooking sake are similar-looking bottles with different jobs</h2>
          <p>Mirin and cooking sake are usually placed close together, often in very similar bottles.</p>
          <p>At first, it is not obvious why a kitchen would need both.</p>

          <div class="seasoning-product-guide" aria-label="Real package examples for mirin and cooking sake">
            <div class="seasoning-product-guide-heading">
              <p class="seasoning-product-guide-label">What to look for in the store</p>
              <p>The clearest clue is the large product name, not the bottle color.</p>
            </div>
            <div class="seasoning-product-strip seasoning-product-strip--two">
              <figure class="seasoning-product-example">
                <div class="seasoning-product-image"><img src="/assets/everyday-japan/seasonings/mirin-example.jpg" alt="Hinode hon mirin bottle with the large Japanese text 本みりん." width="900" height="1200" loading="lazy" decoding="async" /></div>
                <figcaption><strong>Mirin</strong><span lang="ja">本みりん・みりん</span></figcaption>
              </figure>
              <figure class="seasoning-product-example">
                <div class="seasoning-product-image"><img src="/assets/everyday-japan/seasonings/cooking-sake-example.jpg" alt="Hakutsuru cooking sake carton with the large Japanese text 料理の日本酒." width="525" height="1200" loading="lazy" decoding="async" /></div>
                <figcaption><strong>Cooking sake</strong><span lang="ja">料理酒・料理の清酒</span></figcaption>
              </figure>
            </div>
            <p class="seasoning-product-source">Package photos: <a href="https://world.openfoodfacts.org/product/4901309015855" target="_blank" rel="noopener noreferrer">mirin</a> and <a href="https://world.openfoodfacts.org/product/4902650053893" target="_blank" rel="noopener noreferrer">cooking sake</a> via Open Food Facts (<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>); resized for display.</p>
          </div>

          <p>Mirin brings gentle sweetness and a glossy finish. It is part of what gives teriyaki-style dishes their slightly sweet flavor and shine.</p>
          <p>Cooking sake has a different role. It adds sake flavor and is often used with meat or fish to soften strong aromas.</p>
          <p>If you are not planning to cook during your trip, you probably do not need to buy either one. Still, knowing the difference makes Japanese recipes—and the supermarket shelf—a little easier to understand.</p>
          <p>Both may contain alcohol, and some cooking sake products contain added salt. Mirin-style seasonings with little or no alcohol are also available. If this matters to you, check the label rather than relying only on the name.</p>
        </section>

        <section>
          <h2>Even Japanese shoppers sometimes pause in front of the miso</h2>
          <p>Choosing miso is not always as simple as finding one package with the word <em>miso</em> on it.</p>

          <div class="seasoning-product-guide seasoning-product-guide--single" aria-label="Real package example for miso">
            <div class="seasoning-product-guide-heading">
              <p class="seasoning-product-guide-label">What to look for in the store</p>
              <p>Miso is often sold in a wide plastic tub. Look for the large character <span lang="ja">味噌</span>.</p>
            </div>
            <div class="seasoning-product-strip seasoning-product-strip--single">
              <figure class="seasoning-product-example">
                <div class="seasoning-product-image"><img src="/assets/everyday-japan/seasonings/miso-example.jpg" alt="Marukome miso tub showing the Japanese product name 料亭の味." width="1200" height="1001" loading="lazy" decoding="async" /></div>
                <figcaption><strong>Miso</strong><span lang="ja">味噌・みそ</span></figcaption>
              </figure>
            </div>
            <p class="seasoning-product-source">Package photo: <a href="https://world.openfoodfacts.org/product/0898216001597" target="_blank" rel="noopener noreferrer">miso</a> via Open Food Facts (<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>); resized for display.</p>
          </div>

          <p>There are pale varieties, red varieties, and plenty in between. Labels may mention rice, barley, soybeans, or a blend. Different regions also have their own familiar styles.</p>
          <p>Paler miso is often milder or sweeter, while darker miso may have a deeper and saltier flavor. But these are only general clues. Every product is a little different.</p>
          <p>There is no single correct choice.</p>
          <p>Trying an unfamiliar miso can be a small way to experience the everyday flavor of the area you are visiting.</p>
          <p>A large tub is not the most convenient thing to carry around, so individually packed instant miso soup may be a better place to start. Variety packs are especially useful if you want to compare several flavors.</p>
        </section>

        <section class="everyday-observation">
          <p class="everyday-observation-label">Small but interesting</p>
          <h2>Small seasonings worth trying</h2>
          <p>Not every interesting seasoning comes in a large bottle. Some of the easiest things to try—and take home—are found in small tubes, packets, and jars.</p>

          <div class="seasoning-product-guide" aria-label="Real package examples for small Japanese seasonings">
            <div class="seasoning-product-guide-heading">
              <p class="seasoning-product-guide-label">What to look for in the store</p>
              <p>These four look very different on the shelf. Use the Japanese words below as your visual shortcut.</p>
            </div>
            <div class="seasoning-product-strip seasoning-product-strip--four">
              <figure class="seasoning-product-example">
                <div class="seasoning-product-image"><img src="/assets/everyday-japan/seasonings/yuzu-kosho-example.jpg" alt="S&amp;B yuzu kosho tube box with the large Japanese text 柚子こしょう." width="403" height="1200" loading="lazy" decoding="async" /></div>
                <figcaption><strong>Yuzu kosho</strong><span lang="ja">柚子こしょう</span></figcaption>
              </figure>
              <figure class="seasoning-product-example">
                <div class="seasoning-product-image"><img src="/assets/everyday-japan/seasonings/furikake-example.jpg" alt="Marumiya Noritama furikake packet with the large Japanese text のりたま." width="840" height="1200" loading="lazy" decoding="async" /></div>
                <figcaption><strong>Furikake</strong><span lang="ja">ふりかけ・のりたま</span></figcaption>
              </figure>
              <figure class="seasoning-product-example">
                <div class="seasoning-product-image"><img src="/assets/everyday-japan/seasonings/shichimi-example.jpg" alt="S&amp;B shichimi spice bottle with the large Japanese text 七味唐からし." width="450" height="1200" loading="lazy" decoding="async" /></div>
                <figcaption><strong>Shichimi</strong><span lang="ja">七味唐辛子</span></figcaption>
              </figure>
              <figure class="seasoning-product-example">
                <div class="seasoning-product-image"><img src="/assets/everyday-japan/seasonings/sesame-dressing-example.jpg" alt="Kewpie deep-roasted sesame dressing bottle with the large Japanese text 深煎りごまドレッシング." width="595" height="1200" loading="lazy" decoding="async" /></div>
                <figcaption><strong>Sesame dressing</strong><span lang="ja">ごまドレッシング</span></figcaption>
              </figure>
            </div>
            <p class="seasoning-product-source">Package photos: <a href="https://world.openfoodfacts.org/product/4901002087067" target="_blank" rel="noopener noreferrer">yuzu kosho</a>, <a href="https://world.openfoodfacts.org/product/4902820108019" target="_blank" rel="noopener noreferrer">furikake</a>, <a href="https://world.openfoodfacts.org/product/0000049567779" target="_blank" rel="noopener noreferrer">shichimi</a>, and <a href="https://world.openfoodfacts.org/product/4901577073557" target="_blank" rel="noopener noreferrer">sesame dressing</a> via Open Food Facts (<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>); resized for display.</p>
          </div>

          <h3>Yuzu kosho</h3>
          <p>Yuzu kosho is a concentrated paste made with yuzu peel, chili, and salt.</p>
          <p>It is bright, fragrant, salty, and often hotter than it looks. Start with a very small amount.</p>
          <p>Try it with grilled chicken, fish, hot pot, noodles, or soup. A tiny tube is enough to change the flavor of several meals.</p>
          <p><strong>Look for:</strong> <span lang="ja">柚子こしょう</span> or <span lang="ja">柚子胡椒</span>. It may be sold in a tube or a small jar.</p>

          <h3>Furikake</h3>
          <p>Furikake is a dry seasoning sprinkled over rice.</p>
          <p>Supermarkets carry an enormous range of flavors, including seaweed, sesame, egg, shiso, bonito, salmon, and spicy varieties. Choosing one can be as much fun as using it.</p>
          <p>The small packets are easy to try and easy to pack. Ingredients vary widely, though, especially when it comes to fish, seafood, egg, sesame, and dairy.</p>
          <p><strong>Look for:</strong> <span lang="ja">ふりかけ</span>, often near rice, seaweed, or ochazuke packets.</p>

          <h3>Shichimi togarashi</h3>
          <p>Shichimi is a Japanese spice blend often used with noodles, soups, grilled food, and rice dishes.</p>
          <p>It brings more than heat. Depending on the blend, it may include citrus peel, sesame, sansho pepper, seaweed, and other aromatic ingredients.</p>
          <p>The containers are usually small, so it is an easy item to slip into your luggage.</p>
          <p><strong>Look for:</strong> <span lang="ja">七味</span> or <span lang="ja">七味唐辛子</span>. Start with one light shake.</p>

          <h3>Sesame dressing</h3>
          <p>Japanese sesame dressing is creamy, nutty, and usually a little sweet.</p>
          <p>It is mainly sold as a salad dressing, but it is also good with chilled tofu, steamed vegetables, noodles, and prepared meat.</p>
          <p>It may not look like the most unusual product on the shelf, but it is one of the easiest to use immediately.</p>
          <p><strong>Look for:</strong> <span lang="ja">ごま</span> or <span lang="ja">胡麻</span> on the dressing shelf.</p>
        </section>

        <section class="everyday-try-section">
          <p class="everyday-observation-label">Try it during your trip</p>
          <h2>You do not need a kitchen</h2>
          <p>A few easy hotel combinations are:</p>
          <ul>
            <li>Chilled tofu with ponzu</li>
            <li>A supermarket salad with sesame dressing</li>
            <li>Plain rice or an onigiri with extra furikake</li>
            <li>Prepared chicken or fish with a tiny amount of yuzu kosho</li>
            <li>Instant miso soup made according to the package instructions</li>
          </ul>
          <p>This is also where the difference between a supermarket and a convenience store becomes more noticeable.</p>
          <p>Convenience stores are excellent when you want one complete meal immediately. Supermarkets usually give you more choice: several kinds of tofu, larger seasoning sections, regional products, and more ingredients you can combine yourself.</p>
        </section>

        <section>
          <h2>What is easy to take home</h2>
          <p>A large glass bottle may look tempting on the shelf, but it is not always the easiest souvenir.</p>
          <p>Packets, tubes, dry seasonings, dashi bags, and individual soup portions are lighter and easier to pack. They also let you try several flavors without committing to a full-size product.</p>
          <p>Easy places to start include:</p>
          <ul>
            <li>Dashi packets</li>
            <li>Furikake</li>
            <li>Shichimi</li>
            <li>A small tube of yuzu kosho</li>
            <li>Instant miso soup</li>
            <li>Small bottles of ponzu or mentsuyu</li>
          </ul>
          <p class="everyday-caution"><strong>Before packing food:</strong> Check the ingredients and storage instructions before buying. Airline rules for liquids and customs restrictions also vary, especially for products containing meat, fish, or fresh ingredients.</p>
        </section>

        <section class="everyday-notice-section">
          <h2>You do not need to understand every bottle</h2>
          <p>The seasoning aisle becomes easier once you recognize a few basic roles.</p>
          <p>Dashi builds the foundation. Soy sauce adds saltiness and depth. Mirin brings sweetness and shine. Cooking sake supports the dish in a different way. Ponzu adds citrus and acidity. Mentsuyu and shirodashi make everyday cooking faster. Miso has an entire world of flavors of its own.</p>
          <p>Everything else can remain a mystery for a little longer.</p>
          <p>Finding something you cannot immediately identify does not mean you have failed to understand Japan.</p>
          <p class="everyday-closing">It is part of the fun of exploring an ordinary supermarket in a place you are still getting to know.</p>
        </section>
      </article>

      <aside class="everyday-related layout-container" aria-labelledby="everyday-related-title">
        <div>
          <p class="everyday-kicker">Keep exploring</p>
          <h2 id="everyday-related-title">See more of everyday Japan</h2>
          <p>Look beyond the labels and see how ordinary food fits into daily life.</p>
        </div>
        <div class="everyday-related-links">
          <a href="/everyday-japan/japanese-supermarkets">What Japanese supermarkets are really like <span aria-hidden="true">→</span></a>
          <a href="/everyday-japan/everyday-sounds">Why Japan has so many everyday sounds <span aria-hidden="true">→</span></a>
          <a href="/food#convenience-store-guides">Explore convenience-store guides <span aria-hidden="true">→</span></a>
          <a href="/food-cards/ask-dashi">Ask whether food contains dashi <span aria-hidden="true">→</span></a>
        </div>
      </aside>
    </div>
  `;
}

function renderEverydaySoundsArticle() {
  document.title = "Why Japan Has So Many Everyday Sounds | Japan First Move";

  app.innerHTML = `
    <div class="page-shell everyday-article-page">
      <header class="everyday-article-header layout-container" data-story-number="03">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span>
          <a href="/everyday-japan">Everyday Japan</a><span>/</span>
          <span>Everyday sounds</span>
        </nav>
        <p class="everyday-kicker">Sounds &amp; daily life</p>
        <h1>Why Japan Has So Many Everyday Sounds</h1>
        <p class="lead">Convenience-store chimes, chirping crosswalks, station melodies, neighborhood announcements, and the sounds that quietly guide daily life.</p>
      </header>

      <picture class="everyday-article-hero">
        <source media="(max-width: 720px)" srcset="/assets/everyday-japan/everyday-sounds-hero-mobile.jpg" width="1280" height="960" />
        <img src="/assets/everyday-japan/everyday-sounds-hero.jpg" alt="A paper-crafted Japanese street with a convenience store, crossing signal, train, and neighborhood loudspeaker." width="1280" height="533" fetchpriority="high" decoding="async" />
      </picture>

      <article class="everyday-prose content-container">
        <p class="everyday-opening">Some memories of Japan return as images. Others come back as sound.</p>
        <p>A familiar door chime, a chirping crosswalk, or a melody drifting across a neighborhood at five in the afternoon.</p>
        <p>You may barely notice them during your trip. Months later, one sound can bring the whole place back.</p>

        <section>
          <h2>Japan is not as quiet as it first seems</h2>
          <p>Japan is often described as quiet. Trains are orderly, people rarely talk loudly on public transport, and residential streets can feel surprisingly calm.</p>
          <p>But everyday Japan is full of sound.</p>
          <p>Doors announce that someone has entered. Crosswalks chirp. Stations play short melodies. Supermarkets repeat cheerful promotions. In some neighborhoods, music drifts from outdoor speakers in the late afternoon.</p>
          <p>Many of these sounds are not there simply for atmosphere. They guide people, give warnings, mark time, and make busy places easier to navigate.</p>
          <p>Once you start noticing them, Japan develops its own soundtrack.</p>
        </section>

        <section>
          <h2>The sound that tells you a door has opened</h2>
          <p>Walk into a convenience store and you may hear a short electronic chime before you have even looked around.</p>
          <p>For customers, it becomes part of the experience: the automatic doors slide open, the air conditioning hits, and the shelves of drinks, rice balls, and snacks appear.</p>
          <p>For the staff, the sound has a practical purpose. It lets them know that someone has entered, even when they are stocking shelves or working behind the counter.</p>
          <p>Not every store uses the same sound, but some melodies become so familiar that people instantly associate them with a quick stop at a convenience store.</p>
          <p>During a trip, you might hear that chime several times a day without thinking about it. Later, it can bring back a very specific feeling: stepping inside late at night to buy a drink, breakfast for the next morning, or a snack you had never seen before.</p>
        </section>

        <section>
          <h2>Why crosswalks chirp</h2>
          <p>The “piyo-piyo” sound at some Japanese crossings may seem playful, but it is doing an important job.</p>
          <p><a href="https://www.npa.go.jp/bureau/traffic/seibi2/annzen-shisetu/hyoushiki-shingouki/onkyou.html" target="_blank" rel="noopener noreferrer">Acoustic traffic signals</a> help pedestrians—especially people with visual impairments—know when it is safe to cross. Japan commonly uses bird-like sounds, including chirping and cuckoo calls.</p>
          <p>At some crossings, the sounds alternate from opposite sides of the road. This helps indicate the direction of the crossing rather than simply announcing that the light is green.</p>
          <p>The result is a sound that is both functional and strangely memorable.</p>
          <p>After a few days in Japan, you may stop consciously hearing it. Your feet simply learn that the chirping belongs to the moment when everyone starts moving.</p>
        </section>

        <section>
          <h2>Every station has its own rhythm</h2>
          <p>Japanese stations are full of small audio signals.</p>
          <p>There are ticket gate beeps, platform announcements, warning sounds, train doors closing, and short melodies before departure. Together, they create a rhythm that regular passengers understand almost automatically.</p>
          <p>Departure melodies can also give stations a little personality. Some are connected to local places, famous songs, or something the area is known for. Others are simply short tunes designed to be clear without feeling too harsh.</p>
          <p>For a visitor, the information can feel overwhelming at first—especially when several announcements and melodies overlap.</p>
          <p>But after taking the same route a few times, the sounds begin to feel useful. You recognize the melody before your train leaves. You hear the warning tone and know to step back. A station that once felt confusing starts to feel familiar.</p>
        </section>

        <section>
          <h2>Shopping has a soundtrack</h2>
          <p>Convenience stores are not the only shops with their own sounds.</p>
          <p>Walk into a Japanese supermarket or drugstore and you may hear something different from every direction.</p>
          <p>There are announcements for the day's recommendations, short promotions playing near particular shelves, staff calling out offers, and electronic beeps as products pass through the checkout.</p>
          <p>The same melody may repeat until it is still in your head after you leave the store.</p>
          <p>Even if you cannot understand every word, the energy alone makes it clear that something is being recommended.</p>
          <p>The products may look calmly and carefully arranged, but listen closely and the store can be surprisingly lively.</p>
          <p>Shopping in Japan is an experience made not only from what you see, but also from the sounds that follow you through the aisles.</p>
        </section>

        <section class="everyday-observation">
          <p class="everyday-observation-label">A sound that marks the day</p>
          <h2>When the whole neighborhood hears the time</h2>
          <p>In some parts of Japan, a melody, chime, or siren plays through outdoor speakers in the late afternoon.</p>
          <p>Visitors often call it the “five o'clock chime,” although the time, song, and purpose vary by municipality. Some areas change the broadcast time with the season and sunset.</p>
          <p>For local children, it can be a signal that it is time to head home. For adults, it may simply mark the end of the afternoon.</p>
          <p>The speakers are also part of municipal <a href="https://www.fdma.go.jp/about/organization/post-18.html" target="_blank" rel="noopener noreferrer">disaster-prevention systems</a>. Regular broadcasts can help confirm that the equipment is working and ready for emergency announcements.</p>
          <p>If you hear the melody while walking through a residential neighborhood, the effect can be oddly cinematic. The streets are quiet, the light is beginning to change, and a tune floats above the rooftops.</p>
          <p>Nobody stops to listen. It is simply part of the day.</p>
          <p>That ordinariness is what makes it special.</p>
        </section>

        <section>
          <h2>Sounds that mark the season</h2>
          <p>Not every familiar Japanese sound comes from a speaker.</p>
          <p>Summer has cicadas, sometimes so loud that they seem to fill the entire street. Wind chimes ring outside windows and shops. Festival music travels through neighborhoods.</p>
          <p>In winter, streets can feel much quieter, making temple bells, crossing signals, and distant train sounds stand out more clearly.</p>
          <p>These sounds do not appear everywhere in exactly the same way. Japan's soundtrack changes with the city, the neighborhood, the weather, and the season of your visit.</p>
          <p>That means your memory of Japan may sound different from someone else's.</p>
        </section>

        <section>
          <h2>The sounds are doing a job</h2>
          <p>It is easy to describe these sounds as charming, but they are not always gentle.</p>
          <p>Stations can be noisy. Shops sometimes play several announcements at once. After a long day, the constant voices, beeps, and melodies may feel tiring—especially when you are still trying to understand what everything means.</p>
          <p>But most of the sounds are there for a reason.</p>
          <p>They tell staff that someone has entered. They help pedestrians cross safely. They keep passengers aware of departing trains. They share local information and make public systems easier to follow.</p>
          <p>Japan has many unspoken rules, but it also has plenty of audible guidance.</p>
          <p>The city is quietly telling you what is happening next.</p>
        </section>

        <section class="everyday-notice-section">
          <h2>Once you notice them, Japan sounds different</h2>
          <p>At first, these sounds may feel like background noise.</p>
          <p>Then you begin to recognize them.</p>
          <p>The door chime means a cold drink and a few minutes under bright convenience-store lights. The crosswalk chirp means moving with the crowd. A station melody means your train is about to leave. An evening broadcast means the day is slowly winding down.</p>
          <p>When you return home, you may find that these ordinary sounds stay with you longer than expected.</p>
          <p>One day, you hear something similar in a video, a shop, or a station. For a moment, you are back on a Japanese street—carrying a supermarket bag, waiting at a crossing, or walking to your hotel as the evening melody plays somewhere in the distance.</p>
          <p>You may not miss the announcement itself.</p>
          <p class="everyday-closing">You may miss the ordinary moment that was happening around it.</p>
        </section>
      </article>

      <aside class="everyday-related layout-container" aria-labelledby="everyday-related-title">
        <div>
          <p class="everyday-kicker">Keep exploring</p>
          <h2 id="everyday-related-title">See more of everyday Japan</h2>
          <p>Notice the ordinary places and details that reveal how daily life works.</p>
        </div>
        <div class="everyday-related-links">
          <a href="/everyday-japan/japanese-supermarkets">What Japanese supermarkets are really like <span aria-hidden="true">→</span></a>
          <a href="/everyday-japan/japanese-seasonings">Everyday Japanese seasonings explained <span aria-hidden="true">→</span></a>
          <a href="/guides/irasshaimase">What “irasshaimase” means <span aria-hidden="true">→</span></a>
        </div>
      </aside>
    </div>
  `;
}

function renderWhyPeopleWalkArticle() {
  document.title = "Why People Walk So Much in Japan | Japan First Move";

  app.innerHTML = `
    <div class="page-shell everyday-article-page">
      <header class="everyday-article-header layout-container" data-story-number="04">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span>
          <a href="/everyday-japan">Everyday Japan</a><span>/</span>
          <span>Walking in Japan</span>
        </nav>
        <p class="everyday-kicker">Walking &amp; daily life</p>
        <h1>Why People Walk So Much in Japan</h1>
        <p class="lead">Stations, neighborhood errands, and the small routes that turn an ordinary day in Japan into more walking than expected.</p>
      </header>

      <picture class="everyday-article-hero">
        <source media="(max-width: 720px)" srcset="/assets/everyday-japan/why-people-walk-japan-hero-mobile.jpg" width="1280" height="960" />
        <img src="/assets/everyday-japan/why-people-walk-japan-hero.jpg" alt="Paper-crafted pedestrians walking through a Japanese neighborhood toward a railway station, with shared bicycles nearby." width="1280" height="533" fetchpriority="high" decoding="async" />
      </picture>

      <article class="everyday-prose content-container">
        <p class="everyday-opening">You may notice it in your legs before you notice it anywhere else.</p>
        <p>A day in Japan can quietly turn into 15,000 steps. You walk to the station, through the station, between platforms, out of the wrong exit, back to the right exit, and then another ten minutes to wherever you were actually going.</p>
        <p>It can feel like a lot—especially if you thought taking the train meant you would not be walking much.</p>
        <p>But in many Japanese cities, walking is not a separate activity. It is simply how daily life connects.</p>

        <section>
          <h2>The train does not replace walking</h2>
          <p>Japan’s railway network makes it possible to travel long distances without a car. But trains only take you part of the way.</p>
          <p>People still walk from home to the station, change platforms, climb stairs, pass through underground passages, and continue from the final station to work, school, shops, or restaurants.</p>
          <p>A station that looks like one point on a map can feel like a small town once you are inside it. Some transfers take much longer than expected, and the nearest exit is not always near your destination.</p>
          <p>The train ride might be ten minutes. The walking around it can easily take longer.</p>
        </section>

        <section>
          <h2>Everyday errands often happen on foot</h2>
          <p>In walkable neighborhoods, daily necessities are often scattered along familiar routes.</p>
          <p>A convenience store near the station. A supermarket on the way home. A pharmacy around the corner. A small restaurant beneath the railway tracks.</p>
          <p>Instead of driving to one large shopping area, people may pick things up while moving through the neighborhood. Walking becomes part of buying dinner, meeting a friend, going to work, or taking a child to school.</p>
          <p>It does not always feel like exercise. It is just built into the day.</p>
        </section>

        <section>
          <h2>Stations make you walk more than you expect</h2>
          <p>For travelers, stations are probably responsible for many of the surprise steps.</p>
          <p>Large stations can have multiple train companies, underground shopping streets, long transfer corridors, and exits that lead to completely different parts of the neighborhood.</p>
          <p>Choosing the wrong exit may add another ten minutes. Following a sign for your train may involve stairs, escalators, and a long passage before you even reach the platform.</p>
          <p>This is normal. Even people who live in Japan can get confused in an unfamiliar station.</p>
        </section>

        <section class="everyday-observation">
          <p class="everyday-observation-label">Look between the destinations</p>
          <h2>Walking changes what you notice</h2>
          <p>There is another reason walking matters: it slows Japan down enough to see it.</p>
          <p>From a train window, a neighborhood passes in seconds. On foot, you notice the bicycles outside an apartment, the tiny garden beside a house, the evening queue at a bakery, and the sound of children heading home from school.</p>
          <p>You begin to understand how close together ordinary life can be. Homes, train lines, supermarkets, shrines, vending machines, and small businesses often share the same few streets.</p>
          <p>These are not famous sights. But they may become some of the clearest memories of your trip.</p>
        </section>

        <section>
          <h2>Not everywhere in Japan is highly walkable</h2>
          <p>Japan is not one continuous pedestrian-friendly city.</p>
          <p>In rural areas and some suburbs, cars are essential. Shops may be far apart, buses may be infrequent, and the nearest station may not be within easy walking distance.</p>
          <p>The image of Japan as a place where everyone walks mainly comes from dense cities and neighborhoods built around railway stations.</p>
          <p>Where you stay makes a big difference.</p>
        </section>

        <section class="everyday-try-section">
          <p class="everyday-observation-label">Save your feet</p>
          <h2>A few things travelers learn quickly</h2>
          <p>Comfortable shoes matter more than stylish ones.</p>
          <p>Distances inside stations do not always appear clearly on maps. Rain, summer heat, luggage, and crowded platforms can make a short route feel much longer.</p>
          <p>It also helps to check the station exit before arriving. Exit numbers are not a minor detail—they can save you from walking around an enormous block.</p>
          <p>If your destination is a little too far to walk, a rental bicycle can be a useful middle option. Bike-sharing is available in many cities, but check the parking areas and local cycling rules before setting off.</p>
          <p>And if you have a full day planned, leave some energy for the walk back to your hotel. Japan has a habit of adding one last staircase when you thought you were finished.</p>
        </section>

        <section class="everyday-notice-section">
          <h2>Walking becomes part of the memory</h2>
          <p>At first, all the walking may feel tiring. A few days later, you may start to enjoy the rhythm of it: stopping at a convenience store, following the railway line, finding a quieter street, or recognizing the route back to your hotel without checking your phone.</p>
          <p>Walking is not just how you move between places in Japan.</p>
          <p class="everyday-closing">It is often how you begin to understand the places in between.</p>
        </section>
      </article>

      <aside class="everyday-related layout-container" aria-labelledby="everyday-related-title">
        <div>
          <p class="everyday-kicker">Keep exploring</p>
          <h2 id="everyday-related-title">See more of everyday Japan</h2>
          <p>Notice the ordinary places, sounds, and food that reveal how daily life works.</p>
        </div>
        <div class="everyday-related-links">
          <a href="/everyday-japan/everyday-sounds">Why Japan has so many everyday sounds <span aria-hidden="true">→</span></a>
          <a href="/everyday-japan/japanese-supermarkets">What Japanese supermarkets are really like <span aria-hidden="true">→</span></a>
          <a href="/guides/find-right-exit">How to find the right station exit <span aria-hidden="true">→</span></a>
        </div>
      </aside>
    </div>
  `;
}

function choiceButton(choice) {
  const guide = guideMap[choice.slug];
  const category = choice.category ?? guide?.category ?? "move";
  const href = choice.href ?? `/guides/${choice.slug}`;
  const iconName = choice.iconName ?? placeIconBySlug[choice.slug] ?? categoryIconById[category];
  const iconMarkup = choice.iconSrc ? assetImage(choice.iconSrc, "place-card-icon") : pngImage(iconName, "card-pict-img");
  const iconSizeClass = choice.largeIcon ? " is-place-icon-large" : "";
  return `
    <a class="choice-button category-${category} guide-${choice.slug ?? category}" href="${href}">
      <span>${escapeHtml(choice.label)}</span>
      <span class="card-pict place-card-pict${iconSizeClass}" aria-hidden="true">${iconMarkup}</span>
      <small>${escapeHtml(choice.description ?? categoryName(category))}</small>
    </a>
  `;
}

function needCard(choice) {
  const category = choice.category ?? guideMap[choice.slug]?.category;
  const iconName = choice.iconName ?? needIconBySlug[choice.slug];
  const href = choice.href ?? `/guides/${choice.slug}`;
  const track = choice.track ?? `need_card_${choice.slug}`;
  const label = choice.labelLines
    ? choice.labelLines.map((line) => `<span>${escapeHtml(line)}</span>`).join(" ")
    : escapeHtml(choice.label);
  const iconMarkup = choice.iconSrc ? assetImage(choice.iconSrc, "action-card-icon") : pngImage(iconName, "card-pict-img");
  return `
    <a class="need-card category-${category} guide-${choice.slug}" href="${href}" ${trackAttr(track)}>
      <span class="card-pict" aria-hidden="true">${iconMarkup}</span>
      <span class="need-card-copy">
        <strong>${label}</strong>
        <span>${escapeHtml(choice.description ?? categoryName(category))}</span>
      </span>
    </a>
  `;
}

function homeQuickPhraseCard(phrase) {
  return `
    <a class="quick-phrase-card" href="${phrase.href}" ${trackAttr(`home_quick_phrase_${phrase.title.toLowerCase().replaceAll(" ", "_")}`)}>
      <strong class="translation">${escapeHtml(phrase.title)}</strong>
      <span class="jp">${escapeHtml(phrase.japanese)}</span>
    </a>
  `;
}

function renderCategory(categoryId) {
  if (categoryId === "food") {
    renderFoodCategory();
    return;
  }

  if (categoryId === "move") {
    renderMoveCategory();
    return;
  }

  if (categoryId === "relax") {
    renderRelaxCategory();
    return;
  }

  if (categoryId === "culture") {
    renderCultureCategory();
    return;
  }

  if (categoryId === "help") {
    renderHelpCategory();
    return;
  }

  const category = categoryMap[categoryId];
  if (!category) {
    renderNotFound();
    return;
  }
  const categoryGuides = guides.filter((guide) => guide.category === categoryId);
  app.innerHTML = `
    <div class="page-shell layout-container">
      <header class="category-page-header">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>${escapeHtml(category.name)}</span></nav>
        <h1>${escapeHtml(category.name)}</h1>
        <p class="lead">${escapeHtml(category.description)}</p>
      </header>
      <div class="guide-grid">
        ${categoryGuides.map(guideCard).join("")}
      </div>
      ${categoryId === "food" ? foodCardsPromo() : ""}
      ${categoryExplorerSection(categoryId)}
    </div>
  `;
}

function renderFoodCategory() {
  document.title = "Food in Japan: Ordering, Allergies & Restaurant Help | Japan First Move";

  app.innerHTML = `
    <div class="page-shell food-page layout-container">
      <header class="category-page-header">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Food</span></nav>
        <h1>Food in Japan</h1>
        <p class="lead">Practical help for ordering at restaurants in Japan, explaining food allergies or dietary restrictions, checking ingredients, and paying for your meal.</p>
      </header>

      <section class="food-section" id="food-first-moves" aria-labelledby="food-guides-title">
        <div class="section-header">
          <div>
            <h2 id="food-guides-title">First moves for food places</h2>
          </div>
          <p>Choose what you need before ordering or during a meal.</p>
        </div>
        ${foodNeedsFeaturedCardMarkup()}
        <div class="guide-grid">
          ${foodFirstMoveCards.map(foodGuideCard).join("")}
        </div>
      </section>

      <section class="food-section phrase-section" aria-labelledby="food-phrases-title">
        <div class="section-header">
          <div>
            <h2 id="food-phrases-title">Useful food phrases</h2>
          </div>
          <p>Quick phrases for simple restaurant checks.</p>
        </div>
        <div class="food-phrase-grid">
          ${foodPhraseCards.map(foodPhraseCard).join("")}
        </div>
      </section>

      <section class="food-card-cta-section card-container" aria-labelledby="food-category-food-card-title">
        ${foodCardCtaPanel({ context: "food" })}
      </section>
      ${categoryExplorerSection("food")}
    </div>
  `;
}

function foodPhraseCard(card) {
  return phraseMiniCard(card, "food-phrase-card");
}

function renderMoveCategory() {
  const category = categoryMap.move;
  const moveGuideOrder = [
    "find-right-platform",
    "find-right-exit",
    "ticket-gate-error",
    "charge-ic-card",
    "local-bus",
    "japanese-taxi",
    "escalator-sides",
    "coin-lockers",
    "luggage-forwarding",
  ];
  const categoryGuides = guides
    .filter((guide) => guide.category === "move")
    .sort((a, b) => {
      const aIndex = moveGuideOrder.indexOf(a.slug);
      const bIndex = moveGuideOrder.indexOf(b.slug);
      return (aIndex === -1 ? moveGuideOrder.length : aIndex) - (bIndex === -1 ? moveGuideOrder.length : bIndex);
    });
  document.title = "Move Around Japan | Japan First Move";

  app.innerHTML = `
    <div class="page-shell move-page layout-container">
      <header class="category-page-header">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Move</span></nav>
        <h1>Move around Japan</h1>
        <p class="lead">${escapeHtml(category.description)}</p>
      </header>

      <section class="move-section" id="move-first-moves" aria-labelledby="move-guides-title">
        <div class="section-header">
          <div>
            <h2 id="move-guides-title">First moves for getting around</h2>
          </div>
          <p>Choose what you need at stations, on transport, or when storing luggage.</p>
        </div>
        <div class="guide-grid">
          ${categoryGuides.map(categoryTopGuideCard).join("")}
        </div>
      </section>

      <section class="move-section phrase-section" aria-labelledby="move-phrases-title">
        <div class="section-header">
          <div>
            <h2 id="move-phrases-title">Useful move phrases</h2>
          </div>
          <p>Ask staff or someone nearby while showing a map, ticket, or pass.</p>
        </div>
        <div class="move-phrase-grid">
          ${movePhraseCards.map(movePhraseCard).join("")}
        </div>
      </section>

      <section class="move-help-note" aria-label="When you are lost">
        <div>
          <h2>Need help from a person?</h2>
          <p>If your problem is not just about transport, use Get Help.</p>
        </div>
        <a class="button secondary" href="/help" ${trackAttr("move_to_help_lost")}>Go to Get Help</a>
      </section>

      ${categoryExplorerSection("move")}
    </div>
  `;
}

function movePhraseCard(card) {
  return phraseMiniCard(card, "move-phrase-card");
}

function renderRelaxCategory() {
  const categoryGuides = guides.filter((guide) => guide.category === "relax");
  document.title = "Relax in Japan | Japan First Move";

  app.innerHTML = `
    <div class="page-shell relax-page layout-container">
      <header class="category-page-header">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Relax</span></nav>
        <h1>Relax in Japan</h1>
        <p class="lead">Rest, recharge, and recover during long travel days.</p>
      </header>

      <section class="relax-section" aria-labelledby="relax-guides-title">
        <div class="section-header">
          <div>
            <h2 id="relax-guides-title">First moves for resting and recharging</h2>
          </div>
          <p>Find places to bathe, sit, or take a quiet break.</p>
        </div>
        <div class="guide-grid">
          ${categoryGuides.map(categoryTopGuideCard).join("")}
        </div>
      </section>

      <section class="relax-section phrase-section" aria-labelledby="relax-phrases-title">
        <div class="section-header">
          <div>
            <h2 id="relax-phrases-title">Useful relax phrases</h2>
          </div>
          <p>Quick checks before bathing, sitting, or finding a place to rest.</p>
        </div>
        <div class="relax-phrase-grid">
          ${relaxPhraseCards.map(relaxPhraseCard).join("")}
        </div>
      </section>

      ${categoryExplorerSection("relax")}
    </div>
  `;
}

function relaxPhraseCard(card) {
  return phraseMiniCard(card, "relax-phrase-card");
}

function renderCultureCategory() {
  const category = categoryMap.culture;
  const categoryGuides = guides.filter((guide) => guide.category === "culture");
  document.title = "Culture in Japan | Japan First Move";

  app.innerHTML = `
    <div class="page-shell culture-page layout-container">
      <header class="category-page-header">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Culture</span></nav>
        <h1>Culture in Japan</h1>
        <p class="lead">${escapeHtml(category.description)}</p>
      </header>

      <section class="culture-section" aria-labelledby="culture-guides-title">
        <div class="section-header">
          <div>
            <h2 id="culture-guides-title">First moves for respectful visits</h2>
          </div>
          <p>Check entry, photos, and local rules before you act.</p>
        </div>
        <div class="guide-grid">
          ${categoryGuides.map(categoryTopGuideCard).join("")}
        </div>
      </section>

      <section class="culture-section phrase-section" aria-labelledby="culture-phrases-title">
        <div class="section-header">
          <div>
            <h2 id="culture-phrases-title">Useful culture phrases</h2>
          </div>
          <p>Ask first, then follow the local rule.</p>
        </div>
        <div class="culture-phrase-grid">
          ${culturePhraseCards.map(culturePhraseCard).join("")}
        </div>
      </section>

      ${categoryExplorerSection("culture")}
    </div>
  `;
}

function culturePhraseCard(card) {
  return phraseMiniCard(card, "culture-phrase-card");
}

function phraseMiniCard(card, className) {
  return `
    <article class="${className}">
      <h3 class="translation">${escapeHtml(card.title)}</h3>
      <p class="jp">${escapeHtml(card.japanese)}</p>
      <p>${escapeHtml(card.english)}</p>
    </article>
  `;
}

function renderHelpCategory() {
  const category = categoryMap.help;
  const categoryGuides = guides.filter((guide) => guide.category === "help");
  document.title = "Get Help in Japan | Japan First Move";

  app.innerHTML = `
    <div class="page-shell help-page layout-container">
      <header class="category-page-header">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Get Help</span></nav>
        <h1>Get Help in Japan</h1>
        <p class="lead">${escapeHtml(category.description)}</p>
      </header>

      <section class="help-alert" aria-label="Urgent help note">
        <strong>If it feels urgent, get help right away.</strong>
        <p>Emergency: Police 110 · Fire/Ambulance 119 · <a href="https://www.japan.travel/en/plan/hotline/" target="_blank" rel="noopener noreferrer">JNTO visitor help</a></p>
      </section>

      <section class="help-section" aria-labelledby="help-guides-title">
        <div class="section-header">
          <div>
            <h2 id="help-guides-title">First moves for problems</h2>
          </div>
          <p>Medicine, lost items, ticket machines, and feeling sick.</p>
        </div>
        <div class="guide-grid">
          ${categoryGuides.map(categoryTopGuideCard).join("")}
        </div>
      </section>

      <section class="help-section phrase-section" aria-labelledby="help-phrases-title">
        <div class="section-header">
          <div>
            <h2 id="help-phrases-title">Useful help phrases</h2>
          </div>
          <p>Short phrases for common travel problems.</p>
        </div>
        <div class="help-phrase-grid">
          ${helpPhraseCards.map(helpPhraseCard).join("")}
        </div>
      </section>

      ${categoryExplorerSection("help")}
    </div>
  `;
}

function helpPhraseCard(card) {
  return phraseMiniCard(card, "help-phrase-card");
}

function foodCardsPromo() {
  return `
    <section class="food-promo" aria-labelledby="food-promo-title">
      <div>
        <p class="eyebrow">Food in Japan</p>
        <h2 id="food-promo-title">Explain food needs</h2>
        <p>Show allergies, dietary needs, or ingredients to check before ordering. Choose a sample card or create your own.</p>
        <p class="price-line">${customFoodCardPriceText}</p>
      </div>
      <div class="section-actions">
        <a class="button primary" href="/food-cards" ${trackAttr("food_sample_cards_view")}>See sample cards</a>
        <a class="button secondary" href="/food-card/custom/" ${trackAttr("food_custom_card_create")}>Create my card</a>
      </div>
    </section>
  `;
}

function renderFoodCardsPage() {
  document.title = "Free Japanese Food Allergy Cards for Japan | Japan First Move";
  app.innerHTML = `
    <div class="page-shell food-card-page layout-container">
      <header class="guide-page-header content-container">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span>
          <a href="/food">Food</a><span>/</span>
          <span>Food cards</span>
        </nav>
        <h1>Japanese food allergy and dietary cards for Japan</h1>
        <p class="lead">Use Japanese-English sample cards for food allergies and dietary restrictions in Japan, or create a custom card with the specific ingredients you need restaurant staff to check.</p>
        <div class="food-card-intro-actions" aria-label="Choose a food card">
          <a class="button primary" href="/food-card/custom/" ${trackAttr("food_cards_intro_create")}>Create my card — USD $7.99</a>
          <a class="button secondary" href="#food-samples-title" ${trackAttr("food_cards_intro_samples")}>View free sample cards</a>
        </div>
        <figure class="food-card-article-hero">
          <picture>
            <source media="(max-width: 640px)" srcset="/assets/guides/food-cards-overview-sp.png">
            <img
              src="/assets/guides/food-cards-overview.png"
              width="1200"
              height="405"
              alt="Miniature travelers watching wheat, egg, seafood, and chicken rise from a smartphone."
              fetchpriority="high"
              decoding="async"
            >
          </picture>
        </figure>
      </header>

      <section class="food-card-first-move content-container" aria-labelledby="food-card-first-move-title">
        <h2 id="food-card-first-move-title">First move</h2>
        <p><strong>Show a card before you order.</strong></p>
        <p>These cards help communication, but they do not guarantee food safety.</p>
        <p><a class="article-inline-link" href="/guides/food-allergy-card-japan" ${trackAttr("food_cards_use_guide")}>Learn how to use a food card in Japan →</a></p>
      </section>

      <section class="section food-samples content-container" aria-labelledby="food-samples-title">
        <div class="section-header">
          <div>
            <h2 id="food-samples-title">Free sample food cards</h2>
          </div>
          <p>These free cards have fixed wording and ingredients. Choose one that matches your needs, then open it to check the full message.</p>
        </div>
        <div class="food-card-grid">
          ${freeFoodCards.map(foodCard).join("")}
        </div>
      </section>

      <section class="food-card-cta-section food-cards-create-section card-container" aria-labelledby="food-card-builder-title">
        ${foodCardCtaPanel({ context: "foodCards", includeSamplesLink: false })}
      </section>

      ${foodDisclaimer()}
    </div>
  `;
}

function renderFoodAllergyCardGuide() {
  document.title = "How to Use a Food Allergy Card in Japan | Japan First Move";
  app.innerHTML = `
    <article class="page-shell guide-page category-food food-card-article-page layout-container">
      <header class="guide-page-header food-card-article-header content-container">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span>
          <a href="/food">Food</a><span>/</span>
          <span>Food allergy card guide</span>
        </nav>
        <h1>How to Use a Food Allergy or Dietary Restriction Card in Japan</h1>
        <figure class="food-card-article-hero">
          <picture>
            <source media="(max-width: 640px)" srcset="/assets/guides/food-allergy-card-japan-sp.png">
            <img
              src="/assets/guides/food-allergy-card-japan.png"
              width="1200"
              height="405"
              alt="Restaurant staff checking ingredients around a smartphone displaying a Japanese food allergy card."
              fetchpriority="high"
              decoding="async"
            >
          </picture>
        </figure>
        <div class="food-card-article-intro">
          <p>Eating out in Japan can take a little extra planning if you have a food allergy or dietary restriction. Some dishes contain ingredients that are not obvious from their name or appearance, and restaurant staff may need time to check with the kitchen.</p>
          <p>A clear Japanese food card can help you show what you need to avoid or ask about, making it easier for staff to understand, check, and respond. You can also <a href="/food-cards" ${trackAttr("food_allergy_guide_samples")}>view food card examples</a>.</p>
        </div>
      </header>

      <div class="food-card-article-body content-container">
        <section class="food-card-article-section food-card-quick-answer" aria-labelledby="food-card-quick-answer-title">
          <h2 id="food-card-quick-answer-title">Quick answer</h2>
          <p>The best time to show your card is before you order. Give restaurant staff time to check the ingredients and how the food is prepared, then wait for a clear response before choosing a dish. If they cannot confirm, choose another dish or restaurant.</p>
        </section>

        <section class="food-card-guide-choice" aria-labelledby="food-card-guide-choice-title">
          <div class="food-card-guide-choice-copy">
            <span>Choose your card</span>
            <h2 id="food-card-guide-choice-title">Need a food card for your trip?</h2>
            <p>Use a ready-made card for a common request, or create one for the specific ingredients you need restaurant staff to check.</p>
          </div>
          <div class="food-card-guide-choice-actions">
            <a class="button secondary" href="/food-cards/" ${trackAttr("food_allergy_guide_choice_samples")}>View free sample cards</a>
            <a class="button primary" href="/food-card/custom/" ${trackAttr("food_allergy_guide_choice_custom")}>Create my card · USD $7.99</a>
          </div>
          <ul class="food-card-guide-choice-notes" aria-label="Custom Food Card purchase details">
            <li>Preview the card format first</li>
            <li>No app or account needed</li>
            <li>One-time purchase</li>
          </ul>
        </section>

        <section class="food-card-article-section" aria-labelledby="why-food-card-title">
          <h2 id="why-food-card-title">Why you may need a food card in Japan</h2>
          <p>Japan has allergen-labeling rules for prepackaged processed foods. Restaurants and businesses selling prepared food, however, are not required to provide the same allergen information.</p>
          <p>What staff can tell you may vary by restaurant, dish, and staff member. Even when they want to help, they may need time to check with the kitchen.</p>
          <p>A written food card makes it easier to show which ingredients you need to avoid or ask about.</p>
          <p class="food-card-article-note"><strong>Important:</strong> A food card helps with communication, but it does not confirm that a dish is safe or free from a specific ingredient.</p>
        </section>

        <section class="food-card-article-section" aria-labelledby="when-show-card-title">
          <h2 id="when-show-card-title">When to show your food card</h2>
          <p>Show your card before you order, while staff still have time to check. If you have a severe allergy or need to avoid cross-contact, let staff know as early as possible—ideally before you are seated or as soon as you arrive.</p>
          <p>For other dietary restrictions or ingredients you want to ask about, show the card before choosing a menu item.</p>
          <ol class="food-card-article-steps">
            <li>
              <img
                class="food-card-article-step-image"
                src="/assets/guides/food-card-step-show.jpg"
                width="900"
                height="900"
                alt="A hand holding a phone displaying a food restriction card."
                loading="lazy"
                decoding="async"
              >
              <h3>Show the card</h3>
              <p>Keep the card open on your phone and show it clearly to a staff member.</p>
            </li>
            <li>
              <img
                class="food-card-article-step-image"
                src="/assets/guides/food-card-step-check.jpg"
                width="900"
                height="900"
                alt="Restaurant staff checking a food card and ingredients."
                loading="lazy"
                decoding="async"
              >
              <h3>Let staff check</h3>
              <p>Give staff time to read the card and check the ingredients, sauces, broth, and how the food is prepared with the kitchen.</p>
            </li>
            <li>
              <img
                class="food-card-article-step-image"
                src="/assets/guides/food-card-step-response.jpg"
                width="900"
                height="900"
                alt="A restaurant staff member pointing to a clear yes, no, or check response."
                loading="lazy"
                decoding="async"
              >
              <h3>Wait for a clear response</h3>
              <p>Use the point-to-reply section to make the answer easier to understand. Wait for a clear response before choosing a dish.</p>
              <p>Showing the card starts the conversation. It is not a response by itself.</p>
            </li>
          </ol>
        </section>

        <section class="food-card-article-section" aria-labelledby="staff-understand-title">
          <h2 id="staff-understand-title">What restaurant staff need to understand</h2>
          <p>A useful food card should give restaurant staff three things: why the ingredients matter, which ingredients to check, and how they can respond.</p>

          <h3>Why the ingredients matter</h3>
          <p>Choose wording that matches your situation:</p>
          <ul>
            <li>a severe allergy</li>
            <li>another food allergy</li>
            <li>an intolerance</li>
            <li>a religious, cultural, or dietary choice</li>
            <li>an ingredient you want to ask about</li>
            <li>a personal preference</li>
          </ul>
          <p>These situations are different. Accurate wording helps staff understand whether they need to check an ingredient, how the food is prepared, or the risk of cross-contact.</p>

          <h3>Which ingredients to check</h3>
          <p>People may understand “<a href="/food-cards/vegetarian/" ${trackAttr("food_allergy_guide_vegetarian")}>vegetarian</a>” or “<a href="/food-cards/vegan/" ${trackAttr("food_allergy_guide_vegan")}>vegan</a>” differently. List the specific ingredients that matter to you, including any broth or seasonings you avoid.</p>
          <p>For example, the <a href="/food-cards/no-pork/" ${trackAttr("food_allergy_guide_no_pork")}>no-pork card</a> lists pork broth, lard and pork extract. The <a href="/food-cards/no-alcohol/" ${trackAttr("food_allergy_guide_no_alcohol")}>no-alcohol card</a> includes mirin and sake.</p>

          <h3>How staff can respond</h3>
          <p>Make the next step clear. For example, ask staff to:</p>
          <ul>
            <li>check the ingredients and how the food is prepared</li>
            <li>confirm whether a suitable dish can be served</li>
            <li>tell you if they cannot confirm</li>
            <li>point to a suitable menu item</li>
          </ul>
        </section>

        <section class="food-card-article-section" aria-labelledby="wording-fit-title">
          <h2 id="wording-fit-title">Use wording that fits your situation</h2>
          <p>Your food card should describe your situation accurately, rather than simply using the strongest wording possible. <a href="/food-cards/severe-allergy" ${trackAttr("food_allergy_guide_severe")}>Severe-allergy wording</a> tells staff that even a small amount or cross-contact may be unsafe. An intolerance, dietary choice, ingredient question, or preference needs different wording.</p>
          <p>A restaurant may say it cannot serve you if staff are unable to confirm the ingredients or how the food is prepared. This is not a failed interaction. A clear “can’t serve” answer is more helpful than an uncertain one.</p>
          <p>If different ingredients matter for different reasons—for example, an allergy to one ingredient and a dietary choice involving another—using separate cards can make each request clearer.</p>
        </section>

        <section class="food-card-article-section" aria-labelledby="ingredients-not-obvious-title">
          <h2 id="ingredients-not-obvious-title">Ingredients that may not be obvious</h2>
          <p>A dish may look suitable even when an ingredient you avoid is used in the broth, sauce, seasoning, or cooking process. Because these ingredients may not be visible in the finished dish, it can help to ask about them separately.</p>
          <p>Recipes vary between restaurants, so do not assume that every dish with the same name contains the same ingredients.</p>

          <h3>Dashi and broth</h3>
          <p>Dashi is not a single ingredient. Depending on the recipe, it may be made from kombu or shiitake mushrooms, bonito flakes, mackerel, dried sardines, or a combination of plant and fish ingredients.</p>
          <p>Broth or soup stock may also be made from chicken, pork, or other animal ingredients.</p>
          <p>Dashi or broth can be used in noodle soup, miso soup, simmered vegetables, tofu dishes, sauces, and other foods where the ingredients may not be obvious.</p>
          <p>Instead of asking only whether a dish contains dashi, ask what kind of dashi, broth, or soup stock is used.</p>

          <h3>Sauces and seasonings</h3>
          <p>An ingredient you avoid may be used in a sauce, dressing, marinade, or seasoning, even when it is not clear from the menu.</p>
          <p>Depending on your needs, you may want staff to check:</p>
          <ul>
            <li>soy sauce or other seasonings, if you need to avoid wheat</li>
            <li>fish-based sauces or extracts</li>
            <li>mirin, sake, or other alcohol</li>
            <li>animal-based broth or fat</li>
            <li>premade sauces whose ingredients may need to be checked</li>
          </ul>
          <p>Products and recipes vary. Some soy sauce contains wheat, but this is not true of every soy sauce product. Staff may need to check a product label, and they may not always be able to confirm every ingredient in a premade sauce.</p>

          <h3>Cooking oil and preparation</h3>
          <p>If cross-contact matters for your allergy, checking the listed ingredients may not be enough. You may also need to ask about shared frying oil, cookware, utensils, or preparation surfaces.</p>
          <p>This is especially important for severe allergies. It does not need to be included in every dietary request, ingredient question, or personal preference.</p>
          <p>Ask only about the ingredients and cooking methods that matter to you. A focused question such as “<a href="/food-cards/ask-dashi" ${trackAttr("food_allergy_guide_dashi")}>Does this contain animal-based broth or dashi?</a>” is usually easier for staff to check than a broad question such as “Is this vegetarian?”</p>
        </section>

        <section class="food-card-article-section" aria-labelledby="cannot-guarantee-title">
          <h2 id="cannot-guarantee-title">What a food card cannot guarantee</h2>
          <p>A food card can make your needs easier to understand, but it cannot check a recipe, guarantee that a dish is free from an ingredient, or prevent cross-contact in the kitchen.</p>
          <p>Staff may need to check recipes, product labels, suppliers, and cooking methods. Ingredients can also change, and complete information may not always be available.</p>

          <h3>If the restaurant cannot confirm</h3>
          <p>If staff cannot confirm the ingredients or how the food is prepared, choose another dish or restaurant. A clear “can’t confirm” answer can help prevent a misunderstanding. It may simply mean that the restaurant does not have enough information—not that staff are unwilling to help.</p>

          <h3>For severe food allergies</h3>
          <p>If even a small amount or cross-contact could cause a reaction, a food card alone may not be enough. Clearly tell staff that your allergy is severe and that cross-contact matters. When possible, contact the restaurant before your visit.</p>
          <p>Only you can decide whether the information provided is enough for your needs.</p>
        </section>

        <section class="food-card-cta-section food-card-article-create card-container" aria-label="Create your Custom Food Card">
          ${foodCardCtaPanel({
            context: "guide",
            includeSamplesLink: false,
            headingOverride: "Create your Custom Food Card",
            descriptionOverride: "Choose why the ingredients matter and select the specific ingredients you need to show or ask about. Create a clear Japanese card with simple replies restaurant staff can point to.",
            buttonLabel: "Create my card",
          })}
        </section>

        <section class="food-card-article-section food-card-official-sources" aria-labelledby="official-sources-title">
          <h2 id="official-sources-title">Official sources</h2>
          <ul>
            <li><a href="https://www.caa.go.jp/en/policy/food_labeling/assets/food_labeling_cms204_240425_01.pdf" target="_blank" rel="noopener noreferrer">Consumer Affairs Agency, Japan — Japan’s Food Labelling System</a></li>
            <li><a href="https://www.caa.go.jp/policies/policy/food_labeling/information/research/2025/assets/food_labeling_cms204_260501_01.pdf" target="_blank" rel="noopener noreferrer">Consumer Affairs Agency, Japan — Survey Report on Food Allergy Information Provision in Restaurants and Prepared Food Businesses (Japanese)</a></li>
            <li><a href="https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/4612/index.html" target="_blank" rel="noopener noreferrer">Ministry of Agriculture, Forestry and Fisheries — Kitsune Udon, Our Regional Cuisines</a></li>
          </ul>
        </section>
      </div>
      <aside class="food-card-sticky-cta" aria-label="Create your Custom Food Card" data-food-card-sticky-cta>
        <div class="food-card-sticky-cta-inner">
          <div class="food-card-sticky-cta-copy">
            <strong>Custom Food Card</strong>
            <span>Show your food needs in Japanese.</span>
          </div>
          <a class="button primary" href="/food-card/custom/" ${trackAttr("food_allergy_guide_sticky_create")}>Create yours · USD $7.99</a>
        </div>
      </aside>
    </article>
  `;
}

function foodCard(card) {
  return `
    <a class="food-sample-card" href="/food-cards/${card.id}" ${trackAttr(`food_card_open_${card.id}`)}>
      <div class="food-card-label">${escapeHtml(card.label)}</div>
      <h3>${escapeHtml(card.title)}</h3>
      <p class="food-list-preview jp">${escapeHtml(foodCardPreviewText(card))}</p>
      <p class="food-card-list-description">${escapeHtml(card.summary)}</p>
      <span class="food-card-view-link">View card →</span>
    </a>
  `;
}

function foodCardPreviewText(card) {
  const firstSentence = card.japaneseText.split("。").filter(Boolean)[0] ?? card.japaneseText;
  return firstSentence.endsWith("？") ? firstSentence : `${firstSentence}。`;
}

function foodCardGuideLinkMarkup(cardId) {
  const links = {
    vegetarian: "How to use a dietary restriction card in Japan",
    "severe-allergy": "How to use a food allergy card in Japan",
    "ask-dashi": "Learn more about asking what kind of dashi or broth is used",
  };
  const label = links[cardId];
  if (!label) {
    return "";
  }
  return `
    <aside class="food-detail-guide-link" aria-label="Related guide">
      <a class="article-inline-link" href="/guides/food-allergy-card-japan" ${trackAttr(`food_card_detail_guide_${cardId}`)}>${escapeHtml(label)} →</a>
    </aside>
  `;
}

function foodCardRelatedCardLinkMarkup(cardId) {
  const relatedCards = {
    "severe-allergy": {
      href: "/food-cards/shared-oil-tools",
      label: "Need to ask about shared oil or cooking tools?",
    },
    "no-pork": {
      href: "/food-cards/no-alcohol",
      label: "Need a separate card for avoiding alcohol?",
    },
  };
  const relatedCard = relatedCards[cardId];
  if (!relatedCard) {
    return "";
  }
  return `
    <aside class="food-detail-guide-link" aria-label="Related food card">
      <a class="article-inline-link" href="${relatedCard.href}" ${trackAttr(`food_card_detail_related_${cardId}`)}>${escapeHtml(relatedCard.label)} →</a>
    </aside>
  `;
}

function foodCardCustomSampleConfig(card) {
  const configs = {
    "severe-allergy": {
      type: "cannotEat",
      reason: "severe",
      ingredients: [{ labelJa: "落花生（ピーナッツ）", labelEn: "Peanuts" }],
    },
    "basic-food-allergy": {
      type: "cannotEat",
      reason: "allergy",
      ingredients: [{ labelJa: "卵（鶏卵）", labelEn: "Egg" }],
    },
    vegetarian: {
      type: "doNotEat",
      ingredients: [
        { labelJa: "肉類全般", labelEn: "All meat" },
        { labelJa: "魚介類全般", labelEn: "All seafood" },
        { labelJa: "動物性のだし", labelEn: "Animal-based dashi" },
      ],
    },
    vegan: {
      type: "doNotEat",
      ingredients: [
        { labelJa: "肉類全般", labelEn: "All meat" },
        { labelJa: "魚介類全般", labelEn: "All seafood" },
        { labelJa: "卵", labelEn: "Egg" },
        { labelJa: "乳製品・牛乳", labelEn: "Dairy / milk" },
        { labelJa: "動物性のだし", labelEn: "Animal-based dashi" },
      ],
    },
    "no-pork": {
      type: "doNotEat",
      ingredients: [
        { labelJa: "豚肉", labelEn: "Pork" },
        { labelJa: "豚骨スープ", labelEn: "Pork broth" },
        { labelJa: "ラード", labelEn: "Lard" },
        { labelJa: "ポークエキス", labelEn: "Pork extract" },
      ],
    },
    "no-alcohol": {
      type: "doNotEat",
      ingredients: [
        { labelJa: "アルコール", labelEn: "Alcohol" },
        { labelJa: "みりん・酒", labelEn: "Mirin / sake" },
      ],
    },
    "ask-dashi": {
      type: "ingredientCheck",
      ingredients: [{ labelJa: "動物性のだし", labelEn: "Animal-based dashi" }],
    },
    "shared-oil-tools": {
      type: "sharedTools",
      ingredients: [{ labelJa: "確認したい食材", labelEn: "Ingredient to check" }],
    },
  };
  return configs[card.id] ?? configs["basic-food-allergy"];
}

function foodCardDetailReadingMarkup(cardId) {
  const reading = {
    vegetarian: `
      <section aria-labelledby="vegetarian-card-covers">
        <h2 id="vegetarian-card-covers">What does this vegetarian card say?</h2>
        <p>The sample card says that you do not eat meat, seafood, or animal-based dashi. It asks restaurant staff to check and point to a reply. You can show the card on this page without buying a custom card.</p>
        <p>Check that the listed ingredients match your own needs before using it. This vegetarian sample does not list eggs or dairy. If you avoid those too, use the <a href="/food-cards/vegan/" ${trackAttr("vegetarian_reading_vegan")}>free Japanese vegan card</a>.</p>
      </section>
      <section aria-labelledby="vegetarian-card-dashi">
        <h2 id="vegetarian-card-dashi">Ask about fish stock and meat extracts</h2>
        <p>A dish can contain fish stock or meat extracts even when no pieces of fish or meat are visible. Ask staff to check the broth, sauce, and seasonings as well as the main ingredients.</p>
        <p>If you only need to ask about the stock, use the <a href="/food-cards/ask-dashi/" ${trackAttr("vegetarian_reading_dashi")}>dashi question card</a>. It helps you ask a specific question before choosing your meal.</p>
      </section>
      <section aria-labelledby="vegetarian-card-personalise">
        <h2 id="vegetarian-card-personalise">When should I use a custom card?</h2>
        <p>Use the free sample when its list matches what you want to explain. If your request includes different ingredients, a <a href="/food-card/custom/" ${trackAttr("vegetarian_reading_custom")}>custom card costs USD $7.99</a> and lets you choose your food needs and ingredients. Read your choices before purchasing.</p>
      </section>
    `,
    vegan: `
      <section aria-labelledby="vegan-card-covers">
        <h2 id="vegan-card-covers">What is included on this vegan card?</h2>
        <p>This free sample names meat, seafood, eggs, dairy, and animal-based dashi. It asks staff to check the food and point to a reply. You can open this page on your phone and show the card before ordering.</p>
        <p>Read the ingredient list before using it. A ready-made card explains the items it names; it is not a complete list of every possible animal-derived ingredient.</p>
      </section>
      <section aria-labelledby="vegan-card-check">
        <h2 id="vegan-card-check">Check the broth, sauces, and seasonings</h2>
        <p>Ask about ingredients used in the whole dish, including its broth and sauces. A vegetable or tofu dish may still use fish-based dashi. Removing a visible topping does not tell you what was used in the stock.</p>
        <p>The <a href="/food-cards/ask-dashi/" ${trackAttr("vegan_reading_dashi")}>Japanese dashi question card</a> is useful for a separate stock question. Give staff time to check, and wait for their reply before choosing the dish.</p>
      </section>
      <section aria-labelledby="vegan-card-choice">
        <h2 id="vegan-card-choice">Vegan, vegetarian, or custom?</h2>
        <p>The <a href="/food-cards/vegetarian/" ${trackAttr("vegan_reading_vegetarian")}>vegetarian sample</a> lists meat, seafood, and animal-based dashi. This vegan sample also lists eggs and dairy. Choose the one that matches your request.</p>
        <p>If you need a different ingredient list, <a href="/food-card/custom/" ${trackAttr("vegan_reading_custom")}>create a custom card for USD $7.99</a>. Select the ingredients and wording that describe your needs, then review them before purchasing.</p>
      </section>
    `,
    "ask-dashi": `
      <section aria-labelledby="dashi-vegetarian-answer">
        <h2 id="dashi-vegetarian-answer">Is dashi vegetarian or vegan?</h2>
        <p>Some dashi is plant-based and some contains fish. Kombu (kelp) and dried shiitake mushrooms can be used for plant-based stock; bonito flakes and dried fish are also used to make dashi. Ingredients may be combined, so ask what is in the stock used for your dish.</p>
        <p>The word “dashi” alone does not tell you whether it fits your diet. This card asks about animal-based dashi or broth; it does not confirm the ingredients for you.</p>
      </section>
      <section aria-labelledby="dashi-japanese-question">
        <h2 id="dashi-japanese-question">How do I ask about dashi in Japanese?</h2>
        <p>Show the card above and point to the dish you are considering. For a specific question about fish or meat ingredients, you can also show this sentence:</p>
        <blockquote class="food-detail-reading-phrase">
          <p lang="ja">このだしには魚や肉の成分が入っていますか？</p>
          <p>Does this dashi contain any fish or meat ingredients?</p>
        </blockquote>
        <p>Ask before ordering so staff have time to check the recipe or a prepared stock's ingredients.</p>
      </section>
      <section aria-labelledby="dashi-staff-reply">
        <h2 id="dashi-staff-reply">What should I do after asking?</h2>
        <p>Let staff check and point to a reply on the card. If the stock contains something you avoid, ask about another dish. If staff cannot confirm, choose another dish or place. A reply about dashi covers that question only; other ingredients may need a separate check.</p>
        <p>For a wider request, use the <a href="/food-cards/vegetarian/" ${trackAttr("dashi_reading_vegetarian")}>vegetarian card</a> or <a href="/food-cards/vegan/" ${trackAttr("dashi_reading_vegan")}>vegan card</a>. The <a href="/guides/food-allergy-card-japan/" ${trackAttr("dashi_reading_guide")}>food card guide</a> explains how to show your needs and wait for a clear answer.</p>
      </section>
    `,
  };
  if (!reading[cardId]) return "";
  const source = cardId === "ask-dashi"
    ? '<a href="https://www.maff.go.jp/j/shokusan/gaisyoku/pamphlet/pdf/34-39_english.pdf" target="_blank" rel="noopener noreferrer">MAFF — Washoku: dashi ingredients (PDF)</a>'
    : '<a href="https://www.japan.travel/en/guide/vegetarian-guide/" target="_blank" rel="noopener noreferrer">JNTO — A Vegetarian and Vegan Guide to Japan</a>';
  return `<div class="food-detail-reading content-container">${reading[cardId]}<p class="food-detail-reading-source">Further reading: ${source}</p></div>`;
}

function renderFoodCardDetail(cardId) {
  const card = foodCardMap[cardId];
  if (!card) {
    renderNotFound();
    return;
  }

  const sampleConfig = foodCardCustomSampleConfig(card);
  const sampleContent = customFoodCardLayoutContent(sampleConfig.type, sampleConfig.reason);
  if (card.id === "severe-allergy") {
    sampleContent.main = "重度のピーナッツアレルギーがあります。";
  }
  document.title = `${card.pageTitle ?? card.title} | Japan First Move`;
  app.innerHTML = `
    <div class="page-shell food-detail-page layout-container">
      <header class="guide-page-header content-container">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span>
          <a href="/food">Food</a><span>/</span>
          <a href="/food-cards">Food cards</a><span>/</span>
          <span>${escapeHtml(card.title)}</span>
        </nav>
        <h1>${escapeHtml(card.pageHeading ?? card.title)}</h1>
        <p class="lead">${escapeHtml(card.note)}</p>
      </header>

      <section class="food-show-steps content-container" aria-label="How to use this card at a restaurant">
        <div>
          <span>1</span>
          <strong>Show before ordering</strong>
          <p>Before the food is made.</p>
        </div>
        <div>
          <span>2</span>
          <strong>Let staff check and respond</strong>
          <p>Give staff time to confirm and point to a reply.</p>
        </div>
        <div>
          <span>3</span>
          <strong>Follow the staff’s reply</strong>
          <p>Choose a suitable menu item—or another dish or place if they can’t confirm.</p>
        </div>
      </section>

      <div class="food-sample-detail-card card-container">
        ${customFoodCardLayoutMarkup(
          sampleContent,
          sampleConfig.ingredients,
          " food-sample-generated-card",
        )}
      </div>

      <div class="food-detail-notes card-container">
        <section class="food-detail-info" aria-label="Card meaning and safety">
          <div>
            <p class="eyebrow">What it says</p>
            <p>${escapeHtml(card.englishText)}</p>
          </div>
          <div class="food-detail-safety">
            <p class="eyebrow">Use with care</p>
            <p>This card helps you communicate your food needs, but staff still need to confirm ingredients and preparation.</p>
          </div>
        </section>

        ${foodDisclaimer()}
      </div>

      ${foodCardDetailReadingMarkup(card.id)}

      ${foodCardGuideLinkMarkup(card.id)}
      ${foodCardRelatedCardLinkMarkup(card.id)}

      <section class="food-card-builder-panel food-detail-upgrade card-container" aria-labelledby="custom-card-title">
        <div>
          <h2 id="custom-card-title">Create your own card</h2>
          <p>Choose your food needs and specific ingredients to create a clear card restaurant staff can understand and respond to.</p>
        </div>
        <a class="button primary" href="/food-card/custom/" ${trackAttr(`food_card_detail_create_${card.id}`)}>Create my card</a>
      </section>

      <div class="section-actions content-container">
        <a class="button secondary" href="/food-cards" ${trackAttr("food_card_detail_back_all")}>Back to sample cards</a>
      </div>
    </div>
  `;
}

function resetCustomFoodCardState() {
  customFoodCardLastTrackedStep = "";
  if (customFoodCardState.imagePreviewUrl) {
    URL.revokeObjectURL(customFoodCardState.imagePreviewUrl);
  }
  Object.assign(customFoodCardState, {
    step: 1,
    cardType: "",
    reason: "",
    selectedIngredientIds: [],
    safetyAgreed: false,
    purchaseReviewAgreed: false,
    sampleMode: false,
    showMode: false,
    error: "",
    saveMessage: "",
    checkoutStatus: "",
    checkoutMessage: "",
    checkoutError: "",
    imagePreviewUrl: "",
    imagePreviewFile: null,
    openCategoryIds: ["popular"],
  });
}

function customFoodCardEnsureBuilderRoute() {
  const isBuilderRoute = window.location.pathname === "/food-card/custom/";
  const historyState = window.history.state && typeof window.history.state === "object"
    ? window.history.state
    : {};
  if (
    !isBuilderRoute
    || historyState[customFoodCardHistoryViewKey] !== customFoodCardHistoryResetView
  ) {
    window.history.replaceState(
      {
        ...historyState,
        [customFoodCardHistoryViewKey]: customFoodCardHistoryResetView,
      },
      "",
      isBuilderRoute
        ? `${window.location.pathname}${window.location.search}`
        : "/food-card/custom/",
    );
  }
}

function customFoodCardNormalizeCancelledRoute() {
  const cancelledPath = "/food-card/custom/?checkout=cancelled";
  if (`${window.location.pathname}${window.location.search}` !== cancelledPath) {
    window.history.replaceState({ customFoodCardCancelReturn: true }, "", cancelledPath);
  }
}

function startCustomFoodCard({ restoreDraft = false } = {}) {
  customFoodCardStartHandled = false;
  resetCustomFoodCardState();
  customFoodCardEnsureBuilderRoute();
  if (restoreDraft) {
    const draft = customFoodCardLoadDraft();
    if (draft) {
      customFoodCardRestoreDraft(draft);
    }
  } else {
    customFoodCardClearDraft();
  }
  renderCustomFoodCard();
}

function customFoodCardCheckoutAttemptId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }
  return `jfm_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
}

function customFoodCardCheckoutSnapshot() {
  return {
    selectedIngredientIds: [...customFoodCardState.selectedIngredientIds],
    cardType: customFoodCardState.cardType,
    reason: customFoodCardState.reason,
    safetyAgreed: customFoodCardState.safetyAgreed,
    purchaseReviewAgreed: customFoodCardState.purchaseReviewAgreed,
  };
}

function customFoodCardDraftSnapshot() {
  return {
    ...customFoodCardCheckoutSnapshot(),
    step: customFoodCardState.step,
    openCategoryIds: [...customFoodCardState.openCategoryIds],
  };
}

function customFoodCardShouldSaveDraft() {
  return customFoodCardState.step < 4 && customFoodCardState.selectedIngredientIds.length > 0;
}

function customFoodCardSaveDraft() {
  if (!customFoodCardShouldSaveDraft()) {
    customFoodCardClearDraft();
    return;
  }

  try {
    window.sessionStorage.setItem(
      customFoodCardDraftStorageKey,
      JSON.stringify({
        snapshot: customFoodCardDraftSnapshot(),
        savedAt: Date.now(),
      }),
    );
  } catch {
    // Ignore storage errors. The form can still be used in memory.
  }
}

function customFoodCardLoadDraft() {
  try {
    const rawDraft = window.sessionStorage.getItem(customFoodCardDraftStorageKey);
    if (!rawDraft) {
      return null;
    }
    const draft = JSON.parse(rawDraft);
    if (!draft || !draft.snapshot) {
      return null;
    }
    return draft;
  } catch {
    return null;
  }
}

function customFoodCardClearDraft() {
  try {
    window.sessionStorage.removeItem(customFoodCardDraftStorageKey);
  } catch {
    // Ignore storage errors.
  }
}

function customFoodCardRestoreDraft(draft) {
  const snapshot = draft?.snapshot;
  if (!snapshot || typeof snapshot !== "object") {
    return false;
  }

  const selectedIngredientIds = Array.isArray(snapshot.selectedIngredientIds)
    ? snapshot.selectedIngredientIds.filter((id) => ingredients.some((ingredient) => ingredient.id === id))
    : [];
  if (!selectedIngredientIds.length) {
    return false;
  }

  customFoodCardState.selectedIngredientIds = selectedIngredientIds;
  customFoodCardState.cardType = typeof snapshot.cardType === "string" ? snapshot.cardType : "";
  if (customFoodCardState.cardType === "cannotEat" && snapshot.reason === "dietary") {
    customFoodCardState.cardType = "doNotEat";
  }
  if (!customFoodCardTypeIsAvailable(customFoodCardState.cardType)) {
    customFoodCardState.cardType = "";
  }

  customFoodCardState.reason = customFoodCardState.cardType === "doNotEat"
    ? ""
    : typeof snapshot.reason === "string" ? snapshot.reason : "";
  if (customFoodCardState.reason && !customFoodCardReasons.some((reason) => reason.id === customFoodCardState.reason)) {
    customFoodCardState.reason = "";
  }

  customFoodCardState.safetyAgreed = false;
  customFoodCardState.purchaseReviewAgreed = false;
  customFoodCardState.openCategoryIds = Array.isArray(snapshot.openCategoryIds)
    ? snapshot.openCategoryIds.filter((categoryId) => customFoodCardIngredientCategories.includes(categoryId))
    : ["popular"];
  if (!customFoodCardState.openCategoryIds.length) {
    customFoodCardState.openCategoryIds = ["popular"];
  }

  const savedStep = Number.isInteger(snapshot.step) ? snapshot.step : 1;
  customFoodCardState.step = Math.min(Math.max(savedStep, 1), 3);
  if (customFoodCardState.step > 1 && !customFoodCardState.cardType) {
    customFoodCardState.step = 1;
  }
  if (customFoodCardState.step > 2 && customFoodCardState.cardType === "cannotEat" && !customFoodCardState.reason) {
    customFoodCardState.step = 2;
  }

  customFoodCardStartHandled = true;
  return true;
}

function customFoodCardSaveCheckoutDraft(purchaseAttemptId) {
  const draft = {
    purchaseAttemptId,
    snapshot: customFoodCardCheckoutSnapshot(),
    savedAt: Date.now(),
  };
  try {
    window.sessionStorage.setItem(customFoodCardCheckoutStorageKey, JSON.stringify(draft));
    return true;
  } catch {
    return false;
  }
}

function customFoodCardLoadCheckoutDraft() {
  try {
    const rawDraft = window.sessionStorage.getItem(customFoodCardCheckoutStorageKey);
    if (!rawDraft) {
      return null;
    }
    const draft = JSON.parse(rawDraft);
    if (!draft || typeof draft.purchaseAttemptId !== "string" || !draft.snapshot) {
      return null;
    }
    return draft;
  } catch {
    return null;
  }
}

function customFoodCardClearCheckoutDraft() {
  try {
    window.sessionStorage.removeItem(customFoodCardCheckoutStorageKey);
  } catch {
    // Ignore storage errors.
  }
}

function customFoodCardCheckoutReturnSessionId() {
  const sessionIdFromUrl = new URLSearchParams(window.location.search).get("session_id") || "";
  if (sessionIdFromUrl) {
    return sessionIdFromUrl;
  }

  try {
    return window.sessionStorage.getItem(customFoodCardCheckoutReturnSessionStorageKey) || "";
  } catch {
    return "";
  }
}

function customFoodCardClearCheckoutReturnSessionId() {
  try {
    window.sessionStorage.removeItem(customFoodCardCheckoutReturnSessionStorageKey);
  } catch {
    // Ignore storage errors.
  }
}

function customFoodCardTrackPurchase(transactionId, amountTotal, currency) {
  const normalizedCurrency = typeof currency === "string" ? currency.toUpperCase() : "";
  if (
    !transactionId
    || !Number.isInteger(amountTotal)
    || amountTotal < 0
    || !/^[A-Z]{3}$/.test(normalizedCurrency)
    || !window.jfmAnalytics?.isGranted?.()
  ) {
    return;
  }

  const trackedStorageKey = `${customFoodCardPurchaseTrackedStoragePrefix}${transactionId}`;
  try {
    if (window.localStorage.getItem(trackedStorageKey) === "1") {
      return;
    }
  } catch {
    // Continue without client-side deduplication if storage is unavailable.
  }

  const tracked = analyticsTrack("purchase", {
    transaction_id: transactionId,
    value: amountTotal / 100,
    currency: normalizedCurrency,
    items: [
      {
        item_id: "custom-food-card",
        item_name: "Custom Food Card",
        price: amountTotal / 100,
        quantity: 1,
      },
    ],
  });
  if (!tracked) {
    return;
  }

  try {
    window.localStorage.setItem(trackedStorageKey, "1");
  } catch {
    // The event was sent even if the browser cannot persist the marker.
  }
}

function customFoodCardTrackBeginCheckout(destinationUrl) {
  let navigationStarted = false;
  const continueToCheckout = () => {
    if (navigationStarted) {
      return;
    }
    navigationStarted = true;
    window.location.assign(destinationUrl);
  };

  if (!window.jfmAnalytics?.isGranted?.()) {
    continueToCheckout();
    return;
  }

  const tracked = analyticsTrack("begin_checkout", {
    value: 7.99,
    currency: "USD",
    event_callback: continueToCheckout,
    event_timeout: 1500,
    items: [
      {
        item_id: "custom-food-card",
        item_name: "Custom Food Card",
        price: 7.99,
        quantity: 1,
      },
    ],
  });
  if (!tracked) {
    continueToCheckout();
    return;
  }
  window.setTimeout(continueToCheckout, 1600);
}

function customFoodCardTrackStart() {
  analyticsTrack("food_card_start", {
    item_id: "custom-food-card",
    item_name: "Custom Food Card",
    entry_point: customFoodCardResolvedEntryPoint(),
  });
}

function customFoodCardTrackSave() {
  analyticsTrack("food_card_save", {
    item_id: "custom-food-card",
    item_name: "Custom Food Card",
  });
}

function customFoodCardTrackShare() {
  analyticsTrack("food_card_share", {
    item_id: "custom-food-card",
    item_name: "Custom Food Card",
  });
}

function customFoodCardMarkCheckoutCancelledReturn() {
  try {
    window.sessionStorage.setItem(customFoodCardCheckoutCancelledReturnStorageKey, "1");
  } catch {
    // Ignore storage errors.
  }
}

function customFoodCardConsumeCheckoutCancelledReturn() {
  try {
    const value = window.sessionStorage.getItem(customFoodCardCheckoutCancelledReturnStorageKey);
    window.sessionStorage.removeItem(customFoodCardCheckoutCancelledReturnStorageKey);
    return value === "1";
  } catch {
    return false;
  }
}

function customFoodCardMarkCheckoutVerifiedReturn(purchaseAttemptId) {
  if (typeof purchaseAttemptId !== "string" || !purchaseAttemptId) {
    return false;
  }
  try {
    window.sessionStorage.setItem(customFoodCardCheckoutVerifiedReturnStorageKey, purchaseAttemptId);
    return true;
  } catch {
    return false;
  }
}

function customFoodCardCheckoutVerifiedReturnPurchaseAttemptId() {
  try {
    return window.sessionStorage.getItem(customFoodCardCheckoutVerifiedReturnStorageKey) || "";
  } catch {
    return "";
  }
}

function customFoodCardClearCheckoutVerifiedReturn() {
  if (customFoodCardVerifiedReturnFinalizeTimer) {
    window.clearTimeout(customFoodCardVerifiedReturnFinalizeTimer);
    customFoodCardVerifiedReturnFinalizeTimer = 0;
  }
  try {
    window.sessionStorage.removeItem(customFoodCardCheckoutVerifiedReturnStorageKey);
  } catch {
    // Ignore storage errors.
  }
}

function customFoodCardVerifiedReturnDraft() {
  const isCustomFoodCardBuilder = window.location.pathname.replace(/\/+$/, "") === "/food-card/custom";
  if (!isCustomFoodCardBuilder) {
    return null;
  }

  const verifiedPurchaseAttemptId = customFoodCardCheckoutVerifiedReturnPurchaseAttemptId();
  const checkoutDraft = customFoodCardLoadCheckoutDraft();
  if (
    !verifiedPurchaseAttemptId
    || checkoutDraft?.purchaseAttemptId !== verifiedPurchaseAttemptId
  ) {
    return null;
  }
  return checkoutDraft;
}

function customFoodCardRestoreCheckoutSnapshot(snapshot) {
  if (!snapshot || typeof snapshot !== "object") {
    return false;
  }
  const selectedIngredientIds = Array.isArray(snapshot.selectedIngredientIds)
    ? snapshot.selectedIngredientIds.filter((id) => ingredients.some((ingredient) => ingredient.id === id))
    : [];
  if (!selectedIngredientIds.length) {
    return false;
  }
  customFoodCardState.selectedIngredientIds = selectedIngredientIds;
  customFoodCardState.cardType = typeof snapshot.cardType === "string" ? snapshot.cardType : "";
  if (customFoodCardState.cardType === "cannotEat" && snapshot.reason === "dietary") {
    customFoodCardState.cardType = "doNotEat";
  }
  if (!customFoodCardTypeIsAvailable(customFoodCardState.cardType)) {
    customFoodCardState.cardType = "";
  }
  customFoodCardState.reason = customFoodCardState.cardType === "doNotEat"
    ? ""
    : typeof snapshot.reason === "string" ? snapshot.reason : "";
  if (customFoodCardState.reason && !customFoodCardReasons.some((reason) => reason.id === customFoodCardState.reason)) {
    customFoodCardState.reason = "";
  }
  customFoodCardState.safetyAgreed = Boolean(snapshot.safetyAgreed);
  customFoodCardState.purchaseReviewAgreed = Boolean(snapshot.purchaseReviewAgreed);
  customFoodCardStartHandled = true;
  return Boolean(customFoodCardState.cardType);
}

function customFoodCardSetCheckoutFeedback(status, message = "", error = "") {
  customFoodCardState.checkoutStatus = status;
  customFoodCardState.checkoutMessage = message;
  customFoodCardState.checkoutError = error;
}

function customFoodCardResetPendingCheckoutReturn(message = "Payment was not completed. Please review and try again when ready.") {
  customFoodCardState.safetyAgreed = false;
  customFoodCardState.purchaseReviewAgreed = false;
  customFoodCardSetCheckoutFeedback("cancelled", message);
  customFoodCardSaveDraft();
}

async function customFoodCardBeginCheckout() {
  if (!customFoodCardPurchaseReviewIsComplete() || customFoodCardState.checkoutStatus === "preparing") {
    return;
  }

  customFoodCardTrackDiagnostic("food_card_checkout_click");
  const purchaseAttemptId = customFoodCardCheckoutAttemptId();
  customFoodCardEnsureBuilderRoute();
  customFoodCardClearCheckoutVerifiedReturn();
  customFoodCardSaveDraft();
  if (!customFoodCardSaveCheckoutDraft(purchaseAttemptId)) {
    customFoodCardTrackDiagnostic("food_card_checkout_error", {
      error_type: "storage_unavailable",
    });
    customFoodCardSetCheckoutFeedback(
      "error",
      "",
      "Your browser could not keep the card selection for checkout. Please check browser storage settings and try again.",
    );
    renderCustomFoodCard();
    return;
  }
  customFoodCardSetCheckoutFeedback("preparing", "Preparing secure payment...");
  renderCustomFoodCard();

  let checkoutErrorType = "unexpected_error";
  try {
    const attribution = window.jfmAnalytics?.getAttribution?.() || {};
    checkoutErrorType = "network_error";
    const response = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        purchase_attempt_id: purchaseAttemptId,
        ...(Object.keys(attribution).length ? { attribution } : {}),
      }),
    });
    checkoutErrorType = response.ok ? "invalid_response" : "checkout_service_error";
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.url) {
      throw new Error(result.error || "Payment could not be started.");
    }
    checkoutErrorType = "unexpected_error";
    customFoodCardTrackBeginCheckout(result.url);
  } catch (error) {
    customFoodCardTrackDiagnostic("food_card_checkout_error", {
      error_type: checkoutErrorType,
    });
    customFoodCardSetCheckoutFeedback(
      "error",
      "",
      error instanceof Error ? error.message : "Payment could not be started. Please try again.",
    );
    renderCustomFoodCard();
  }
}

function startCustomFoodCardCancelled({ returnToPreCheckoutPage = false } = {}) {
  const draft = customFoodCardLoadCheckoutDraft();
  if (returnToPreCheckoutPage && draft && window.history.length > 2) {
    customFoodCardMarkCheckoutCancelledReturn();
    window.history.go(-2);
    return;
  }

  customFoodCardNormalizeCancelledRoute();
  resetCustomFoodCardState();
  if (draft && customFoodCardRestoreCheckoutSnapshot(draft.snapshot)) {
    customFoodCardState.step = 3;
    customFoodCardResetPendingCheckoutReturn("Payment was cancelled. You can review and try again.");
  } else {
    customFoodCardState.error = "Payment was cancelled. Please recreate your card to try again.";
  }
  renderCustomFoodCard();
}

function customFoodCardShowVerifiedCard(draft) {
  if (!draft) {
    return false;
  }
  resetCustomFoodCardState();
  if (!customFoodCardRestoreCheckoutSnapshot(draft.snapshot)) {
    return false;
  }

  customFoodCardClearDraft();
  customFoodCardClearCheckoutDraft();
  customFoodCardClearCheckoutReturnSessionId();
  customFoodCardClearCheckoutVerifiedReturn();
  customFoodCardSetCheckoutFeedback("verified");
  customFoodCardState.step = 4;
  renderCustomFoodCard();
  window.scrollTo(0, 0);
  return true;
}

function customFoodCardFinalizeVerifiedReturn(verifiedCheckoutDraft = null) {
  const checkoutDraft = verifiedCheckoutDraft || customFoodCardVerifiedReturnDraft();
  const historyState = window.history.state && typeof window.history.state === "object"
    ? window.history.state
    : {};
  if (!checkoutDraft) {
    return false;
  }

  try {
    window.history.replaceState(
      {
        ...historyState,
        [customFoodCardHistoryViewKey]: customFoodCardHistoryResetView,
      },
      "",
      "/food-card/custom/",
    );
    window.history.pushState(
      { [customFoodCardHistoryViewKey]: customFoodCardHistoryVerifiedView },
      "",
      "/food-card/custom/",
    );
  } catch {
    // Payment has already been verified. Card delivery must not depend on
    // browser history support or back-forward cache behavior.
  }

  return customFoodCardShowVerifiedCard(checkoutDraft);
}

function customFoodCardScheduleVerifiedReturn() {
  if (!customFoodCardVerifiedReturnDraft()) {
    return false;
  }
  if (customFoodCardVerifiedReturnFinalizeTimer) {
    return true;
  }

  customFoodCardVerifiedReturnFinalizeTimer = window.setTimeout(() => {
    customFoodCardVerifiedReturnFinalizeTimer = 0;
    customFoodCardFinalizeVerifiedReturn();
  }, 0);
  return true;
}

async function startCustomFoodCardSuccess() {
  resetCustomFoodCardState();
  const sessionId = customFoodCardCheckoutReturnSessionId();
  const draft = customFoodCardLoadCheckoutDraft();

  if (!sessionId || !draft || !customFoodCardRestoreCheckoutSnapshot(draft.snapshot)) {
    customFoodCardState.error = "We could not find your card selection. Please recreate your card.";
    renderCustomFoodCard();
    return;
  }

  customFoodCardState.step = 3;
  customFoodCardSetCheckoutFeedback("verifying", "Verifying payment...");
  renderCustomFoodCard();

  try {
    const response = await fetch(`/api/verify-checkout-session?session_id=${encodeURIComponent(sessionId)}`);
    const result = await response.json().catch(() => ({}));
    const referenceMatches = result.client_reference_id === draft.purchaseAttemptId;
    if (!response.ok || !result.paid || !result.price_ok || !referenceMatches) {
      throw new Error(result.error || "Payment could not be verified.");
    }
    customFoodCardTrackPurchase(draft.purchaseAttemptId, result.amount_total, result.currency);
    if (!customFoodCardFinalizeVerifiedReturn(draft)) {
      throw new Error("Payment was verified, but the card could not be displayed.");
    }
  } catch (error) {
    customFoodCardState.step = 3;
    customFoodCardSetCheckoutFeedback(
      "error",
      "",
      error instanceof Error ? error.message : "Payment could not be verified. Please contact support if you were charged.",
    );
    renderCustomFoodCard();
  }
}

function customFoodCardType() {
  return customFoodCardTypes.find((type) => type.id === customFoodCardState.cardType);
}

function customFoodCardReason() {
  return customFoodCardReasons.find((reason) => reason.id === customFoodCardState.reason);
}

function customFoodCardSelectedIngredients() {
  return customFoodCardState.selectedIngredientIds
    .map((id) => ingredients.find((ingredient) => ingredient.id === id))
    .filter(Boolean);
}

function customFoodCardTypeIsAvailable(typeId) {
  const selectedIngredients = customFoodCardSelectedIngredients();
  if (!customFoodCardTypes.some((type) => type.id === typeId) || !selectedIngredients.length) {
    return false;
  }

  // Dietary choices and preferences can apply to ordinary ingredients even
  // when those ingredients were originally configured only for safety checks.
  if (typeId === "doNotEat" || typeId === "preference") {
    return true;
  }

  return selectedIngredients.every((ingredient) => ingredient.allowedTypes.includes(typeId));
}

function customFoodCardStepOneMarkup() {
  const selectedCount = customFoodCardState.selectedIngredientIds.length;

  return `
    <div class="custom-food-card-step" data-custom-step="1">
      <div class="custom-step-heading">
        <h2>Choose ingredients</h2>
        <p class="custom-step-question">Choose the ingredients you need to show or ask about.</p>
        <p>Choose up to 5 items.</p>
        <p>A shorter card is easier for staff to read. Create another card if you need more items.</p>
      </div>
      <div class="custom-selected-count" aria-live="polite">Selected: <strong>${selectedCount} / 5</strong></div>
      ${customFoodCardState.error ? `<div class="custom-selection-error" role="alert">${escapeHtml(customFoodCardState.error)}</div>` : ""}
      <div class="custom-ingredient-groups">
        ${customFoodCardIngredientCategories.map(customFoodCardIngredientGroupMarkup).join("")}
      </div>
      <div class="custom-step-actions">
        <button class="button primary" type="button" data-custom-next ${selectedCount ? "" : "disabled"}>Continue</button>
      </div>
    </div>
  `;
}

function customFoodCardIngredientsForCategory(categoryId) {
  if (categoryId === "popular") {
    return customFoodCardPopularIngredientIds
      .map((id) => ingredients.find((ingredient) => ingredient.id === id))
      .filter(Boolean);
  }
  return ingredients.filter((ingredient) => ingredient.category === categoryId);
}

function customFoodCardIngredientGroupMarkup(categoryId) {
  const groupIngredients = customFoodCardIngredientsForCategory(categoryId);
  if (!groupIngredients.length) {
    return "";
  }
  const isOpen = customFoodCardState.openCategoryIds.includes(categoryId);
  return `
    <details class="custom-ingredient-group" data-custom-ingredient-category="${categoryId}" ${isOpen ? "open" : ""}>
      <summary>${escapeHtml(customFoodCardCategoryMeta[categoryId])}<span>${groupIngredients.length}</span></summary>
      <div class="custom-ingredient-grid">
        ${groupIngredients
          .map((ingredient) => {
            const isSelected = customFoodCardState.selectedIngredientIds.includes(ingredient.id);
            return `
              <button
                class="custom-ingredient-button${isSelected ? " is-selected" : ""}"
                type="button"
                data-custom-ingredient-id="${ingredient.id}"
                aria-pressed="${isSelected}"
              >
                <span class="custom-ingredient-check" aria-hidden="true">${isSelected ? "✓" : "+"}</span>
                <span><strong>${escapeHtml(ingredient.labelEn)}</strong><small lang="ja">${escapeHtml(ingredient.labelJa)}</small></span>
              </button>
            `;
          })
          .join("")}
      </div>
    </details>
  `;
}

function customFoodCardStepTwoMarkup() {
  const needsReason = customFoodCardState.cardType === "cannotEat";
  const availableTypes = customFoodCardTypes.filter((type) => customFoodCardTypeIsAvailable(type.id));
  const selectedTypeIsAvailable = Boolean(customFoodCardState.cardType) && customFoodCardTypeIsAvailable(customFoodCardState.cardType);
  const canContinue = selectedTypeIsAvailable && (!needsReason || Boolean(customFoodCardState.reason));
  const severeNote = customFoodCardState.reason === "severe"
    ? `<p class="custom-severe-note">For severe allergies, keep each card focused. Create separate cards if needed.</p>`
    : "";

  return `
    <div class="custom-food-card-step" data-custom-step="2">
      <div class="custom-step-heading">
        <h2>Choose card purpose</h2>
        <p class="custom-step-question">Why do you need to mention these items?</p>
      </div>
      ${
        availableTypes.length
          ? ""
          : `<div class="custom-selection-error" role="alert">These items need different card purposes. Go back and adjust your ingredient selection.</div>`
      }
      <div class="custom-choice-list" aria-label="Food card purpose">
        ${customFoodCardTypes
          .map((type) => {
            const isAvailable = customFoodCardTypeIsAvailable(type.id);
            const showReasonPanel = needsReason && type.id === "cannotEat";
            return `
              <div class="custom-choice-item${showReasonPanel ? " has-reason" : ""}">
                <button
                  class="custom-choice-card${customFoodCardState.cardType === type.id ? " is-selected" : ""}"
                  type="button"
                  data-custom-card-type="${type.id}"
                  aria-pressed="${customFoodCardState.cardType === type.id}"
                  ${isAvailable ? "" : "disabled"}
                >
                  <strong>${escapeHtml(type.label)}</strong>
                  <span>${escapeHtml(type.subtext)}</span>
                  ${isAvailable ? "" : `<small>This option doesn’t work with all of your selected items. Try another purpose or change your ingredients.</small>`}
                </button>
                ${
                  showReasonPanel
                    ? `
                      <fieldset class="custom-reason-panel">
                        <legend>Why must you not eat them?</legend>
                        <div class="custom-reason-list">
                          ${customFoodCardReasons
                            .map(
                              (reason) => `
                                <button
                                  class="custom-reason-button${customFoodCardState.reason === reason.id ? " is-selected" : ""}"
                                  type="button"
                                  data-custom-reason="${reason.id}"
                                  aria-pressed="${customFoodCardState.reason === reason.id}"
                                >${escapeHtml(reason.label)}</button>
                              `,
                            )
                            .join("")}
                        </div>
                      </fieldset>
                      ${severeNote}
                    `
                    : ""
                }
              </div>
            `;
          })
          .join("")}
      </div>
      <div class="custom-step-actions custom-step-actions-split">
        <button class="button secondary" type="button" data-custom-back>Back</button>
        <button class="button primary" type="button" data-custom-next ${canContinue ? "" : "disabled"}>Continue</button>
      </div>
    </div>
  `;
}

function customFoodCardLayoutContent(cardType, reason = "") {
  if (cardType === "cannotEat" && reason === "severe") {
    return {
      typeLabel: "SEVERE ALLERGY",
      main: "重度の食物アレルギーがあります。",
      support: "少量の混入や、調理器具・油の共有でも危険です。",
      closing: "お手数ですが、食材と調理方法をご確認ください。\nこれらの食材を含まない料理を提供できますか？\n対応が難しい場合は、提供できないとお伝えください。",
      menuFollowup: true,
      ingredientLabelJa: "アレルギーのあるもの",
      ingredientLabelEn: "Allergens",
      responses: [
        { symbol: "○", ja: "提供できます", en: "CAN SERVE" },
        { symbol: "×", ja: "提供できません", en: "CAN’T SERVE" },
        { symbol: "?", ja: "確認します", en: "CHECK" },
      ],
      whatItSays: "I have a severe food allergy. Even a small amount or shared cooking tools or oil can be dangerous.",
      staffRequest: "Please check the ingredients and preparation method. If you can serve a suitable dish, please point to it on the menu.",
      useWithCare: "Show this card before ordering and wait while staff checks the ingredients and preparation method.",
      importantNote: "This card helps communication but does not guarantee food safety.",
    };
  }

  if (cardType === "cannotEat" && (reason === "allergy" || reason === "intolerance")) {
    const isIntolerance = reason === "intolerance";
    return {
      typeLabel: isIntolerance ? "INTOLERANCE" : "ALLERGY",
      main: isIntolerance
        ? "体質的に食べることができないものがあります。"
        : "食物アレルギーがあります。",
      support: "",
      closing: "お手数ですが、食材と調理方法をご確認ください。\nこれらの食材を含まない料理を提供できますか？",
      menuFollowup: true,
      ingredientLabelJa: "食べられないもの",
      ingredientLabelEn: "Items I cannot eat",
      responses: [
        { symbol: "○", ja: "提供できます", en: "CAN SERVE" },
        { symbol: "×", ja: "提供できません", en: "CAN’T SERVE" },
        { symbol: "?", ja: "確認します", en: "CHECK" },
      ],
      whatItSays: isIntolerance
        ? "I have an intolerance and must not eat the selected items."
        : "I have an allergy and must not eat the selected items.",
      staffRequest: "Please check the ingredients and preparation method. If you can serve a suitable dish, please point to it on the menu.",
      useWithCare: "Show this card before ordering and give staff time to check.",
      importantNote: "This card helps communication but does not guarantee food safety.",
    };
  }

  if (cardType === "cannotEat") {
    return {
      typeLabel: "MUST NOT EAT",
      main: "下記の食材を食べることができません。",
      support: "",
      closing: "お手数ですが、食材と調理方法をご確認ください。\nこれらの食材を含まない料理を提供できますか？",
      menuFollowup: true,
      ingredientLabelJa: "食べられないもの",
      ingredientLabelEn: "Items I cannot eat",
      responses: [
        { symbol: "○", ja: "提供できます", en: "CAN SERVE" },
        { symbol: "×", ja: "提供できません", en: "CAN’T SERVE" },
        { symbol: "?", ja: "確認します", en: "CHECK" },
      ],
      whatItSays: "I must not eat the selected items.",
      staffRequest: "Please check the ingredients and preparation method. If you can serve a suitable dish, please point to it on the menu.",
      useWithCare: "Show this card before ordering and give staff time to check.",
      importantNote: "This card is a communication aid and does not guarantee that every dish can be adjusted.",
    };
  }

  if (cardType === "doNotEat") {
    return {
      typeLabel: "I DO NOT EAT",
      main: "私は下記の食材を食べません。",
      support: "だし、ソース、調味料に含まれるものも避けています。",
      closing: "これらの食材を使っていない料理はありますか？",
      menuFollowup: true,
      ingredientLabelJa: "食べないもの",
      ingredientLabelEn: "Items I do not eat",
      responses: [
        { symbol: "○", ja: "あります", en: "AVAILABLE" },
        { symbol: "×", ja: "ありません", en: "NOT AVAILABLE" },
        { symbol: "?", ja: "確認します", en: "CHECK" },
      ],
      whatItSays: "I do not eat the selected items as part of my diet or personal choices.",
      staffRequest: "Are there any dishes that do not contain these items? If yes, please point to the suitable menu item.",
      useWithCare: "Show this card before ordering and give staff time to check broth, sauces, and seasonings.",
      importantNote: "This card is a communication aid and does not guarantee that every ingredient can be confirmed.",
    };
  }

  if (cardType === "ingredientCheck") {
    return {
      typeLabel: "INGREDIENT CHECK",
      main: "この料理に下記のものは入っていますか？",
      support: "",
      closing: "",
      ingredientLabelJa: "確認したいもの",
      ingredientLabelEn: "Items to check",
      responses: [
        { symbol: "○", ja: "入っています", en: "CONTAINS" },
        { symbol: "×", ja: "入っていません", en: "DOES NOT CONTAIN" },
        { symbol: "?", ja: "確認します", en: "CHECK" },
      ],
      whatItSays: "It asks whether the selected items are included in the dish.",
      staffRequest: "Please check whether the dish contains these items.",
      useWithCare: "Ask before ordering and wait while staff checks the ingredients.",
      importantNote: "Recipes and seasonings can vary. Please confirm with staff each time.",
    };
  }

  if (cardType === "sharedTools") {
    return {
      typeLabel: "SHARED TOOLS OR OIL",
      main: "下記の食材と同じ調理器具や油を使っていますか？",
      support: "",
      closing: "",
      ingredientLabelJa: "確認したいもの",
      ingredientLabelEn: "Items to check",
      responses: [
        { symbol: "○", ja: "共有しています", en: "SHARED" },
        { symbol: "×", ja: "共有していません", en: "NOT SHARED" },
        { symbol: "?", ja: "確認します", en: "CHECK" },
      ],
      whatItSays: "It asks whether the same cooking tools or frying oil are used for the selected items.",
      staffRequest: "Please check whether cooking tools or frying oil are shared.",
      useWithCare: "Show this card before ordering and ask staff to check the preparation method.",
      importantNote: "This does not guarantee zero cross-contact.",
    };
  }

  return {
    typeLabel: "I PREFER NOT TO EAT",
    main: "できれば下記のものを避けたいです。",
    support: "",
    closing: "可能であれば、これらの食材を使っていない料理、\nまたは抜いて提供できる料理はありますか？",
    menuFollowup: true,
    ingredientLabelJa: "避けたいもの",
    ingredientLabelEn: "Items to avoid",
    responses: [
      { symbol: "○", ja: "あります", en: "AVAILABLE" },
      { symbol: "×", ja: "ありません", en: "NOT AVAILABLE" },
      { symbol: "?", ja: "確認します", en: "CHECK" },
    ],
    whatItSays: "It says I would prefer not to eat the selected items if possible.",
    staffRequest: "Are there any dishes that do not use these items, or can be served without them? If yes, please point to the suitable menu item.",
    useWithCare: "Use this for preferences, not for allergies or medical restrictions.",
    importantNote: "The restaurant may not be able to change every dish.",
  };
}

function customFoodCardIngredientTilesMarkup(selectedIngredients) {
  return `
    <div class="custom-card-ingredient-tiles" data-ingredient-count="${selectedIngredients.length}">
      ${selectedIngredients
        .map(
          (ingredient) => `
            <div class="custom-card-ingredient-tile">
              <strong lang="ja">${escapeHtml(ingredient.labelJa)}</strong>
              <small lang="en">${escapeHtml(ingredient.labelEn)}</small>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
}

function customFoodCardResponseSymbolAsset(symbol) {
  return {
    "○": "/assets/food-card/response-can.jpg",
    "×": "/assets/food-card/response-cannot.jpg",
    "?": "/assets/food-card/response-check.jpg",
  }[symbol];
}

function customFoodCardLayoutMarkup(content, selectedIngredients, className = "") {
  const sharedToolsNote = content.typeLabel === "SHARED TOOLS OR OIL"
    ? `<p class="custom-card-cross-contact-note">This does not guarantee zero cross-contact.</p>`
    : "";
  const mainMarkup = content.typeLabel === "MUST NOT EAT"
    ? `下記の食材を<br />食べることができません。`
    : content.typeLabel === "I DO NOT EAT"
      ? `私は下記の食材を<br />食べません。`
    : content.typeLabel === "INGREDIENT CHECK"
      ? `この料理に下記のものは<br />入っていますか？`
      : escapeHtml(content.main);
  const supportMarkup = content.typeLabel === "SEVERE ALLERGY"
    ? `少量の混入や、<br />調理器具・油の共有でも危険です。`
    : escapeHtml(content.support);
  const closingMarkup = content.closing
    .split("\n")
    .map((line) => `<span>${escapeHtml(line)}</span>`)
    .join("");
  return `
    <section class="custom-generated-card${className}" aria-label="Generated Japanese food card">
      <div class="custom-card-paper">
        <section class="custom-card-message-sheet" aria-label="Japanese message for restaurant staff">
          <span class="custom-card-type-label" lang="en">${escapeHtml(content.typeLabel)}</span>
          <div class="custom-card-main-copy" lang="ja">
            <p class="custom-card-main-line">${mainMarkup}</p>
            ${content.support ? `<p class="custom-card-support-line${content.typeLabel === "I DO NOT EAT" ? " is-dietary-note" : ""}">${supportMarkup}</p>` : ""}
          </div>
          <section class="custom-card-ingredient-area" aria-label="Selected ingredients">
            <header>
              <span class="custom-card-capture-heading-bg" aria-hidden="true">
                <svg class="custom-card-capture-heading-svg" viewBox="0 0 600 132" preserveAspectRatio="xMidYMid meet" focusable="false">
                  <path d="M0 0H600V72C492 105 395 124 300 124C205 124 108 105 0 72V0Z" fill="#f8e9ed" />
                  <path d="M22 71C132 103 216 116 300 116C384 116 468 103 578 71" fill="none" stroke="#fffafb" stroke-width="1" stroke-opacity="0.68" vector-effect="non-scaling-stroke" />
                </svg>
              </span>
              <span class="custom-card-ingredient-heading-copy">
                <strong lang="ja">${escapeHtml(content.ingredientLabelJa)}</strong>
                <small lang="en">${escapeHtml(content.ingredientLabelEn)}</small>
              </span>
            </header>
            ${customFoodCardIngredientTilesMarkup(selectedIngredients)}
          </section>
        </section>

        <section class="custom-card-staff-section" aria-label="Staff response options">
          <div class="custom-card-staff-heading">
            <span aria-hidden="true"></span>
            <strong lang="ja">お店の方へ</strong>
            <small lang="en">For staff</small>
            <span aria-hidden="true"></span>
          </div>
          ${content.closing ? `<p class="custom-card-staff-message" lang="ja">${closingMarkup}</p>` : ""}
          <div class="custom-card-point-note">
            <img class="custom-card-point-icon" src="/assets/food-card/yubisashi.png" alt="" aria-hidden="true" />
            <div>
              <strong lang="ja">該当するものを指さしてください</strong>
              <small lang="en">Please point to one.</small>
            </div>
          </div>
          <div class="custom-card-response-grid" lang="ja">
            ${content.responses
              .map(
                (response) => `
                  <div class="custom-card-response-option">
                    <img
                      class="custom-card-response-symbol"
                      src="${customFoodCardResponseSymbolAsset(response.symbol)}"
                      data-symbol="${escapeHtml(response.symbol)}"
                      alt=""
                      aria-hidden="true"
                    />
                    <strong>${escapeHtml(response.ja)}</strong>
                    <small lang="en">${escapeHtml(response.en)}</small>
                  </div>
                `,
              )
              .join("")}
          </div>
          ${
            content.menuFollowup
              ? `<p class="custom-card-menu-followup"><strong lang="ja">○の場合は、該当するメニューを指さしてください。</strong><small lang="en">If yes, please point to the suitable menu item.</small></p>`
              : ""
          }
          <footer class="custom-card-short-disclaimer">
            <p>Communication aid only. Does not guarantee food safety.<br>Staff still need to confirm ingredients and preparation.</p>
            ${sharedToolsNote}
          </footer>
        </section>
        <footer class="custom-card-capture-brand-footer" aria-hidden="true">
          <img src="/assets/brand/bird-logo.png" alt="" />
          <span class="custom-card-capture-brand-credit">Created by japanfirstmove.com</span>
        </footer>
      </div>
    </section>
  `;
}

function customFoodCardSampleCardMarkup() {
  const sampleIngredients = [
    { labelJa: "落花生（ピーナッツ）", labelEn: "Peanuts" },
    { labelJa: "そば", labelEn: "Soba" },
  ];
  return customFoodCardLayoutMarkup(
    customFoodCardLayoutContent("cannotEat", "severe"),
    sampleIngredients,
    " custom-sample-generated-card",
  );
}

function customFoodCardSampleModalMarkup() {
  if (!customFoodCardState.sampleMode) {
    return "";
  }
  return `
    <div class="custom-sample-modal-backdrop">
      <section
        class="custom-sample-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-sample-modal-title"
        aria-describedby="custom-sample-modal-description"
      >
        <header class="custom-sample-modal-header">
          <div>
            <h2 id="custom-sample-modal-title">Sample card</h2>
            <p id="custom-sample-modal-description">This is an example.<br>Your card will use the ingredients you selected.</p>
          </div>
          <button class="button secondary" type="button" data-custom-close-sample aria-label="Close sample card">Close</button>
        </header>
        <div class="custom-sample-modal-content">
          ${customFoodCardSampleCardMarkup()}
        </div>
      </section>
    </div>
  `;
}

function customFoodCardPurchaseReviewLinkMarkup(label, href) {
  return `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
}

function customFoodCardPurchaseReviewAgreementMarkup() {
  return "I have reviewed my selected ingredients, card purpose, request to staff, and purchase conditions.";
}

function customFoodCardPurchaseReviewLegalLinksMarkup() {
  return `
    <p class="custom-purchase-legal-links">
      <span>Legal information:</span>
      ${customFoodCardPurchaseReviewLinkMarkup("Terms", "/terms")}
      <span class="custom-purchase-legal-separator" aria-hidden="true">/</span>
      ${customFoodCardPurchaseReviewLinkMarkup("Disclaimer", "/disclaimer")}
      <span class="custom-purchase-legal-separator" aria-hidden="true">/</span>
      ${customFoodCardPurchaseReviewLinkMarkup("Legal Notice", "/legal-notice")}
      <span class="custom-purchase-legal-separator" aria-hidden="true">/</span>
      ${customFoodCardPurchaseReviewLinkMarkup("Privacy Policy", "/privacy")}
    </p>
  `;
}

function customFoodCardPurchaseReviewIsComplete() {
  return customFoodCardState.safetyAgreed && customFoodCardState.purchaseReviewAgreed;
}

function customFoodCardStepThreeMarkup() {
  const type = customFoodCardType();
  const reason = customFoodCardReason();
  const selectedIngredients = customFoodCardSelectedIngredients();
  const checkoutIsBusy = customFoodCardState.checkoutStatus === "preparing" || customFoodCardState.checkoutStatus === "verifying";
  const canProceedToPayment = customFoodCardPurchaseReviewIsComplete() && !checkoutIsBusy;
  const checkoutButtonText = customFoodCardState.checkoutStatus === "preparing" ? "Preparing payment..." : "Proceed to payment";
  return `
    <div class="custom-food-card-step" data-custom-step="3">
      <div class="custom-step-heading">
        <h2>Review before purchase</h2>
      </div>
      <div class="custom-confirm-summary">
        <div class="custom-confirm-group custom-confirm-group-items">
          <span>Selected items</span>
          <ul class="custom-confirm-items">
            ${selectedIngredients
              .map(
                (ingredient) => `
                  <li>
                    <strong lang="ja">${escapeHtml(ingredient.labelJa)}</strong>
                    <span class="custom-confirm-item-en" lang="en">/ ${escapeHtml(ingredient.labelEn)}</span>
                  </li>
                `,
              )
              .join("")}
          </ul>
        </div>
        <div class="custom-confirm-group custom-confirm-group-purpose"><span>Card purpose</span><strong>${escapeHtml(type?.label ?? "")}</strong></div>
        ${reason ? `<div class="custom-confirm-group custom-confirm-group-reason"><span>Reason</span><strong>${escapeHtml(reason.label)}</strong></div>` : ""}
        <div class="custom-confirm-group custom-confirm-group-request"><span>Request to staff</span><strong>${escapeHtml(customFoodCardLayoutContent(type?.id, reason?.id).staffRequest ?? "")}</strong></div>
      </div>
      <section class="custom-purchase-review" aria-label="Purchase review">
        <header class="custom-purchase-review-header">
          <div>
            <h3>Custom Food Card</h3>
            <p>1 Custom Food Card · One-time purchase</p>
          </div>
        </header>
        <div class="custom-purchase-review-items">
          <div class="custom-purchase-review-item">
            <span>Price</span>
            <p><strong class="custom-purchase-price">USD $7.99 tax included</strong></p>
          </div>
          <div class="custom-purchase-review-item">
            <span>What you get</span>
            <p>Available immediately after payment. Create one Japanese food communication card to show, save, or share.</p>
          </div>
          <div class="custom-purchase-review-item">
            <span>Refunds and cancellations</span>
            <p>Digital product available immediately after purchase. Generally non-refundable, except where required by law or for a clear payment processing error.</p>
          </div>
        </div>
        <p class="custom-purchase-review-reminder">Review your selected ingredients, card purpose, and request to staff before purchase.</p>
      </section>
      <section class="custom-sample-preview" aria-labelledby="custom-sample-preview-title">
        <div>
          <h3 id="custom-sample-preview-title">Want to see the card format?</h3>
          <p>View a sample card.</p>
        </div>
        <button class="button secondary custom-sample-preview-button" type="button" data-custom-open-sample>View sample card</button>
      </section>
      ${customFoodCardPurchaseReviewLegalLinksMarkup()}
      <label class="custom-agreement-box">
        <input type="checkbox" data-custom-safety-agreement ${customFoodCardState.safetyAgreed ? "checked" : ""}>
        <span>I understand that Custom Food Card does not guarantee food safety, allergy safety, ingredient accuracy, allergen-free meals, or restaurant acceptance.</span>
      </label>
      <label class="custom-agreement-box">
        <input type="checkbox" data-custom-purchase-review-agreement ${customFoodCardState.purchaseReviewAgreed ? "checked" : ""}>
        <span>${customFoodCardPurchaseReviewAgreementMarkup()}</span>
      </label>
      <div class="custom-step-actions custom-step-actions-split">
        <button class="button secondary" type="button" data-custom-back>Back</button>
        <button class="button primary" type="button" data-custom-create ${canProceedToPayment ? "" : "disabled"}>${checkoutButtonText}</button>
      </div>
      <p class="custom-terms-copy">One-time payment is charged securely through Stripe.</p>
      ${customFoodCardState.checkoutMessage ? `<p class="custom-checkout-status" role="status" aria-live="polite">${escapeHtml(customFoodCardState.checkoutMessage)}</p>` : ""}
      ${customFoodCardState.checkoutError ? `<div class="custom-selection-error" role="alert">${escapeHtml(customFoodCardState.checkoutError)}</div>` : ""}
    </div>
  `;
}

function customGeneratedCardMarkup(mode = "review") {
  const content = customFoodCardLayoutContent(customFoodCardState.cardType, customFoodCardState.reason);
  return customFoodCardLayoutMarkup(
    content,
    customFoodCardSelectedIngredients(),
    mode === "show" ? " is-show-mode" : "",
  );
}

function customFoodCardSaveTarget(button) {
  const showOverlay = button.closest(".custom-show-overlay");
  if (showOverlay) {
    return showOverlay.querySelector(".custom-generated-card.is-show-mode > .custom-card-paper");
  }

  const readyStep = button.closest(".custom-ready-step");
  return readyStep?.querySelector(".custom-generated-card > .custom-card-paper") || null;
}

function customFoodCardSetSaveStatus(message) {
  customFoodCardState.saveMessage = message;
  document.querySelectorAll("[data-custom-save-status]").forEach((status) => {
    status.textContent = message;
    status.hidden = !message;
  });
}

async function customFoodCardWaitForImage(image) {
  if (!image.complete) {
    await Promise.race([
      new Promise((resolve) => {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
      }),
      new Promise((resolve) => window.setTimeout(resolve, 5000)),
    ]);
  }

  if (!image.naturalWidth) {
    throw new Error("Food Card image asset did not load.");
  }

  if (typeof image.decode === "function") {
    await image.decode().catch(() => {});
  }
}

async function customFoodCardWaitForAssets(card) {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }
  await Promise.all(Array.from(card.querySelectorAll("img")).map(customFoodCardWaitForImage));
}

function customFoodCardCanvasBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("PNG creation failed."));
      }
    }, "image/png");
  });
}

let customFoodCardHtml2CanvasPromise = null;

function customFoodCardLoadHtml2Canvas() {
  if (typeof window.html2canvas === "function") {
    return Promise.resolve();
  }

  if (customFoodCardHtml2CanvasPromise) {
    return customFoodCardHtml2CanvasPromise;
  }

  customFoodCardHtml2CanvasPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "/assets/vendor/html2canvas.min.js";
    script.async = true;
    script.addEventListener("load", () => {
      if (typeof window.html2canvas === "function") {
        resolve();
        return;
      }
      customFoodCardHtml2CanvasPromise = null;
      reject(new Error("html2canvas is unavailable."));
    }, { once: true });
    script.addEventListener("error", () => {
      customFoodCardHtml2CanvasPromise = null;
      reject(new Error("html2canvas could not be loaded."));
    }, { once: true });
    document.head.appendChild(script);
  });

  return customFoodCardHtml2CanvasPromise;
}

function customFoodCardShareIsAvailable(file) {
  if (typeof navigator === "undefined" || typeof navigator.share !== "function" || typeof navigator.canShare !== "function" || typeof File !== "function") {
    return false;
  }

  try {
    const shareFile = file || new File([""], "custom-food-card.png", { type: "image/png" });
    return navigator.canShare({ files: [shareFile] });
  } catch (error) {
    return false;
  }
}

function customFoodCardActionButtons() {
  return Array.from(document.querySelectorAll("[data-custom-save], [data-custom-share]"));
}

async function customFoodCardCreateImageFile(button, filename) {
  const card = customFoodCardSaveTarget(button);
  let captureClassApplied = false;

  try {
    if (!card) {
      throw new Error("html2canvas is unavailable.");
    }

    await customFoodCardLoadHtml2Canvas();
    await customFoodCardWaitForAssets(card);
    card.classList.add("is-capturing-card");
    captureClassApplied = true;
    await new Promise((resolve) => window.requestAnimationFrame(() => window.requestAnimationFrame(resolve)));
    const canvas = await window.html2canvas(card, {
      backgroundColor: "#f8f7f8",
      scale: 2,
      useCORS: true,
      logging: false,
      imageTimeout: 5000,
      width: card.scrollWidth,
      height: card.scrollHeight,
      windowWidth: Math.max(document.documentElement.clientWidth, card.scrollWidth),
      windowHeight: Math.max(document.documentElement.clientHeight, card.scrollHeight),
    });
    const blob = await customFoodCardCanvasBlob(canvas);
    const file = typeof File === "function"
      ? new File([blob], filename, { type: "image/png" })
      : null;

    return { blob, file };
  } finally {
    if (captureClassApplied) {
      card.classList.remove("is-capturing-card");
    }
  }
}

async function customFoodCardCreateImage(button) {
  const actionButtons = customFoodCardActionButtons();

  actionButtons.forEach((actionButton) => {
    actionButton.disabled = true;
    actionButton.setAttribute("aria-busy", "true");
  });
  const originalLabel = button.textContent;
  button.textContent = "Creating image...";
  customFoodCardSetSaveStatus("Creating image...");

  try {
    const filename = "japan-first-move-food-card.png";
    const { blob, file } = await customFoodCardCreateImageFile(button, filename);

    if (customFoodCardState.imagePreviewUrl) {
      URL.revokeObjectURL(customFoodCardState.imagePreviewUrl);
    }
    customFoodCardState.imagePreviewUrl = URL.createObjectURL(blob);
    customFoodCardState.imagePreviewFile = file;
    customFoodCardState.saveMessage = "Image ready. Press and hold the image, then choose “Save to Photos.”";
    customFoodCardTrackSave();
    renderCustomFoodCard();
  } catch (error) {
    console.error("Could not create Food Card image.", error);
    customFoodCardSetSaveStatus("Could not create image. Please try again.");
    button.textContent = originalLabel;
  } finally {
    actionButtons.forEach((actionButton) => {
      actionButton.disabled = false;
      actionButton.removeAttribute("aria-busy");
    });
  }
}

async function customFoodCardShareImage(button) {
  const unsupportedMessage = "Sharing is not supported on this browser. Please use Save as image.";
  if (!customFoodCardShareIsAvailable()) {
    customFoodCardSetSaveStatus(unsupportedMessage);
    return;
  }

  const actionButtons = customFoodCardActionButtons();
  actionButtons.forEach((actionButton) => {
    actionButton.disabled = true;
    actionButton.setAttribute("aria-busy", "true");
  });
  const originalLabel = button.textContent;
  button.textContent = "Creating image...";
  customFoodCardSetSaveStatus("Creating image...");

  try {
    const { file } = await customFoodCardCreateImageFile(button, "custom-food-card.png");
    if (!file || !customFoodCardShareIsAvailable(file)) {
      customFoodCardSetSaveStatus(unsupportedMessage);
      button.textContent = originalLabel;
      return;
    }

    await navigator.share({ files: [file] });
    customFoodCardTrackShare();
    customFoodCardSetSaveStatus("");
  } catch (error) {
    if (error?.name !== "AbortError") {
      console.error("Could not share Food Card image.", error);
      customFoodCardSetSaveStatus("Could not create image. Please try again.");
    } else {
      customFoodCardSetSaveStatus("");
    }
  } finally {
    button.textContent = originalLabel;
    actionButtons.forEach((actionButton) => {
      actionButton.disabled = false;
      actionButton.removeAttribute("aria-busy");
    });
  }
}

function customFoodCardImagePreviewMarkup() {
  if (!customFoodCardState.imagePreviewUrl) {
    return "";
  }

  const previewUrl = escapeHtml(customFoodCardState.imagePreviewUrl);
  return `
    <div class="custom-image-preview-backdrop">
      <section class="custom-image-preview-modal" role="dialog" aria-modal="true" aria-labelledby="custom-image-preview-title">
        <header class="custom-image-preview-header">
          <div>
            <h2 id="custom-image-preview-title">Image ready</h2>
            <p>Press and hold the image, then choose “Save to Photos.”</p>
          </div>
          <button class="button secondary" type="button" data-custom-close-image-preview>Close</button>
        </header>
        <div class="custom-image-preview-frame">
          <img src="${previewUrl}" alt="Generated Japan First Move Food Card" draggable="false" />
        </div>
        <div class="custom-image-preview-actions">
          <a class="button secondary custom-image-preview-download" href="${previewUrl}" download="japan-first-move-food-card.png">Download PNG</a>
        </div>
      </section>
    </div>
  `;
}

function customFoodCardStepFourMarkup() {
  const shareButtonMarkup = customFoodCardShareIsAvailable()
    ? '<button class="button secondary" type="button" data-custom-share>Share card</button>'
    : "";

  return `
    <div class="custom-food-card-step custom-ready-step" data-custom-step="4">
      <div class="custom-step-heading">
        <h2>Your card is ready</h2>
        <p>Show this card to restaurant staff or save it as an image.</p>
      </div>
      ${customGeneratedCardMarkup()}
      <div class="custom-ready-actions">
        <button class="button primary" type="button" data-custom-save>Save as image</button>
        ${shareButtonMarkup}
        <button class="button secondary" type="button" data-custom-restart>Create another card</button>
      </div>
      <p class="custom-save-status" data-custom-save-status role="status" aria-live="polite" ${customFoodCardState.saveMessage ? "" : "hidden"}>${escapeHtml(customFoodCardState.saveMessage)}</p>
    </div>
  `;
}

function customFoodCardStepMarkup() {
  if (customFoodCardState.step === 2) {
    return customFoodCardStepTwoMarkup();
  }
  if (customFoodCardState.step === 3) {
    return customFoodCardStepThreeMarkup();
  }
  if (customFoodCardState.step === 4) {
    return customFoodCardStepFourMarkup();
  }
  return customFoodCardStepOneMarkup();
}

function customFoodCardShowModeMarkup() {
  if (!customFoodCardState.showMode) {
    return "";
  }
  return `
    <div class="custom-show-overlay" role="dialog" aria-modal="true" aria-label="Show food card to staff" ${customFoodCardState.imagePreviewUrl ? 'aria-hidden="true" inert' : ""}>
      <div class="custom-show-controls">
        <button class="button secondary" type="button" data-custom-close-show>Close</button>
        <button class="button secondary" type="button" data-custom-save>Save as image</button>
      </div>
      ${customGeneratedCardMarkup("show")}
      <p class="custom-save-status" data-custom-save-status role="status" aria-live="polite" ${customFoodCardState.saveMessage ? "" : "hidden"}>${escapeHtml(customFoodCardState.saveMessage)}</p>
    </div>
  `;
}

function renderCustomFoodCard() {
  document.title = "Custom Japanese Food Allergy Card | Japan First Move";
  customFoodCardSaveDraft();
  const imagePreviewMode = Boolean(customFoodCardState.imagePreviewUrl);
  document.body.classList.toggle("is-custom-show-mode", customFoodCardState.showMode);
  document.body.classList.toggle("is-custom-sample-mode", customFoodCardState.sampleMode);
  document.body.classList.toggle("is-custom-image-preview-mode", imagePreviewMode);
  document.documentElement.classList.toggle("is-custom-image-preview-mode", imagePreviewMode);
  app.innerHTML = `
    <div class="page-shell food-card-page custom-food-card-page custom-food-card-mvp-page layout-container" ${customFoodCardState.showMode || customFoodCardState.sampleMode || customFoodCardState.imagePreviewUrl ? 'aria-hidden="true" inert' : ""}>
      <header class="guide-page-header content-container">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span>
          <a href="/food">Food</a><span>/</span>
          <a href="/food-cards">Food cards</a><span>/</span>
          <span>Custom Food Card</span>
        </nav>
        <h1>Create a Japanese Food Card</h1>
        <p class="lead">Choose specific ingredients and show restaurant staff a clear Japanese card they can respond to.</p>
        <p class="custom-price-note">${customFoodCardPriceText}</p>
      </header>
      ${customFoodCardState.step === 1 ? `
        <section class="custom-food-card-intro content-container" aria-labelledby="custom-food-card-intro-title">
          <div class="custom-food-card-intro-copy">
            <span class="custom-food-card-intro-kicker">Before you start</span>
            <h2 id="custom-food-card-intro-title">See exactly what restaurant staff will read</h2>
            <p>Preview the Japanese card format first, then choose the ingredients and message that fit your situation.</p>
            <ul class="custom-food-card-intro-benefits">
              <li>Japan-specific ingredients, including dashi and seasonings</li>
              <li>No app or account needed</li>
              <li>Clear replies staff can point to</li>
            </ul>
            <div class="custom-food-card-intro-actions">
              <button class="button secondary" type="button" data-custom-open-sample>View sample card</button>
              <a class="button primary custom-food-card-start-link" href="#custom-food-card-builder">Choose ingredients</a>
            </div>
          </div>
          <figure class="custom-food-card-intro-visual">
            <img
              src="/assets/guides/food-allergy-card-japan.png"
              alt="Restaurant staff checking ingredients around a smartphone displaying a Japanese food card."
              width="1200"
              height="405"
              decoding="async"
            />
          </figure>
        </section>
      ` : ""}
      <section class="custom-food-card-workspace card-container" id="custom-food-card-builder" aria-label="Custom Food Card builder">
        <div class="custom-step-progress" aria-label="Step ${customFoodCardState.step} of 4">
          <span>Step ${customFoodCardState.step} of 4</span>
          <div aria-hidden="true"><i style="width: ${customFoodCardState.step * 25}%"></i></div>
        </div>
        ${customFoodCardStepMarkup()}
      </section>
    </div>
    ${customFoodCardSampleModalMarkup()}
    ${customFoodCardShowModeMarkup()}
    ${customFoodCardImagePreviewMarkup()}
  `;
  wireCustomFoodCardEvents();
  customFoodCardTrackStep();
  if (customFoodCardState.sampleMode) {
    document.querySelector("[data-custom-close-sample]")?.focus();
  } else if (customFoodCardState.imagePreviewUrl) {
    document.querySelector("[data-custom-close-image-preview]")?.focus();
  }
}

function wireCustomFoodCardEvents() {
  document.querySelectorAll("[data-custom-card-type]").forEach((button) => {
    button.addEventListener("click", () => {
      const cardType = button.dataset.customCardType;
      if (!customFoodCardTypeIsAvailable(cardType)) {
        return;
      }
      if (customFoodCardState.cardType !== cardType) {
        customFoodCardState.cardType = cardType;
        customFoodCardState.reason = "";
        customFoodCardState.safetyAgreed = false;
        customFoodCardState.purchaseReviewAgreed = false;
      }
      customFoodCardState.error = "";
      customFoodCardSetCheckoutFeedback("");
      renderCustomFoodCard();
    });
  });

  document.querySelectorAll("[data-custom-reason]").forEach((button) => {
    button.addEventListener("click", () => {
      customFoodCardState.reason = button.dataset.customReason;
      customFoodCardSetCheckoutFeedback("");
      renderCustomFoodCard();
    });
  });

  document.querySelectorAll("[data-custom-ingredient-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const ingredientId = button.dataset.customIngredientId;
      const isSelected = customFoodCardState.selectedIngredientIds.includes(ingredientId);
      const isFirstSelection = !customFoodCardStartHandled
        && !isSelected
        && customFoodCardState.selectedIngredientIds.length === 0;
      if (isFirstSelection) {
        customFoodCardStartHandled = true;
        customFoodCardTrackStart();
      }
      if (isSelected) {
        customFoodCardState.selectedIngredientIds = customFoodCardState.selectedIngredientIds.filter((id) => id !== ingredientId);
        customFoodCardState.error = "";
      } else if (customFoodCardState.selectedIngredientIds.length >= 5) {
        customFoodCardState.error = "You can choose up to 5 items per card. Please create another card for additional items.";
      } else {
        customFoodCardState.selectedIngredientIds = [...customFoodCardState.selectedIngredientIds, ingredientId];
        customFoodCardState.error = "";
      }
      customFoodCardState.safetyAgreed = false;
      customFoodCardState.purchaseReviewAgreed = false;
      customFoodCardSetCheckoutFeedback("");
      if (customFoodCardState.cardType && !customFoodCardTypeIsAvailable(customFoodCardState.cardType)) {
        customFoodCardState.cardType = "";
        customFoodCardState.reason = "";
      }
      renderCustomFoodCard();
    });
  });

  document.querySelectorAll("[data-custom-ingredient-category]").forEach((details) => {
    details.addEventListener("toggle", () => {
      const categoryId = details.dataset.customIngredientCategory;
      const openCategories = new Set(customFoodCardState.openCategoryIds);
      if (details.open) {
        openCategories.add(categoryId);
      } else {
        openCategories.delete(categoryId);
      }
      customFoodCardState.openCategoryIds = [...openCategories];
      customFoodCardSaveDraft();
    });
  });

  document.querySelector("[data-custom-next]")?.addEventListener("click", () => {
    if (customFoodCardState.step === 1 && customFoodCardState.selectedIngredientIds.length) {
      customFoodCardState.step = 2;
    } else if (customFoodCardState.step === 2) {
      const needsReason = customFoodCardState.cardType === "cannotEat";
      if (!customFoodCardState.cardType || (needsReason && !customFoodCardState.reason)) {
        return;
      }
      customFoodCardState.step = 3;
    }
    customFoodCardState.error = "";
    customFoodCardState.saveMessage = "";
    customFoodCardSetCheckoutFeedback("");
    renderCustomFoodCard();
    window.scrollTo(0, 0);
  });

  document.querySelector("[data-custom-back]")?.addEventListener("click", () => {
    customFoodCardState.step = Math.max(1, customFoodCardState.step - 1);
    customFoodCardState.error = "";
    customFoodCardState.saveMessage = "";
    customFoodCardSetCheckoutFeedback("");
    renderCustomFoodCard();
    window.scrollTo(0, 0);
  });

  document.querySelector("[data-custom-safety-agreement]")?.addEventListener("change", (event) => {
    customFoodCardState.safetyAgreed = event.currentTarget.checked;
    renderCustomFoodCard();
  });

  document.querySelector("[data-custom-purchase-review-agreement]")?.addEventListener("change", (event) => {
    customFoodCardState.purchaseReviewAgreed = event.currentTarget.checked;
    renderCustomFoodCard();
  });

  document.querySelector("[data-custom-open-sample]")?.addEventListener("click", () => {
    customFoodCardState.sampleMode = true;
    renderCustomFoodCard();
  });

  document.querySelector("[data-custom-close-sample]")?.addEventListener("click", () => {
    customFoodCardState.sampleMode = false;
    renderCustomFoodCard();
  });

  document.querySelector("[data-custom-create]")?.addEventListener("click", () => {
    if (!customFoodCardPurchaseReviewIsComplete()) {
      return;
    }
    customFoodCardBeginCheckout();
  });

  document.querySelector("[data-custom-show]")?.addEventListener("click", () => {
    customFoodCardState.sampleMode = false;
    customFoodCardState.showMode = true;
    customFoodCardState.saveMessage = "";
    renderCustomFoodCard();
  });

  document.querySelector("[data-custom-close-show]")?.addEventListener("click", () => {
    customFoodCardState.showMode = false;
    customFoodCardState.saveMessage = "";
    renderCustomFoodCard();
  });

  document.querySelectorAll("[data-custom-save]").forEach((button) => {
    button.addEventListener("click", () => customFoodCardCreateImage(button));
  });

  document.querySelectorAll("[data-custom-share]").forEach((button) => {
    button.addEventListener("click", () => customFoodCardShareImage(button));
  });

  document.querySelector("[data-custom-close-image-preview]")?.addEventListener("click", () => {
    if (customFoodCardState.imagePreviewUrl) {
      URL.revokeObjectURL(customFoodCardState.imagePreviewUrl);
    }
    customFoodCardState.imagePreviewUrl = "";
    customFoodCardState.imagePreviewFile = null;
    customFoodCardState.saveMessage = "";
    renderCustomFoodCard();
  });

  document.querySelector("[data-custom-restart]")?.addEventListener("click", () => {
    customFoodCardClearDraft();
    customFoodCardClearCheckoutDraft();
    customFoodCardStartHandled = false;
    customFoodCardEntryPoint = "create_another_card";
    resetCustomFoodCardState();
    renderCustomFoodCard();
    window.scrollTo(0, 0);
  });
}

function foodDisclaimer() {
  return `
    <section class="disclaimer-box" aria-label="Important safety note">
      <h2>Important note</h2>
      <p>${escapeHtml(foodCardDisclaimer.english)}</p>
      <p class="jp">${escapeHtml(foodCardDisclaimer.japanese)}</p>
    </section>
  `;
}

function foodGuideCta(guide) {
  if (guide.category !== "food") {
    return "";
  }

  const body =
    foodCtaByGuide[guide.slug] ??
    "If you have allergies or dietary restrictions, use a simple Japanese card before ordering.";

  return `
    <section class="article-section food-guide-cta card-container" aria-labelledby="food-guide-cta-title-${guide.slug}">
      <h2 id="food-guide-cta-title-${guide.slug}">Need to explain food needs?</h2>
      <p>${escapeHtml(body)}</p>
      ${foodCardCtaPanel({ context: "guide" })}
    </section>
  `;
}

function relatedGuidesSection(guide) {
  const relatedGuides = guides
    .filter((item) => item.category === guide.category && item.slug !== guide.slug)
    .slice(0, 3);
  const category = categoryName(guide.category);
  const relatedList = relatedGuides.length
    ? `<div class="related-guide-grid">
        ${relatedGuides.map((item) => relatedGuideCard(item, guide)).join("")}
      </div>`
    : `<p class="related-empty">There are no other ${escapeHtml(category)} guides yet. Start again from the category page.</p>`;

  return `
    <section class="article-section related-guides-section content-container" aria-labelledby="related-guides-title">
      <h2 id="related-guides-title">Related guides</h2>
      <p>Stay in the same situation area, or go back to the category page and choose the closest moment.</p>
      ${relatedList}
      <div class="section-actions">
        <a class="button secondary" href="${categoryHref(guide.category)}" ${trackAttr(`guide_related_back_${guide.slug}`)}>Back to ${escapeHtml(category)}</a>
      </div>
    </section>
  `;
}

function relatedGuideCard(guide, currentGuide) {
  return `
    <a class="related-guide-card category-${guide.category}" href="/guides/${guide.slug}" ${trackAttr(`guide_related_${currentGuide.slug}_${guide.slug}`)}>
      <h3>${escapeHtml(guide.title.replace(" in Japan", ""))}</h3>
    </a>
  `;
}

function colorfulFirstWord() {
  return `<span class="colorful-first" aria-label="First"><span>F</span><span>i</span><span>r</span><span>s</span><span>t</span></span>`;
}

function guideSectionHeading(title, iconSrc = "") {
  const icon = iconSrc ? `<img src="${iconSrc}" alt="" loading="lazy" decoding="async">` : "";
  return `<h2 class="guide-section-title${iconSrc ? " has-icon" : ""}">${icon}${title}</h2>`;
}

function renderGuide(slug) {
  const guide = guideMap[slug];
  if (!guide) {
    renderNotFound();
    return;
  }

  document.title = `${guide.title} | Japan First Move`;
  const introIcon = guideIntroIconMarkup(guide);
  const hasDontSection = Array.isArray(guide.dont) && guide.dont.length > 0;
  const hasSayShowSection = Array.isArray(guide.sayShow) && guide.sayShow.length > 0;
  const convenienceStoreLabel = convenienceStoreGuideLabelMarkup(guide);
  const convenienceStoreClass = convenienceStoreLabel ? " is-convenience-store-guide" : "";
  app.innerHTML = `
    <div class="page-shell guide-page layout-container category-${guide.category} guide-${guide.slug}${convenienceStoreClass}">
      <header class="guide-page-header content-container">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span>
          <a href="${categoryHref(guide.category)}">${escapeHtml(categoryName(guide.category))}</a>
        </nav>
        ${convenienceStoreLabel}
        <h1>${escapeHtml(guide.title)}</h1>
        <div class="guide-intro-card">
          ${introIcon}
          <div>${guide.intro.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div>
        </div>
      </header>
      <div class="guide-layout">
        <article class="article-card">
          <section class="article-section first-move-box content-container" id="first-move">
            ${guideSectionHeading(`${colorfulFirstWord()} Move`)}
            <p>${escapeHtml(guide.firstMove)}</p>
          </section>
          <section class="article-section steps-section content-container" id="steps">
            ${guideSectionHeading("Quick steps")}
            <ol>${guide.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
            ${guide.tip ? `<div class="guide-tip"><strong>Tip</strong><p>${escapeHtml(guide.tip)}</p></div>` : ""}
          </section>
          ${
            hasDontSection
              ? `<section class="article-section dont-section content-container" id="dont">
                  ${guideSectionHeading("Don’t Do This")}
                  <div class="dont-list">${guide.dont
                    .map(
                      (item) =>
                        `<div class="dont-item"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p></div>`,
                    )
                    .join("")}</div>
                </section>`
              : ""
          }
          ${
            hasSayShowSection
              ? `<section class="article-section communication-section say-show-section content-container" id="say-show">
                  <div class="communication-heading">
                    <img class="communication-heading-icon" src="/assets/section-icons/icon-say-or-show-this.png" alt="" loading="lazy" decoding="async">
                    <div class="communication-heading-copy">
                      ${guideSectionHeading("Say or show this")}
                      <p class="section-intro">Use these phrases to speak or point when you need help.</p>
                    </div>
                  </div>
                  <div class="phrase-grid">
                    ${guide.sayShow.map(phraseCard).join("")}
                  </div>
                </section>`
              : ""
          }
          <section class="article-section communication-section staff-section content-container" id="staff">
            <div class="communication-heading">
              <img class="communication-heading-icon" src="/assets/section-icons/icon-if-you-see-or-hear-this.png" alt="" loading="lazy" decoding="async">
              <div class="communication-heading-copy">
                ${guideSectionHeading("If You See or Hear This")}
              </div>
            </div>
            <div class="staff-grid">
              ${guide.staff.map(staffCard).join("")}
            </div>
          </section>
          <section class="article-section content-container" id="stuck">
            ${guideSectionHeading("If You’re Stuck")}
            <p>${escapeHtml(guide.stuck)}</p>
          </section>
          <section class="article-section content-container" id="culture">
            ${guideSectionHeading("Tiny Culture Note")}
            <p>${escapeHtml(guide.note)}</p>
          </section>
          ${
            guide.safetyNote
              ? `<section class="article-section guide-safety-note content-container" aria-label="Safety note">
                  ${guideSectionHeading("Safety note")}
                  <p>${escapeHtml(guide.safetyNote)}</p>
                </section>`
              : ""
          }
          ${foodGuideCta(guide)}
          ${relatedGuidesSection(guide)}
        </article>

        <aside class="side-panel" aria-label="Guide summary">
          <div class="move-card">
            <span>First move</span>
            <strong>${escapeHtml(guide.firstMove)}</strong>
          </div>
          <nav class="toc" aria-label="Guide sections">
            <button type="button" data-scroll-to="first-move">First Move</button>
            <button type="button" data-scroll-to="steps">Quick steps</button>
            ${hasDontSection ? '<button type="button" data-scroll-to="dont">Don’t Do This</button>' : ""}
            ${hasSayShowSection ? '<button type="button" data-scroll-to="say-show">Say or Show This</button>' : ""}
            <button type="button" data-scroll-to="staff">If You See or Hear This</button>
            <button type="button" data-scroll-to="stuck">If You’re Stuck</button>
          </nav>
        </aside>
      </div>
    </div>
  `;
}

function phraseCard(phrase) {
  const helperMarkup = phrase.helper
    ? `<p class="phrase-helper">${escapeHtml(phrase.helper)}</p>`
    : "";
  const exampleMarkup = phrase.exampleRomaji && phrase.exampleJapanese
    ? `<div class="phrase-example">
        <span class="phrase-example-label">Example</span>
        <span class="romaji">${escapeHtml(phrase.exampleRomaji)}</span>
        <span class="jp">${escapeHtml(phrase.exampleJapanese)}</span>
      </div>`
    : "";
  return `
    <div class="phrase">
      <span class="meaning">${escapeHtml(phrase.use)}</span>
      <span class="romaji">${escapeHtml(phrase.romaji)}</span>
      <span class="jp">${escapeHtml(phrase.japanese)}</span>
      <span class="translation">${escapeHtml(phrase.english)}</span>
      ${helperMarkup}
      ${exampleMarkup}
    </div>
  `;
}

function staffCard(item) {
  return `
    <div class="staff-phrase">
      <span class="romaji">${escapeHtml(item.romaji)}</span>
      <span class="jp">${escapeHtml(item.japanese)}</span>
      <span class="meaning translation">It means: ${escapeHtml(item.means)}</span>
      <span class="your-move-label">Your move</span>
      <span>${escapeHtml(item.move)}</span>
    </div>
  `;
}

const supportEmail = "support@japanfirstmove.com";

function supportEmailLinkMarkup() {
  return `<a class="legal-contact-link" href="mailto:${supportEmail}">${supportEmail}</a>`;
}

const disclaimerEnglishIntro = [
  "Japan First Move provides general travel guidance, simple phrases, sample cards, Custom Food Card, and related digital content as communication aids for travelers visiting Japan.",
  "The information and tools provided on this site are for general informational and communication support purposes only. They are not a substitute for professional advice, official information, local staff instructions, medical advice, food safety advice, allergy safety advice, legal advice, emergency support, or your own judgment.",
  "By using Japan First Move, you understand that local rules, facility policies, services, prices, opening hours, staff responses, ingredients, preparation methods, and available options may vary by location, time, season, facility, restaurant, and situation.",
];

const disclaimerEnglishSections = [
  {
    heading: "1. General travel guidance only",
    paragraphs: [
      "Japan First Move is intended to help with common travel moments, such as ordering food, using transportation, visiting facilities, asking for help, or understanding basic signs and phrases.",
      "We try to make the information practical, simple, and useful. However, Japan First Move does not guarantee that any guide, phrase, translation, example, route, instruction, suggestion, sample card, Custom Food Card, or related digital content will be accurate, complete, current, error-free, or suitable for every situation.",
      "Always check the signs, notices, menus, posted rules, official websites, facility information, and staff instructions at the place you are visiting.",
      "If the information on this site differs from official information or instructions given by staff, the official information or staff instructions should be followed.",
    ],
  },
  {
    heading: "2. Local differences and facility policies",
    paragraphs: [
      "Rules and systems in Japan can differ depending on the city, facility, restaurant, transport operator, store, event, or time of day.",
      "For example, payment methods, ticket machines, seating rules, bus boarding systems, onsen or sento rules, photography rules, food ingredients, and staff support may not be the same everywhere.",
      "Japan First Move may describe common patterns, but those patterns may not apply to every place.",
      "Restaurants, shops, facilities, transport operators, and staff may refuse a request, provide different information, or be unable to support a situation depending on their policies, operations, staff, ingredients, equipment, or circumstances.",
      "You are responsible for checking the actual situation before acting.",
    ],
  },
  {
    heading: "3. Food, allergies, and dietary needs",
    paragraphs: [
      "Food-related guides, phrases, sample cards, translations, and Custom Food Card are communication aids only. They are designed to help you explain food allergies, dietary restrictions, religious dietary needs, food preferences, or ingredients you want to avoid.",
      "They do not provide medical advice, food safety advice, allergy safety advice, religious advice, or professional advice of any kind.",
      "They do not guarantee food safety, allergy safety, allergen-free meals, ingredient accuracy, religious dietary compliance, vegetarian or vegan suitability, or that a restaurant can or will accommodate your request.",
      "They do not guarantee that a meal, drink, ingredient, dish, kitchen, cooking tool, oil, seasoning, soup stock, sauce, topping, or preparation area is free from allergens, restricted ingredients, animal products, alcohol, pork, seafood, gluten, dairy, eggs, nuts, or cross-contact.",
      "Even if you show a card to restaurant staff, ingredients, preparation methods, cross-contact, seasonings, sauces, shared cooking equipment, and staff understanding may vary by restaurant, branch, supplier, season, staff member, menu change, or kitchen condition.",
      "Restaurants, shops, and facilities may use shared cooking tools, shared oil, shared preparation surfaces, shared storage areas, or shared equipment. Staff may not always be able to confirm every ingredient or every risk of cross-contact.",
      "If you have a severe allergy, medical dietary need, religious dietary requirement, or any condition where eating the wrong ingredient could cause serious harm, you should make your own judgment and confirm carefully with staff, an appropriate professional, or the restaurant directly before ordering or eating.",
      "If staff cannot confirm the details, or if the restaurant or facility cannot safely support your needs, do not order or eat the item.",
      "Japan First Move cannot decide whether a food, drink, restaurant, facility, or place is safe for you. You are responsible for your own food choices and safety decisions.",
    ],
  },
  {
    heading: "4. Medical, health, and emergency situations",
    paragraphs: [
      "Japan First Move does not provide medical advice, diagnosis, treatment, emergency instructions, or professional health guidance.",
      "Guides about feeling sick, asking for medicine, or getting help are general travel-support guides only.",
      "If you feel seriously unwell, have severe pain, breathing trouble, an allergic reaction, injury, high fever, confusion, faintness, symptoms that feel urgent, or any condition that may require immediate care, seek help right away.",
      "Depending on the situation, ask nearby staff, your hotel, travel insurance support, a medical professional, emergency services, the police, or your embassy or consulate.",
      "Do not rely on Japan First Move as your only source of help in a medical, emergency, or safety situation.",
    ],
  },
  {
    heading: "5. Legal, safety, and official matters",
    paragraphs: [
      "Japan First Move does not provide legal advice, immigration advice, police advice, insurance advice, official government guidance, or professional advice of any kind.",
      "If you lose a passport, wallet, phone, credit card, residence document, travel document, or other important item, you may need to contact local staff, your hotel, the police, your embassy or consulate, your bank, your card company, your mobile carrier, or your travel insurance provider.",
      "Japan First Move may suggest general first steps, but it cannot tell you what official procedure applies to your specific situation.",
      "For important, urgent, legal, safety-related, immigration-related, police-related, insurance-related, or official matters, confirm the details with the appropriate authority, professional, service provider, or official source.",
    ],
  },
  {
    heading: "6. Translations and phrases",
    paragraphs: [
      "Japan First Move includes Japanese phrases, romaji, English meanings, translations, sample cards, card text, and example sentences to help with communication.",
      "These translations and phrases are intended to be practical and easy to understand, but they may not cover every nuance, dialect, situation, level of politeness, staff response, or individual need.",
      "Japan First Move does not guarantee that any phrase, translation, card text, explanation, or example is accurate, complete, current, error-free, understood by staff, accepted by restaurants or facilities, or suitable for every situation.",
      "Showing a phrase, translation, sample card, or Custom Food Card does not guarantee that staff, restaurants, shops, facilities, or any third party will read, understand, accept, follow, or respond to it.",
      "You are responsible for checking whether the phrase, translation, card text, or explanation matches your own needs before using it.",
      "If something is important, sensitive, medical, legal, financial, food-related, allergy-related, or safety-related, confirm the details with an appropriate person, professional, or official source.",
    ],
  },
  {
    heading: "7. Paid tools and digital content",
    paragraphs: [
      "Some Japan First Move tools, including Custom Food Card, may be paid digital tools.",
      "Custom Food Card is a browser-based digital communication aid. It helps users create a simple Japanese food communication card for food restrictions, allergies, dietary needs, or preferences.",
      "Paid tools and digital content are provided as communication and travel-support aids. Purchasing, creating, displaying, saving, sharing, or using a paid tool does not guarantee a specific result, staff response, restaurant accommodation, food safety, allergy safety, medical outcome, refund from a third party, or successful resolution of a travel problem.",
      "Japan First Move does not guarantee that Custom Food Card, sample cards, phrases, translations, or related digital content will be accepted by restaurants, understood by staff, or suitable for your specific situation.",
      "Payment processing may be handled by a third-party payment provider. Japan First Move is not responsible for errors, delays, or issues caused by third-party payment systems, internet connection problems, device settings, browser behavior, operating systems, storage settings, screenshot settings, or user input errors.",
    ],
  },
  {
    heading: "8. External services and third parties",
    paragraphs: [
      "Japan First Move may link to, mention, or use third-party services, websites, payment providers, analytics tools, external resources, restaurants, shops, transport operators, hotels, pharmacies, medical services, police, embassies, insurance providers, or other third parties.",
      "Japan First Move does not control these third parties and is not responsible for their content, accuracy, availability, privacy practices, terms, policies, actions, services, prices, decisions, or responses.",
      "Your use of third-party services, websites, payment providers, analytics tools, or external resources may be subject to the terms, privacy policies, and rules of those third-party providers.",
    ],
  },
  {
    heading: "9. Availability and updates",
    paragraphs: [
      "Japan First Move may be updated, changed, removed, interrupted, or unavailable at any time.",
      "Information may become outdated, incomplete, unavailable, or inaccurate. We may update content to improve clarity, accuracy, safety, or usability, but we are not obligated to update every page immediately.",
      "Japan First Move does not guarantee that the site, guides, phrases, sample cards, Custom Food Card, or related digital content will always be available, uninterrupted, error-free, secure, or current.",
      "You should not rely on Japan First Move as your only source of current information.",
    ],
  },
  {
    heading: "10. Your responsibility and limitation of liability",
    paragraphs: [
      "You are responsible for how you use Japan First Move.",
      "You are responsible for checking the actual situation, following local rules, asking staff when needed, using your own judgment, and seeking appropriate help when a situation is serious, urgent, unclear, or beyond general travel guidance.",
      "By using this site, you understand that Japan First Move is a support tool, not a guarantee of safety, accuracy, access, service, food safety, allergy safety, restaurant acceptance, staff response, or outcome.",
      "To the fullest extent permitted by applicable law, Japan First Move is not liable for any trouble, damage, loss, injury, illness, allergic reaction, food-related issue, travel problem, misunderstanding, missed opportunity, payment issue, device issue, browser issue, internet connection issue, or other issue arising from or related to the use of this site, guides, phrases, sample cards, Custom Food Card, or related digital content.",
      "This section does not exclude or limit any liability that cannot be excluded or limited under applicable law, including liability arising from intentional misconduct or gross negligence.",
      "Please also review our Terms of Use, Privacy Policy, and Legal Notice before using or purchasing Custom Food Card.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "If you have questions about this Disclaimer, contact:",
      supportEmail,
    ],
  },
];

const disclaimerJapaneseIntro = [
  "Japan First Moveは、日本を訪れる旅行者向けに、一般的な旅行ガイド、簡単なフレーズ、サンプルカード、Custom Food Card、その他関連するデジタルコンテンツを、コミュニケーション補助ツールとして提供しています。",
  "本サイトで提供する情報およびツールは、一般的な情報提供およびコミュニケーション補助を目的とするものです。専門的な助言、公式情報、現地スタッフの指示、医療上の助言、食品安全に関する助言、アレルギー安全に関する助言、法律上の助言、緊急時の支援、または利用者自身の判断に代わるものではありません。",
  "Japan First Moveを利用することにより、利用者は、現地のルール、施設の方針、サービス、価格、営業時間、スタッフの対応、食材、調理方法、利用可能な選択肢が、場所、時期、季節、施設、飲食店、状況によって異なる場合があることを理解したものとします。",
];

const disclaimerJapaneseSections = [
  {
    heading: "1. 一般的な旅行ガイドです",
    paragraphs: [
      "Japan First Moveは、食事の注文、交通機関の利用、施設の利用、助けを求める場面、基本的な表示やフレーズの理解など、日本旅行中によくある場面をサポートすることを目的としています。",
      "Japan First Moveは、実用的で分かりやすい情報の提供を目指しています。ただし、ガイド、フレーズ、翻訳、例文、経路、手順、提案、サンプルカード、Custom Food Card、その他関連するデジタルコンテンツが、正確、完全、最新、エラーがない、またはすべての状況に適していることを保証するものではありません。",
      "訪問先では、掲示、案内、メニュー、施設内のルール、公式ウェブサイト、施設情報、スタッフの指示を必ず確認してください。",
      "本サイトの情報が公式情報またはスタッフの指示と異なる場合は、公式情報またはスタッフの指示に従ってください。",
    ],
  },
  {
    heading: "2. 地域差・施設ごとの違いについて",
    paragraphs: [
      "日本のルールや仕組みは、都市、施設、飲食店、交通機関、店舗、イベント、時間帯によって異なる場合があります。",
      "たとえば、支払方法、券売機、座席ルール、バスの乗車方法、温泉や銭湯のルール、写真撮影のルール、食材、スタッフの対応は、すべての場所で同じとは限りません。",
      "Japan First Moveは一般的な傾向を紹介する場合がありますが、その内容がすべての場所に当てはまるとは限りません。",
      "飲食店、店舗、施設、交通機関、スタッフは、それぞれの方針、運用、スタッフ体制、食材、設備、状況により、要望を断る場合、異なる情報を提供する場合、または対応できない場合があります。",
      "利用者は、実際の状況を確認した上で行動する責任を負います。",
    ],
  },
  {
    heading: "3. 食事・アレルギー・食事制限について",
    paragraphs: [
      "食事に関するガイド、フレーズ、サンプルカード、翻訳、Custom Food Cardは、コミュニケーションを補助するためのツールです。食物アレルギー、食事制限、宗教上の食事制限、食の好み、避けたい食材などを伝えることを補助する目的で提供されています。",
      "これらは、医療上の助言、食品安全に関する助言、アレルギー安全に関する助言、宗教上の助言、その他専門的な助言を提供するものではありません。",
      "食品の安全性、アレルギー対応、アレルゲン不使用の食事、食材情報の正確性、宗教上の食事制限への適合、ベジタリアンまたはヴィーガンへの適合、飲食店が利用者の要望に対応できること、または対応することを保証するものではありません。",
      "食事、飲み物、食材、料理、厨房、調理器具、油、調味料、出汁、ソース、トッピング、調理場所に、アレルゲン、制限対象の食材、動物由来成分、アルコール、豚肉、魚介類、グルテン、乳製品、卵、ナッツ、交差接触が含まれないことを保証するものではありません。",
      "カードを飲食店スタッフに提示した場合であっても、食材、調理方法、交差接触、調味料、ソース、共用の調理器具、スタッフの理解度は、飲食店、支店、仕入先、季節、スタッフ、メニュー変更、厨房の状況によって異なる場合があります。",
      "飲食店、店舗、施設では、共用の調理器具、共用の油、共用の調理台、共用の保管場所、共用の設備を使用している場合があります。スタッフがすべての食材や交差接触のリスクを確認できるとは限りません。",
      "重いアレルギー、医療上の食事制限、宗教上の食事制限、または誤った食材を摂取することで重大な影響が生じる可能性がある場合は、利用者自身の判断により、注文または飲食の前に、スタッフ、適切な専門家、または飲食店に直接慎重に確認してください。",
      "スタッフが詳細を確認できない場合、または飲食店や施設が安全に対応できない場合は、その商品を注文または飲食しないでください。",
      "Japan First Moveは、食品、飲み物、飲食店、施設、場所が利用者にとって安全かどうかを判断するものではありません。利用者は、自身の食事の選択および安全に関する判断について責任を負います。",
    ],
  },
  {
    heading: "4. 医療・健康・緊急時について",
    paragraphs: [
      "Japan First Moveは、医療上の助言、診断、治療、緊急時の指示、専門的な健康指導を提供するものではありません。",
      "体調不良、薬の相談、助けを求める方法に関するガイドは、一般的な旅行サポート情報にすぎません。",
      "強い体調不良、激しい痛み、呼吸困難、アレルギー反応、けが、高熱、意識の混乱、失神しそうな状態、緊急性を感じる症状、または直ちに対応が必要と思われる状態がある場合は、すぐに助けを求めてください。",
      "状況に応じて、近くのスタッフ、宿泊先、旅行保険のサポート、医療専門家、緊急サービス、警察、大使館または領事館に相談してください。",
      "医療、緊急時、または安全に関わる状況において、Japan First Moveを唯一の情報源または支援手段として利用しないでください。",
    ],
  },
  {
    heading: "5. 法律・安全・公的手続きについて",
    paragraphs: [
      "Japan First Moveは、法律上の助言、入国・在留に関する助言、警察に関する助言、保険に関する助言、政府機関による公式案内、その他専門的な助言を提供するものではありません。",
      "パスポート、財布、携帯電話、クレジットカード、在留関連書類、旅行書類、その他重要な物を紛失した場合は、現地スタッフ、宿泊先、警察、大使館または領事館、銀行、カード会社、携帯電話会社、旅行保険会社などに連絡する必要がある場合があります。",
      "Japan First Moveは一般的な最初の対応を提案する場合がありますが、利用者の個別の状況にどの公的手続きが適用されるかを判断するものではありません。",
      "重要、緊急、法律、安全、入国・在留、警察、保険、公的手続きに関わる事項については、適切な機関、専門家、サービス提供者、または公式情報源に確認してください。",
    ],
  },
  {
    heading: "6. 翻訳・フレーズについて",
    paragraphs: [
      "Japan First Moveには、コミュニケーションを補助するための日本語フレーズ、ローマ字、英語の意味、翻訳、サンプルカード、カード文言、例文が含まれます。",
      "これらの翻訳やフレーズは、実用的で分かりやすいことを目指していますが、すべてのニュアンス、方言、状況、敬意の度合い、スタッフの反応、個別のニーズを網羅するものではありません。",
      "Japan First Moveは、フレーズ、翻訳、カードの文言、説明、例文が、正確、完全、最新、エラーがない、スタッフに理解される、飲食店や施設に受け入れられる、またはすべての状況に適していることを保証しません。",
      "フレーズ、翻訳、サンプルカード、Custom Food Cardを提示した場合であっても、スタッフ、飲食店、店舗、施設、その他第三者が、それを読む、理解する、受け入れる、従う、または対応することを保証するものではありません。",
      "フレーズ、翻訳、カードの文言、説明が自身のニーズに合っているかを確認する責任は利用者にあります。",
      "重要、慎重な確認が必要、医療、法律、金銭、食事、アレルギー、安全に関わる事項については、適切な人物、専門家、または公式情報源に確認してください。",
    ],
  },
  {
    heading: "7. 有料ツール・デジタルコンテンツについて",
    paragraphs: [
      "Japan First Moveの一部のツールには、Custom Food Cardを含む有料デジタルツールが含まれる場合があります。",
      "Custom Food Cardは、食事制限、アレルギー、食事上の希望などを日本語で伝えるためのカードを作成できる、ブラウザ上で利用するデジタルのコミュニケーション補助ツールです。",
      "有料ツールおよびデジタルコンテンツは、コミュニケーションおよび旅行サポートの補助を目的として提供されます。有料ツールを購入、作成、表示、保存、共有、利用することにより、特定の結果、スタッフの対応、飲食店での受け入れ、食品の安全性、アレルギー対応、医療上の結果、第三者からの返金、または旅行上の問題の解決を保証するものではありません。",
      "Japan First Moveは、Custom Food Card、サンプルカード、フレーズ、翻訳、その他関連するデジタルコンテンツが、飲食店に受け入れられること、スタッフに理解されること、または利用者の個別の状況に適していることを保証しません。",
      "決済処理は第三者の決済事業者によって行われる場合があります。Japan First Moveは、第三者の決済システム、インターネット接続、端末設定、ブラウザの挙動、OS、保存設定、スクリーンショット設定、利用者の入力ミス等に起因するエラー、遅延、問題について責任を負いません。",
    ],
  },
  {
    heading: "8. 外部サービス・第三者について",
    paragraphs: [
      "Japan First Moveは、第三者サービス、外部ウェブサイト、決済事業者、アクセス解析ツール、外部リソース、飲食店、店舗、交通機関、宿泊施設、薬局、医療機関、警察、大使館、保険会社、その他第三者へのリンク、言及、または利用を行う場合があります。",
      "Japan First Moveは、これらの第三者を管理しておらず、その内容、正確性、利用可能性、プライバシーの取扱い、利用規約、ポリシー、行為、サービス、価格、判断、対応について責任を負いません。",
      "第三者サービス、外部ウェブサイト、決済事業者、アクセス解析ツール、外部リソースの利用には、各提供者が定める利用規約、プライバシーポリシー、その他のルールが適用される場合があります。",
    ],
  },
  {
    heading: "9. 利用可能性・更新について",
    paragraphs: [
      "Japan First Moveは、いつでも更新、変更、削除、中断、または利用できない状態になる場合があります。",
      "情報は古くなる、不完全になる、利用できなくなる、または不正確になる場合があります。Japan First Moveは、明確性、正確性、安全性、利便性を改善するために内容を更新する場合がありますが、すべてのページを直ちに更新する義務を負うものではありません。",
      "Japan First Moveは、本サイト、ガイド、フレーズ、サンプルカード、Custom Food Card、その他関連するデジタルコンテンツが、常に利用可能、中断がない、エラーがない、安全である、または最新であることを保証しません。",
      "Japan First Moveを、最新情報を得るための唯一の情報源として利用しないでください。",
    ],
  },
  {
    heading: "10. 利用者の責任および責任範囲",
    paragraphs: [
      "利用者は、Japan First Moveをどのように利用するかについて責任を負います。",
      "利用者は、実際の状況を確認し、現地のルールに従い、必要に応じてスタッフに確認し、自身の判断を行い、状況が深刻、緊急、不明確、または一般的な旅行ガイドの範囲を超える場合には、適切な支援を求める責任を負います。",
      "本サイトを利用することにより、利用者は、Japan First Moveがサポートツールであり、安全性、正確性、利用可能性、サービス、食品の安全性、アレルギー対応、飲食店での受け入れ、スタッフの対応、または結果を保証するものではないことを理解したものとします。",
      "適用法令により認められる範囲において、Japan First Moveは、本サイト、ガイド、フレーズ、サンプルカード、Custom Food Card、その他関連するデジタルコンテンツの利用に関連して生じたトラブル、損害、損失、けが、体調不良、アレルギー反応、食に関する問題、旅行上の問題、誤解、機会損失、決済上の問題、端末・ブラウザ・インターネット接続の問題、その他の問題について責任を負いません。",
      "本項は、故意または重大な過失による責任など、適用法令上免除または制限できない責任を免除または制限するものではありません。",
      "Custom Food Cardを利用または購入する前に、利用規約、プライバシーポリシー、特定商取引法に基づく表記もあわせてご確認ください。",
    ],
  },
  {
    heading: "お問い合わせ",
    paragraphs: [
      "本免責事項に関するお問い合わせは、以下の連絡先までお願いいたします。",
      supportEmail,
    ],
  },
];

function legalPageLinkMarkup(href, label) {
  return `<a class="legal-contact-link" href="${href}">${escapeHtml(label)}</a>`;
}

function disclaimerParagraphMarkup(paragraph) {
  if (paragraph === supportEmail) {
    return supportEmailLinkMarkup();
  }

  if (paragraph === "Please also review our Terms of Use, Privacy Policy, and Legal Notice before using or purchasing Custom Food Card.") {
    return `Please also review our ${legalPageLinkMarkup("/terms", "Terms of Use")}, ${legalPageLinkMarkup("/privacy", "Privacy Policy")}, and ${legalPageLinkMarkup("/legal-notice", "Legal Notice")} before using or purchasing Custom Food Card.`;
  }

  if (paragraph === "Custom Food Cardを利用または購入する前に、利用規約、プライバシーポリシー、特定商取引法に基づく表記もあわせてご確認ください。") {
    return `Custom Food Cardを利用または購入する前に、${legalPageLinkMarkup("/terms", "利用規約")}、${legalPageLinkMarkup("/privacy", "プライバシーポリシー")}、${legalPageLinkMarkup("/legal-notice", "特定商取引法に基づく表記")}もあわせてご確認ください。`;
  }

  return escapeHtml(paragraph);
}

function disclaimerSectionMarkup(section) {
  return `
    <section class="legal-section">
      <h2>${escapeHtml(section.heading)}</h2>
      ${section.paragraphs.map((paragraph) => `<p>${disclaimerParagraphMarkup(paragraph)}</p>`).join("")}
    </section>
  `;
}

function disclaimerLanguageMarkup({ title, titleId, lang, updated, intro, sections }) {
  return `
    <div class="disclaimer-language" ${lang ? `lang="${lang}" ` : ""}aria-labelledby="${titleId}">
      <section class="legal-section">
        <h2 id="${titleId}">${escapeHtml(title)}</h2>
        <p class="legal-page-updated">${escapeHtml(updated)}</p>
        ${intro.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
      </section>
      ${sections.map(disclaimerSectionMarkup).join("")}
    </div>
  `;
}

function disclaimerPageMarkup() {
  return `
    ${disclaimerLanguageMarkup({
      title: "Disclaimer",
      titleId: "disclaimer-english-title",
      updated: "Last updated: July 31, 2026",
      intro: disclaimerEnglishIntro,
      sections: disclaimerEnglishSections,
    })}
    ${disclaimerLanguageMarkup({
      title: "免責事項",
      titleId: "disclaimer-japanese-title",
      lang: "ja",
      updated: "最終更新日：2026年7月31日",
      intro: disclaimerJapaneseIntro,
      sections: disclaimerJapaneseSections,
    })}
  `;
}

const termsOfUseEnglishText = `Terms of Use

Last updated: July 31, 2026

These Terms of Use apply to your use of Japan First Move, including the website, guides, phrases, sample cards, Custom Food Card, and any related digital content, tools, or features.

By accessing or using Japan First Move, or by purchasing Custom Food Card, you agree to these Terms of Use, our Disclaimer, Privacy Policy, and Legal Notice.

If you do not agree to these Terms of Use, please do not use Japan First Move or purchase Custom Food Card.

1. About Japan First Move

Japan First Move provides general travel-support information for visitors in Japan.

The site is designed to help users understand common real-world situations and decide a practical first move, such as ordering food, using transportation, visiting facilities, explaining food needs, or asking for help.

Japan First Move is not a map service, live translation service, emergency service, medical service, legal service, travel agency, restaurant booking service, food safety certification service, allergy safety service, religious dietary certification service, or official information provider.

Japan First Move is an independent guide and is not affiliated with public transport operators, restaurants, shops, shrines, temples, government services, medical institutions, police, embassies, or other organizations unless expressly stated.

2. Eligibility and user responsibility

You are responsible for how you use Japan First Move.

You agree to use the site only for lawful, personal, and reasonable travel-support purposes.

You are responsible for checking the actual situation around you, following local rules, reading posted signs, checking menus and notices, asking staff when needed, and using your own judgment.

If a situation is serious, urgent, unsafe, unclear, medical, legal, food-related, allergy-related, money-related, travel-document-related, or otherwise beyond general travel guidance, you should seek appropriate help from local staff, emergency services, medical professionals, police, your hotel, your travel insurance provider, your embassy or consulate, or another appropriate source.

You should not rely on Japan First Move as your only source of information in any situation where safety, health, legal rights, travel documents, money, food allergies, dietary restrictions, or emergency response may be involved.

3. No professional advice

Japan First Move does not provide medical advice, legal advice, emergency instructions, immigration advice, insurance advice, religious advice, religious dietary certification, food safety advice, food safety certification, allergy safety advice, or other professional advice.

Any guide, phrase, card, note, suggestion, explanation, or example on the site is provided for general informational, communication-support, and travel-support purposes only.

Japan First Move does not replace direct confirmation with restaurant staff, facility staff, medical professionals, legal professionals, official authorities, or other qualified persons.

4. Food cards and dietary communication tools

Japan First Move may provide food-related guides, sample cards, phrases, translations, and Custom Food Card to help users communicate allergies, dietary restrictions, religious dietary needs, food preferences, or ingredients they want to avoid.

These tools are communication aids only.

They do not guarantee food safety, allergy safety, allergen-free meals, ingredient accuracy, religious dietary compliance, vegetarian or vegan suitability, avoidance of cross-contact, staff understanding, restaurant acceptance, or that a restaurant can or will accommodate your request.

Restaurants, shops, hotels, and other facilities may use different ingredients, shared cooking tools, shared oil, shared preparation areas, shared storage, shared equipment, or changing suppliers.

Staff may not always know or be able to confirm every ingredient, seasoning, broth, soup stock, sauce, oil, topping, preparation method, or cross-contact risk.

If you have a severe allergy, medical dietary need, religious dietary requirement, or any condition where eating the wrong ingredient could cause harm, you must confirm carefully with staff and use your own judgment before ordering or eating.

If staff cannot confirm the details, or if a restaurant or facility cannot safely support your needs, you should not order or eat the item.

5. Custom Food Card

Custom Food Card is a browser-based digital communication aid that helps users create a simple Japanese food communication card for food restrictions, allergies, dietary needs, or preferences.

Users can select ingredients, dietary needs, or food-related messages and generate a card to show to staff.

You are responsible for selecting the correct items, reviewing the card before purchase and before use, and deciding whether the card is appropriate for your situation.

Custom Food Card is not medical advice, food safety advice, allergy safety advice, or professional advice. It does not replace direct confirmation with restaurant staff, medical professionals, or other qualified persons.

Japan First Move is not responsible for errors caused by incorrect user selections, misunderstanding of ingredients, incomplete information, device display issues, browser issues, internet connection problems, staff misunderstanding, or changes in restaurant ingredients or preparation methods.

Creating, saving, showing, purchasing, sharing, or using a Custom Food Card does not guarantee that staff will understand it, accept it, respond to it, accommodate your request, or provide safe food.

6. Paid digital tools and payments

Some features of Japan First Move, including Custom Food Card, may be offered as paid digital tools or paid digital content.

Prices, features, availability, payment methods, and access conditions may change in the future. The price and conditions shown at the time of purchase apply to that purchase.

Payments may be processed by a third-party payment provider such as Stripe or another payment service.

By making a purchase, you may also be subject to the payment provider’s own terms, privacy policy, fees, security procedures, and processing rules.

Payment processing is handled by Stripe. Japan First Move does not store your full credit card number.

Japan First Move is not responsible for payment failures, processing delays, card declines, third-party payment errors, internet connection problems, device issues, browser issues, or user input errors.

Unless otherwise stated at the time of purchase, paid digital tools are provided for personal travel-support use only and do not guarantee any specific outcome, staff response, restaurant accommodation, food safety, allergy safety, medical outcome, refund from a third party, or successful resolution of a travel problem.

7. Refunds and cancellations

Custom Food Card and other paid digital tools are digital products that can be created, displayed, saved, or used immediately after purchase.

Due to the nature of digital products, refunds and cancellations are generally not available after purchase, except where required by applicable law or where there is a clear payment processing error, such as an incorrect charge or duplicate charge.

We do not generally provide refunds for reasons such as changing your mind, selecting the wrong ingredient or item, no longer needing the card, being unable to use the card due to your device, browser, internet connection, screenshot settings, storage settings, or similar user-side issues.

Please review your selected ingredients, card purpose, card content, and purchase details carefully before completing your purchase.

If you believe you were charged incorrectly, or if there is a clear payment processing issue such as a duplicate charge, please contact us. We may review the situation, but this does not guarantee a refund unless required by applicable law or where a clear payment processing error is confirmed.

Nothing in this section limits any rights you may have under applicable consumer protection laws.

8. Accuracy and availability

We try to make Japan First Move practical, clear, and useful, but we do not guarantee that the site or its content will always be accurate, complete, current, error-free, uninterrupted, secure, or available.

Travel conditions, facility rules, store policies, prices, opening hours, signs, transport systems, food ingredients, staff responses, and local procedures may change without notice.

Japan First Move may update, modify, suspend, remove, or discontinue any content, feature, page, route, price, tool, or service at any time.

Japan First Move is provided on an “as is” and “as available” basis.

9. Translations, phrases, and language support

Japan First Move may include Japanese phrases, romaji, English meanings, example translations, show-to-staff text, sample cards, and card text.

These are provided for practical communication support only.

We do not guarantee that every phrase, translation, card text, or explanation is perfect, complete, legally precise, medically precise, culturally appropriate for every situation, or understood by every person.

Showing a phrase, translation, sample card, or Custom Food Card does not guarantee that staff, restaurants, shops, facilities, or any third party will read, understand, accept, follow, or respond to it.

If a phrase or translation is used in a serious, sensitive, medical, legal, financial, food allergy, dietary restriction, safety, or emergency situation, you should confirm the details with an appropriate person, professional, or official source.

10. Third-party services and external links

Japan First Move may refer to, link to, mention, or interact with third-party services, including restaurants, shops, hotels, transport operators, pharmacies, medical services, police, embassies, insurance providers, payment providers, analytics tools, map services, browser services, or device features.

Japan First Move does not control third-party services and is not responsible for their content, availability, accuracy, prices, actions, policies, decisions, security, privacy practices, or service quality.

Your use of third-party services is at your own risk and may be subject to their own terms, privacy policies, and rules.

11. Prohibited use

You agree not to misuse Japan First Move.

You must not:

- use the site for unlawful, harmful, fraudulent, abusive, or misleading purposes;
- copy, scrape, reproduce, resell, redistribute, or commercially exploit the site or its content without permission;
- interfere with, damage, overload, reverse engineer, or attempt to gain unauthorized access to the site or its systems;
- use the site to create content that misrepresents Japan First Move or falsely suggests endorsement;
- remove copyright notices, brand marks, safety notes, disclaimers, or terms from any content;
- use food cards, phrases, or guides in a way that creates false certainty about food safety, allergy safety, medical safety, legal status, religious compliance, or official approval;
- use Custom Food Card or any generated content for commercial resale, redistribution, or operation of another service without permission.

12. Intellectual property

Japan First Move, including its text, guides, layouts, design, graphics, icons, card formats, phrases, tools, and other content, is owned by or licensed to the operator of Japan First Move, unless otherwise stated.

You may use the site and its generated content for your own personal travel-support purposes.

You may not copy, modify, sell, license, publish, distribute, reproduce, scrape, or create derivative works from Japan First Move content for commercial purposes without written permission.

You may not remove or alter copyright notices, brand marks, safety notes, disclaimers, legal notices, or terms included in Japan First Move content.

13. User input and generated cards

If you enter or select information to create a Custom Food Card or similar tool, you are responsible for the accuracy and completeness of that input.

You should not enter sensitive personal information unless it is necessary for your own use of the tool.

Japan First Move may process your selections or inputs only for the purpose of providing the feature, improving the service, operating the site, or as otherwise described in the Privacy Policy.

You should review any generated card before purchasing, saving, sharing, or showing it to staff.

14. No guarantees

Japan First Move makes no warranties or representations, express or implied, about the site, guides, phrases, translations, sample cards, Custom Food Card, or any related digital content.

Japan First Move does not guarantee that the site will meet your needs, that the content will be accurate or complete, that a phrase or card will be understood, that a facility will provide support, that food will be safe, that a restaurant can or will accommodate your request, or that any problem will be resolved.

Japan First Move does not guarantee food safety, allergy safety, allergen-free meals, ingredient accuracy, religious dietary compliance, vegetarian or vegan suitability, restaurant acceptance, staff understanding, or successful communication.

15. Limitation of liability

To the fullest extent permitted by applicable law, Japan First Move is not liable for any damage, loss, injury, illness, allergic reaction, food-related issue, travel problem, misunderstanding, missed opportunity, payment issue, device issue, browser issue, internet connection issue, data loss, third-party service issue, inability to access the site, or other trouble arising from or related to your use of the site, guides, phrases, sample cards, Custom Food Card, or any related digital content.

This includes, but is not limited to, issues involving travel disruption, incorrect decisions, staff misunderstanding, food allergies, cross-contact, illness, injury, lost items, missed transportation, payment problems, device problems, data loss, third-party services, or inability to access the site.

Nothing in these Terms excludes or limits any liability that cannot be excluded or limited under applicable law, including liability arising from intentional misconduct or gross negligence.

16. Changes to these Terms

Japan First Move may update these Terms of Use from time to time.

When we update these Terms of Use, we may change the “Last updated” date at the top of this page.

Your continued use of Japan First Move after the Terms are updated means that you accept the updated Terms.

17. Governing law and jurisdiction

These Terms of Use, the Disclaimer, the Privacy Policy, the Legal Notice, and any use of Japan First Move are governed by the laws of Japan, unless otherwise required by applicable law.

Any disputes arising from or related to Japan First Move shall be handled under the laws of Japan and by the competent courts of Japan, unless otherwise required by applicable law.

18. Language

These Terms of Use may be provided in English and Japanese.

In the event of any inconsistency between the English and Japanese versions, the Japanese version shall prevail to the extent permitted by applicable law.

19. Contact

If you have questions about these Terms of Use, please contact:

support@japanfirstmove.com`;

const termsOfUseJapaneseText = `利用規約

最終更新日：2026年7月31日

本利用規約は、Japan First Moveのウェブサイト、ガイド、フレーズ、サンプルカード、Custom Food Card、その他関連するデジタルコンテンツ、ツール、機能の利用に適用されます。

Japan First Moveにアクセスまたは利用すること、またはCustom Food Cardを購入することにより、利用者は本利用規約、免責事項、プライバシーポリシー、特定商取引法に基づく表記に同意したものとします。

本利用規約に同意しない場合は、Japan First Moveを利用せず、Custom Food Cardを購入しないでください。

1. Japan First Moveについて

Japan First Moveは、日本を訪れる旅行者向けに一般的な旅行サポート情報を提供します。

本サイトは、食事の注文、交通機関の利用、施設の訪問、食事に関する希望の説明、助けを求めることなど、現実のよくある状況を理解し、実用的な最初の行動を判断できるよう支援することを目的としています。

Japan First Moveは、地図サービス、リアルタイム翻訳サービス、緊急サービス、医療サービス、法律サービス、旅行代理店、レストラン予約サービス、食品安全認証サービス、アレルギー安全サービス、宗教上の食事認証サービス、または公式情報提供サービスではありません。

Japan First Moveは独立したガイドであり、明示されている場合を除き、公共交通機関、飲食店、店舗、神社、寺院、政府機関、医療機関、警察、大使館、その他の団体と提携しているものではありません。

2. 利用資格および利用者の責任

利用者は、Japan First Moveをどのように利用するかについて責任を負います。

利用者は、本サイトを適法で、個人的かつ合理的な旅行サポート目的に限って利用することに同意します。

利用者は、周囲の実際の状況を確認し、現地のルールに従い、掲示された案内を読み、メニューや注意書きを確認し、必要に応じてスタッフに確認し、自身の判断を用いる責任を負います。

状況が深刻、緊急、危険、不明確、医療、法律、食事、アレルギー、金銭、旅行書類に関わるもの、または一般的な旅行ガイドの範囲を超える場合は、現地スタッフ、緊急サービス、医療専門家、警察、宿泊先、旅行保険会社、大使館・領事館、その他適切な情報源に支援を求めてください。

安全、健康、法的権利、旅行書類、金銭、食物アレルギー、食事制限、または緊急対応が関係する状況では、Japan First Moveを唯一の情報源として頼らないでください。

3. 専門的助言ではないこと

Japan First Moveは、医療上の助言、法律上の助言、緊急時の指示、入国・在留に関する助言、保険に関する助言、宗教上の助言、宗教上の食事認証、食品安全に関する助言、食品安全認証、アレルギー安全に関する助言、その他の専門的助言を提供するものではありません。

本サイト上のガイド、フレーズ、カード、注意書き、提案、説明、または例は、一般的な情報提供、コミュニケーション補助、および旅行サポート目的でのみ提供されます。

Japan First Moveは、飲食店スタッフ、施設スタッフ、医療専門家、法律専門家、公的機関、その他適切な専門家への直接確認に代わるものではありません。

4. Food Cardおよび食事に関するコミュニケーションツール

Japan First Moveは、利用者がアレルギー、食事制限、宗教上の食事条件、食の好み、または避けたい食材を伝えるための食事関連ガイド、サンプルカード、フレーズ、翻訳、Custom Food Cardを提供する場合があります。

これらのツールはコミュニケーション補助のみを目的としています。

これらは、食品の安全性、アレルギー対応、アレルゲン不使用の食事、食材情報の正確性、宗教上の食事制限への適合、ベジタリアンまたはヴィーガンへの適合、交差接触の回避、スタッフの理解、飲食店での受け入れ、飲食店が利用者の要望に対応できること、または対応することを保証するものではありません。

飲食店、店舗、宿泊施設、その他の施設では、異なる食材、共用の調理器具、共用の油、共用の調理場所、共用の保管場所、共用設備、または変更される仕入先を使用している場合があります。

スタッフが、すべての食材、調味料、だし、スープ、ソース、油、トッピング、調理方法、または交差接触リスクを常に把握または確認できるとは限りません。

重いアレルギー、医療上の食事制限、宗教上の食事制限、または誤った食材を摂取することで害が生じる可能性がある場合は、注文または飲食の前にスタッフへ慎重に確認し、自身の判断を用いる必要があります。

スタッフが詳細を確認できない場合、または飲食店や施設が利用者の条件に安全に対応できない場合は、その商品を注文または飲食しないでください。

5. Custom Food Card

Custom Food Cardは、食事制限、アレルギー、食事上の希望などを日本語で伝えるためのカードを作成できる、ブラウザ上で利用するデジタルのコミュニケーション補助ツールです。

利用者は、食材、食事条件、または食事関連メッセージを選択し、スタッフに提示するカードを生成できます。

利用者は、正しい項目を選択し、購入前および使用前にカードを確認し、そのカードが自身の状況に適しているかを判断する責任を負います。

Custom Food Cardは、医療上の助言、食品安全に関する助言、アレルギー安全に関する助言、または専門的な助言ではありません。飲食店スタッフ、医療専門家、その他適切な専門家への直接確認に代わるものではありません。

Japan First Moveは、利用者の誤った選択、食材の誤解、不完全な情報、端末表示の問題、ブラウザの問題、インターネット接続の問題、スタッフの誤解、または飲食店の食材や調理方法の変更に起因するエラーについて責任を負いません。

Custom Food Cardを作成、保存、提示、購入、共有、または利用しても、スタッフがそれを理解、受け入れ、対応、配慮、または安全な食事を提供することを保証するものではありません。

6. 有料デジタルツールおよび決済

Japan First Moveの一部機能には、Custom Food Cardを含む有料デジタルツールまたは有料デジタルコンテンツが含まれる場合があります。

価格、機能、利用可能性、支払方法、およびアクセス条件は、将来変更される場合があります。購入時に表示される価格および条件が、その購入に適用されます。

決済は、Stripeまたはその他の決済サービスなどの第三者決済事業者により処理される場合があります。

購入を行うことにより、利用者は決済事業者自身の規約、プライバシーポリシー、手数料、セキュリティ手続き、および処理ルールの適用を受ける場合があります。

決済処理はStripeによって行われます。Japan First Moveは、利用者のクレジットカード番号全体を保存しません。

Japan First Moveは、決済失敗、処理遅延、カード決済の拒否、第三者決済エラー、インターネット接続の問題、端末の問題、ブラウザの問題、または利用者の入力ミスについて責任を負いません。

購入時に別途明示されない限り、有料デジタルツールは個人的な旅行サポート用途のために提供され、特定の結果、スタッフの対応、飲食店での配慮、食品の安全性、アレルギー対応、医療上の結果、第三者からの返金、または旅行上の問題解決を保証するものではありません。

7. 返金およびキャンセル

Custom Food Cardおよびその他の有料デジタルツールは、購入後すぐに作成、表示、保存、または利用できるデジタル商品です。

デジタル商品の性質上、購入後の返金・キャンセルは原則としてお受けできません。ただし、適用法令により必要な場合、または誤請求や重複請求など明らかな決済処理上の誤りがある場合を除きます。

気が変わった、誤った食材や項目を選択した、カードが不要になった、端末・ブラウザ・インターネット接続・スクリーンショット設定・保存設定その他利用者側の事情によりカードを利用できなかった等の理由による返金は、原則としてお受けできません。

購入前に、選択した食材、カードの用途、カードの内容、および購入内容を必ずご確認ください。

誤って請求されたと思われる場合、または重複請求など明確な決済処理上の問題がある場合は、お問い合わせください。状況を確認する場合がありますが、適用法令により必要な場合または明確な決済処理上の誤りが確認された場合を除き、返金を保証するものではありません。

本項のいかなる内容も、適用される消費者保護法に基づき利用者が有する権利を制限するものではありません。

8. 正確性および利用可能性

Japan First Moveは、実用的で明確かつ有用なサイトとなるよう努めていますが、サイトまたはそのコンテンツが常に正確、完全、最新、エラーなし、中断なし、安全、または利用可能であることを保証しません。

旅行状況、施設ルール、店舗方針、価格、営業時間、標識、交通システム、食材、スタッフの対応、現地の手順は予告なく変更される場合があります。

Japan First Moveは、いかなるコンテンツ、機能、ページ、ルート、価格、ツール、またはサービスについても、いつでも更新、変更、一時停止、削除、または終了する場合があります。

Japan First Moveは、「現状有姿」および「提供可能な範囲」で提供されます。

9. 翻訳、フレーズ、言語サポート

Japan First Moveには、日本語フレーズ、ローマ字、英語の意味、翻訳例、スタッフに見せるためのテキスト、サンプルカード、カード文言が含まれる場合があります。

これらは実用的なコミュニケーション支援のために提供されるものです。

すべてのフレーズ、翻訳、カード文言、または説明が、あらゆる状況において完全、正確、法的に精密、医学的に精密、文化的に適切、またはすべての人に理解されることを保証するものではありません。

フレーズ、翻訳、サンプルカード、Custom Food Cardを提示した場合であっても、スタッフ、飲食店、店舗、施設、その他第三者が、それを読む、理解する、受け入れる、従う、または対応することを保証するものではありません。

フレーズや翻訳を、深刻、繊細、医療、法律、金銭、食物アレルギー、食事制限、安全、または緊急に関わる状況で使用する場合は、適切な人物、専門家、または公式情報源に詳細を確認してください。

10. 第三者サービスおよび外部リンク

Japan First Moveは、飲食店、店舗、宿泊施設、交通事業者、薬局、医療機関、警察、大使館、保険会社、決済事業者、アクセス解析ツール、地図サービス、ブラウザサービス、端末機能などの第三者サービスに言及、リンク、紹介、または連携する場合があります。

Japan First Moveは第三者サービスを管理しておらず、そのコンテンツ、利用可能性、正確性、価格、行為、方針、判断、セキュリティ、プライバシー慣行、またはサービス品質について責任を負いません。

第三者サービスの利用は利用者自身の責任で行うものとし、それぞれの規約、プライバシーポリシー、その他のルールの適用を受ける場合があります。

11. 禁止事項

利用者は、Japan First Moveを不正に利用しないことに同意します。

利用者は以下の行為をしてはなりません。

- 違法、有害、詐欺的、濫用的、または誤解を招く目的で本サイトを利用すること。
- 許可なく本サイトまたはそのコンテンツをコピー、スクレイピング、複製、再販売、再配布、または商業的に利用すること。
- 本サイトまたはそのシステムに干渉、損害、過負荷を与えること、リバースエンジニアリングを行うこと、または不正アクセスを試みること。
- Japan First Moveを誤って表示する、または承認・推薦があるかのように誤認させるコンテンツ作成に本サイトを利用すること。
- コンテンツから著作権表示、ブランドマーク、安全上の注意、免責事項、または規約を削除すること。
- Food Card、フレーズ、またはガイドを、食品の安全性、アレルギー安全、医療上の安全、法的地位、宗教上の適合性、または公式な承認について誤った確実性を生じさせる方法で利用すること。
- 許可なく、Custom Food Cardまたは生成されたコンテンツを商業的に再販売、再配布、または他のサービス運営に利用すること。

12. 知的財産権

Japan First Moveのテキスト、ガイド、レイアウト、デザイン、グラフィック、アイコン、カード形式、フレーズ、ツール、その他のコンテンツは、別段の表示がない限り、Japan First Moveの運営者が所有または使用許諾を受けています。

利用者は、自身の個人的な旅行サポート目的のために、本サイトおよび生成されたコンテンツを利用できます。

書面による許可なく、Japan First Moveのコンテンツを商業目的でコピー、変更、販売、ライセンス供与、公開、配布、複製、スクレイピング、または二次的著作物を作成することはできません。

Japan First Moveのコンテンツに含まれる著作権表示、ブランドマーク、安全上の注意、免責事項、法的表示、または規約を削除または変更してはなりません。

13. 利用者入力および生成カード

Custom Food Cardまたは類似ツールを作成するために情報を入力または選択する場合、利用者はその入力内容の正確性および完全性について責任を負います。

ツールの利用に必要な場合を除き、機微な個人情報を入力しないでください。

Japan First Moveは、機能提供、サービス改善、サイト運営、またはプライバシーポリシーに記載された目的のためにのみ、利用者の選択または入力を処理する場合があります。

利用者は、生成されたカードを購入、保存、共有、またはスタッフに提示する前に内容を確認してください。

14. 保証しない事項

Japan First Moveは、本サイト、ガイド、フレーズ、翻訳、サンプルカード、Custom Food Card、その他関連するデジタルコンテンツについて、明示または黙示を問わず、いかなる保証または表明も行いません。

本サイトが利用者のニーズを満たすこと、コンテンツが正確または完全であること、フレーズやカードが理解されること、施設が支援を提供すること、食品が安全であること、飲食店が利用者の要望に対応できること、または対応すること、または問題が解決されることを保証しません。

Japan First Moveは、食品の安全性、アレルギー対応、アレルゲン不使用の食事、食材情報の正確性、宗教上の食事制限への適合、ベジタリアンまたはヴィーガンへの適合、飲食店での受け入れ、スタッフの理解、またはコミュニケーションの成功を保証しません。

15. 責任の制限

適用法令により認められる範囲において、Japan First Moveは、本サイト、ガイド、フレーズ、サンプルカード、Custom Food Card、その他関連するデジタルコンテンツの利用に関連して生じた損害、損失、けが、体調不良、アレルギー反応、食に関する問題、旅行上の問題、誤解、機会損失、決済上の問題、端末・ブラウザ・インターネット接続の問題、データ損失、第三者サービスの問題、本サイトにアクセスできないこと、その他のトラブルについて責任を負いません。

これには、旅行の中断、誤った判断、スタッフの誤解、食物アレルギー、交差接触、病気、けが、紛失物、交通機関の乗り遅れ、決済問題、端末問題、データ損失、第三者サービス、本サイトにアクセスできないことに関する問題を含みますが、これらに限定されません。

本利用規約は、故意または重大な過失による責任など、適用法令上免除または制限できない責任を免除または制限するものではありません。

16. 本規約の変更

Japan First Moveは、本利用規約を必要に応じて変更する場合があります。

本利用規約を変更する場合、このページ上部の「最終更新日」を変更する場合があります。

規約変更後もJapan First Moveを継続して利用する場合、利用者は変更後の利用規約に同意したものとします。

17. 準拠法および管轄

本利用規約、免責事項、プライバシーポリシー、特定商取引法に基づく表記、およびJapan First Moveの利用には、適用法令に別段の定めがある場合を除き、日本法が適用されます。

Japan First Moveに関連して生じる紛争については、適用法令に別段の定めがある場合を除き、日本法に基づき、日本の管轄裁判所において取り扱われるものとします。

18. 言語

本利用規約は、英語および日本語で提供される場合があります。

英語版と日本語版の内容に相違がある場合、適用法令上認められる範囲で日本語版を優先します。

19. お問い合わせ

本利用規約に関するお問い合わせは、以下の連絡先までお願いいたします。

support@japanfirstmove.com`;

function parseLegalText(rawText) {
  const lines = rawText.trim().split(/\n+/).map((line) => line.trim()).filter(Boolean);
  const [title, updated, ...bodyLines] = lines;
  const sections = [];
  let intro = [];
  let currentSection = null;

  bodyLines.forEach((line) => {
    if (/^\d+\.\s/.test(line)) {
      currentSection = { heading: line, blocks: [] };
      sections.push(currentSection);
      return;
    }

    const block = line.startsWith("- ")
      ? { type: "li", text: line.slice(2) }
      : { type: "p", text: line };

    if (currentSection) {
      currentSection.blocks.push(block);
    } else {
      intro.push(line);
    }
  });

  return { title, updated, intro, sections };
}

const termsOfUseEnglishContent = parseLegalText(termsOfUseEnglishText);
const termsOfUseJapaneseContent = parseLegalText(termsOfUseJapaneseText);

function termsOfUseBlockMarkup(block) {
  if (block.type === "li") {
    return `<li>${escapeHtml(block.text)}</li>`;
  }

  return `<p>${block.text === supportEmail ? supportEmailLinkMarkup() : escapeHtml(block.text)}</p>`;
}

function termsOfUseBlocksMarkup(blocks) {
  let markup = "";
  let listItems = [];

  blocks.forEach((block) => {
    if (block.type === "li") {
      listItems.push(block);
      return;
    }

    if (listItems.length) {
      markup += `<ul>${listItems.map(termsOfUseBlockMarkup).join("")}</ul>`;
      listItems = [];
    }

    markup += termsOfUseBlockMarkup(block);
  });

  if (listItems.length) {
    markup += `<ul>${listItems.map(termsOfUseBlockMarkup).join("")}</ul>`;
  }

  return markup;
}

function termsOfUseSectionMarkup(section) {
  return `
    <section class="legal-section">
      <h2>${escapeHtml(section.heading)}</h2>
      ${termsOfUseBlocksMarkup(section.blocks)}
    </section>
  `;
}

function termsOfUseLanguageMarkup({ content, titleId, lang }) {
  return `
    <div class="terms-of-use-language" ${lang ? `lang="${lang}" ` : ""}aria-labelledby="${titleId}">
      <section class="legal-section">
        <h2 id="${titleId}">${escapeHtml(content.title)}</h2>
        <p class="legal-page-updated">${escapeHtml(content.updated)}</p>
        ${content.intro.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
      </section>
      ${content.sections.map(termsOfUseSectionMarkup).join("")}
    </div>
  `;
}

function termsPageMarkup() {
  return `
    ${termsOfUseLanguageMarkup({
      content: termsOfUseEnglishContent,
      titleId: "terms-of-use-english-title",
    })}
    ${termsOfUseLanguageMarkup({
      content: termsOfUseJapaneseContent,
      titleId: "terms-of-use-japanese-title",
      lang: "ja",
    })}
  `;
}

function renderLegalPage(pageId) {
  const isTerms = pageId === "terms";
  const title = isTerms ? "Terms of Use" : "Disclaimer";
  document.title = `${title} | Japan First Move`;
  app.innerHTML = `
    <div class="page-shell legal-page ${isTerms ? "terms-of-use-page" : ""} layout-container">
      <header class="legal-page-header content-container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>${title}</span></nav>
        <h1>${title}</h1>
      </header>
      <article class="legal-page-content content-container">
        ${isTerms ? termsPageMarkup() : disclaimerPageMarkup()}
      </article>
    </div>
  `;
}

const privacyEnglishIntro = [
  "Japan First Move respects your privacy. This Privacy Policy explains how Japan First Move collects, uses, stores, and shares information when you use our website, guides, phrases, sample cards, Custom Food Card, or related digital content.",
  "Please read this Privacy Policy to understand how information is handled and what choices are available to you.",
];

const privacyEnglishSections = [
  {
    heading: "1. Information we may collect",
    blocks: [
      { type: "p", text: "Japan First Move may collect the following types of information." },
      { type: "h3", text: "Information you provide to us" },
      { type: "p", text: "When you contact us by email or another contact method, we may collect your email address, name, message content, and any information you choose to include." },
      { type: "h3", text: "Payment-related information" },
      { type: "p", text: "Payments are processed through Stripe. Japan First Move does not collect or store your full credit card number." },
      { type: "p", text: "We may receive or access limited payment-related information necessary to confirm purchases, handle support, respond to payment issues, prevent fraud, or comply with legal obligations, such as payment status, transaction identifiers, purchase date, and payment provider records." },
      { type: "h3", text: "Usage and access information" },
      { type: "p", text: "We may collect technical and usage information such as IP address, browser type, device type, operating system, pages viewed, referring pages, access time, approximate location, and other analytics data." },
      { type: "h3", text: "Custom Food Card information" },
      { type: "p", text: "Custom Food Card is designed to create card content in the browser. Japan First Move does not provide user accounts and does not intentionally store your card content in a server-side database." },
      { type: "p", text: "However, if you send card content to us when making an inquiry, we may handle that information as part of the inquiry." },
    ],
  },
  {
    heading: "2. How we use information",
    blocks: [
      { type: "p", text: "Japan First Move may use information for the following purposes:" },
      {
        type: "list",
        items: [
          "To provide, operate, maintain, and improve Japan First Move",
          "To provide Custom Food Card and related digital content",
          "To confirm purchases and payment status",
          "To respond to inquiries and support requests",
          "To analyze website usage and improve usability",
          "To prevent fraud, abuse, unauthorized access, or security issues",
          "To comply with legal obligations",
          "To protect the rights, safety, and interests of users, Japan First Move, or third parties",
        ],
      },
    ],
  },
  {
    heading: "3. Payment processing",
    blocks: [
      { type: "p", text: "Payments for Custom Food Card are processed by Stripe." },
      { type: "p", text: "When you make a purchase, payment information may be collected and processed directly by Stripe in accordance with Stripe’s terms and privacy policy." },
      { type: "p", text: "Japan First Move does not collect or store your full credit card number." },
    ],
  },
  {
    heading: "4. Analytics and cookies",
    blocks: [
      { type: "p", text: "Japan First Move may use Google Analytics or similar analytics tools to understand how users use the website and to improve the service." },
      { type: "p", text: "These tools may use cookies or similar technologies to collect information such as pages viewed, access time, device information, browser information, approximate location, and usage patterns." },
      { type: "p", text: "Analytics is disabled until you select “Accept cookies” in the cookie notice. You can decline analytics or change your choice later through “Cookie Settings” in the footer. Declining optional analytics cookies does not prevent you from using the website or purchasing Custom Food Card." },
      { type: "p", text: "If you accept analytics cookies, limited campaign information such as source, medium, campaign, and link placement may be associated with a checkout reference to measure campaign performance. Selected ingredients, card purpose, allergy or dietary details, and generated card content are not included in this campaign information." },
    ],
  },
  {
    heading: "5. Custom Food Card information",
    blocks: [
      { type: "p", text: "Custom Food Card is designed to create card content in the browser." },
      { type: "p", text: "Japan First Move does not provide user accounts and does not intentionally store your card content in a server-side database." },
      { type: "p", text: "The card content may be temporarily processed in your browser to create, display, save, or share the card." },
      { type: "p", text: "If you send card content, screenshots, or related information to Japan First Move when making an inquiry, we may handle that information as part of the inquiry and support process." },
    ],
  },
  {
    heading: "6. Sharing information with third parties",
    blocks: [
      { type: "p", text: "Japan First Move may share or disclose information in the following cases:" },
      {
        type: "list",
        items: [
          "With service providers necessary to operate the website, process payments, provide analytics, host the website, or respond to inquiries",
          "When required by law, regulation, legal process, or governmental request",
          "When necessary to protect the rights, safety, property, or interests of users, Japan First Move, or third parties",
          "With the user’s consent",
        ],
      },
      { type: "p", text: "Japan First Move does not sell users’ personal information." },
    ],
  },
  {
    heading: "7. Data retention",
    blocks: [
      { type: "p", text: "Japan First Move keeps personal information only for as long as necessary for the purposes described in this Privacy Policy, unless a longer retention period is required or permitted by law." },
      { type: "p", text: "Inquiry records, payment-related records, and legal or accounting records may be retained as necessary for support, dispute resolution, fraud prevention, legal compliance, and business recordkeeping." },
    ],
  },
  {
    heading: "8. Security",
    blocks: [
      { type: "p", text: "Japan First Move takes reasonable measures to protect information against unauthorized access, loss, misuse, alteration, or disclosure." },
      { type: "p", text: "However, no method of transmission over the internet or electronic storage is completely secure. Japan First Move cannot guarantee absolute security." },
    ],
  },
  {
    heading: "9. Your rights",
    blocks: [
      { type: "p", text: "Depending on applicable law, you may have the right to request disclosure, correction, deletion, suspension of use, or other handling of your personal information." },
      { type: "p", text: "If you wish to make a request regarding your personal information, please contact us using the contact information provided on this site." },
    ],
  },
  {
    heading: "10. International users",
    blocks: [
      { type: "p", text: "Japan First Move is operated from Japan. If you access the website from outside Japan, your information may be processed in Japan or in other countries where our service providers operate." },
      { type: "p", text: "By using Japan First Move, you understand that your information may be processed outside your country or region of residence." },
    ],
  },
  {
    heading: "11. Changes to this Privacy Policy",
    blocks: [
      { type: "p", text: "Japan First Move may update this Privacy Policy from time to time. The updated version will be posted on this page with the updated date." },
    ],
  },
  {
    heading: "12. Contact",
    blocks: [
      { type: "p", text: "If you have any questions about this Privacy Policy or the handling of personal information, please contact us at:" },
      { type: "p", text: supportEmail },
    ],
  },
];

const privacyJapaneseIntro = [
  "Japan First Moveは、利用者のプライバシーを尊重します。本プライバシーポリシーは、Japan First Moveのウェブサイト、ガイド、フレーズ、サンプルカード、Custom Food Card、その他関連するデジタルコンテンツを利用する際に、Japan First Moveがどのような情報を取得、利用、保存、共有するかを説明するものです。",
  "情報の取扱いおよび利用者が選択できる事項をご確認いただくため、本プライバシーポリシーをお読みください。",
];

const privacyJapaneseSections = [
  {
    heading: "1. 取得する情報",
    blocks: [
      { type: "p", text: "Japan First Moveは、以下の情報を取得する場合があります。" },
      { type: "h3", text: "利用者が提供する情報" },
      { type: "p", text: "利用者がメールその他の方法で問い合わせを行う場合、メールアドレス、氏名、問い合わせ内容、その他利用者が任意で記載した情報を取得する場合があります。" },
      { type: "h3", text: "決済に関連する情報" },
      { type: "p", text: "決済はStripeを通じて処理されます。Japan First Moveは、利用者のクレジットカード番号全体を取得または保存しません。" },
      { type: "p", text: "Japan First Moveは、購入確認、サポート対応、決済上の問題への対応、不正防止、法令上の義務への対応のために必要な範囲で、決済状況、取引識別子、購入日時、決済事業者の記録など、限定的な決済関連情報を受領または確認する場合があります。" },
      { type: "h3", text: "利用状況およびアクセス情報" },
      { type: "p", text: "Japan First Moveは、IPアドレス、ブラウザの種類、端末の種類、OS、閲覧ページ、参照元ページ、アクセス日時、おおよその位置情報、その他のアクセス解析データなどの技術情報および利用状況に関する情報を取得する場合があります。" },
      { type: "h3", text: "Custom Food Cardに関する情報" },
      { type: "p", text: "Custom Food Cardは、ブラウザ上でカード内容を作成する設計です。Japan First Moveは、ユーザーアカウントを提供せず、カード内容をサーバー上のデータベースに意図的に保存しません。" },
      { type: "p", text: "ただし、利用者が問い合わせ時にカード内容をJapan First Moveへ送信した場合、その情報を問い合わせ対応の一部として取り扱う場合があります。" },
    ],
  },
  {
    heading: "2. 情報の利用目的",
    blocks: [
      { type: "p", text: "Japan First Moveは、取得した情報を以下の目的で利用する場合があります。" },
      {
        type: "list",
        items: [
          "Japan First Moveの提供、運営、維持、改善のため",
          "Custom Food Cardおよび関連するデジタルコンテンツを提供するため",
          "購入および決済状況を確認するため",
          "問い合わせおよびサポート依頼に対応するため",
          "ウェブサイトの利用状況を分析し、利便性を改善するため",
          "不正利用、権限のないアクセス、セキュリティ上の問題を防止するため",
          "法令上の義務に対応するため",
          "利用者、Japan First Move、または第三者の権利、安全、利益を保護するため",
        ],
      },
    ],
  },
  {
    heading: "3. 決済処理について",
    blocks: [
      { type: "p", text: "Custom Food Cardの決済はStripeによって処理されます。" },
      { type: "p", text: "利用者が購入を行う場合、決済情報はStripeの利用規約およびプライバシーポリシーに従って、Stripeにより直接取得および処理される場合があります。" },
      { type: "p", text: "Japan First Moveは、利用者のクレジットカード番号全体を取得または保存しません。" },
    ],
  },
  {
    heading: "4. アクセス解析およびCookieについて",
    blocks: [
      { type: "p", text: "Japan First Moveは、ウェブサイトの利用状況を把握し、サービスを改善するために、Google Analyticsその他類似のアクセス解析ツールを利用する場合があります。" },
      { type: "p", text: "これらのツールは、Cookieその他類似の技術を使用して、閲覧ページ、アクセス日時、端末情報、ブラウザ情報、おおよその位置情報、利用傾向などの情報を取得する場合があります。" },
      { type: "p", text: "アクセス解析は、Cookie通知で「Accept cookies」を選択するまで無効です。利用者はアクセス解析を拒否でき、フッターの「Cookie Settings」から後で選択を変更できます。任意のアクセス解析Cookieを拒否しても、ウェブサイトの利用またはCustom Food Cardの購入には影響しません。" },
      { type: "p", text: "利用者がアクセス解析Cookieに同意した場合、キャンペーン効果を測定するため、参照元、メディア、キャンペーン、リンク掲載場所などの限定的なキャンペーン情報を決済参照情報に関連付ける場合があります。このキャンペーン情報には、選択した食材、カードの目的、アレルギーまたは食事上の事情、生成したカード内容は含まれません。" },
    ],
  },
  {
    heading: "5. Custom Food Cardに関する情報",
    blocks: [
      { type: "p", text: "Custom Food Cardは、ブラウザ上でカード内容を作成する設計です。" },
      { type: "p", text: "Japan First Moveは、ユーザーアカウントを提供せず、カード内容をサーバー上のデータベースに意図的に保存しません。" },
      { type: "p", text: "カード内容は、カードの作成、表示、保存、共有のために、利用者のブラウザ上で一時的に処理される場合があります。" },
      { type: "p", text: "利用者が問い合わせ時にカード内容、スクリーンショット、または関連情報をJapan First Moveへ送信した場合、その情報を問い合わせ対応およびサポート対応の一部として取り扱う場合があります。" },
    ],
  },
  {
    heading: "6. 第三者への情報提供",
    blocks: [
      { type: "p", text: "Japan First Moveは、以下の場合に情報を第三者に共有または開示する場合があります。" },
      {
        type: "list",
        items: [
          "ウェブサイトの運営、決済処理、アクセス解析、ホスティング、問い合わせ対応に必要なサービス提供者へ共有する場合",
          "法令、規制、法的手続、公的機関からの要請に基づき必要な場合",
          "利用者、Japan First Move、または第三者の権利、安全、財産、利益を保護するために必要な場合",
          "利用者の同意がある場合",
        ],
      },
      { type: "p", text: "Japan First Moveは、利用者の個人情報を販売しません。" },
    ],
  },
  {
    heading: "7. 情報の保存期間",
    blocks: [
      { type: "p", text: "Japan First Moveは、本プライバシーポリシーに記載された目的のために必要な期間、または法令上必要もしくは認められる期間に限り、個人情報を保存します。" },
      { type: "p", text: "問い合わせ記録、決済関連記録、法務・会計上の記録は、サポート対応、紛争対応、不正防止、法令遵守、事業上の記録管理のために必要な範囲で保存する場合があります。" },
    ],
  },
  {
    heading: "8. 安全管理",
    blocks: [
      { type: "p", text: "Japan First Moveは、情報への不正アクセス、紛失、不正利用、改ざん、漏えい等を防止するため、合理的な安全管理措置を講じます。" },
      { type: "p", text: "ただし、インターネット上の送信または電子的な保存方法に完全な安全性を保証できるものではありません。Japan First Moveは、絶対的な安全性を保証するものではありません。" },
    ],
  },
  {
    heading: "9. 利用者の権利",
    blocks: [
      { type: "p", text: "適用される法令に基づき、利用者は自身の個人情報について、開示、訂正、削除、利用停止、その他の取扱いに関する請求を行うことができる場合があります。" },
      { type: "p", text: "個人情報に関する請求を希望する場合は、本サイトに記載のお問い合わせ先までご連絡ください。" },
    ],
  },
  {
    heading: "10. 国外からの利用について",
    blocks: [
      { type: "p", text: "Japan First Moveは日本から運営されています。利用者が日本国外から本サイトにアクセスする場合、利用者の情報は日本またはJapan First Moveが利用するサービス提供者の所在国において処理される場合があります。" },
      { type: "p", text: "Japan First Moveを利用することにより、利用者は、自身の情報が居住国または地域の外で処理される場合があることを理解したものとします。" },
    ],
  },
  {
    heading: "11. 本プライバシーポリシーの変更",
    blocks: [
      { type: "p", text: "Japan First Moveは、本プライバシーポリシーを必要に応じて変更する場合があります。変更後の内容は、更新日とともに本ページに掲載します。" },
    ],
  },
  {
    heading: "12. お問い合わせ",
    blocks: [
      { type: "p", text: "本プライバシーポリシーまたは個人情報の取扱いに関するお問い合わせは、以下の連絡先までお願いいたします。" },
      { type: "p", text: supportEmail },
    ],
  },
];

function privacyBlockMarkup(block) {
  if (block.type === "h3") {
    return `<h3>${escapeHtml(block.text)}</h3>`;
  }

  if (block.type === "list") {
    return `<ul>${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }

  return `<p>${block.text === supportEmail ? supportEmailLinkMarkup() : escapeHtml(block.text)}</p>`;
}

function privacySectionMarkup(section) {
  return `
    <section class="legal-section">
      <h2>${escapeHtml(section.heading)}</h2>
      ${section.blocks.map(privacyBlockMarkup).join("")}
    </section>
  `;
}

function privacyLanguageMarkup({ title, titleId, lang, updated, intro, sections }) {
  return `
    <div class="privacy-language" ${lang ? `lang="${lang}" ` : ""}aria-labelledby="${titleId}">
      <section class="legal-section">
        <h2 id="${titleId}">${escapeHtml(title)}</h2>
        <p class="legal-page-updated">${escapeHtml(updated)}</p>
        ${intro.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
      </section>
      ${sections.map(privacySectionMarkup).join("")}
    </div>
  `;
}

function privacyPageMarkup() {
  return `
    ${privacyLanguageMarkup({
      title: "Privacy Policy",
      titleId: "privacy-english-title",
      updated: "Last updated: July 31, 2026",
      intro: privacyEnglishIntro,
      sections: privacyEnglishSections,
    })}
    ${privacyLanguageMarkup({
      title: "プライバシーポリシー",
      titleId: "privacy-japanese-title",
      lang: "ja",
      updated: "最終更新日：2026年7月31日",
      intro: privacyJapaneseIntro,
      sections: privacyJapaneseSections,
    })}
  `;
}

function renderPrivacyPage() {
  const title = "Privacy Policy";
  document.title = `${title} | Japan First Move`;
  app.innerHTML = `
    <div class="page-shell legal-page privacy-page layout-container">
      <header class="legal-page-header content-container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>${title}</span></nav>
        <h1>${title}</h1>
      </header>
      <article class="legal-page-content content-container">
        ${privacyPageMarkup()}
      </article>
    </div>
  `;
}

const legalNoticeEnglishSections = [
  {
    heading: "Trade name (site name):",
    paragraphs: ["Japan First Move"],
  },
  {
    heading: "Seller’s name, address, and phone number:",
    paragraphs: [
      "In accordance with Japan’s Act on Specified Commercial Transactions, the seller’s name, address, and phone number will be disclosed without delay by email upon request before purchase.",
    ],
  },
  {
    heading: "Please contact us at:",
    paragraphs: ["support@japanfirstmove.com"],
  },
  {
    heading: "Product:",
    paragraphs: ["Custom Food Card"],
  },
  {
    heading: "Product description:",
    paragraphs: [
      "Custom Food Card is a browser-based digital product that helps travelers create a simple Japanese food communication card for food restrictions, allergies, dietary needs, or preferences.",
    ],
  },
  {
    heading: "Selling price:",
    paragraphs: [
      "USD $7.99, tax included.",
      "The selling price is also shown on the purchase or checkout screen before payment.",
    ],
  },
  {
    heading: "Additional fees:",
    paragraphs: [
      "No shipping fees apply because this is a digital product.",
      "Users are responsible for any internet connection fees, data charges, currency conversion fees, foreign transaction fees, or other fees charged by their device, internet provider, card issuer, payment provider, or financial institution.",
    ],
  },
  {
    heading: "Payment method:",
    paragraphs: [
      "Payment is processed through Stripe Checkout.",
      "Available payment methods are shown on the checkout screen.",
    ],
  },
  {
    heading: "Payment timing:",
    paragraphs: ["Payment is charged at the time of purchase."],
  },
  {
    heading: "Delivery timing:",
    paragraphs: ["After payment is completed and verified, the digital product becomes available immediately in the browser. Users can create, view, and save the Custom Food Card as an image in the browser."],
  },
  {
    heading: "Refunds and cancellations:",
    paragraphs: [
      "Custom Food Card is a digital product that can be created, displayed, saved, and used immediately after purchase.",
      "Due to the nature of digital products, refunds and cancellations are generally not available after purchase, except where required by applicable law or where there is a clear payment processing error, such as an incorrect charge or duplicate charge.",
      "Please review your selected ingredients, card purpose, and purchase details carefully before completing your purchase.",
    ],
  },
  {
    heading: "System requirements:",
    paragraphs: [
      "Custom Food Card is a browser-based digital product. A smartphone, tablet, or computer with an internet connection and a modern web browser is required.",
      "Image saving and sharing features may depend on your device, browser, operating system, and settings.",
    ],
  },
  {
    heading: "Notes:",
    paragraphs: [
      "Custom Food Card is a communication aid only. It does not guarantee food safety, allergy safety, ingredient accuracy, allergen-free meals, or restaurant acceptance, or that restaurant staff will understand or follow the card.",
      "Please also review our Terms of Use, Disclaimer, and Privacy Policy before purchase.",
    ],
  },
];

const legalNoticeJapaneseSections = [
  {
    heading: "屋号（サイト名）：",
    paragraphs: ["Japan First Move"],
  },
  {
    heading: "販売事業者の氏名・住所・電話番号：",
    paragraphs: [
      "特定商取引法に基づき、販売事業者の氏名、住所および電話番号については、購入前に請求があった場合、遅滞なく電子メールにて開示いたします。",
    ],
  },
  {
    heading: "お問い合わせ先：",
    paragraphs: ["support@japanfirstmove.com"],
  },
  {
    heading: "商品名：",
    paragraphs: ["Custom Food Card"],
  },
  {
    heading: "商品内容：",
    paragraphs: [
      "Custom Food Cardは、食事制限、アレルギー、食事上の希望などを日本語で伝えるためのカードを作成できる、ブラウザ上で利用するデジタル商品です。",
    ],
  },
  {
    heading: "販売価格：",
    paragraphs: [
      "7.99米ドル、税込。",
      "販売価格は、決済前の購入画面またはチェックアウト画面にも表示されます。",
    ],
  },
  {
    heading: "販売価格以外に必要な料金：",
    paragraphs: [
      "本商品はデジタル商品のため、送料はかかりません。",
      "ただし、インターネット接続料、通信料、為替換算手数料、海外取引手数料、カード発行会社・決済事業者・金融機関等が定める手数料等は、利用者の負担となります。",
    ],
  },
  {
    heading: "支払方法：",
    paragraphs: [
      "Stripe Checkoutを通じて決済を行います。",
      "利用可能な支払方法は、決済画面に表示されます。",
    ],
  },
  {
    heading: "支払時期：",
    paragraphs: ["購入時に決済されます。"],
  },
  {
    heading: "商品の提供時期：",
    paragraphs: ["決済完了および確認後、ブラウザ上で直ちに利用可能となります。利用者は、ブラウザ上でCustom Food Cardを作成、表示し、画像として保存できます。"],
  },
  {
    heading: "返金・キャンセルについて：",
    paragraphs: [
      "Custom Food Cardは、購入後すぐに作成・表示・保存・利用できるデジタル商品です。",
      "デジタル商品の性質上、購入後の返金・キャンセルは原則としてお受けできません。ただし、適用法令により必要な場合、または誤請求や重複請求など明らかな決済処理上の誤りがある場合を除きます。",
      "購入前に、選択した食材、カードの用途、および購入内容を必ずご確認ください。",
    ],
  },
  {
    heading: "動作環境：",
    paragraphs: [
      "Custom Food Cardは、ブラウザ上で利用するデジタル商品です。インターネット接続が可能なスマートフォン、タブレット、またはパソコンと、最新のWebブラウザが必要です。",
      "画像の保存・共有機能は、端末、ブラウザ、OS、設定等により利用できない場合があります。",
    ],
  },
  {
    heading: "注意事項：",
    paragraphs: [
      "Custom Food Cardは、コミュニケーションを補助するためのツールです。食品の安全性、アレルギー対応、食材情報の正確性、アレルゲン不使用の食事、飲食店での受け入れ、店舗スタッフがカードを理解または対応することを保証するものではありません。",
      "購入前に、利用規約、免責事項、プライバシーポリシーもあわせてご確認ください。",
    ],
  },
];

function legalNoticeParagraphMarkup(paragraph) {
  if (paragraph === supportEmail) {
    return supportEmailLinkMarkup();
  }

  if (paragraph === "Please also review our Terms of Use, Disclaimer, and Privacy Policy before purchase.") {
    return `Please also review our ${legalNoticePageLinkMarkup("Terms of Use", "/terms")}, ${legalNoticePageLinkMarkup("Disclaimer", "/disclaimer")}, and ${legalNoticePageLinkMarkup("Privacy Policy", "/privacy")} before purchase.`;
  }

  if (paragraph === "購入前に、利用規約、免責事項、プライバシーポリシーもあわせてご確認ください。") {
    return `購入前に、${legalNoticePageLinkMarkup("利用規約", "/terms")}、${legalNoticePageLinkMarkup("免責事項", "/disclaimer")}、${legalNoticePageLinkMarkup("プライバシーポリシー", "/privacy")}もあわせてご確認ください。`;
  }

  return escapeHtml(paragraph);
}

function legalNoticePageLinkMarkup(label, href) {
  return `<a class="legal-contact-link" href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
}

function legalNoticeSectionMarkup(section) {
  return `
    <div class="legal-notice-row">
      <dt>${escapeHtml(section.heading)}</dt>
      <dd>${section.paragraphs.map((paragraph) => `<p>${legalNoticeParagraphMarkup(paragraph)}</p>`).join("")}</dd>
    </div>
  `;
}

function legalNoticeLanguageMarkup({ title, titleId, lang, updated, intro, sections }) {
  return `
    <div class="legal-notice-language" ${lang ? `lang="${lang}" ` : ""}aria-labelledby="${titleId}">
      <section class="legal-notice-intro">
        <h2 id="${titleId}">${escapeHtml(title)}</h2>
        <p class="legal-page-updated">${escapeHtml(updated)}</p>
        <p>${escapeHtml(intro)}</p>
      </section>
      <dl class="legal-notice-list">
        ${sections.map(legalNoticeSectionMarkup).join("")}
      </dl>
    </div>
  `;
}

function renderLegalNoticePage() {
  const title = "Legal Notice";
  document.title = `${title} | Japan First Move`;
  app.innerHTML = `
    <div class="page-shell legal-page legal-notice-page layout-container">
      <header class="legal-page-header content-container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>${title}</span></nav>
        <h1>${title}</h1>
      </header>
      <article class="legal-page-content content-container">
        ${legalNoticeLanguageMarkup({
          title: "Legal Notice under Japan’s Act on Specified Commercial Transactions",
          titleId: "legal-notice-english-title",
          updated: "Last updated: July 31, 2026",
          intro: "This page provides information required under Japan’s Act on Specified Commercial Transactions for the paid Custom Food Card service provided by Japan First Move.",
          sections: legalNoticeEnglishSections,
        })}
        ${legalNoticeLanguageMarkup({
          title: "特定商取引法に基づく表記",
          titleId: "legal-notice-japanese-title",
          lang: "ja",
          updated: "最終更新日：2026年7月31日",
          intro: "本ページは、Japan First Moveが提供する有料サービス「Custom Food Card」について、特定商取引法に基づき必要な事項を表示するものです。",
          sections: legalNoticeJapaneseSections,
        })}
      </article>
    </div>
  `;
}

const faqItems = [
  {
    category: "about",
    question: "What is Japan First Move?",
    answer: "Japan First Move is a simple travel guide that helps you know what to do first in common situations in Japan.",
  },
  {
    category: "about",
    question: "Is this a translation app?",
    answer: "No. It is not a live translation app. It gives short, practical steps and phrases for common travel moments.",
  },
  {
    category: "about",
    question: "Is this an official travel service?",
    answer: "No. Japan First Move is an independent guide and is not affiliated with public transport, restaurants, shrines, government services, or other organizations.",
  },
  {
    category: "using",
    question: "Can I use it offline?",
    answer: "Not fully. Please save important cards, images, or screenshots before you need them.",
  },
  {
    category: "using",
    question: "Is the information always up to date?",
    answer: "We try to keep the guide useful, but rules, prices, services, opening hours, and local procedures can change. Always check local signs or ask staff when needed.",
  },
  {
    category: "food-card",
    question: "What is a Custom Food Card?",
    answer: "A Custom Food Card helps you show allergies, dietary needs, ingredients to check, shared tools or oil, or foods you prefer to avoid in Japanese.",
  },
  {
    category: "food-card",
    question: "Is this an allergy safety card?",
    answer: "No. This card is a communication aid. It helps you show your food needs in Japanese, but it does not guarantee food safety.",
  },
  {
    category: "food-card",
    question: "Can restaurants always follow this card?",
    answer: "No. Some restaurants may not be able to confirm ingredients or avoid cross-contact. If they cannot help safely, they may say they cannot serve the dish.",
  },
  {
    category: "food-card",
    question: "Does this replace asking the staff?",
    answer: "No. Please still ask the staff to confirm ingredients and preparation.",
  },
  {
    category: "food-card",
    question: "Do I need an app to use the Food Card?",
    answer: "No. You can use it in your browser. After creating a card, you can save it as an image.",
  },
  {
    category: "saving",
    question: "I can’t save the image on my phone. What should I do?",
    answer: "Press and hold the card image, then choose “Save to Photos” or a similar option. If your browser does not save it, try “Download PNG.” You can also take a screenshot and show that to staff.",
  },
  {
    category: "saving",
    question: "Can I share the card by email or message?",
    answer: "We recommend saving the image to your phone first, then sharing the saved image if needed. Some browsers may not share temporary preview images correctly.",
  },
];

const faqCategories = [
  { id: "food-card", title: "Custom Food Card" },
  { id: "saving", title: "Saving images" },
  { id: "about", title: "About Japan First Move" },
  { id: "using", title: "Using the guide" },
];

function renderAboutPage() {
  const title = "About Japan First Move";
  document.title = `${title} | Japan First Move`;
  app.innerHTML = `
    <div class="page-shell about-page layout-container">
      <header class="about-page-header content-container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>About</span></nav>
        <h1>${title}</h1>
        <p class="lead">Japan gets easier—and more interesting—once you know what to do first and what to notice next.</p>
        <p>Japan First Move helps travelers take the first step in unfamiliar situations, then look a little closer at the everyday life happening around them.</p>
      </header>

      <div class="about-page-content content-container">
        <section aria-labelledby="about-why">
          <h2 id="about-why">Why I started Japan First Move</h2>
          <p>I have been seeing more international visitors even in the area where I live. It makes me happy to see people enjoying Japan.</p>
          <p>At the same time, there are situations in Japan that can confuse even Japanese people. Whenever I notice one, I find myself thinking: if this feels unclear to us, it must be even more confusing for someone visiting from another country.</p>
          <p>Another important moment came when I went out to eat with a friend who had dietary restrictions. Japanese food can include plenty of vegetables and dishes that appear light or simple, but choosing from a menu was much harder than I had expected.</p>
          <p>Ingredients such as dashi, broth, sauces, and seasonings are not always obvious. For vegetarians and people with other dietary needs, finding something suitable can require more explanation than the menu provides.</p>
          <p>Those experiences became the starting point for Japan First Move.</p>
        </section>

        <section aria-labelledby="about-conversation">
          <h2 id="about-conversation">A guide should help start a conversation</h2>
          <p>Japan First Move is not meant to replace every interaction with a guide, a card, or a translation.</p>
          <p>Showing a phrase can solve an immediate problem, but I hope it can also become the beginning of a small conversation. Understanding each other—even just a little—is often more valuable than simply getting the correct answer.</p>
          <p>Sometimes visitors want to ask but do not know how. Sometimes Japanese people want to help or talk but cannot find the words either.</p>
          <p>A simple phrase, gesture, or card can give both people the opening they need. If that small first move helps everyone feel a little more comfortable, then the guide has done what I hoped it would do.</p>
        </section>

        <section aria-labelledby="about-explore">
          <h2 id="about-explore">Two ways to explore Japan</h2>
          <p><strong>First Moves</strong> give you quick, practical help when you need to know what to do next.</p>
          <p><a href="/everyday-japan"><strong>Everyday Japan</strong></a> looks beyond the immediate problem and explores supermarkets, food, sounds, routines, and other ordinary parts of life in Japan.</p>
          <p>One helps you move forward. The other helps you understand what is happening around you.</p>
        </section>

        <section aria-labelledby="about-articles">
          <h2 id="about-articles">How the articles are made</h2>
          <p>Articles combine practical research with firsthand observations of everyday life in Japan.</p>
          <p>Official sources are used when rules, safety, public services, or other important details need to be confirmed. Information may also be updated when services, customs, or local procedures change.</p>
          <p>Japan is not exactly the same everywhere. Experiences can vary by region, shop, facility, season, and person. Personal observations are included as a perspective—not as a rule that applies to everyone.</p>
        </section>

        <section aria-labelledby="about-independent">
          <h2 id="about-independent">An independent guide</h2>
          <p>Japan First Move is independently created and edited. It is not affiliated with transport operators, restaurants, shops, government services, or tourism organizations unless clearly stated.</p>
          <p>The site is designed as a practical travel companion, not an official information service. For important decisions, always check current local information and ask staff when needed.</p>
        </section>

        <section class="about-contact" aria-labelledby="about-contact">
          <h2 id="about-contact">Questions or corrections?</h2>
          <p>If you notice something that may have changed, or think an explanation could be clearer, please contact:</p>
          <p>${supportEmailLinkMarkup()}</p>
        </section>
      </div>
    </div>
  `;
}

function renderFaqPage() {
  const title = "FAQ";
  document.title = `${title} | Japan First Move`;
  app.innerHTML = `
    <div class="page-shell legal-page faq-page layout-container">
      <header class="legal-page-header content-container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>${title}</span></nav>
        <h1>${title}</h1>
        <p class="faq-page-lead">Find answers about Japan First Move, Custom Food Cards, saving images, and using the guide while traveling in Japan.</p>
      </header>
      <div class="faq-list content-container">
        ${faqCategories
          .map(
            (category) => `
              <section class="faq-category" aria-labelledby="faq-category-${category.id}">
                <h2 id="faq-category-${category.id}">${escapeHtml(category.title)}</h2>
                <div class="faq-category-items">
                  ${faqItems
                    .filter((item) => item.category === category.id)
                    .map(
                      (item) => `
                        <article class="faq-item">
                          <div class="faq-question">
                            <span class="faq-label faq-label-question" aria-hidden="true">Q.</span>
                            <h3>${escapeHtml(item.question)}</h3>
                          </div>
                          <div class="faq-answer">
                            <span class="faq-label faq-label-answer" aria-hidden="true">A.</span>
                            <p>${escapeHtml(item.answer)}</p>
                          </div>
                        </article>
                      `,
                    )
                    .join("")}
                </div>
              </section>
            `,
          )
          .join("")}
      </div>
    </div>
  `;
}

function renderHeaderOptions() {
  document.title = "Header Options | Japan First Move";
  app.innerHTML = `
    <div class="page-shell header-options-page">
      <header class="category-page-header">
        <p class="eyebrow">Design check</p>
        <h1>Header & logo directions</h1>
        <p class="lead">Three quick directions for the mobile header. Pick the mood first, then we can polish the exact logo.</p>
      </header>

      <section class="header-option-list" aria-label="Header design options">
        <article class="header-option-card">
          <p class="header-option-label">A / Wordmark</p>
          <div class="header-mock header-mock-wordmark">
            <span class="header-mock-mark header-mock-j" aria-hidden="true"></span>
            <span class="header-mock-copy">
              <strong>Japan First Move</strong>
            </span>
          </div>
          <p>Best for first-time visitors. The service name is clear, simple, and easiest to remember.</p>
        </article>

        <article class="header-option-card">
          <p class="header-option-label">B / Mizuhiki</p>
          <div class="header-mock header-mock-mizuhiki">
            <span class="header-mock-mark header-mock-knot" aria-hidden="true"></span>
            <span class="header-mock-copy">
              <strong>Japan First Move</strong>
            </span>
          </div>
          <p>More Japanese and warmer. Good if we want the header to connect with the first-view artwork.</p>
        </article>

        <article class="header-option-card">
          <p class="header-option-label">C / Stamp</p>
          <div class="header-mock header-mock-stamp">
            <span class="header-mock-mark header-mock-jfm" aria-hidden="true">JFM</span>
            <span class="header-mock-copy">
              <strong>Japan First Move</strong>
            </span>
          </div>
          <p>Most app-like. Strong as an icon, but it needs the full name beside it so new users understand it.</p>
        </article>
      </section>
    </div>
  `;
}

function renderNotFound() {
  document.title = "Not Found | Japan First Move";
  app.innerHTML = `
    <div class="page-shell not-found">
      <div>
        <p class="eyebrow">Not found</p>
        <h1>That first move is not here yet.</h1>
        <p class="lead">Try the home page or choose a category.</p>
        <div class="hero-actions">
          <a class="button primary" href="/">Go home</a>
        </div>
      </div>
    </div>
  `;
}

function wireScrollButtons() {
  document.querySelectorAll("[data-scroll-to]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.dataset.scrollTo);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function wireSeasoningDecisionTool() {
  document.querySelectorAll("[data-seasoning-result]").forEach((choice) => {
    choice.addEventListener("toggle", () => {
      if (!choice.open) {
        return;
      }

      analyticsTrack("seasoning_tool_result", {
        choice_id: choice.dataset.seasoningResult || "",
        recommendation_id: choice.dataset.seasoningRecommendation || "",
        page_path: window.location.pathname,
      });
    });
  });
}

function scrollToRouteTarget() {
  const targetId = window.location.hash.slice(1);
  if (!targetId) {
    window.scrollTo(0, 0);
    return;
  }

  let decodedTargetId = targetId;
  try {
    decodedTargetId = decodeURIComponent(targetId);
  } catch {
    // Keep the original hash when it is not valid URI-encoded text.
  }

  const target = document.getElementById(decodedTargetId);
  if (!target) {
    window.scrollTo(0, 0);
    return;
  }

  window.requestAnimationFrame(() => {
    const headerHeight = siteHeader?.getBoundingClientRect().height ?? 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, Math.max(0, targetTop - headerHeight - 16));
  });
}

let foodCardStickyCtaCleanup = null;

function wireFoodCardStickyCta() {
  foodCardStickyCtaCleanup?.();
  foodCardStickyCtaCleanup = null;

  const stickyCta = document.querySelector("[data-food-card-sticky-cta]");
  const articleHeader = document.querySelector(".food-card-article-header");
  const inlineCta = document.querySelector(".food-card-article-create");
  if (!stickyCta || !articleHeader || !inlineCta) {
    return;
  }

  let frameId = 0;
  const updateStickyCta = () => {
    frameId = 0;
    const headerHasPassed = articleHeader.getBoundingClientRect().bottom <= 0;
    const inlineCtaIsAhead = inlineCta.getBoundingClientRect().top > window.innerHeight;
    stickyCta.classList.toggle("is-visible", headerHasPassed && inlineCtaIsAhead);
  };
  const requestUpdate = () => {
    if (!frameId) {
      frameId = window.requestAnimationFrame(updateStickyCta);
    }
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  requestUpdate();

  foodCardStickyCtaCleanup = () => {
    window.removeEventListener("scroll", requestUpdate);
    window.removeEventListener("resize", requestUpdate);
    if (frameId) {
      window.cancelAnimationFrame(frameId);
    }
  };
}

function navSectionFromRoute(parts) {
  if (parts.length === 0) {
    return "home";
  }

  if (parts[0] === "food-card" && parts[1] === "custom") {
    return "custom-food-card";
  }

  if (parts[0] === "guides") {
    if (parts[1] === "food-allergy-card-japan") {
      return "food";
    }
    return guideMap[parts[1]]?.category ?? "";
  }

  return parts[0];
}

function updateNavState(parts) {
  const activeSection = navSectionFromRoute(parts);
  document.querySelectorAll("[data-nav-section]").forEach((link) => {
    const isActive = link.dataset.navSection === activeSection;
    link.classList.toggle("is-active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function router({ restoreCustomFoodCardDraft = false } = {}) {
  currentRouteVisitId += 1;
  closeMobileMenu();
  document.body.classList.remove("is-custom-show-mode");
  document.body.classList.remove("is-custom-sample-mode");
  document.body.classList.remove("is-custom-image-preview-mode");
  document.documentElement.classList.remove("is-custom-image-preview-mode");
  if (customFoodCardState.imagePreviewUrl) {
    URL.revokeObjectURL(customFoodCardState.imagePreviewUrl);
    customFoodCardState.imagePreviewUrl = "";
    customFoodCardState.imagePreviewFile = null;
  }
  document.title = "Japan First Move";
  const parts = routePartsFromPathname();
  const route = parts;
  const params = new URLSearchParams(window.location.search);

  if (route.length === 0 && params.get("checkout") === "cancelled") {
    window.history.replaceState({}, "", "/food-card/custom/?checkout=cancelled");
    startCustomFoodCardCancelled({ returnToPreCheckoutPage: true });
  } else if (route.length === 0) {
    renderHome();
  } else if (route[0] === "food-card" && route[1] === "custom") {
    if (route[2] === "success") {
      startCustomFoodCardSuccess();
    } else if (params.get("checkout") === "cancelled") {
      startCustomFoodCardCancelled({ returnToPreCheckoutPage: true });
    } else {
      startCustomFoodCard({ restoreDraft: restoreCustomFoodCardDraft });
    }
  } else if (route[0] === "food-cards") {
    if (route[1]) {
      renderFoodCardDetail(route[1]);
    } else {
      renderFoodCardsPage();
    }
  } else if (route[0] === "header-options") {
    renderHeaderOptions();
  } else if (route[0] === "disclaimer" || route[0] === "terms") {
    renderLegalPage(route[0]);
  } else if (route[0] === "legal-notice") {
    renderLegalNoticePage();
  } else if (route[0] === "privacy") {
    renderPrivacyPage();
  } else if (route[0] === "about") {
    renderAboutPage();
  } else if (route[0] === "faq") {
    renderFaqPage();
  } else if (route[0] === "everyday-japan") {
    if (route[1] === "japanese-supermarkets") {
      renderJapaneseSupermarketsArticle();
    } else if (route[1] === "japanese-seasonings") {
      renderJapaneseSeasoningsArticle();
    } else if (route[1] === "everyday-sounds") {
      renderEverydaySoundsArticle();
    } else if (route[1] === "why-people-walk-so-much-in-japan") {
      renderWhyPeopleWalkArticle();
    } else if (!route[1]) {
      renderEverydayJapanHub();
    } else {
      renderNotFound();
    }
  } else if (route[0] === "guides") {
    if (route[1] === "food-allergy-card-japan") {
      renderFoodAllergyCardGuide();
    } else {
      renderGuide(route[1]);
    }
  } else {
    renderCategory(route[0]);
  }

  normalizeInternalPageLinks();
  wireScrollButtons();
  wireSeasoningDecisionTool();
  wireFoodCardStickyCta();
  updateNavState(parts);
  scrollToRouteTarget();
  trackCurrentRoute();
}

window.addEventListener("popstate", () => {
  if (customFoodCardScheduleVerifiedReturn()) {
    return;
  }
  router({ restoreCustomFoodCardDraft: false });
});
window.addEventListener("pageshow", () => {
  if (!customFoodCardConsumeCheckoutCancelledReturn()) {
    const isCustomFoodCardBuilder = window.location.pathname.replace(/\/+$/, "") === "/food-card/custom";
    if (isCustomFoodCardBuilder && customFoodCardScheduleVerifiedReturn()) {
      return;
    }
    if (isCustomFoodCardBuilder && customFoodCardState.checkoutStatus === "preparing") {
      customFoodCardResetPendingCheckoutReturn();
      renderCustomFoodCard();
    }
    return;
  }

  window.history.replaceState({}, "", "/food-card/custom/?checkout=cancelled");
  startCustomFoodCardCancelled();
});
router({ restoreCustomFoodCardDraft: true });
