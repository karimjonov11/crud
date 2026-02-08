import "./Sidebar.css"
import { Link } from "react-router-dom"
import img1 from "../assets/img1.png"

const Sidebar = () => {
  return (
    <div className="Sidebar">
        <h3 className="logout1">CRUD OPERATIONS</h3>
        <img src={img1} alt="" />
        <h4>Karthi Madesh</h4>
        <p className="adcol">Admin</p>  
        <Link className="home1" to="/home">Home</Link>
        <Link to="/course">Course</Link>
        <Link to="/student">Student</Link>
        <button>log out</button>

        
    </div>
  )
}

export default Sidebar