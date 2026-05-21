import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import FeaturedMenu from "./components/FeaturedMenu";
import { allMenuItems } from "./data/menuData";

// ============================================
// CONFIGURATION
// ============================================
const DEMO_MODE = true;
const WHATSAPP_NUMBER = "233530546790";

const MERCHANT_MOMO = {
  mtn: { number: "0530546790", name: "KYEMFERE COFFEE SHOP" },
  telecel: { number: "0530546790", name: "KYEMFERE COFFEE SHOP" },
  airteltigo: { number: "0530546790", name: "KYEMFERE COFFEE SHOP" },
};

const networks = {
  mtn: {
    name: "MTN MoMo",
    color: "#FFCC00",
    textColor: "#000",
    prefixes: ["024", "054", "055", "059"],
  },
  telecel: {
    name: "Telecel Cash",
    color: "#E60000",
    textColor: "#fff",
    prefixes: ["020", "050"],
  },
  airteltigo: {
    name: "AirtelTigo Money",
    color: "#0066B3",
    textColor: "#fff",
    prefixes: ["027", "057", "026", "056"],
  },
};

const reviewsData = [
  {
    text: "Hands down the best coffee in Kumasi! The caramel latte is my absolute favorite. Staff are always welcoming and friendly. ⭐⭐⭐⭐⭐",
    name: "Kwabena Osei",
    role: "Regular Customer",
    img: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=400&h=400&fit=crop&crop=face",
  },
  {
    text: "Perfect spot for remote work! Good WiFi, comfortable seating, and the best iced coffee in town. I come here almost every day now.",
    name: "Ama Serwaa",
    role: "Freelancer",
    img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&crop=face",
  },
  {
    text: "Had my birthday brunch here and it was amazing! The food was delicious and the ambiance is so Instagram-worthy. Highly recommend!",
    name: "Nana Yaw Mensah",
    role: "Event Host",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
  {
    text: "Finally a café in Kumasi that matches Accra standards! The pastries are fresh daily and the staff make you feel at home. 💯",
    name: "Akua Afriyie",
    role: "Coffee Enthusiast",
    img: "https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?w=400&h=400&fit=crop&crop=face",
  },
  {
    text: "The jollof rice and grilled chicken combo is fire! 🔥 And their smoothies are so refreshing. Great place to hang out with friends.",
    name: "Kofi Asante",
    role: "Food Lover",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
  },
  {
    text: "I hosted my book club meeting here and the team was so accommodating! Quiet corners, great refreshments. We'll be back every month!",
    name: "Efua Darkwa",
    role: "Book Club Organizer",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
  },
];

// ============================================
// ICON COMPONENTS
// ============================================

function KyemfereLogo({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}>
      <rect width="100" height="100" fill="#111" rx="6" />
      <polygon points="0,0 25,0 0,25" fill="#c9a84c" />
      <polygon points="25,0 50,0 25,25" fill="#111" />
      <polygon points="25,0 50,0 50,25" fill="#c9a84c" />
      <polygon points="50,0 75,0 50,25" fill="#111" />
      <polygon points="50,0 75,0 75,25" fill="#c9a84c" />
      <polygon points="75,0 100,0 75,25" fill="#111" />
      <polygon points="75,0 100,0 100,25" fill="#c9a84c" />
      <polygon points="0,0 25,0 25,25" fill="#111" />
      <polygon points="0,25 25,25 0,50" fill="#111" />
      <polygon points="0,25 25,25 25,50" fill="#c9a84c" />
      <polygon points="25,25 50,25 25,50" fill="#111" />
      <polygon points="25,25 50,25 50,50" fill="#111" />
      <polygon points="25,50 50,25 50,50" fill="#c9a84c" />
      <polygon points="50,25 75,25 50,50" fill="#c9a84c" />
      <polygon points="50,25 75,25 75,50" fill="#111" />
      <polygon points="75,25 100,25 75,50" fill="#c9a84c" />
      <polygon points="75,25 100,25 100,50" fill="#111" />
      <polygon points="0,50 25,50 0,75" fill="#c9a84c" />
      <polygon points="0,50 25,50 25,75" fill="#111" />
      <polygon points="25,50 50,50 25,75" fill="#c9a84c" />
      <polygon points="25,50 50,50 50,75" fill="#111" />
      <polygon points="50,50 75,50 50,75" fill="#111" />
      <polygon points="50,50 75,50 75,75" fill="#c9a84c" />
      <polygon points="75,50 100,50 75,75" fill="#111" />
      <polygon points="75,50 100,50 100,75" fill="#c9a84c" />
      <polygon points="0,75 25,75 0,100" fill="#111" />
      <polygon points="0,75 25,75 25,100" fill="#c9a84c" />
      <polygon points="25,75 50,75 25,100" fill="#111" />
      <polygon points="25,75 50,75 50,100" fill="#c9a84c" />
      <polygon points="50,75 75,75 50,100" fill="#c9a84c" />
      <polygon points="50,75 75,75 75,100" fill="#111" />
      <polygon points="75,75 100,75 75,100" fill="#c9a84c" />
      <polygon points="75,75 100,75 100,100" fill="#111" />
      <line x1="25" y1="0" x2="25" y2="100" stroke="#1a1a1a" strokeWidth="1.5" />
      <line x1="50" y1="0" x2="50" y2="100" stroke="#1a1a1a" strokeWidth="1.5" />
      <line x1="75" y1="0" x2="75" y2="100" stroke="#1a1a1a" strokeWidth="1.5" />
      <line x1="0" y1="25" x2="100" y2="25" stroke="#1a1a1a" strokeWidth="1.5" />
      <line x1="0" y1="50" x2="100" y2="50" stroke="#1a1a1a" strokeWidth="1.5" />
      <line x1="0" y1="75" x2="100" y2="75" stroke="#1a1a1a" strokeWidth="1.5" />
    </svg>
  );
}

function FacebookIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <rect width="24" height="24" rx="6" fill="#1877F2" />
      <path d="M16 8h-2c-.55 0-1 .45-1 1v2h3l-.5 3H13v7h-3v-7H8v-3h2V9c0-2.21 1.79-4 4-4h2v3z" fill="white" />
    </svg>
  );
}

function InstagramIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <defs>
        <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="10%" stopColor="#fdf497" />
          <stop offset="50%" stopColor="#fd5949" />
          <stop offset="68%" stopColor="#d6249f" />
          <stop offset="100%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="none" stroke="white" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.5" fill="none" stroke="white" strokeWidth="1.8" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="white" />
    </svg>
  );
}

function MTNIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <circle cx="20" cy="20" r="20" fill="#FFCC00" />
      <text x="20" y="25" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#000">MTN</text>
    </svg>
  );
}

function TelecelIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <circle cx="20" cy="20" r="20" fill="#E60000" />
      <text x="20" y="17" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#fff">TELECEL</text>
      <text x="20" y="27" textAnchor="middle" fontSize="6" fill="#fff">Cash</text>
    </svg>
  );
}

function AirtelTigoIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <circle cx="20" cy="20" r="20" fill="#0066B3" />
      <text x="20" y="17" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#fff">AirtelTigo</text>
      <text x="20" y="26" textAnchor="middle" fontSize="6" fill="#fff">Money</text>
    </svg>
  );
}

function WhatsAppIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="12" fill="#25D366" />
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" fill="white" />
    </svg>
  );
}

function OpenStatus() {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const minutes = now.getMinutes();
  const time = hour + minutes / 60;
  const isOpen = (day !== 0 && time >= 7.5 && time < 19) || (day === 0 && time >= 12 && time < 19);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        display: "inline-block",
        padding: "10px 20px",
        borderRadius: "999px",
        background: isOpen ? "rgba(74, 222, 128, 0.15)" : "rgba(248, 113, 113, 0.15)",
        border: isOpen ? "1px solid rgba(74, 222, 128, 0.3)" : "1px solid rgba(248, 113, 113, 0.3)",
        color: isOpen ? "#4ade80" : "#f87171",
        fontWeight: "600",
        marginBottom: "20px",
        fontSize: "14px",
      }}
    >
      {isOpen ? "🟢 We're Open Now" : "🔴 Currently Closed"}
    </motion.div>
  );
}

function generateOrderNumber() {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `KYM-${timestamp.slice(-4)}${random}`;
}

// ============================================
// MAIN APP COMPONENT
// ============================================

