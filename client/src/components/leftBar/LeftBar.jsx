import "./leftBar.scss";
import Friends from "../../assets/1.png";
import Group from "../../assets/2.png";
import Market from "../../assets/3.png";
import Watch from "../../assets/4.png";
import Memories from "../../assets/5.png";
import Events from "../../assets/6.png";
import Gaming from "../../assets/7.png";
import Gallery from "../../assets/8.png";
import Videos from "../../assets/9.png";
import Messages from "../../assets/10.png";
import Tutorials from "../../assets/11.png";
import Courses from "../../assets/12.png";
import Fund from "../../assets/13.png";
import { useContext } from "react";
import { AuthContext } from "../../context/authContext";
function LeftBar() {
  const { currentUser } = useContext(AuthContext);

  return (
    <div className="leftBar">
      <div className="container">
        <div className="menu">
          <div className="user">
            <img src={currentUser.profilePic} />
            <span>{currentUser.name}</span>
          </div>
          <div className="item">
            <img src={Friends} alt="Friends icon" />
            <span>Amici</span>
          </div>
          <div className="item">
            <img src={Group} alt="group icon" />
            <span>Gruppi</span>
          </div>
          <div className="item">
            <img src={Market} alt="Market icon" />
            <span>Market</span>
          </div>
          <div className="item">
            <img src={Watch} alt="Watch icon" />
            <span>Guarda</span>
          </div>
          <div className="item">
            <img src={Memories} alt="Memories icon" />
            <span>Ricordi</span>
          </div>
          <hr />
          <div className="menu">
            <span>Collegamenti</span>
            <div className="item">
              <img src={Events} alt="Events icon" />
              <span>Eventi</span>
            </div>
            <div className="item">
              <img src={Gaming} alt="Gaming icon" />
              <span>Giochi</span>
            </div>
            <div className="item">
              <img src={Gallery} alt="Gallery icon" />
              <span>Galleria</span>
            </div>
            <div className="item">
              <img src={Videos} alt="Videos icon" />
              <span>Video</span>
            </div>
            <div className="item">
              <img src={Messages} alt="Messages icon" />
              <span>Messaggi</span>
            </div>
          </div>
          <hr />
          <div className="menu">
            <span>Altro</span>
            <div className="item">
              <img src={Fund} alt="Fundraiser icon" />
              <span>Fondi</span>
            </div>
            <div className="item">
              <img src={Tutorials} alt="Tutorials icon" />
              <span>Tutorial</span>
            </div>
            <div className="item">
              <img src={Courses} alt="Courses icon" />
              <span>Corsi</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftBar;
