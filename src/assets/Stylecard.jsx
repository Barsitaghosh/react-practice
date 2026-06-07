import { useState } from "react";

// Default card style — defines the base appearance of the card
const DEFAULT_STYLE = {
  width: "300px",
  border: "2px solid #6b52ae",
  borderRadius: "20px",
  overflow: "hidden",
  backgroundColor: "#ffffff",
  color: "black",
};

function StyleCard() {
  const [cardStyle, setCardStyle] = useState(DEFAULT_STYLE);

  // Updates the card's background and text color dynamically
  const updateTheme = (bgColor, textColor) => {
    setCardStyle({ ...cardStyle, backgroundColor: bgColor, color: textColor });
  };

  return (
    <div>
      {/* Theme Buttons */}
      <div style={{ marginBottom: "12px", display: "flex", gap: "8px" }}>
        <button onClick={() => updateTheme("#55d534", "black")}>
          Green Theme
        </button>
        <button onClick={() => updateTheme("red", "black")}>
          Red Theme
        </button>
        <button onClick={() => updateTheme(DEFAULT_STYLE.backgroundColor, "black")}>
          Reset
        </button>
      </div>

      {/* Profile Card */}
      <div style={cardStyle}>
        {/* Profile Image */}
        <img
          src="https://biyeco.com/male.webp"
          alt="Groom profile"
          style={{
            width: "100%",
            height: "230px",
            objectFit: "cover",
            display: "block",
          }}
        />

        {/* Card Label */}
        <div
          style={{
            backgroundColor: cardStyle.backgroundColor,
            color: cardStyle.color,
            textAlign: "center",
            padding: "15px",
            fontSize: "32px",
            fontWeight: "bold",
          }}
        >
          Groom
        </div>
      </div>
    </div>
  );
}

export default StyleCard;