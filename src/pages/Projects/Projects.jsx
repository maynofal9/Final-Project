import { Link, useNavigate } from "react-router"
import "./project.css"
import { useTheme } from "../ThemeContext";
import { MdArrowOutward } from "react-icons/md";



function Projects({ items }) {
      const { isDarkMode } = useTheme();
    const navgit=useNavigate()
    localStorage.setItem("items",JSON.stringify(items))
    const move = (index) => {
console.log(index)
        navgit("/item/" +index )
    }

    return (
        <div className={`projects  ${isDarkMode?"dark":""}`}>
            <p className="p">Portfolio</p>
            <div className="top">
                <div className="title">
                    <h1>My Creative Works Latest<span>Projects</span></h1>
                </div>
                <button>
                    <Link to="https://github.com/maynofal9">view Github 
                  <MdArrowOutward /></Link>
                </button>
            </div>
            <div className="cards">
                {items.map((item, index) => {

                    return (
                        <div className="card" key={index} onClick={() => move(index)}>
                            <img src={item.img} alt="" />
                            <div className="details">
                                <div>
                                    <h3>{item.dis}</h3>
                                    <p>{item.details}</p>
                                </div>
                                <Link to={item.demo}><img src="../../../public/assets/imges/Icon (3).svg" alt="" /></Link>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Projects;
