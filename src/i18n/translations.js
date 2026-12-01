/**
 * All user-facing text, in every supported language.
 *
 * Nothing rendered by the site should be written inline in a component — if a
 * string reaches the screen, it belongs here so both languages stay in step.
 *
 * `nav` is keyed by the section ids in `src/data/navigation.js`, and
 * `productDescriptions` by the product ids in `src/data/products.js`.
 */
export const languages = ["ka", "en"];

export const languageNames = {
  ka: { label: "ქართული", short: "GE", flag: "/assets/flags/geo.webp" },
  en: { label: "English", short: "EN", flag: "/assets/flags/gb.svg" },
};

export const copy = {
  ka: {
    soldOut: "არ არის მარაგში",
    documentTitle: "შეფასების ბარათი და გუგლის შეფასების დასადგამი | ReviewCard",

    nav: {
      home: "მთავარი",
      products: "ბარათები",
      how: "როგორ მუშაობს",
      "how-to-order": "როგორ შევუკვეთო",
      delivery: "მიწოდება",
      partners: "პარტნიორები",
      faq: "ხშირი კითხვები",
    },

    hero: "NFC გუგლის შეფასების ბარათები ბიზნესებისთვის",
    intro:
      "გაუმარტივეთ თქვენს კლიენტებს შეფასების დატოვება ReviewCard-ით. ისინი ტელეფონის ერთი შეხებით გადავლენ თქვენი Google შეფასების გვერდზე",
    primary: "შეუკვეთე",

    customersLabel: "ReviewCard-ის მომხმარებლები",
    customerPhotoAlt: "მომხმარებლის ფოტო",

    howTitle: "როგორ მუშაობს",
    stepLabel: "ნაბიჯი",
    steps: [
      ["მომხმარებელი ტელეფონით ეხება ReviewCard-ს"],
      ["ავტომატურად იხსნება თქვენი ბიზნესის შეფასების გვერდი"],
      ["კლიენტი მარტივად ტოვებს შეფასებას"],
    ],

    howToOrder: {
      title: "როგორ შევუკვეთო",
      steps: [
        {
          title: "გამოგვიგზავნეთ ბმული",
          detail: "გამოგვიგზავნეთ Instagram-ის, Facebook-ის ან Google Maps-ის ბმული, რომელიც გსურთ თქვენს ბარათს დაუკავშიროთ.",
        },
        {
          title: "მოგვაწოდეთ თქვენი მონაცემები",
          items: [
            "სახელი და გვარი ან კომპანიის დასახელება",
            "პირადი ნომერი ან კომპანიის საიდენტიფიკაციო ნომერი",
            "ტელეფონის ნომერი",
            "მიწოდების მისამართი",
          ],
        },
        {
          title: "აირჩიეთ გადახდის მეთოდი",
          detail: "გადაიხადეთ წინასწარ საბანკო გადარიცხვით ან კურიერთან, ამანათის მიღებისას.",
        },
      ],
      deliveryLabel: "სულ ესაა!",
      deliveryMessage: "თქვენს შეკვეთას 1-3 დღეში მიიღებთ.",
      messageToOrder: "შესაკვეთად მოგვწერეთ",
    },

    products: "შეარჩიე შენი Google Review ბარათი",
    productsSub:
      "ყველა პროდუქტი ინდივიდუალურად პროგრამირდება შენი ბიზნესისთვის.",
    productNames: {
      card: "Google-ის ოთხკუთხა მისაკრობი",
      stand: "Google-ის დასადგამი",
      sticker: "Google-ის მრგვალი მისაკრობი",
      instagram: "Instagram მისაკრობი",
      facebook: "Facebook მისაკრობი",
    },
    productDescriptions: {
      card: "NFC შეფასების ბარათი, რომელიც ხსნის ბიზნესის Google შეფასების გვერდს.",
      stand: "გუგლის შეფასების დასადგამი კაფეებისთვის, რესტორნებისთვის, სალონებისა და მაღაზიებისთვის.",
      sticker: "კომპაქტური NFC სტიკერი დახლზე, მაგიდაზე ან სხვა ზედაპირზე დასაკრობად.",
      instagram: "ერთი შეხებით ხსნის ბიზნესის Instagram გვერდს.",
      facebook: "ერთი შეხებით ხსნის ბიზნესის Facebook გვერდს.",
    },

    delivery: "მიწოდება მთელ საქართველოში",
    deliveryText:
      "არ აქვს მნიშვნელობა სად მდებარეობს შენი ბიზნესი — ReviewCard-ს საქართველოს ნებისმიერ რეგიონში მოგაწვდით.",
    city: "ქალაქებში",
    cityTime: "1-2 სამუშაო დღე",
    other: "რეგიონებში",
    otherTime: "2–4 სამუშაო დღე",

    deliveryMapTitle: "რუკა - ბიზნესები, რომლებსაც აქვთ ReviewCard საქართველოში",
    deliveryMapLabel: "ReviewCard-ები საქართველოს მასშტაბით",

    partners: "ბიზნესები, რომლებმაც ReviewCard აირჩიეს",
    partnerLogoPlaceholder: "ლოგო",

    faqTitle: "ხშირად დასმული კითხვები",
    faqs: [
      [
        "რა არის შეფასების ბარათი?",
        "შეფასების ბარათი არის NFC ბარათი, რომელსაც კლიენტი ტელეფონით ეხება და ავტომატურად ეხსნება ბიზნესის Google შეფასების გვერდი, რათა მარტივად დატოვოს შეფასება.",
      ],
      [
        "რა არის გუგლის შეფასების დასადგამი?",
        "გუგლის შეფასების დასადგამი არის დახლზე ან მაგიდაზე დასადგმელი NFC დასადგამი კაფეებისა და მაღაზიებისთვის, რომელიც ერთი შეხებით ხსნის ბიზნესის Google შეფასების გვერდს.",
      ],
      [
        "როგორ მუშაობს ReviewCard?",
        "ტელეფონის შეხებით იხსნება მითითებული გვერდი.",
      ],
      [
        "ყველა ტელეფონზე მუშაობს?",
        "მუშაობს თანამედროვე NFC-ის მქონე სმარტფონების უმეტესობაზე.",
      ],
      [
        "სჭირდება მომხმარებელს აპლიკაცია?",
        "არა. დამატებითი აპლიკაცია საჭირო არ არის.",
      ],
      [
        "შეიძლება ჩემს ბიზნესზე დაპროგრამება?",
        "დიახ. თითოეული ReviewCard კონკრეტული ბიზნესისთვის კონფიგურირდება.",
      ],
      [
        "თბილისის გარეთ მიგაქვთ?",
        "დიახ. მიწოდება ხელმისაწვდომია მთელ საქართველოში.",
      ],
      [
        "როგორ შევუკვეთო?",
        "მოგვწერე Instagram-ზე, Facebook-ზე ან WhatsApp-ზე.",
      ],
    ],

    cta: "გინდა ReviewCard შენი ბიზნესისთვის?",
    ctaText: "შეკვეთისთვის მოგვწერე Instagram-ზე, Facebook-ზე ან WhatsApp-ზე.",
    message: "მოგვწერე შეკვეთისთვის",
    where: "სად გირჩევნია მოგვწერო?",
    whereText: "აირჩიე შენთვის მოსახერხებელი პლატფორმა",

    footer:
      "მარტივი გზა მეტი Google შეფასებისა და სოციალური მედიის გამომწერის მისაღებად.",
    footerNav: "ნავიგაცია",
    footerSocial: "სოციალური მედია",
    copyright: "შექმნილია მზარდი ბიზნესებისთვის საქართველოში.",

    a11y: {
      home: "ReviewCard - მთავარი",
      toggleMenu: "მენიუს გახსნა",
      chooseLanguage: "აირჩიე ენა",
      close: "დახურვა",
    },
  },

  en: {
    soldOut: "SOLD OUT",
    documentTitle: "Review Card & Google Review Stand | ReviewCard",

    nav: {
      home: "Home",
      products: "Cards",
      how: "How it works",
      "how-to-order": "How to order",
      delivery: "Delivery",
      partners: "Partners",
      faq: "FAQ",
    },

    hero: "NFC Google review cards for Businesses",
    intro:
      "Make it easy for your customers to leave a review with ReviewCard. They'll be taken to your Google reviews page with a tap of their phone.",
    primary: "Order",

    customersLabel: "ReviewCard customers",
    customerPhotoAlt: "Customer photo",

    howTitle: "How it works",
    stepLabel: "Step",
    steps: [
      ["Tap your phone on ReviewCard"],
      ["The right page opens"],
      ["The customer leaves a review"],
    ],

    howToOrder: {
      title: "How to order",
      steps: [
        {
          title: "Send your link",
          detail: "Send us the Instagram, Facebook, or Google Maps link you want connected to your card.",
        },
        {
          title: "Share your details",
          items: [
            "Name or company name",
            "Personal or company ID number",
            "Phone number",
            "Delivery address",
          ],
        },
        {
          title: "Choose how to pay",
          detail: "Pay in advance by bank transfer, or pay the courier when your package arrives.",
        },
      ],
      deliveryLabel: "That's it!",
      deliveryMessage: "We'll deliver your order in 1–3 days.",
      messageToOrder: "Message us to order",
    },

    products: "Choose your Google Review card",
    productsSub: "Every product is individually programmed for your business.",
    productNames: {
      card: "Google Plate (adhesive)",
      stand: "Google Stand",
      sticker: "Google Sticker (adhesive)",
      instagram: "Instagram Follow Us Card (adhesive)",
      facebook: "Facebook Follow Us Card (adhesive)",
    },
    productDescriptions: {
      card: "NFC card that opens the business's Google review page.",
      stand: "A stand for cafés, restaurants, salons and stores.",
      sticker: "A compact NFC sticker for counters, tables or other surfaces.",
      instagram: "Opens the business's Instagram page with one tap.",
      facebook: "Opens the business's Facebook page with one tap.",
    },

    delivery: "Delivery across all of Georgia",
    deliveryText:
      "Wherever your business is located, we deliver ReviewCard to every region of Georgia.",
    city: "Major cities",
    cityTime: "1-2 working days",
    other: "Other locations",
    otherTime: "2–4 working days",

    deliveryMapTitle: "Map — businesses using ReviewCard across Georgia",
    deliveryMapLabel: "ReviewCard across Georgia",

    partners: "Businesses that chose ReviewCard",
    partnerLogoPlaceholder: "LOGO",

    faqTitle: "Frequently asked questions",
    faqs: [
      [
        "What is a review card?",
        "A review card is an NFC card your customer taps with their phone, which automatically opens your business's Google review page so they can leave a review.",
      ],
      [
        "What is a Google review stand?",
        "A Google review stand is a counter or table NFC stand for cafés and stores that opens your business's Google review page with one tap.",
      ],
      [
        "How does ReviewCard work?",
        "Tapping the phone opens the configured page.",
      ],
      [
        "Does it work on every phone?",
        "It works with most modern NFC-enabled smartphones.",
      ],
      [
        "Does the customer need an app?",
        "No. No additional app is required.",
      ],
      [
        "Can it be programmed for my business?",
        "Yes. Each ReviewCard is configured for the specific business.",
      ],
      [
        "Do you deliver outside Tbilisi?",
        "Yes. Delivery is available across Georgia.",
      ],
      ["How do I order?", "Message us on Instagram, Facebook or WhatsApp."],
    ],

    cta: "Want ReviewCard for your business?",
    ctaText: "To order, message us on Instagram, Facebook or WhatsApp.",
    message: "Message us to order",
    where: "Where would you like to message us?",
    whereText: "Choose the platform that works best for you.",

    footer:
      "A simple way to get more Google reviews and social media followers.",
    footerNav: "Navigation",
    footerSocial: "Social media",
    copyright: "Made for growing businesses in Georgia.",

    a11y: {
      home: "ReviewCard — Home",
      toggleMenu: "Open menu",
      chooseLanguage: "Choose language",
      close: "Close",
    },
  },
};
