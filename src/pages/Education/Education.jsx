import { useTheme } from "../ThemeContext";
import "./edu.css"
function Education({title1,title2,items,ref}){
      const { isDarkMode } = useTheme();
console.log(ref)
const top=()=>{
  
    window.scrollTo ({
        top: ref.current.offsetTop,
    behavior:"smooth"
    })
}
    return (
        <div className={`education  ${isDarkMode?"dark":""}`}>
            <img src="../../../public/assets/imges/Images bg.svg"  alt="" className="img1" />
<p className=" title">{title1}</p>
<h1>{title2}</h1>
<div className="cards">
{items.map((i,index)=>{
return(
    <div className="card-wrapper" key={index}>
      <div className="timeline-design">
        <div className="circle"></div>
        <div className="dashed-line"></div>
      </div>
      <div className="card">
          <h2>{i.experince}</h2>
          <p>{i.dis}</p>
      </div>
    </div>
)

})}
   </div>
   <div className="bottom">
      <img src="../../../public/assets/imges/Images bg.svg"  alt="" className="img2"/>
      <button onClick={top}><img  src="../../../public/assets/imges/Arrow_Up_MD.png" alt="" /></button>
   </div>

        </div>
    )
}
export default Education