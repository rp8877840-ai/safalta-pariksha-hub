/**
 * सफलता परीक्षा हब — Firebase क्लाउड लॉगिन एवं सिंक कॉन्फ़िगरेशन
 * -------------------------------------------------------------------
 * सभी छात्रों के लिए साइट-व्यापी (site-wide) क्लाउड लॉगिन और क्रॉस-डिवाइस
 * सिंक चालू करने के लिए नीचे `window.SAFALTA_FIREBASE_CONFIG = null;`
 * को अपने Firebase प्रोजेक्ट के Web App Config ऑब्जेक्ट से बदलें:
 *
 * उदाहरण:
 * window.SAFALTA_FIREBASE_CONFIG = {
 *   apiKey: "YOUR_API_KEY",
 *   authDomain: "your-project.firebaseapp.com",
 *   projectId: "your-project",
 *   storageBucket: "your-project.firebasestorage.app",
 *   messagingSenderId: "1234567890",
 *   appId: "1:1234567890:web:abcdef"
 * };
 *
 * Firebase Console → Authentication → Settings → Authorized domains में जोड़ें:
 *   - rp8877840-ai.github.io
 *   - (यदि Firebase Hosting उपयोग करें) cgpsc-safalta.web.app
 *
 * जब यह `null` रहता है, तो वेबसाइट सुरक्षित रूप से ब्राउज़र के localStorage मोड
 * में बिना किसी त्रुटि के चलती है। आप एडमिन → Firebase टैब से भी अपनी कुंजियाँ
 * पेस्ट करके तुरंत परीक्षण कर सकते हैं।
 */
window.SAFALTA_FIREBASE_CONFIG = null;
