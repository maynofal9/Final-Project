import { Outlet, useLocation } from "react-router";
import NavBar from "./header/NavBar";
import { useRef, useEffect } from "react";
import Footer from "./footer/Footer";

function Root(){
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const educationRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);
  const location = useLocation();

  const refs = [homeRef, aboutRef, educationRef, projectsRef, contactRef];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 90; 
      let found = 0;
      refs.forEach((ref, id) => {
        if (ref.current && scrollPosition >= ref.current.offsetTop) {
          found = id;
        }
      });
     
      document.querySelectorAll('.nav ul li .active').forEach(el => el.classList.remove('active'));
   
      const navLinks = document.querySelectorAll('.nav ul li a');
      if (navLinks[found]) {
        navLinks[found].classList.add('active');
      }
    };

    if (location.pathname.startsWith('/item/')) {
      document.querySelectorAll('.nav ul li a.active').forEach(el => el.classList.remove('active'));
      const navLinks = document.querySelectorAll('.nav ul li a');
      if (navLinks[3]) {
        navLinks[3].classList.add('active');
      }
      window.removeEventListener('scroll', handleScroll);
    } else {
      window.addEventListener("scroll", handleScroll);
      setTimeout(handleScroll, 100);
    }
  
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  return(
    <>
      <NavBar
        logo="MAY"
        items={[
          {content:"Home",ref: homeRef },
          {content:"About me",ref: aboutRef},
          {content:"Education",ref: educationRef},
          {content:"Projects",ref: projectsRef},
          {content:"Contact",ref: contactRef}
        ]}
        mood="light"
      />
      <Outlet context={{
        homeRef,
        aboutRef,
        educationRef,
        projectsRef,
        contactRef
      }}
      />
      <Footer/>
    </>
  )
}
export default Root