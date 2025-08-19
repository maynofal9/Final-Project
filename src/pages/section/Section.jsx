import { useTheme } from "../ThemeContext";
import "./section.css"
function Section({ contactRef }){
  const { isDarkMode } = useTheme();
 const scrollToRef = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  };
    return(
        <div className={`sec  ${isDarkMode?"dark":""}`}>
                <img src="../../../public/assets/imges/Group 1000001757.png" alt="Description" className="back"/>
            <div className="right">
<h1>Try me out, risk free!</h1>
<p>If you’re not happy with the design after the first draft,
I’ll refund your deposit, no questions asked</p>
</div>
<div className="left">
    <button onClick={()=>scrollToRef(contactRef)}>Contact <img src="../../../public/assets/imges/Frame (3).svg" alt="" /></button>
</div>
        </div>
    )
}
export default Section 