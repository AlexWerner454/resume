import Header from "../../components/Header/Header/Header";
import ParticleBackground from "../../components/Header/Header/ParticleBackground/ParticleBackground";
import FallBackground from "../../components/Header/Header/FallBackground/FallBackground";
import { useEffect, useState } from "react";
import { useDictionary } from "./useDictionary";
import "./AboutPage.css";
import { Button } from "react-bootstrap";

const AboutPage: React.FC = () => {
  const [input, setInput] = useState("");
  const [word, setWord] = useState("");

  const { data, loading, error } = useDictionary(word);

  const handleSearch = () => {
    if (input.trim()) {
      setWord(input.trim());
    }
  };
  return (
    <>
      <FallBackground />
      <ParticleBackground />
      <Header />

      <div className="aboutPage">
        <h2>About this page</h2>
        <p>This page is a resume AND a game in one.</p>
        <p>
          Either you can play the game and unlock my resume or you can just take
          a peek at it right away!
        </p>
        <p>To play the game - press the red button.</p>
        <p>To get to my resume straight away - press the green button</p>
      </div>
      <div className="button-container">
        <button className="red-button" onClick={() => alert("Röd knapp!")} />
        <button className="green-button" onClick={() => alert("Grön knapp!")} />
      </div>

      <h1>Dictionary Search</h1>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Write a word..."
      />
      <button onClick={handleSearch}>Search</button>

      {loading && <p>Loading...</p>}
      {error && <p>Fel: {error}</p>}
      {data && data[0] && data[0].meanings[0] && (
        <div className="result">
          <h2>{data[0].word}</h2>
          <h4>{data[0].meanings[0].partOfSpeech}</h4>
          <p>{data[0].meanings[0].definitions[0]?.definition}</p>
        </div>
      )}
    </>
  );
};

export default AboutPage;
