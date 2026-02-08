import axios from "axios"
import "./Course.css"
import { useEffect, useState } from "react"
import { toast, ToastContainer } from "react-toastify"
import img7 from "../../assets/img7.png"
import img8 from "../../assets/img8.png"
import img9 from "../../assets/img9.png"
import img10 from "../../assets/img10.png"
import img11 from "../../assets/img11.png"

const Course = () => {
  let [name, setName] = useState("")
  let [email, setEmail] = useState("")
  let [phone, setPhone] = useState("")
  let [number, setNumber] = useState("")
  let [date, setDate] = useState("")
  let [users, setUsers] = useState([]) 

  function GetUsers() {
    axios.get("http://localhost:3001/Users")
      .then((response) => {
        setUsers(response.data)
      })
  }

  useEffect(() => {
    GetUsers()
  }, [])

  function handledelete(id){
    axios.delete(`http://localhost:3001/Users/${id}`)
    .then((response)=> {
      if(response.status==200){
        toast.success("user deleted")
        GetUsers()
      }
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    axios.post("http://localhost:3001/Users", {
      name: name,
      email: email,
      phone: phone,
      number: number,
      date: date
    })
    .then((response) => {
      if (response.status === 201) {
        toast.success("malumot qoshildi")
        GetUsers()
      }
    })

    setName("")
    setEmail("")
    setPhone("")
    setNumber("")
    setDate("")
  }

  return (
    <>
    <section>
      <div className="header2">
          <img src={img7} alt="" />
          <div>
          <input type="text" placeholder="search" />
          <img className="img8" src={img8} alt="" />
          </div>  
      </div>
      <div className="header3">
        <h2>Course List</h2>
          <div>
          <img className="img8" src={img9} alt="" />
          <button className="btn1">ADD NEW COURSE</button>
          </div>  
      </div>  
      
      <form onSubmit={handleSubmit}>
        <input className="inputs1" type="text" value={name} placeholder="Category" onChange={(e) => setName(e.target.value)} />
        <input className="inputs1" type="text" value={email} placeholder="Price per month" onChange={(e) => setEmail(e.target.value)} />
        <input className="inputs1" type="text" value={phone} placeholder="Duration" onChange={(e) => setPhone(e.target.value)}  />
        <input className="inputs1" type="text" value={number} placeholder="Start Date" onChange={(e) => setNumber(e.target.value)} />
        <input className="inputs1" type="text" value={date} placeholder="Teacher" onChange={(e) => setDate(e.target.value)} />
        <button className="addbtn " type="submit">ADD NEW STUDENT</button>
      </form>

      <div className="studentdata">
        {users && users.map((item) => (
          <div className="pcon" key={item.id}>
            <p>{item.name}</p>
            <p>{item.email}</p>
            <p>{item.phone}</p>
            <p>{item.number}</p>
            <p>{item.date}</p>
            <img className="edit1" src={img10} alt="" />
            <button className="delbtn" onClick={()=> handledelete(item.id)}>
            <img className="delbtn2" src={img11} alt="" />
            </button>
          </div>
        ))}
      </div>

      <ToastContainer />
      </section>
    </>
  )
}

export default Course