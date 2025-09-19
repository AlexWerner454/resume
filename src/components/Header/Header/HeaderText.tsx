import { Typewriter } from "react-simple-typewriter";

function HeaderText() {
  return (
    <h2 style={{ color: "#fff", fontSize: "1.5rem" }}>
      <Typewriter
        words={[
          "Hi friend! :)",
          "My name is Alexandra",
          "and this is my resume",
          "Take a look",
          "Enjoy your stay!",
          ":)",
        ]}
        loop={1}
        cursor
        cursorStyle="_"
        typeSpeed={70}
        deleteSpeed={50}
        delaySpeed={800}
      />
    </h2>
  );
}

export default HeaderText;
