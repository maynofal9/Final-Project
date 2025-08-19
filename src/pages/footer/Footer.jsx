import { Link } from "react-router"
import "./footer.css"
import { useTheme } from "../ThemeContext";


function Footer(){
   const { isDarkMode } = useTheme();
    return(
        <div className={`footer ${isDarkMode?"dark":""}`}>
        <p>@ 2024. All Rights Reserved</p>
        <p>Develpoment by May</p>
        <div className="media">
      <Link  to="https://www.facebook.com/share/1Qa2pdZw7u/"><img src="../../../public/assets/imges/facebook.svg" alt="facebook" /></Link>

        <Link to="https://www.instagram.com/mayno9544?igsh=MWJtcmV2ZHc5c3VsaA=="><img src="../../../public/assets/imges/instagram (1).svg" alt="instagrame" /></Link>
        </div>
        </div>
    )
}
export default Footer