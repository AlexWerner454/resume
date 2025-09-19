import "./HomePage.css";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header/Header/Header";
import ParticleBackground from "../../components/Header/Header/ParticleBackground/ParticleBackground";
import FallBackground from "../../components/Header/Header/FallBackground/FallBackground";

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleFrameOneClick = () => {
    navigate("/AboutPage"); // navigerar till OtherPage
  };

  return (
    <>
      <FallBackground />
      <ParticleBackground />
      <Header />
      <div className="homepage-photo"></div>
      <div className="frame-container">
        <div className="frame-1" onClick={handleFrameOneClick}>
          <h2>Start here!</h2>
        </div>

        <div className="frame-2" onClick={() => console.log("klickad")}>
          <h2>Skip to the game </h2>
        </div>

        <div className="frame-3">
          <h2>Skip to my Resume</h2>
        </div>
      </div>
    </>
  );
};

export default HomePage;
