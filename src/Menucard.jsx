import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Navb from './Navb';
import axios from 'axios';
import Table from 'react-bootstrap/Table';
import { useState ,useEffect} from 'react';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';



export default function Menucard() {

  const [data, setData] = useState([]);

  useEffect(() => {
    Menucard();
  }, []);

const[mid, setMid] = useState("");
  const [menuName, setMenuName] = useState("");
  const [menuPrice, setMenuPrice] = useState("");
  const [gid, setGid] = useState("");
  const [qid, setQid] = useState("");
    
  

  function Menucard() {
    // console.log("api called");
  axios.get("http://localhost:8000/menucard")
  .then(responece=>{
    let l=responece.data.Menucard;
    setData(l);
    console.log("fetched data", l);  
    // console.log(responece.data);
  })
}

// ---------------------------------------------------------------------------------------

  function Add(){
    
  axios.post("http://localhost:8000/addmenu",
{
      "menu_name": menuName,
      "menu_price": menuPrice,
      "gid": gid,
      "qid": qid
    })
.then(Response=>{
let sts=Response.data.status;
console.log(sts);
 Menucard();

  alert("Menu Add Successfully");
})
}
 
// ---------------------------------------------------------------------------------------

function delMid(mid){
  
   const record = data.find(item => item.mid === mid);

  console.log("Deleting Record:", record);

  axios.delete("http://localhost:8000/delmenu",
    {
     data:{
        "id": mid
       }
  })
  .then(response=>{
    console.log(response.data.message);
   alert("Deleted successfully");
Menucard();

  })
  .catch(error => {
        console.error("Delete error:", error);
        alert("Failed to delete ");
      });

  
 }
// ---------------------------------------------------------------------------------------
//  update menucard

 const [showModal, setShowModal] = useState(false);

const handleEdit = (item) => {
    setMid(item.mid);
    setMenuName(item.menu_name);
    setMenuPrice(item.menu_price);
    setGid(item.gid);
    setQid(item.qid);
    setShowModal(true);
  };

  const handleUpdate = () => {
    axios.put("http://localhost:8000/updatemenu", {
      mid,
      menu_name: menuName,
      menu_price: menuPrice,
      gid,
      qid,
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
      {/* <input type="text" placeholder='Enter a Menu' onChange={getName}/> */}

      <input placeholder="Menu Name" onChange={e => setMenuName(e.target.value)} />
      <input placeholder="Price" type="number" onChange={e => setMenuPrice(e.target.value)} />
      <input placeholder="Group ID (gid)" type="number" onChange={e => setGid(e.target.value)} />
      <input placeholder="Qty ID (qid)" type="number" onChange={e => setQid(e.target.value)} />

       <Button variant="success"onClick={Add}>Add Menu</Button>
       
      <Card.Body>
         <Table striped bordered hover>
      <thead>
        <tr>
          <th>MID</th>
          <th>Menu Name</th>
          <th>Menu Price</th>
          <th>Group Name</th>
          <th>QTY</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item)=>{
          return(<tr key={item.mid}>
            <td>{item.mid}</td>
          <td>{item.menu_name}</td>
          <td>{item.menu_price}</td>
          <td>{item.group_name}</td>
          <td>{item.qty_type}</td>
          
          <td><Button variant="danger" onClick={()=>delMid(item.mid)}>Delete</Button> &nbsp;&nbsp;&nbsp;
         <Button variant="warning" onClick={() => handleEdit(item)}>Update</Button></td>
        </tr>)
        })}
       
        
      </tbody>
    </Table>

      </Card.Body>
    </Card>

    <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Update Menu Item</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Menu Name</Form.Label>
              <Form.Control value={menuName} onChange={(e) => setMenuName(e.target.value)} />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Price</Form.Label>
              <Form.Control type="number" value={menuPrice} onChange={(e) => setMenuPrice(e.target.value)} />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Group ID</Form.Label>
              <Form.Control type="number" value={gid} onChange={(e) => setGid(e.target.value)} />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Qty ID</Form.Label>
              <Form.Control type="number" value={qid} onChange={(e) => setQid(e.target.value)} />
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

