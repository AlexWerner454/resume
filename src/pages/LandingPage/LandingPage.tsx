import { draggableItems } from "./DraggableItem/draggableItems";
import Draggable from "react-draggable";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import "./LandingPage.css";

const LandingPage: React.FC = () => {
  const [correctKeyId, setCorrectKeyId] = useState<number | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const keyItems = draggableItems.filter((item) =>
      item.className.startsWith("key")
    );
    const randomKey = keyItems[Math.floor(Math.random() * keyItems.length)];
    setCorrectKeyId(randomKey.id);
  }, []);

  const chestItem = draggableItems.find((item) => item.className === "chest");
  const chestX = chestItem ? chestItem.startX * 16 : 0;
  const chestY = chestItem ? chestItem.startY * 16 : 0;

  return (
    <div className="dynamic-background">
      <h1>Find the key that unlocks the chest...</h1>

      {draggableItems.map((item) => (
        <Draggable
          key={item.id}
          defaultPosition={{ x: item.startX * 16, y: item.startY * 16 }}
          onStop={(e, data) => {
            if (item.className.startsWith("key") && item.id === correctKeyId) {
              const distance = Math.hypot(data.x - chestX, data.y - chestY);
              if (distance < 50) {
                alert(
                  "You found the right key! Press OK to continue to the webbsite."
                );
                navigate("/HomePage");
              }
            }
          }}
        >
          <div className={item.className} />
        </Draggable>
      ))}
    </div>
  );
};

export default LandingPage;
