import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import axios from 'axios';
import Table from 'react-bootstrap/Table';
import { useState ,useEffect} from 'react';

export default function Menu() {
  const [data, setData] = useState([]);


  useEffect(() => {
    Menucard();
  }, []);

  function Menucard() {
    // console.log("api called");
  axios.get("http://localhost:8000/menucard"
    
  )

  .then(responece=>{
    let l=responece.data.Menucard;
    setData(l);
    console.log("fetched data", l);  
    // console.log(responece.data);
  })
}

   return (
    <>
    
    <Card className="text-center">
      <Card.Header>Menu List</Card.Header>
     
      <Card.Body>
         <Table striped bordered hover>
      <thead>
        <tr>
           <th>Menu Name</th>
          <th>Menu Price</th>
          <th>Group Name</th>
          <th>QTY</th>
          {/* <th>Action</th> */}
        </tr>
      </thead>
      <tbody>
        {Array.isArray(data) && data.map((item)=>{
          return(<tr>

         <td>{item.menu_name}</td>
          <td>{item.menu_price}</td>
          <td>{item.group_name}</td>
          <td>{item.qty_type}</td>
        
        </tr>)
        })}
       
        
      </tbody>
    </Table>

      </Card.Body>
    </Card>
    </>
  );
}


