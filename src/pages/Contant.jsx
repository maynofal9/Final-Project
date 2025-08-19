import { Outlet, useOutletContext } from "react-router";
import Hero from "./header/Hero";
import About from "./About/About";
import Education from "./Education/Education";
import Section from "./section/Section";
import Contact from "./Contact/Contact";
import img1 from "../../public/assets/imges/Group 1000001763.png"
import Projects from "./Projects/Projects";
import { BsTelephone } from "react-icons/bs";
import { MdOutlineEmail } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";

function Contant() {

  const { 
    homeRef, 
    aboutRef, 
    educationRef, 
    projectsRef, 
    contactRef 
  } = useOutletContext();

    return(
        <div className="contant" >
      <div ref={homeRef}>
    <Hero title="I'm May, 
Frontend Developer" pragragh="I create engaging and responsive web experiences with a focus on clean code and user-centric design." btn="Download Cv" image={img1}  pdfLink="https://drive.google.com/file/d/1Ms8vNDoTdhXtrf66FMgEpkgLzSh4FdwC/view?usp=drivesdk"/>  </div> 
  <div ref={aboutRef}>
        <About skills={ [
    { name: "HTML", percent: 95 },
    { name: "CSS", percent: 90 },
    { name: "JavaScript ", percent: 85 },
    { name: "React", percent: 85 },
    
    { name: "GitHub", percent: 80 }
  ]} />
      </div>
        <div ref={educationRef}>
<Education  title1="Education and Experience" title2="My Experience"
items={[{experince:"Frontend Developer at Tech Solutions Inc.",dis:"Developed and maintained user interfaces for client websites using React, Redux, and Styled Components. Collaborated with UI/UX designers to translate wireframes into high-quality code."},
  {experince:"Junior Frontend Developer at Web Innovators" , dis:"Assisted in building responsive and interactive features for e-commerce platforms. Gained experience with RESTful APIs and modern JavaScript frameworks."},
  {experince:"Web Development Intern at Digital Dreams" ,dis:"Worked with the development team on various projects, focusing on HTML, CSS, and JavaScript to create landing pages and email templates."},  {experince:"Web Development Intern at Digital Dreams" ,dis:"Worked with the development team on various projects, focusing on HTML, CSS, and JavaScript to create landing pages and email templates."}]} ref={homeRef}/></div>
 <div ref={projectsRef}>
    <Section contactRef={contactRef}  />
    <Projects  items={[{img:"../../../public/assets/imges/task6.png" ,dis:"Educational Platform",details:"Html-Css3-Vanilla javscript,react",demo:"https://maynofal9.github.io/task6/",dis2:"react router &&",lang:"html-css-js",librarie:"react.js"}
    ,{img:"../../../public/assets/imges/task4.png" ,dis:"Educational Platform",details:"Html-Css3",demo:"https://maynofal9.github.io/project4/",dis2:"discover aplace you will love to live",lang:"html-css"},
    {img:"../../../public/assets/imges/project3.png" ,dis:"Educational Platform",details:"Html-Css3-Vanilla javscript",demo:"https://maynofal9.github.io/project3/",dis2:"crud",lang:"html-css",framwork:"",librarie:""},
      {img:"../../../public/assets/imges/project5.png" ,dis:"Educational Platform",details:"Html-Css3-Vanilla javscript",demo:"https://maynofal9.github.io/project5/",dis2:"crud",lang:"html-css-js",framwork:"",librarie:""}]}
    />
</div>
            <div ref={contactRef}>
<Contact  items={[{title:"Call me",dis:"+963938615088",icon:<BsTelephone />},{title:"Email me",dis:"maysadnofal2002420@gmail.com",icon:<MdOutlineEmail />},{title:"Address",dis:"Damascus,syria",icon:<CiLocationOn />}]} />
        <Outlet/></div>
      
        
        </div>
    )
}
export default Contant