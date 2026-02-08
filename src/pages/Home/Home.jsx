import "./Home.css" 
import img3 from "../../assets/img3.png"
import img4 from "../../assets/img4.png"
import img5 from "../../assets/img5.png"
import img6 from "../../assets/img6.png"
import img7 from "../../assets/img7.png"
import img8 from "../../assets/img8.png"

 const Home = () => {
  return (
    <div className="Home">
      <div className="header2">
        <img src={img7} alt="" />
        <div>
        <input type="text" placeholder="search" />
        <img className="img8" src={img8} alt="" />
        </div>  
      </div>
      <div className="studentcon">
         <div className="student1">
        <img src={img3} alt="" />
        <p >students</p>
        <h3 className="num1">243</h3>
      </div>
      <div className="student2">
        <img src={img4} alt="" />
        <p >students</p>
        <h3 className="num2">13</h3>
      </div>
       <div className="student3">
        <img src={img5} alt="" />
        <p >students</p>
        <h3 className="num3">INR 556,000</h3>
      </div>
       <div className="student4">
        <img src={img6} alt="" />
        <p >students</p>
        <h3 className="num4">3</h3>
      </div>
      </div>
    </div>
  )
}
export default Home