export default function App() {
  const [cart, setCart] = useState({});
  const [orderStage, setOrderStage] = useState(null);
  const [buyerPhone, setBuyerPhone] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [selectedNetwork, setSelectedNetwork] = useState(null);
  const [phoneError, setPhoneError] = useState("");
  const [currentOrderNumber, setCurrentOrderNumber] = useState("");
  const [detectedNetwork, setDetectedNetwork] = useState(null);
  const [processingStep, setProcessingStep] = useState(0);
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);
  const [enquiryMessage, setEnquiryMessage] = useState("");
  const [showDemoBanner, setShowDemoBanner] = useState(DEMO_MODE);

  const addToCart = (item) => setCart((prev) => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }));

  const removeFromCart = (item) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[item.id] > 1) updated[item.id]--;
      else delete updated[item.id];
      return updated;
    });
  };

  const clearCart = () => setCart({});

  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  const total = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = allMenuItems.find((m) => m.id === id);
    return sum + (item?.price || 0) * qty;
  }, 0);

  const cartLines = Object.entries(cart).map(([id, qty]) => {
    const item = allMenuItems.find((m) => m.id === id);
    return { ...item, qty };
  });

  const detectNetworkFromPhone = (phone) => {
    const cleaned = phone.replace(/[\s-]/g, "");
    const prefix = cleaned.startsWith("+233") ? "0" + cleaned.slice(4, 6) : cleaned.slice(0, 3);
    for (const [key, network] of Object.entries(networks)) {
      if (network.prefixes.includes(prefix)) return key;
    }
    return null;
  };

  const validatePhone = (num) => {
    const cleaned = num.replace(/[\s-]/g, "");
    return /^(0|\+233)(24|54|55|59|20|50|27|57|26|56)\d{7}$/.test(cleaned);
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    setBuyerPhone(value);
    setPhoneError("");
    if (value.replace(/[\s-]/g, "").length >= 3) {
      const detected = detectNetworkFromPhone(value);
      setDetectedNetwork(detected);
      if (detected) setSelectedNetwork(detected);
    } else {
      setDetectedNetwork(null);
    }
  };

  const initiatePayment = () => {
    if (!buyerName.trim()) { setPhoneError("Please enter your name"); return; }
    if (!validatePhone(buyerPhone)) { setPhoneError("Please enter a valid Ghana mobile number"); return; }
    if (!selectedNetwork) { setPhoneError("Please select your mobile money network"); return; }
    setPhoneError("");
    setCurrentOrderNumber(generateOrderNumber());
    setOrderStage("processing");
    setProcessingStep(0);
  };

  useEffect(() => {
    if (orderStage === "processing") {
      const steps = [
        { delay: 800, step: 1 },
        { delay: 2000, step: 2 },
        { delay: 3500, step: 3 },
        { delay: 5000, step: 4 },
        { delay: 6500, step: 5 },
      ];
      const timers = steps.map(({ delay, step }) =>
        setTimeout(() => {
          setProcessingStep(step);
          if (step === 5) setTimeout(() => setOrderStage("confirmed"), 1000);
        }, delay)
      );
      return () => timers.forEach(clearTimeout);
    }
  }, [orderStage]);

  const processingMessages = [
    "Initializing payment...",
    `Connecting to ${networks[selectedNetwork]?.name || "Mobile Money"}...`,
    `Sending payment prompt to ${buyerPhone}...`,
    "Waiting for PIN confirmation...",
    "Verifying payment...",
    "Payment successful! ✓",
  ];

  const handleSendEnquiry = () => {
    if (!enquiryMessage.trim()) return;
    const msg = encodeURIComponent(`Hello Kyemfere! 👋\n\n${enquiryMessage}\n\n---\nSent from Kyemfere Website`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    setShowEnquiryModal(false);
    setEnquiryMessage("");
  };

  const resetOrder = () => {
    clearCart();
    setOrderStage(null);
    setBuyerPhone("");
    setBuyerName("");
    setSelectedNetwork(null);
    setCurrentOrderNumber("");
    setDetectedNetwork(null);
    setProcessingStep(0);
    setPhoneError("");
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: "white", minHeight: "100vh", overflowX: "hidden", background: "radial-gradient(ellipse at top, #1a1a1a 0%, #0a0a0a 50%, #000 100%)" }}>
      
      {/* DEMO BANNER */}
      <AnimatePresence>
        {showDemoBanner && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 10000, background: "linear-gradient(90deg, #f59e0b, #d97706)", color: "#000", padding: "12px 20px", display: "flex", justifyContent: "center", alignItems: "center", gap: "15px", fontSize: "13px", fontWeight: "500" }}
          >
            <span>🚧 <strong>DEMO MODE</strong> - Payments are simulated. No real money is charged.</span>
            <button onClick={() => setShowDemoBanner(false)} style={{ background: "rgba(0,0,0,0.2)", border: "none", color: "#000", padding: "6px 14px", borderRadius: "20px", cursor: "pointer", fontSize: "12px", fontWeight: "600" }}>✕ Dismiss</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODALS */}
      <AnimatePresence>
        {/* CHECKOUT MODAL */}
        {orderStage === "review" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.92)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", backdropFilter: "blur(10px)" }}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} style={{ background: "#1a1a1a", borderRadius: "28px", padding: "28px", width: "100%", maxWidth: "480px", border: "1px solid #2a2a2a", maxHeight: "90vh", overflowY: "auto" }}>
              
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                <div>
                  <h2 style={{ color: "#d4a762", margin: 0, fontSize: "24px", fontWeight: "700" }}>Checkout</h2>
                  <p style={{ color: "#666", margin: "5px 0 0", fontSize: "13px" }}>Complete your order</p>
                </div>
                <button onClick={() => setOrderStage(null)} style={{ background: "#222", border: "none", color: "#666", width: "40px", height: "40px", borderRadius: "50%", cursor: "pointer", fontSize: "20px" }}>✕</button>
              </div>

              {/* Order Summary */}
              <div style={{ background: "#111", borderRadius: "18px", padding: "18px", marginBottom: "24px", border: "1px solid #1a1a1a" }}>
                <h4 style={{ color: "#555", margin: "0 0 14px", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1.5px" }}>Order Summary</h4>
                {cartLines.map((item, index) => (
                  <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: index < cartLines.length - 1 ? "1px solid #1a1a1a" : "none" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span style={{ background: "linear-gradient(135deg, #d4a762, #b8934a)", color: "#1a1a1a", borderRadius: "10px", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: "13px" }}>{item.qty}</span>
                      <span style={{ color: "#ddd", fontSize: "14px" }}>{item.name}</span>
                    </div>
                    <span style={{ color: "#d4a762", fontWeight: "600", fontSize: "14px" }}>₵{(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "16px", paddingTop: "16px", borderTop: "2px solid #d4a762" }}>
                  <span style={{ fontWeight: "bold", fontSize: "16px", color: "#fff" }}>Total</span>
                  <span style={{ color: "#d4a762", fontWeight: "bold", fontSize: "24px" }}>₵{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Customer Details */}
              <div style={{ marginBottom: "24px" }}>
                <h4 style={{ color: "#555", margin: "0 0 14px", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1.5px" }}>Your Details</h4>
                <input type="text" placeholder="Full Name" value={buyerName} onChange={(e) => { setBuyerName(e.target.value); setPhoneError(""); }} style={{ width: "100%", padding: "16px 18px", borderRadius: "14px", border: "1px solid #2a2a2a", background: "#111", color: "white", fontSize: "15px", outline: "none", boxSizing: "border-box", marginBottom: "14px" }} />
                <input type="tel" placeholder="Mobile Money Number (e.g. 024 123 4567)" value={buyerPhone} onChange={handlePhoneChange} style={{ width: "100%", padding: "16px 18px", borderRadius: "14px", border: "1px solid #2a2a2a", background: "#111", color: "white", fontSize: "15px", outline: "none", boxSizing: "border-box" }} />
                {detectedNetwork && <p style={{ color: "#4ade80", fontSize: "12px", margin: "8px 0 0 4px" }}>✓ {networks[detectedNetwork].name} detected</p>}
              </div>

              {/* Network Selection */}
              <div style={{ marginBottom: "24px" }}>
                <h4 style={{ color: "#555", margin: "0 0 14px", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1.5px" }}>Payment Method</h4>
                <div style={{ display: "flex", gap: "12px" }}>
                  {Object.entries(networks).map(([key, network]) => (
                    <button key={key} onClick={() => setSelectedNetwork(key)} style={{ flex: 1, padding: "16px 10px", borderRadius: "16px", border: selectedNetwork === key ? `2px solid ${network.color}` : "2px solid #2a2a2a", background: selectedNetwork === key ? `${network.color}15` : "#111", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                      {key === "mtn" && <MTNIcon size={40} />}
                      {key === "telecel" && <TelecelIcon size={40} />}
                      {key === "airteltigo" && <AirtelTigoIcon size={40} />}
                      <span style={{ fontSize: "11px", color: selectedNetwork === key ? network.color : "#666", fontWeight: selectedNetwork === key ? "600" : "normal" }}>{network.name.split(" ")[0]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Error */}
              {phoneError && <div style={{ background: "rgba(248, 113, 113, 0.1)", border: "1px solid rgba(248, 113, 113, 0.3)", borderRadius: "12px", padding: "12px 16px", marginBottom: "20px", fontSize: "13px", color: "#f87171" }}>⚠️ {phoneError}</div>}

              {/* Info */}
              <div style={{ background: "rgba(74, 222, 128, 0.08)", border: "1px solid rgba(74, 222, 128, 0.2)", borderRadius: "14px", padding: "16px", marginBottom: "24px", fontSize: "13px", color: "#4ade80", display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <span style={{ fontSize: "20px" }}>📱</span>
                <span>A payment prompt will be sent to your phone. Enter your MoMo PIN to complete the payment.</span>
              </div>

              {/* Pay Button */}
              <button onClick={initiatePayment} disabled={!selectedNetwork} style={{ width: "100%", padding: "18px", borderRadius: "16px", border: "none", background: selectedNetwork ? `linear-gradient(135deg, ${networks[selectedNetwork].color}, ${networks[selectedNetwork].color}cc)` : "#333", color: selectedNetwork ? networks[selectedNetwork].textColor : "#666", fontWeight: "bold", cursor: selectedNetwork ? "pointer" : "not-allowed", fontSize: "16px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                {selectedNetwork === "mtn" && <MTNIcon size={26} />}
                {selectedNetwork === "telecel" && <TelecelIcon size={26} />}
                {selectedNetwork === "airteltigo" && <AirtelTigoIcon size={26} />}
                Pay ₵{total.toFixed(2)}
              </button>

              {DEMO_MODE && <p style={{ textAlign: "center", color: "#f59e0b", fontSize: "11px", marginTop: "16px" }}>🚧 Demo Mode: Payment will be simulated</p>}
            </motion.div>
          </motion.div>
        )}

        {/* PROCESSING MODAL */}
        {orderStage === "processing" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.95)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} style={{ background: "#1a1a1a", borderRadius: "28px", padding: "50px 40px", width: "100%", maxWidth: "420px", border: `2px solid ${networks[selectedNetwork]?.color || "#d4a762"}`, textAlign: "center" }}>
              
              <div style={{ marginBottom: "30px" }}>
                {selectedNetwork === "mtn" && <MTNIcon size={90} />}
                {selectedNetwork === "telecel" && <TelecelIcon size={90} />}
                {selectedNetwork === "airteltigo" && <AirtelTigoIcon size={90} />}
              </div>

              {processingStep < 5 ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} style={{ width: "60px", height: "60px", border: "4px solid #2a2a2a", borderTopColor: networks[selectedNetwork]?.color || "#d4a762", borderRadius: "50%", margin: "0 auto 30px" }} />
              ) : (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ width: "60px", height: "60px", background: "linear-gradient(135deg, #4ade80, #22c55e)", borderRadius: "50%", margin: "0 auto 30px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "30px" }}>✓</motion.div>
              )}

              <h3 style={{ color: processingStep === 5 ? "#4ade80" : "#fff", marginBottom: "12px", fontSize: "18px" }}>{processingMessages[processingStep]}</h3>

              <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "30px" }}>
                {[0, 1, 2, 3, 4].map((step) => (
                  <div key={step} style={{ width: "10px", height: "10px", borderRadius: "50%", background: processingStep > step ? "#4ade80" : processingStep === step ? networks[selectedNetwork]?.color : "#333" }} />
                ))}
              </div>

              {processingStep >= 2 && processingStep < 5 && (
                <div style={{ background: "#111", borderRadius: "14px", padding: "18px", marginTop: "30px", border: "1px solid #222" }}>
                  <p style={{ color: "#888", fontSize: "12px", margin: "0 0 6px" }}>Check your phone</p>
                  <p style={{ color: "#fff", fontSize: "20px", fontWeight: "bold", margin: 0 }}>📱 {buyerPhone}</p>
                </div>
              )}

              {DEMO_MODE && <p style={{ color: "#f59e0b", fontSize: "11px", marginTop: "25px" }}>🚧 Simulating payment process...</p>}
            </motion.div>
          </motion.div>
        )}

        {/* CONFIRMATION MODAL */}
        {orderStage === "confirmed" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.95)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ background: "#1a1a1a", borderRadius: "28px", padding: "35px", width: "100%", maxWidth: "460px", border: "2px solid #4ade80", textAlign: "center", maxHeight: "90vh", overflowY: "auto" }}>
              
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }} style={{ width: "100px", height: "100px", background: "linear-gradient(135deg, #4ade80, #22c55e)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 25px", fontSize: "50px" }}>✓</motion.div>

              <h2 style={{ color: "#4ade80", marginBottom: "8px", fontSize: "28px" }}>Payment Successful!</h2>
              <p style={{ color: "#888", fontSize: "15px", marginBottom: "30px" }}>Thank you for your order, {buyerName}! 🎉</p>

              {/* Receipt */}
              <div style={{ background: "#111", borderRadius: "18px", padding: "24px", marginBottom: "24px", border: "1px dashed #333", textAlign: "left" }}>
                <div style={{ textAlign: "center", marginBottom: "20px", paddingBottom: "20px", borderBottom: "1px dashed #333" }}>
                  <KyemfereLogo size={50} />
                  <p style={{ color: "#d4a762", fontSize: "14px", margin: "10px 0 0", fontWeight: "600" }}>KYEMFERE COFFEE SHOP</p>
                  <p style={{ color: "#555", fontSize: "11px", margin: "4px 0 0" }}>7-8, 53b Major Kobinna Drive, Kumasi</p>
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                    <span style={{ color: "#666", fontSize: "12px" }}>Order Number</span>
                    <span style={{ color: "#d4a762", fontFamily: "monospace", fontWeight: "bold", fontSize: "14px" }}>{currentOrderNumber}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                    <span style={{ color: "#666", fontSize: "12px" }}>Date & Time</span>
                    <span style={{ color: "#fff", fontSize: "12px" }}>{new Date().toLocaleString("en-GH", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#666", fontSize: "12px" }}>Payment</span>
                    <span style={{ color: networks[selectedNetwork]?.color, fontSize: "12px", fontWeight: "600" }}>{networks[selectedNetwork]?.name}</span>
                  </div>
                </div>

                <div style={{ borderTop: "1px dashed #333", paddingTop: "20px", marginBottom: "20px" }}>
                  <p style={{ color: "#555", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "12px" }}>Items Ordered</p>
                  {cartLines.map((item) => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: "13px" }}>
                      <span style={{ color: "#bbb" }}>{item.qty}× {item.name}</span>
                      <span style={{ color: "#888" }}>₵{(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "20px", borderTop: "2px solid #4ade80" }}>
                  <span style={{ color: "#fff", fontWeight: "bold", fontSize: "16px" }}>TOTAL PAID</span>
                  <span style={{ color: "#4ade80", fontWeight: "bold", fontSize: "22px" }}>₵{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Pickup Info */}
              <div style={{ background: "rgba(212, 167, 98, 0.1)", border: "1px solid rgba(212, 167, 98, 0.2)", borderRadius: "14px", padding: "18px", marginBottom: "24px", textAlign: "left" }}>
                <p style={{ color: "#d4a762", fontSize: "14px", margin: 0 }}>
                  <span style={{ fontSize: "22px" }}>📍</span> <strong>Pick up at:</strong><br />
                  <span style={{ color: "#999" }}>Kyemfere Coffee Shop<br />7–8, 53b Major Kobinna Drive, Kumasi</span>
                </p>
              </div>

              <button onClick={resetOrder} style={{ width: "100%", padding: "18px", borderRadius: "16px", border: "none", background: "linear-gradient(135deg, #d4a762, #b8934a)", color: "#1a1a1a", fontWeight: "bold", cursor: "pointer", fontSize: "16px" }}>Place Another Order</button>

              {DEMO_MODE && <p style={{ color: "#f59e0b", fontSize: "11px", marginTop: "20px" }}>🚧 This was a simulated payment. No real transaction occurred.</p>}
            </motion.div>
          </motion.div>
        )}

        {/* WHATSAPP MODAL */}
        {showEnquiryModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.92)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} style={{ background: "#1a1a1a", borderRadius: "28px", padding: "28px", width: "100%", maxWidth: "440px", border: "2px solid #25D366" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <WhatsAppIcon size={36} />
                  <div>
                    <h2 style={{ color: "#25D366", margin: 0, fontSize: "20px" }}>Contact Us</h2>
                    <p style={{ color: "#666", margin: "3px 0 0", fontSize: "12px" }}>We'll reply on WhatsApp</p>
                  </div>
                </div>
                <button onClick={() => setShowEnquiryModal(false)} style={{ background: "#222", border: "none", color: "#666", width: "40px", height: "40px", borderRadius: "50%", cursor: "pointer", fontSize: "20px" }}>✕</button>
              </div>
              <textarea placeholder="Type your message here..." value={enquiryMessage} onChange={(e) => setEnquiryMessage(e.target.value)} rows={5} style={{ width: "100%", padding: "16px", borderRadius: "14px", border: "1px solid #2a2a2a", background: "#111", color: "white", fontSize: "14px", outline: "none", boxSizing: "border-box", resize: "vertical", marginBottom: "20px" }} />
              <button onClick={handleSendEnquiry} disabled={!enquiryMessage.trim()} style={{ width: "100%", padding: "16px", borderRadius: "14px", border: "none", background: enquiryMessage.trim() ? "#25D366" : "#333", color: enquiryMessage.trim() ? "white" : "#666", fontWeight: "bold", cursor: enquiryMessage.trim() ? "pointer" : "not-allowed", fontSize: "15px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                <WhatsAppIcon size={22} /> Send via WhatsApp
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CART BAR */}
      <div style={{ position: "sticky", top: showDemoBanner ? "48px" : 0, zIndex: 998, background: "rgba(20,20,20,0.98)", backdropFilter: "blur(20px)", padding: "14px 20px", borderBottom: "1px solid #222", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <span style={{ fontSize: "22px" }}>🛒</span>
          <span style={{ color: "#888", fontSize: "13px" }}>{cartCount} {cartCount === 1 ? "item" : "items"}</span>
          <span style={{ color: "#d4a762", fontWeight: "bold", fontSize: "18px" }}>₵{total.toFixed(2)}</span>
        </div>
        {cartCount > 0 && (
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={clearCart} style={{ background: "transparent", border: "1px solid #333", padding: "10px 18px", borderRadius: "25px", cursor: "pointer", color: "#666", fontSize: "13px" }}>Clear</button>
            <button onClick={() => setOrderStage("review")} style={{ background: "linear-gradient(135deg, #d4a762, #b8934a)", border: "none", padding: "10px 24px", borderRadius: "25px", cursor: "pointer", fontWeight: "bold", color: "#1a1a1a", fontSize: "14px" }}>Checkout 💳</button>
          </div>
        )}
      </div>

      {/* NAVBAR */}
      <nav style={{ position: "sticky", top: showDemoBanner ? "104px" : "56px", zIndex: 997, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", padding: "14px 20px", background: "rgba(12, 12, 12, 0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid #1a1a1a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <KyemfereLogo size={48} />
          <div>
            <h1 style={{ color: "#d4a762", margin: 0, fontSize: "20px", fontWeight: "700" }}>Kyemfere</h1>
            <p style={{ margin: 0, fontSize: "11px", color: "#555" }}>Coffee Shop Lounge</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "center" }}>
          <a href="#menu" style={{ color: "#888", textDecoration: "none", fontSize: "14px" }}>Menu</a>
          <a href="#about" style={{ color: "#888", textDecoration: "none", fontSize: "14px" }}>About</a>
          <a href="#reviews" style={{ color: "#888", textDecoration: "none", fontSize: "14px" }}>Reviews</a>
          <a href="#contact" style={{ color: "#888", textDecoration: "none", fontSize: "14px" }}>Contact</a>
          <a href="https://www.facebook.com/kyemfere.coffee.shop.lounge/" target="_blank" rel="noopener noreferrer"><FacebookIcon size={28} /></a>
          <a href="https://www.instagram.com/kyemferecoffeeshop/" target="_blank" rel="noopener noreferrer"><InstagramIcon size={28} /></a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ textAlign: "center", padding: "120px 20px", backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.85)), url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1920')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <OpenStatus />
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "25px" }}><KyemfereLogo size={110} /></div>
        <h1 style={{ margin: "0 0 15px", fontSize: "clamp(36px, 7vw, 58px)", fontWeight: "800" }}>Kyemfere Coffee Shop</h1>
        <p style={{ color: "#999", fontSize: "18px", margin: "0 0 35px" }}>Premium café • Fresh pastries • Ghanaian hospitality ☕</p>
        <div style={{ display: "inline-flex", gap: "18px", background: "rgba(255,255,255,0.06)", padding: "16px 32px", borderRadius: "50px", alignItems: "center" }}>
          <span style={{ color: "#666", fontSize: "13px" }}>We accept:</span>
          <MTNIcon size={34} />
          <TelecelIcon size={34} />
          <AirtelTigoIcon size={34} />
        </div>
        <div style={{ marginTop: "40px" }}>
          <button onClick={() => document.getElementById("menu").scrollIntoView({ behavior: "smooth" })} style={{ background: "linear-gradient(135deg, #d4a762, #b8934a)", border: "none", padding: "18px 40px", borderRadius: "50px", cursor: "pointer", fontWeight: "bold", color: "#1a1a1a", fontSize: "16px" }}>Order Now 🛒</button>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" style={{ background: "#0a0a0a", padding: "80px 20px" }}>
        <FeaturedMenu addToCart={addToCart} removeFromCart={removeFromCart} cart={cart} />
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 20px", textAlign: "center", background: "#111" }}>
        <KyemfereLogo size={70} />
        <h2 style={{ color: "#d4a762", marginTop: "25px", fontSize: "32px", fontWeight: "700" }}>About Kyemfere</h2>
        <p style={{ color: "#888", maxWidth: "750px", margin: "20px auto 0", lineHeight: "1.9", fontSize: "16px" }}>
          Kyemfere is a premium coffee house inspired by African warmth and global café culture. We serve handcrafted coffee, fresh pastries, and create a modern space where people connect, work, and relax.
        </p>
        <p style={{ color: "#666", maxWidth: "750px", margin: "20px auto 0", lineHeight: "1.9", fontSize: "15px", fontStyle: "italic" }}>
          The name "Kyemfere" comes from an Adinkra symbol representing broken pieces of pottery — a symbol of resilience, reinvention, and the beauty found in every fragment.
        </p>
      </section>

      {/* REVIEWS */}
      <section id="reviews" style={{ padding: "100px 20px", background: "#0a0a0a" }}>
        <h2 style={{ textAlign: "center", color: "#d4a762", fontSize: "32px", marginBottom: "50px", fontWeight: "700" }}>What Our Customers Say</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "25px", maxWidth: "1200px", margin: "0 auto" }}>
          {reviewsData.map((review, i) => (
            <div key={i} style={{ background: "#151515", borderRadius: "24px", padding: "28px", border: "1px solid #1a1a1a" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
                <img src={review.img} alt={review.name} style={{ width: "60px", height: "60px", borderRadius: "50%", objectFit: "cover", border: "3px solid #d4a762" }} />
                <div>
                  <h4 style={{ color: "#fff", margin: 0, fontSize: "16px", fontWeight: "600" }}>{review.name}</h4>
                  <p style={{ color: "#666", margin: "4px 0 0", fontSize: "12px" }}>{review.role}</p>
                </div>
              </div>
              <div style={{ marginBottom: "15px", color: "#d4a762", fontSize: "16px" }}>⭐⭐⭐⭐⭐</div>
              <p style={{ color: "#aaa", fontSize: "14px", lineHeight: "1.8", margin: 0 }}>"{review.text}"</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <a href="https://www.google.com/maps/search/kyemfere+coffee+shop+kumasi" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#151515", border: "1px solid #2a2a2a", padding: "14px 28px", borderRadius: "50px", color: "#888", textDecoration: "none", fontSize: "14px" }}>See more reviews on Google →</a>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 20px", textAlign: "center", background: "#111" }}>
        <h2 style={{ color: "#d4a762", fontSize: "32px", marginBottom: "40px", fontWeight: "700" }}>Visit Us</h2>
        <div style={{ maxWidth: "600px", margin: "0 auto 40px", background: "#151515", padding: "30px", borderRadius: "24px", textAlign: "left", color: "#ccc", border: "1px solid #1a1a1a" }}>
          <p style={{ margin: "0 0 14px", display: "flex", alignItems: "center", gap: "12px", fontSize: "15px" }}>
            <span style={{ fontSize: "20px" }}>📍</span> 7–8, 53b Major Kobinna Drive, Kumasi
          </p>
          <p style={{ margin: "0 0 14px", display: "flex", alignItems: "center", gap: "12px", fontSize: "15px" }}>
            <span style={{ fontSize: "20px" }}>📞</span> <a href="tel:+233530546790" style={{ color: "#4ade80", textDecoration: "none" }}>053 054 6790</a>
          </p>
          <p style={{ margin: "0 0 20px", display: "flex", alignItems: "center", gap: "12px", fontSize: "15px" }}>
            <span style={{ fontSize: "20px" }}>📧</span> <a href="mailto:lovecoffee@kyemfere.com" style={{ color: "#4ade80", textDecoration: "none" }}>lovecoffee@kyemfere.com</a>
          </p>
          <div style={{ borderTop: "1px solid #222", paddingTop: "20px" }}>
            <h4 style={{ color: "#888", margin: "0 0 12px", fontSize: "12px", textTransform: "uppercase" }}>Opening Hours</h4>
            <p style={{ margin: "0 0 8px", fontSize: "14px", color: "#aaa" }}>🕒 <strong style={{ color: "#fff" }}>Mon – Sat:</strong> 7:30am – 7:00pm</p>
            <p style={{ margin: "0", fontSize: "14px", color: "#aaa" }}>🕒 <strong style={{ color: "#fff" }}>Sunday:</strong> 12:00pm – 7:00pm</p>
          </div>
          <div style={{ borderTop: "1px solid #222", paddingTop: "20px", marginTop: "20px", display: "flex", gap: "15px" }}>
            <a href="https://www.facebook.com/kyemfere.coffee.shop.lounge/" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", color: "#888", textDecoration: "none", fontSize: "14px" }}><FacebookIcon size={24} /> Facebook</a>
            <a href="https://www.instagram.com/kyemferecoffeeshop/" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", color: "#888", textDecoration: "none", fontSize: "14px" }}><InstagramIcon size={24} /> Instagram</a>
          </div>
        </div>
        <iframe title="Kyemfere Location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.5!2d-1.6!3d6.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNDInMDAuMCJOIDHCsDM2JzAwLjAiVw!5e0!3m2!1sen!2sgh!4v1600000000000!5m2!1sen!2sgh" width="100%" height="400" style={{ border: 0, borderRadius: "20px", maxWidth: "800px" }} allowFullScreen="" loading="lazy" />
      </section>

      {/* WHATSAPP FLOAT BUTTON */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowEnquiryModal(true)}
        style={{ position: "fixed", bottom: "25px", right: "25px", background: "#25D366", border: "none", width: "60px", height: "60px", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(37, 211, 102, 0.4)", zIndex: 996 }}
      >
        <WhatsAppIcon size={32} />
      </motion.button>

      {/* FOOTER */}
      <footer style={{ background: "#0a0a0a", padding: "40px 20px", textAlign: "center", borderTop: "1px solid #1a1a1a" }}>
        <KyemfereLogo size={50} />
        <p style={{ color: "#d4a762", fontSize: "16px", margin: "15px 0 5px", fontWeight: "600" }}>Kyemfere Coffee Shop</p>
        <p style={{ color: "#555", fontSize: "13px", margin: "0 0 20px" }}>Premium café experience in Kumasi</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginBottom: "20px" }}>
          <MTNIcon size={30} />
          <TelecelIcon size={30} />
          <AirtelTigoIcon size={30} />
        </div>
        <p style={{ color: "#444", fontSize: "12px", margin: 0 }}>© {new Date().getFullYear()} Kyemfere Coffee Shop Lounge. All rights reserved.</p>
        {DEMO_MODE && <p style={{ color: "#f59e0b", fontSize: "11px", marginTop: "15px" }}>🚧 This is a demo website. Payments are simulated.</p>}
      </footer>
    </div>
  );
}