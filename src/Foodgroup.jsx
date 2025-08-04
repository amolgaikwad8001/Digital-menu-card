import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Navb from './Navb';
import axios from 'axios';
import Table from 'react-bootstrap/Table';
import { useState ,useEffect} from 'react';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';

// -------------------------------------------------------------------------------------------
export default function Foodgroup() {

  const [data, setData] = useState([]);
 
  useEffect(() => {
    Menucard();
  }, []);

 
  function Menucard() {
    // console.log("api called");
  axios.get("http://localhost:8000/food_group")
  .then(responece=>{
    let l=responece.data.foodgroup;
    setData(l);
    console.log("fetched data", l);  
    // console.log(responece.data);
  })
}

// ------------------------------------------------------------------------------------------
 const [fd,setFg]=useState("")

  const getName=(e)=>{
    setFg(e.target.value);
  }


 function Add(){
   if (!fd.trim()) {
      alert("Food group name cannot be empty.");
      return;
    }
  axios.post("http://localhost:8000/addfoodgroup",
    {
  "group_name":fd
})
.then(Response=>{
let sts=Response.data.status;
console.log(sts);
Menucard();

  alert("Food Group Add Successfully"+" "+fd);
})
  
 }

// ------------------------------------------------------------------------------------------

 function delFid(gid){
  
   const record = data.find(item => item.gid === gid);

  console.log("Deleting Record:", record);

  axios.delete("http://localhost:8000/delfoodgroup",
    {
     data:{ "gid":gid }
  })
  .then(response=>{
    console.log(response.data.message);
   alert("Deleted successfully: GID " + gid);
Menucard();

  })
  .catch(error => {
        console.error("Delete error:", error);
        alert("Failed to delete GID " + gid);
      });

  
 }
// ------------------------------------------------------------------------------------------
//update FOOD GROUP
const [showModal, setShowModal] = useState(false);

const [fgid, setFdg] = useState("");
const [fgtype, setFgtype] = useState("");

const handleEdit = (item) => {
    setFdg(item.gid);
    setFgtype(item.group_name);
    setShowModal(true);
  };

  const handleUpdate = () => {
     console.log("Updating:", { gid:fgid,group_name:fgtype });
    axios.put("http://localhost:8000/updatefoodgroup", {
      
  "gid":fgid,
  "group_name":fgtype

    })
    .then(() => {
      alert("Updated successfully");
      Menucard();
      setShowModal(false);
    })
    .catch(err => {
      console.error("Update failed", err);
      alert("Update failed");
    });
  };

return (
    <>
    
    <Card className="text-center">
      <Card.Header>Menu Card</Card.Header>
      <input type="text" placeholder='Enter a Food Group' onChange={getName}/>
       <Button variant="success"onClick={Add}>Add Foodgroup</Button>
      <Card.Body>
         <Table striped bordered hover>
      <thead>
        <tr>
          <th>GID</th>
          <th>GROUP Name</th>
          
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item)=>{
          return(<tr key={item.gid}>

          <td>{item.gid}</td>
          <td>{item.group_name}</td>
          
          
          <td><Button variant="danger" onClick={()=>delFid(item.gid)}>Delete</Button>
          &nbsp;&nbsp;&nbsp;
         <Button variant="warning" onClick={() => handleEdit(item)}>Update</Button></td>

          
        </tr>)
        })}
       
        
      </tbody>
    </Table>

      </Card.Body>
    </Card>
 <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Update Food Group</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Group Name</Form.Label>
              <Form.Control value={fgtype} onChange={(e) => setFgtype(e.target.value)} />
            </Form.Group>

          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleUpdate}>Update</Button>
        </Modal.Footer>
      </Modal>

    </>
  );
}

