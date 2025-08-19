
import { useTheme } from "../ThemeContext";
import "./hero.css"

function Hero({title,pragragh,btn,image,pdfLink}){
      const { isDarkMode } = useTheme();
       const handleDownload = () => {
        window.open(pdfLink, "_blank");
        console.log(pdfLink)
    };
    
    
    return(
        <div className={`contener ${isDarkMode?"dark":""}`}>
            <div className="img">
<img src="../../assets/imges/Lines.svg" alt="" className="img1"/>

    </div>
       <div className="hero">
<div className="title"><span>HEY!</span><h1>{title}</h1></div>
<p>{pragragh}</p>
<button onClick={handleDownload}>{btn}</button>
   </div>
      <img src={image} className="person"/>
       </div>
    )
}
export default Hero