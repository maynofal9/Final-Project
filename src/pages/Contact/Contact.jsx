

import { useRef } from "react"
import "./contact.css"
import { useTheme } from "../ThemeContext";

function Contact({items}){
   const { isDarkMode } = useTheme();
    return(
    <div className={`contact  ${isDarkMode?"dark":""}`}    >
<p className="typogra" >Contact</p>
<h1>Let’s Discuss Your<span>Project</span></h1>
<div className="container">
<div className="right">
{items.map((i,index)=>{
    return(
        <div className="item" key={index}>
          <button>{i.icon}</button>
          <div className="k">
<p className="title">{i.title}</p>
<p>{i.dis}</p></div>
        </div>
    )
})}
</div>
<div className="left">
<form >
    <div className="first"><input type="text" placeholder="Full name" />  <input type="email" placeholder="Your email"/></div>
    <input type="number" placeholder="Phone number"/>
   <textarea  value="Message"/>
   <input type="submit" value="Send Message" className="send"/>
</form>
</div></div>
    </div>
    )
}
export default Contact