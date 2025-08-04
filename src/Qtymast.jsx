import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Navb from './Navb';
import axios from 'axios';
import Table from 'react-bootstrap/Table';
import { useEffect ,useState} from 'react';

import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';

export default function Qtymast() {
  const [data, setData] = useState([]);
  useEffect (()=>{
    Menucard();
  },[])

  
  function Menucard(){
    axios.get("http://localhost:8000/qty")
    .then(response=>{
      let l=(response.data.Qtymast)
      setData(l);
      console.log("fetched data", l);
    })
  }
  // ---------------------------------------------------------------------------------------
  const [fd,setFg]=useState("")

   const getName=(e)=>{
    setFg(e.target.value);
  }

  function Add(){
  axios.post("http://localhost:8000/addqtymast",
{
  "qty_type":fd
})
.then(Response=>{
let sts=Response.data.status;
console.log(sts);
 Menucard();

  alert("QTY Mast Add Successfully"+" "+fd);
})
 
 }
// ---------------------------------------------------------------------------------------
function delQtyid(qid){
  
   const record = data.find(item => item.qid === qid);

  console.log("Deleting Record:", record);

  axios.delete("http://localhost:8000/delqtymast",
    {
     data:{ "qid":qid }
  })
  .then(response=>{
    console.log(response.data.message);
   alert("Deleted successfully: QID " + qid);
Menucard();

  })
  .catch(error => {
        console.error("Delete error:", error);
        alert("Failed to delete QID " + qid);
      });

  
 }
// ---------------------------------------------------------------------------------------
//update QTY MASTER
const [showModal, setShowModal] = useState(false);

const [qtyid, setQid] = useState("");
const [qtytype, setQtype] = useState("");

const handleEdit = (item) => {
    setQid(item.qid);
    setQtype(item.qty_type);
    setShowModal(true);
  };

  const handleUpdate = () => {
     console.log("Updating:", { qid: qtyid, qty_type: qtytype });
    axios.put("http://localhost:8000/updateqtymast", {
      "qid":qtyid,
      "qty_type":qtytype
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
      <Card.Header>QTY Master</Card.Header>
       <input type="text" placeholder='Enter a QTY Master' onChange={getName}/>
       <Button variant="success"onClick={Add}>Add QTY Mast</Button>
      <Card.Body>
<Table striped bordered hover>
      <thead>
        <tr>
          <th>qid</th>
          <th>qty_type</th>
          <th>time_date</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item)=>{
          return(<tr key={item.qid}>

          <td>{item.qid}</td>
          <td>{item.qty_type}</td>
          <td>{item.time_date}</td>
           <td><Button variant="danger" onClick={()=>delQtyid(item.qid)}>Delete</Button>&nbsp;&nbsp;&nbsp;
         <Button variant="warning" onClick={() => handleEdit(item)}>Update</Button></td>
        </tr>)
        })}
       
        
      </tbody>
    </Table>
        {/* <Button variant="primary" onClick={api}>qty mast</Button> */}
      </Card.Body>
    </Card>

        <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Update QTY Master</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>QTY TYPE</Form.Label>
              <Form.Control value={qtytype} onChange={(e) => setQtype(e.target.value)} />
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

