import { Link, useParams } from "react-router"
import { useTheme } from "../ThemeContext";
import "./prodetails.css"
import BestPro from "./BestPro";
import { BsArrowsFullscreen } from "react-icons/bs";
import { useRef } from "react";

function ProjectDtails(){
      const { isDarkMode } = useTheme();
const prams=useParams()
console.log(prams.index)
let item=JSON.parse(localStorage.getItem("items")) 
console.log(item)
const imgRef = useRef(null);
const handleFullscreen = () => {
    if (imgRef.current) {
      if (imgRef.current.requestFullscreen) {
        imgRef.current.requestFullscreen();
      } else if (imgRef.current.webkitRequestFullscreen) { 
        imgRef.current.webkitRequestFullscreen();
      } else if (imgRef.current.msRequestFullscreen) { 
        imgRef.current.msRequestFullscreen();
      }
    }
  };

return(
    <>
   <div className={`detail ${isDarkMode?"dark":""}`}>
    <div className="right">
        <div className="blur">
           <div className="imges">
            <div className="fullscreen"onClick={handleFullscreen}><BsArrowsFullscreen className="f" /></div>
            <div className="move"><Link to={item[prams.index].demo}><img src="../../../public/assets/imges/Icon (4).svg" /></Link></div>
           </div>

<img src={item[prams.index].img} alt="" className="de"  ref={imgRef}/>
</div>
    </div>
    <div className="left">
      <div className="demo">
    
<p>{item[prams.index].dis}</p>
  <Link to={item[prams.index].demo}><img src="../../../public/assets/imges/Icon (3).svg" alt="" /></Link></div>
<label></label><p>{item[prams.index].dis2}</p>
 <div className="el"><label>Basic Languages :</label><p>{item[prams.index].lang}</p></div>
 <div className="el"><label>Framework :</label><p>{item[prams.index].framwork}</p></div>
 <div className="el"><label>Libraries :</label><p>{item[prams.index].librarie}</p></div>
   <button>
                     <Link to="https://github.com/maynofal9"> Github Repo
                  </Link>
                 </button>
    </div>
   </div>
     <BestPro     items={[{img:"../../../public/assets/imges/task6.png" ,dis:"Educational Platform",details:"Html-Css3-Vanilla javscript,react",demo:"https://maynofal9.github.io/task6/",dis2:"react router &&",lang:"html-css-js",librarie:"react.js"}
    ,{img:"../../../public/assets/imges/task4.png" ,dis:"Educational Platform",details:"Html-Css3",demo:"https://maynofal9.github.io/project4/",dis2:"discover aplace you will love to live",lang:"html-css"},
    {img:"../../../public/assets/imges/project3.png" ,dis:"Educational Platform",details:"Html-Css3-Vanilla javscript",demo:"https://maynofal9.github.io/project3/",dis2:"crud",lang:"html-css",framwork:"",librarie:""},
      {img:"../../../public/assets/imges/project5.png" ,dis:"Educational Platform",details:"Html-Css3-Vanilla javscript",demo:"https://maynofal9.github.io/project5/",dis2:"crud",lang:"html-css-js",framwork:"",librarie:""}]}
    />
   </>
)




}
export default ProjectDtails