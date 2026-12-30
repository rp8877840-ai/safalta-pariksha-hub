# सफलता परीक्षा हब (Safalta Pariksha Hub)

CGPSC, व्यापम, SSC/रेलवे, UPSC, TET एवं पुलिस/वन परीक्षाओं की तैयारी के लिए हिंदी वेब ऐप (PWA)।

## लाइव वेबसाइट
https://rp8877840-ai.github.io/safalta-pariksha-hub/

## मुख्य विशेषताएँ
- **50+ बहुविकल्पीय प्रश्न (MCQs)** एवं **7 मॉक टेस्ट** (टाइमर, नेगेटिव मार्किंग, प्रश्न पैलेट, बुकमार्क व तुरंत स्कोरकार्ड शेयरिंग)
- **7 PPT-स्टाइल नोट्स डेक (16 स्लाइड्स)** — मोबाइल स्वाइप, कीबोर्ड नेविगेशन और A4 B&W इंक-सेवर प्रिंट
- **आज का त्वरित प्रश्न (Daily Quiz)** एवं **टेस्ट इतिहास व प्रदर्शन ट्रैकर**
- **कमज़ोर टॉपिक ऑटो-रिवीज़न डायरी** और **स्मार्ट सिलेबस ट्रैकर (18 टॉपिक)**
- **PWA (मोबाइल ऐप इंस्टॉल)** — `manifest.json`, `sw.js` ऑफ़लाइन सपोर्ट और ब्रांडेड आइकन
- **SEO ऑप्टिमाइज़्ड** — Open Graph, Twitter Card, JSON-LD, `sitemap.xml`, `robots.txt`
- **Firebase क्लाउड लॉगिन एवं सिंक तैयार** — `firebase-config.js` में या एडमिन → Firebase टैब से अपना Firebase कॉन्फ़िग जोड़ें

## Firebase चालू करने की विधि
1. [Firebase Console](https://console.firebase.google.com/) में प्रोजेक्ट बनाएँ और **Authentication (Email/Password + Google)** तथा **Firestore Database** चालू करें।
2. **Authorized domains** में `rp8877840-ai.github.io` जोड़ें।
3. `firebase-config.js` फ़ाइल में `window.SAFALTA_FIREBASE_CONFIG = { ... };` अपडेट कर दें।

## Google Search Console में जोड़ने के लिए
- साइटमैप URL: `https://rp8877840-ai.github.io/safalta-pariksha-hub/sitemap.xml`
