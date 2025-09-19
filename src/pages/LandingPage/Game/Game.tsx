import { useEffect, useState } from "react";
import { draggableItems } from "../DraggableItem/draggableItems";

const Game: React.FC = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [correctKey, setCorrectKey] = useState<string>("");

  useEffect(() => {
    const keys = draggableItems.filter((item) =>
      item.className.includes("key")
    );
    const randomKey = keys[Math.floor(Math.random() * MediaKeySession.length)];
    setCorrectKey(randomKey.className);
  }, []);

  const handleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    className: string
  ) => {
    e.dataTransfer.setData("text/plain", className);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedClass = e.dataTransfer.getData("text/plain");

    if (droppedClass === correctKey) {
      setIsUnlocked(true);
      setTimeout(() => {
        window.location.href = "./";
      }, 1000);
    } else {
      alert("Fel nyckel! Försök igen.");
    }
  };

  return (
    <div className="game-container">
      <h2>Find the key that unlocks the chest...</h2>

      <div className="items">
        {draggableItems.map((item) => (
          <div
            key={item.id}
            className={item.className}
            draggable
            onDragStart={(e) => handleDragStart(e, item.className)}
          >
            {/*här kan jag kanske lägga en bild eller backgrund?*/}
          </div>
        ))}
      </div>
      <div className="lock" onDragOver={handleDragOver} onDrop={handleDrop}>
        {isUnlocked ? "✅ Låset är öppet!" : "🔒 Dra rätt nyckel hit"}
      </div>
    </div>
  );
};
