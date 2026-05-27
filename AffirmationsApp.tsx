"use client";

import { useState, useEffect } from "react";

const categories = [
  { id: "Confiance", label: "Confiance", emoji: "✨" },
  { id: "Corps & Image de soi", label: "Corps & Image", emoji: "🌸" },
  { id: "Motivation", label: "Motivation", emoji: "🔥" },
  { id: "Sérénité", label: "Sérénité", emoji: "🌿" },
  { id: "Amour de soi", label: "Amour de soi", emoji: "💛" },
];

const pastelColors = [
  { bg: "#FFF0F5", accent: "#E8799A", card: "#FFE4EF" },
  { bg: "#F0FFF4", accent: "#5BA07A", card: "#D4F5E2" },
  { bg: "#FFF8F0", accent: "#D4845A", card: "#FFE8D0" },
  { bg: "#F0F4FF", accent: "#6B7FD4", card: "#DDE4FF" },
  { bg: "#FDFFF0", accent: "#8BAD3A", card: "#EDF5C8" },
];

export default function AffirmationsApp() {
  const [selected, setSelected] = useState("Confiance");
  const [affirmation, setAffirmation] = useState("");
  const [loading, setLoading] = useState(false);
  const [colorIdx, setColorIdx] = useState(0);
  const [visible, setVisible] = useState(false);
  const [history, setHistory] = useState<{ text: string; cat: string; emoji: string }[]>([]);

  const colors = pastelColors[colorIdx];

  async function generateAffirmation() {
    setLoading(true);
    setVisible(false);

    const cat = categories.find((c) => c.id === selected)!;

    try {
      const response = await fetch("/api/affirmation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: cat.id }),
      });
      const data = await response.json();
      setAffirmation(data.affirmation);
      setColorIdx((prev) => (prev + 1) % pastelColors.length);
      setHistory((prev) => [{ text: data.affirmation, cat: cat.label, emoji: cat.emoji }, ...prev].slice(0, 5));
      setTimeout(() => setVisible(true), 100);
    } catch {
      setAffirmation("Je suis forte, précieuse et pleine de lumière. 🌟");
      setTimeout(() => setVisible(true), 100);
    }
    setLoading(false);
  }

  useEffect(() => {
    generateAffirmation();
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: colors.bg,
      transition: "background 0.8s ease",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "40px 20px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Decorative circles */}
      <div style={{
        position: "fixed", top: -80, right: -80,
        width: 250, height: 250, borderRadius: "50%",
        background: colors.card, opacity: 0.5,
        transition: "background 0.8s ease", pointerEvents: "none",
      }} />
      <div style={{
        position: "fixed", bottom: -60, left: -60,
        width: 180, height: 180, borderRadius: "50%",
        background: colors.card, opacity: 0.4,
        transition: "background 0.8s ease", pointerEvents: "none",
      }} />

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 36, zIndex: 1 }}>
        <div style={{ fontSize: 38, marginBottom: 6 }}>🌸</div>
        <h1 style={{
          fontSize: 28, fontWeight: "normal",
          color: colors.accent, margin: 0,
          letterSpacing: 2, transition: "color 0.8s ease",
        }}>Mes Affirmations</h1>
        <p style={{ color: "#999", fontSize: 13, marginTop: 6, letterSpacing: 1, fontStyle: "italic" }}>
          Un message doux pour toi, chaque jour
        </p>
      </div>

      {/* Category selector */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginBottom: 32, zIndex: 1 }}>
        {categories.map((cat) => (
          <button key={cat.id} onClick={() => setSelected(cat.id)} style={{
            padding: "8px 16px", borderRadius: 30,
            border: selected === cat.id ? `2px solid ${colors.accent}` : "2px solid #e0e0e0",
            background: selected === cat.id ? colors.card : "white",
            color: selected === cat.id ? colors.accent : "#888",
            fontSize: 13, cursor: "pointer",
            transition: "all 0.3s ease", fontFamily: "inherit", letterSpacing: 0.5,
          }}>
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>

      {/* Affirmation Card */}
      <div style={{
        width: "100%", maxWidth: 480, minHeight: 180,
        background: "white", borderRadius: 24, padding: "36px 32px",
        boxShadow: `0 8px 40px ${colors.accent}22`,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        textAlign: "center", marginBottom: 28, zIndex: 1,
        border: `1px solid ${colors.card}`,
        transition: "box-shadow 0.8s ease, border 0.8s ease",
      }}>
        {loading ? (
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{
                width: 10, height: 10, borderRadius: "50%",
                background: colors.accent,
                animation: `bounce 1s ease-in-out ${i * 0.2}s infinite`,
                opacity: 0.7,
              }} />
            ))}
          </div>
        ) : (
          <p style={{
            fontSize: 20, lineHeight: 1.65, color: "#444", margin: 0,
            fontStyle: "italic",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}>
            {affirmation}
          </p>
        )}
      </div>

      {/* Generate button */}
      <button onClick={generateAffirmation} disabled={loading} style={{
        padding: "14px 36px", borderRadius: 40, border: "none",
        background: loading ? "#e0e0e0" : colors.accent,
        color: "white", fontSize: 15, cursor: loading ? "not-allowed" : "pointer",
        fontFamily: "inherit", letterSpacing: 1,
        boxShadow: loading ? "none" : `0 4px 20px ${colors.accent}55`,
        transition: "all 0.3s ease", marginBottom: 40, zIndex: 1,
      }}>
        {loading ? "..." : "✨ Nouvelle affirmation"}
      </button>

      {/* History */}
      {history.length > 1 && (
        <div style={{ width: "100%", maxWidth: 480, zIndex: 1 }}>
          <p style={{
            textAlign: "center", color: "#bbb", fontSize: 12,
            letterSpacing: 1.5, marginBottom: 12, textTransform: "uppercase",
          }}>Récentes</p>
          {history.slice(1).map((item, i) => (
            <div key={i} style={{
              background: "white", borderRadius: 14, padding: "14px 20px",
              marginBottom: 8, fontSize: 14, color: "#666", fontStyle: "italic",
              border: "1px solid #f0f0f0",
              display: "flex", alignItems: "flex-start", gap: 10,
            }}>
              <span>{item.emoji}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      )}

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
}
