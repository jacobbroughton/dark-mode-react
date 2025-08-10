import "./Header.css";
import { useAppSelector } from "../../redux/hooks";

const Header = () => {
  const theme = useAppSelector((state) => state.theme);

  return (
    <nav className={`navigation-bar ${theme.value}`}>
      <div className='inner-container'>
        <p>Themes</p> 
        <button className={`profile-button ${theme.value}`}>
          <span className="mock-profile-picture">&nbsp;</span>
        </button>
      </div>
    </nav>
  );
};

export default Header;
