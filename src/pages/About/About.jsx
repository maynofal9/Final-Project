import { useTheme } from "../ThemeContext";
import "./about.css"
function About({skills}){
   const { isDarkMode } = useTheme();

    return(
        <div className={`about ${isDarkMode?"dark":""}`}>

<img src="../../../public/assets/imges/Group 1000001803.png" alt="" />
<div className="details">
    <h1>About Me</h1>
    <p>Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh lectus netus in. Aliquet donec morbi convallis pretium. Turpis tempus pharetra</p>

    <div className="skills">
  {skills.map((skill, id) => (
    <div className="skill" key={id}>
      <div className="skill-label">
        <span>{skill.name}</span>
       
      </div>
      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${skill.percent}%`, position: 'relative' }}
        >
          <div
            className="progress-thumb"
            style={{ left: `calc(100% - 10px)` }}
          ></div>
        </div>
      </div>
    </div>
  ))}
</div>
</div>


        </div>
    )
}
export default About