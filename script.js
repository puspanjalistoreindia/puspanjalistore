(() => {
  const WHATSAPP_NUMBER = "916003973667";
  const STORAGE_KEY = "puspanjali_lang";
  const LANG_ORDER = ["en", "hi", "as"];

  const translations = {
    en: {
      pageTitle: "Puspanjali | পুষ্পাঞ্জলি — Puja Essentials · Sollong (Dolapani), Nagaon",
      brandScript: "পুষ্পাঞ্জলি",
      silghatCaption: "Sri Sri Kamakhya Dewaloy, Silghat (1745 CE)",
      silghatKicker: "Silghat · Kaliabor, Nagaon, Assam",
      silghatTitle:
        "Kamakhya Silghat Shaktipeeth — Darshan & Puja Samagri Guidance",
      silghatDesc:
        "Visiting the sacred 1745 CE Sri Sri Kamakhya Dewaloy? Message us directly for darshan timing, route tips, and authentic puja samagri guidance.",
      guideMeCta: "Guide Me",
      heroLocation: "Sollong (Dolapani) · Nagaon, Assam 782143",
      heroTitle: "Sacred essentials for every home & ceremony.",
      heroSubtitle:
        "Pure dhoop, diyas, garlands, brassware, panchamrit, and yajna samagri — thoughtfully gathered for daily worship, vrat, and festivals across Sollong Dolapani.",
      orderNow: "Order Now",
      sendPujaList: "Send Your Puja List",
      browseLink: "Explore 9 Categories",
      stampTop: "Sollong · Dolapani",
      stampBottom: "5% Less Price Guarantee",
      guaranteeShort: "5% Lower Price Guarantee",
      sealLabel: "LESS PRICE",
      guaranteeTitle: "5% Lower Price Guarantee",
      guaranteeDesc:
        "We guarantee 5% lower prices compared to other local stores on matching puja items & quality.*",
      guaranteeTermsLink: "T&C apply",
      ribbonLocation: "Sollong (Dolapani), Nagaon, Assam",
      itemsEyebrow: "Curated Store Index",
      itemsHeading: "Puja & Festival Essentials",
      catalogIntro:
        "Browse what we keep in stock at our Sollong (Dolapani) store. Tap Order Now on any category to send a ready WhatsApp message.",

      cat1Title: "Incense, Diyas & Wicks",
      cat1Desc:
        "Fragrant dhoop, agarbatti, handmade clay diyas, ghee batti, and cotton wicks for daily evening aarti.",
      cat2Title: "Flowers, Garlands & Tulsi",
      cat2Desc:
        "Fresh marigold garlands, seasonal hibiscus blooms, and sacred tulsi leaves prepared for temple and home altars.",
      cat3Title: "Camphor, Sandalwood & Kumkum",
      cat3Desc:
        "Clean-burning bhimseni camphor, natural chandan sticks and paste, sindoor, haldi, and pure kumkum.",
      cat4Title: "Coconut, Betel Nut & Betel Leaf",
      cat4Desc:
        "Auspicious whole coconuts, fresh green tamul-paan offerings, and whole supari ready for puja and Assamese rituals.",
      cat5Title: "Kalash, Bell & Aarti Items",
      cat5Desc:
        "Solid brass kalash pots, resonant hand bells (ghanta), multi-wick aarti lamps, and dhoop burners built to last.",
      cat6Title: "Puja Thali & Brass Vessels",
      cat6Desc:
        "Complete brass puja thalis, panchapatra sets, katoris, lotas, and durable utensils for gifting or home mandirs.",
      cat7Title: "Panchamrit Essentials",
      cat7Desc:
        "Pure cow ghee, golden honey, misri, dry fruits, gangajal, and abhishek ingredients prepared for sacred offerings.",
      cat8Title: "Yajna & Homa Samagri",
      cat8Desc:
        "Aromatic herbal havan samagri, dry mango samidha wood, black til, jau, navagraha sticks, and copper havan kunds.",
      cat9Title: "All Festival & Vrat Supplies",
      cat9Desc:
        "Complete ceremonial kits for Durga Puja, Kali Puja, Lakshmi Puja, Satyanarayan, Ekadashi vrat, and weddings.",

      listTitle: "Have a complete puja list?",
      listDesc:
        "Send a photo or list of your ceremony items on WhatsApp. We guarantee 5% lower prices than other local stores and pack everything cleanly for pickup at Sollong (Dolapani).",
      listCta: "Send List on WhatsApp",

      promiseEyebrow: "Our Promise",
      promiseHeading: "Rooted in purity, priced honestly, served with warmth.",
      promise1: "Quality Products",
      promise1Desc:
        "Carefully chosen pure camphor, authentic dhoop, clean grains, and sturdy brassware you can trust for worship.",
      promise2: "Fair Pricing",
      promise2Desc:
        "Transparent, honest everyday pricing across both small daily offerings and complete festival lists.",
      promise3: "Warm Service",
      promise3Desc:
        "Personal guidance for every ritual — whether you need one diya or a full household ceremony kit in Sollong Dolapani.",

      visitEyebrow: "Find Us in Assam",
      contactHeading: "Sollong (Dolapani), Nagaon",
      visitIntro:
        "Serving families and temples across Sollong, Dolapani, Kaliabor, and the surrounding Nagaon district.",
      addressLabel: "Address",
      fullAddress: "Sollong (Dolapani), Kaliabor, Nagaon, Assam – 782143",
      phoneLabel: "Phone / WhatsApp",
      websiteLabel: "Website",
      registrationLabel: "Registration",
      msmeText: "Ministry of MSME, Govt. of India",
      viewMap: "Get Directions →",
      footerCopy:
        "© 2026 Puspanjali · Sollong (Dolapani), Nagaon, Assam 782143 · +91 60039 73667",
      footerTagline:
        "Authentic puja, yajna & festival essentials serving Sollong (Dolapani), Kaliabor, Nagaon, Assam – 782143.",
      footerMsmeTitle: "MSME Registered",
      footerStoreCol: "Store",
      footerPolicyCol: "Policies & T&C",
      footerReachCol: "Reach Us",
      navHome: "Home",
      navCatalog: "Categories",
      navAbout: "About Us",
      navContact: "Contact Us",
      navTerms: "Terms & Conditions",
      navPrivacy: "Privacy Policy",
      navRefund: "Return & Refund Policy",
      navShipping: "Pickup & Delivery",
      footerWaCta: "Chat on WhatsApp →",
      footerDisclaimer:
        "Informative catalog only · Orders confirmed via WhatsApp · 5% price guarantee T&C apply.",

      waOrderMsg:
        "Namaskar Puspanjali (Sollong, Dolapani)! I would like to order puja essentials.",
      waHelloMsg:
        "Namaskar Puspanjali (Sollong, Dolapani)! I am sending my Puja Samagri list here. Please check availability and price with your 5% lower price guarantee.",
      waGuideMsg:
        "Namaskar Puspanjali! I would like Darshan and Puja Samagri guidance for Kamakhya Silghat Shaktipeeth (Nagaon, Assam). Please guide me.",
      waListMsg:
        "Namaskar Puspanjali! I have a complete puja list to order for pickup at Sollong (Dolapani). Please help me prepare it.",
      waCatTemplate: (title) =>
        `Namaskar Puspanjali (Sollong, Dolapani)! I would like to order items from "${title}". Please share availability.`,
    },

    hi: {
      pageTitle: "पुष्पांजलि | Puspanjali — पूजा सामग्री · सोल्लोंग (डोलापानी), नगांव",
      brandScript: "पुष्पांजलि",
      silghatCaption: "श्री श्री कामाख्या देवालय, सिलघाट (1745 ई.)",
      silghatKicker: "सिलघाट · कलियाबोर, नगांव, असम",
      silghatTitle:
        "कामाख्या सिलघाट शक्तिपीठ — दर्शन एवं पूजा सामग्री मार्गदर्शन",
      silghatDesc:
        "पवित्र 1745 ई. श्री श्री कामाख्या देवालय के दर्शन के लिए आ रहे हैं? दर्शन समय, मार्ग और पूजा सामग्री मार्गदर्शन के लिए सीधे संदेश भेजें।",
      guideMeCta: "मार्गदर्शन लें",
      heroLocation: "सोल्लोंग (डोलापानी) · नगांव, असम 782143",
      heroTitle: "हर घर और शुभ अनुष्ठान के लिए शुद्ध पूजा सामग्री।",
      heroSubtitle:
        "सोल्लोंग डोलापानी के परिवारों और मंदिरों के लिए शुद्ध धूप, दीप, माला, पीतल के बर्तन, पंचामृत और यज्ञ सामग्री — आत्मीय सेवा के साथ।",
      orderNow: "अभी ऑर्डर करें",
      sendPujaList: "पूजा सामग्री सूची भेजें",
      browseLink: "9 श्रेणियाँ देखें",
      stampTop: "सोल्लोंग · डोलापानी",
      stampBottom: "5% कम मूल्य की गारंटी",
      guaranteeShort: "अन्य से 5% कम मूल्य गारंटी",
      sealLabel: "कम मूल्य",
      guaranteeTitle: "5% कम मूल्य की गारंटी",
      guaranteeDesc:
        "समान पूजा सामग्री और गुणवत्ता पर अन्य स्थानीय दुकानों से 5% कम मूल्य की गारंटी।*",
      guaranteeTermsLink: "नियम व शर्तें लागू",
      ribbonLocation: "सोल्लोंग (डोलापानी), नगांव, असम",
      itemsEyebrow: "हमारा संग्रह",
      itemsHeading: "पूजा एवं त्योहार सामग्री",
      catalogIntro:
        "सोल्लोंग (डोलापानी) स्थित हमारी दुकान में उपलब्ध सभी प्रमुख श्रेणियाँ देखें। किसी भी श्रेणी पर सीधे व्हाट्सऐप ऑर्डर करें।",

      cat1Title: "धूप, दीप, बत्ती",
      cat1Desc:
        "दैनिक पूजा और संध्या आरती के लिए सुगंधित धूप, अगरबत्ती, मिट्टी के दीये, घी बत्ती और रुई की बातियाँ।",
      cat2Title: "फूल, माला और तुलसी",
      cat2Desc:
        "घर और मंदिर के लिए ताज़ी गेंदा माला, गुड़हल के फूल और पवित्र तुलसी दल।",
      cat3Title: "कपूर, चंदन, कुमकुम",
      cat3Desc:
        "शुद्ध भीमसेनी कपूर, प्राकृतिक चंदन की लकड़ी व लेप, सिंदूर, हल्दी और शुद्ध कुमकुम।",
      cat4Title: "नारियल, सुपारी, पान",
      cat4Desc:
        "पूजा और पारंपरिक अनुष्ठानों के लिए साबुत नारियल, ताज़ा पान और सुपारी।",
      cat5Title: "कलश, घंटी, आरती सामग्री",
      cat5Desc:
        "मज़बूत पीतल के कलश, मधुर ध्वनि वाली घंटी, पंचमुखी आरती दीपक और धूपदानी।",
      cat6Title: "पूजा की थाली और बर्तन",
      cat6Desc:
        "घर के मंदिर और उपहार के लिए संपूर्ण पीतल की पूजा थाली, लोटा, पंचपात्र और कटोरियाँ।",
      cat7Title: "पंचामृत सामग्री",
      cat7Desc:
        "शुद्ध गाय का घी, शहद, मिश्री, पंचमेवा, गंगाजल और अभिषेक हेतु आवश्यक शुद्ध सामग्री।",
      cat8Title: "यज्ञ और हवन सामग्री",
      cat8Desc:
        "सुगंधित हवन सामग्री, आम की समिधा, काला तिल, जौ, नवग्रह लकड़ी और ताँबे के हवन कुंड।",
      cat9Title: "त्योहार और व्रत की सभी सामग्री",
      cat9Desc:
        "दुर्गा पूजा, काली पूजा, लक्ष्मी पूजा, सत्यनारायण कथा, एकादशी व्रत और विवाह की संपूर्ण सामग्री।",

      listTitle: "क्या आपके पास पूरी पूजा सूची है?",
      listDesc:
        "व्हाट्सऐप पर सूची या फ़ोटो भेजें। अन्य स्थानीय दुकानों से 5% कम मूल्य की गारंटी के साथ हम सोल्लोंग (डोलापानी) से लेने के लिए सब तैयार रखेंगे।",
      listCta: "व्हाट्सऐप पर सूची भेजें",

      promiseEyebrow: "हमारा विश्वास",
      promiseHeading: "शुद्धता पर आधारित, उचित मूल्य, और आत्मीय सेवा।",
      promise1: "गुणवत्तापूर्ण उत्पाद",
      promise1Desc:
        "पूजा के लिए भरोसेमंद शुद्ध कपूर, असली धूप, स्वच्छ अनाज और टिकाऊ पीतल के बर्तन।",
      promise2: "उचित मूल्य",
      promise2Desc:
        "दैनिक पूजन की छोटी वस्तुओं से लेकर त्योहारों की पूरी सूची तक पारदर्शी और सही दाम।",
      promise3: "आत्मीय सेवा",
      promise3Desc:
        "सोल्लोंग डोलापानी में हर छोटे-बड़े अनुष्ठान के लिए व्यक्तिगत मार्गदर्शन और तत्पर सेवा।",

      visitEyebrow: "हमारा स्थान",
      contactHeading: "सोल्लोंग (डोलापानी), नगांव",
      visitIntro:
        "सोल्लोंग, डोलापानी, कलियाबोर और आसपास के नगांव क्षेत्र के परिवारों व मंदिरों की सेवा में।",
      addressLabel: "पता",
      fullAddress: "सोल्लोंग (डोलापानी), कलियाबोर, नगांव, असम – 782143",
      phoneLabel: "फ़ोन / व्हाट्सऐप",
      websiteLabel: "वेबसाइट",
      registrationLabel: "पंजीकरण",
      msmeText: "सूक्ष्म, लघु एवं मध्यम उद्यम मंत्रालय, भारत सरकार",
      viewMap: "गूगल मैप्स में रास्ता देखें →",
      footerCopy:
        "© 2026 पुष्पांजलि · सोल्लोंग (डोलापानी), नगांव, असम 782143 · +91 60039 73667",
      footerTagline:
        "सोल्लोंग (डोलापानी), कलियाबोर, नगांव, असम – 782143 में शुद्ध पूजा, यज्ञ और त्योहार सामग्री।",
      footerMsmeTitle: "MSME पंजीकृत",
      footerStoreCol: "स्टोर",
      footerPolicyCol: "नीतियाँ एवं नियम",
      footerReachCol: "संपर्क करें",
      navHome: "होम",
      navCatalog: "श्रेणियाँ",
      navAbout: "हमारे बारे में",
      navContact: "संपर्क करें",
      navTerms: "नियम एवं शर्तें",
      navPrivacy: "गोपनीयता नीति",
      navRefund: "रिटर्न एवं रिफंड नीति",
      navShipping: "पिकअप एवं डिलीवरी",
      footerWaCta: "व्हाट्सऐप पर चैट करें →",
      footerDisclaimer:
        "केवल सूचनात्मक वेबसाइट · ऑर्डर व्हाट्सऐप पर पक्के किए जाते हैं · 5% कम मूल्य गारंटी पर शर्तें लागू।",

      waOrderMsg:
        "नमस्कार पुष्पांजलि (सोल्लोंग, डोलापानी)! मुझे पूजा सामग्री का ऑर्डर देना है।",
      waHelloMsg:
        "नमस्कार पुष्पांजलि (सोल्लोंग, डोलापानी)! मैं अपनी पूजा सामग्री की सूची भेज रहा/रही हूँ। कृपया उपलब्धता और 5% कम मूल्य गारंटी के साथ राशि बताएं।",
      waGuideMsg:
        "नमस्कार पुष्पांजलि! मुझे कामाख्या सिलघाट शक्तिपीठ (नगांव, असम) दर्शन और पूजा सामग्री के लिए मार्गदर्शन चाहिए। कृपया मार्गदर्शन करें।",
      waListMsg:
        "नमस्कार पुष्पांजलि! मेरे पास पूजा की पूरी सूची है (सोल्लोंग, डोलापानी)। कृपया तैयार करने में मदद करें।",
      waCatTemplate: (title) =>
        `नमस्कार पुष्पांजलि (सोल्लोंग, डोलापानी)! मुझे "${title}" श्रेणी से सामग्री ऑर्डर करनी है। कृपया उपलब्धता बताएं।`,
    },

    as: {
      pageTitle: "পুষ্পাঞ্জলি | Puspanjali — পূজা সামগ্ৰী · চোলং (দোলাপানী), নগাঁও",
      brandScript: "পুষ্পাঞ্জলি",
      silghatCaption: "শ্ৰী শ্ৰী কামাখ্যা দেৱালয়, শিলঘাট (১৭৪৫ খ্ৰীঃ)",
      silghatKicker: "শিলঘাট · কলিয়াবৰ, নগাঁও, অসম",
      silghatTitle:
        "কামাখ্যা শিলঘাট শক্তিপীঠ — দৰ্শন আৰু পূজা সামগ্ৰীৰ পথ প্ৰদৰ্শন",
      silghatDesc:
        "পৱিত্ৰ ১৭৪৫ খ্ৰীষ্টাব্দৰ শ্ৰী শ্ৰী কামাখ্যা দেৱালয় দৰ্শনৰ বাবে আহিছেনে? দৰ্শনৰ সময়, পথ আৰু পূজা সামগ্ৰীৰ সঠিক পৰামৰ্শৰ বাবে পোনপটীয়াকৈ মেছেজ কৰক।",
      guideMeCta: "পথ প্ৰদৰ্শন লওক",
      heroLocation: "চোলং (দোলাপানী) · নগাঁও, অসম ৭৮২১৪৩",
      heroTitle: "প্ৰতিটো ঘৰ আৰু শুভ অনুষ্ঠানৰ বাবে শুদ্ধ পূজা সামগ্ৰী।",
      heroSubtitle:
        "চোলং দোলাপানীৰ পৰিয়াল আৰু মন্দিৰসমূহৰ বাবে শুদ্ধ ধূপ, দীপ, মালা, পিতলৰ বাচন, পঞ্চামৃত আৰু যজ্ঞ সামগ্ৰী — আন্তৰিক সেৱাৰ সৈতে।",
      orderNow: "অৰ্ডাৰ কৰক",
      sendPujaList: "পূজা সামগ্ৰীৰ তালিকা পঠিয়াওক",
      browseLink: "৯টা শ্ৰেণী চাওক",
      stampTop: "চোলং · দোলাপানী",
      stampBottom: "৫% কম মূল্যৰ গেৰাণ্টি",
      guaranteeShort: "আনতকৈ ৫% কম মূল্যৰ গেৰাণ্টি",
      sealLabel: "কম মূল্য",
      guaranteeTitle: "৫% কম মূল্যৰ গেৰাণ্টি",
      guaranteeDesc:
        "একে ধৰণৰ পূজা সামগ্ৰী আৰু গুণগত মানত আন স্থানীয় দোকানতকৈ ৫% কম মূল্যৰ নিশ্চিত গেৰাণ্টি।*",
      guaranteeTermsLink: "চৰ্তাৱলী প্ৰযোজ্য",
      ribbonLocation: "চোলং (দোলাপানী), নগাঁও, অসম",
      itemsEyebrow: "আমাৰ সামগ্ৰী তালিকা",
      itemsHeading: "পূজা আৰু উৎসৱৰ সামগ্ৰীসমূহ",
      catalogIntro:
        "চোলং (দোলাপানী) স্থিত আমাৰ দোকানত উপলব্ধ সামগ্ৰীসমূহ চাওক। যিকোনো শ্ৰেণীত ক্লিক কৰি পোনপটীয়াকৈ হোৱাটছএপত অৰ্ডাৰ কৰক।",

      cat1Title: "ধূপ, দীপ, বন্তি",
      cat1Desc:
        "দৈনন্দিন পূজা আৰু সন্ধিয়াৰ আৰতিৰ বাবে সুগন্ধি ধূপ, আগৰবাতি, মাটিৰ চাকি, ঘিউৰ বন্তি আৰু কপাহৰ শলিতা।",
      cat2Title: "ফুল, মালা আৰু তুলসী",
      cat2Desc:
        "মন্দিৰ আৰু ঘৰুৱা পূজাৰ বাবে সতেজ নাৰ্জী ফুলৰ মালা, জবা ফুল আৰু পৱিত্ৰ তুলসী পাত।",
      cat3Title: "কপূৰ, চন্দন, কুমকুম",
      cat3Desc:
        "শুদ্ধ কপূৰ, প্ৰাকৃতিক চন্দন কাঠ আৰু চন্দন গুড়ি, সেন্দুৰ, হালধি আৰু বিশুদ্ধ কুমকুম।",
      cat4Title: "নাৰিকল, সুপাৰী, পাণ",
      cat4Desc:
        "পূজা আৰু অসমীয়া পৰম্পৰাগত অনুষ্ঠানৰ বাবে গোটা নাৰিকল, সতেজ তামোল-পাণ আৰু সুপাৰী।",
      cat5Title: "কলহ, ঘণ্টা, আৰতি সামগ্ৰী",
      cat5Desc:
        "শক্তিশালী পিতলৰ কলহ, সুমধুৰ শব্দৰ ঘণ্টা, পঞ্চবন্তি আৰতি চাকি আৰু ধূপদানী।",
      cat6Title: "পূজাৰ থালী আৰু বাসন",
      cat6Desc:
        "ঘৰৰ থাপনা বা উপহাৰৰ বাবে সম্পূৰ্ণ পিতলৰ পূজাৰ থালী, লোটা, আচমনী আৰু বাতি চেট।",
      cat7Title: "পঞ্চামৃত সামগ্ৰী",
      cat7Desc:
        "শুদ্ধ গৰুৰ ঘিউ, মৌ, মিছিৰি, পঞ্চমেৱা, গংগাজল আৰু অভিষেকৰ বাবে প্ৰয়োজনীয় সামগ্ৰী।",
      cat8Title: "যজ্ঞ আৰু হোম সামগ্ৰী",
      cat8Desc:
        "সুগন্ধি হোম সামগ্ৰী, আমৰ সমিধা, ক’লা তিল, যৱ, নৱগ্ৰহ কাঠি আৰু তামৰ হৱন কুণ্ড।",
      cat9Title: "উৎসৱ আৰু ব্ৰতৰ সকলো সামগ্ৰী",
      cat9Desc:
        "দুৰ্গা পূজা, কালী পূজা, লক্ষ্মী পূজা, সত্যনাৰায়ণ, একাদশী ব্ৰত আৰু বিবাহৰ সম্পূৰ্ণ সামগ্ৰী।",

      listTitle: "আপোনাৰ ওচৰত সম্পূৰ্ণ পূজাৰ তালিকা আছে নেকি?",
      listDesc:
        "হোৱাটছএপত তালিকা বা ফটো পঠিয়াওক। আন স্থানীয় দোকানতকৈ ৫% কম মূল্যৰ গেৰাণ্টিৰ সৈতে চোলং (দোলাপানী)ৰ পৰা নিয়াৰ বাবে আমি সকলো সাজু কৰি ৰাখিম।",
      listCta: "হোৱাটছএপত তালিকা পঠিয়াওক",

      promiseEyebrow: "আমাৰ প্ৰতিশ্ৰুতি",
      promiseHeading: "শুদ্ধতা, উচিত মূল্য আৰু আন্তৰিক সেৱা।",
      promise1: "গুণগত মান",
      promise1Desc:
        "পূজাৰ বাবে নিৰ্ভৰযোগ্য শুদ্ধ কপূৰ, নিভাঁজ ধূপ, চাফা সামগ্ৰী আৰু টেকসই পিতলৰ বাচন।",
      promise2: "যুক্তিসংগত মূল্য",
      promise2Desc:
        "দৈনন্দিন সৰু পূজাৰ পৰা আৰম্ভ কৰি উৎসৱৰ সম্পূৰ্ণ তালিকালৈ সকলোতে সঠিক আৰু ন্যায্য মূল্য।",
      promise3: "আন্তৰিক সেৱা",
      promise3Desc:
        "চোলং দোলাপানীত প্ৰতিটো পূজা বা অনুষ্ঠানৰ বাবে ব্যক্তিগত সহায় আৰু আন্তৰিক সেৱা।",

      visitEyebrow: "আমাৰ ঠিকনা",
      contactHeading: "চোলং (দোলাপানী), নগাঁও",
      visitIntro:
        "চোলং, দোলাপানী, কলিয়াবৰ আৰু সমীপৱৰ্তী নগাঁও অঞ্চলৰ পৰিয়াল তথা মন্দিৰসমূহৰ সেৱাত।",
      addressLabel: "ঠিকনা",
      fullAddress: "চোলং (দোলাপানী), কলিয়াবৰ, নগাঁও, অসম – ৭৮২১৪৩",
      phoneLabel: "ফোন / হোৱাটছএপ",
      websiteLabel: "ৱেবছাইট",
      registrationLabel: "পঞ্জীয়ন",
      msmeText: "MSME মন্ত্ৰালয়, ভাৰত চৰকাৰ",
      viewMap: "গুগল মেপত পথ চাওক →",
      footerCopy:
        "© 2026 পুষ্পাঞ্জলি · চোলং (দোলাপানী), নগাঁও, অসম ৭৮২১৪৩ · +91 60039 73667",
      footerTagline:
        "চোলং (দোলাপানী), কলিয়াবৰ, নগাঁও, অসম – ৭৮২১৪৩-ত শুদ্ধ পূজা, যজ্ঞ আৰু উৎসৱৰ সামগ্ৰী।",
      footerMsmeTitle: "MSME পঞ্জীয়নকৃত",
      footerStoreCol: "দোকান",
      footerPolicyCol: "নীতি আৰু চৰ্তাৱলী",
      footerReachCol: "যোগাযোগ",
      navHome: "হোম",
      navCatalog: "শ্ৰেণীসমূহ",
      navAbout: "আমাৰ বিষয়ে",
      navContact: "যোগাযোগ",
      navTerms: "চৰ্তাৱলী",
      navPrivacy: "গোপনীয়তা নীতি",
      navRefund: "ৰিটাৰ্ণ আৰু ৰিফাণ্ড নীতি",
      navShipping: "পিকআপ আৰু ডেলিভাৰী",
      footerWaCta: "হোৱাটছএপত কথা পাতক →",
      footerDisclaimer:
        "কেৱল তথ্যমূলক ৱেবছাইট · হোৱাটছএপৰ জৰিয়তে অৰ্ডাৰ নিশ্চিত কৰা হয় · ৫% কম মূল্যৰ গেৰাণ্টিত চৰ্তাৱলী প্ৰযোজ্য।",

      waOrderMsg:
        "নমস্কাৰ পুষ্পাঞ্জলি (চোলং, দোলাপানী)! মই পূজা সামগ্ৰী অৰ্ডাৰ কৰিব বিচাৰিছোঁ।",
      waHelloMsg:
        "নমস্কাৰ পুষ্পাঞ্জলি (চোলং, দোলাপানী)! মই ইয়াত মোৰ পূজা সামগ্ৰীৰ তালিকা পঠিয়াইছোঁ। অনুগ্ৰহ কৰি উপলব্ধতা আৰু ৫% কম মূল্যৰ গেৰাণ্টিৰ সৈতে মুঠ মূল্য জনাওক।",
      waGuideMsg:
        "নমস্কাৰ পুষ্পাঞ্জলি! মই কামাখ্যা শিলঘাট শক্তিপীঠ (নগাঁও, অসম) দৰ্শন আৰু পূজা সামগ্ৰীৰ বাবে পথ প্ৰদৰ্শন বিচাৰিছোঁ। অনুগ্ৰহ কৰি সহায় কৰক।",
      waListMsg:
        "নমস্কাৰ পুষ্পাঞ্জলি! মোৰ ওচৰত পূজাৰ সম্পূৰ্ণ তালিকা আছে (চোলং, দোলাপানী)। অনুগ্ৰহ কৰি সাজু কৰাত সহায় কৰক।",
      waCatTemplate: (title) =>
        `নমস্কাৰ পুষ্পাঞ্জলি (চোলং, দোলাপানী)! মই "${title}" শ্ৰেণীৰ সামগ্ৰী অৰ্ডাৰ কৰিব বিচাৰিছোঁ। অনুগ্ৰহ কৰি উপলব্ধতা জনাওক।`,
    },
  };

  const langToggle = document.getElementById("langToggle");
  const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
  const i18nElements = Array.from(document.querySelectorAll("[data-i18n]"));
  const categoryOrderLinks = Array.from(document.querySelectorAll("[data-order-cat]"));

  const orderLinks = [
    document.getElementById("heroOrderBtn"),
    document.getElementById("visitOrderBtn"),
  ];
  const helloLinks = [
    document.getElementById("heroHelloBtn"),
    document.getElementById("visitHelloBtn"),
    document.getElementById("floatingWaBtn"),
  ];
  const guideMeBtn = document.getElementById("guideMeBtn");
  const listOrderBtn = document.getElementById("listOrderBtn");

  function waUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function applyLanguage(lang, animate = true) {
    const chosen = translations[lang] ? lang : "en";
    const dict = translations[chosen];
    const activeIndex = LANG_ORDER.indexOf(chosen);

    const update = () => {
      document.documentElement.lang = chosen;
      document.body.dataset.lang = chosen;
      document.title = dict.pageTitle;

      i18nElements.forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key] !== undefined) {
          el.textContent = dict[key];
        }
      });

      // General WhatsApp CTAs
      orderLinks.forEach((a) => {
        if (a) a.href = waUrl(dict.waOrderMsg);
      });
      helloLinks.forEach((a) => {
        if (a) a.href = waUrl(dict.waHelloMsg);
      });
      if (guideMeBtn) guideMeBtn.href = waUrl(dict.waGuideMsg);
      if (listOrderBtn) listOrderBtn.href = waUrl(dict.waListMsg);

      // Category-specific WhatsApp Order Now links
      categoryOrderLinks.forEach((a) => {
        const id = a.getAttribute("data-order-cat");
        const title = dict[`cat${id}Title`] || "";
        a.href = waUrl(dict.waCatTemplate(title));
      });
    };

    if (langToggle) {
      langToggle.setAttribute("data-active-index", String(activeIndex));
    }
    langButtons.forEach((btn) => {
      const isActive = btn.dataset.lang === chosen;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (animate) {
      document.body.classList.add("i18n-fade");
      window.setTimeout(() => {
        update();
        document.body.classList.remove("i18n-fade");
      }, 150);
    } else {
      update();
    }

    try {
      localStorage.setItem(STORAGE_KEY, chosen);
    } catch (_) {
      // Ignore storage errors
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.lang;
      if (next !== document.body.dataset.lang) {
        applyLanguage(next, true);
      }
    });
  });

  let saved = "en";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && translations[stored]) saved = stored;
  } catch (_) {}
  applyLanguage(saved, false);

  // Scroll progress bar, header shadow & gentle parallax on arched hero photo
  const scrollProgress = document.getElementById("scrollProgress");
  const siteHeader = document.getElementById("siteHeader");
  const heroParallax = document.getElementById("heroParallax");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ticking = false;

  function updateScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress) {
      scrollProgress.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", y > 10);
    }
    if (heroParallax && !reduceMotion && window.innerWidth > 1024 && y < 900) {
      heroParallax.style.transform = `translate3d(0, ${y * 0.045}px, 0)`;
    } else if (heroParallax) {
      heroParallax.style.transform = "";
    }
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateScroll();

  // Staggered scroll reveal observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
