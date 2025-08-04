
// import Form from 'react-bootstrap/Form';
// import Button from 'react-bootstrap/Button';
// import {Navigate,useNavigate} from "react-router-dom";
// import { useState } from 'react';
// export default function Login(){

//     const navigate=useNavigate();
    
//     const [pwd,setpwd]=useState('');
//     const Handlepwd=(e)=>{
//         setpwd(e.target.value);
//     }
//     function login(){
//         let p=1234;
//         if(p==pwd){
//             alert("Login Successful");
//         navigate("/App");
//         }else{
//             alert("Login Failed")
//         }
//     }
//     return(
//         <>
//         <h1>Hotel Login</h1><br />
//         <Form.Control size="lg" type="number" placeholder="Enter password" onChange={Handlepwd} />
//         <br></br>

//         <Button variant="primary" onClick={login}>Login</Button><br /><br />
//         </>
//     )
// }
import './Login.css'
import { Navigate, useNavigate } from "react-router-dom";
import React, { useState } from 'react'; // ✅ import useState
import {
  MDBBtn,
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBInput,
  MDBIcon
} from 'mdb-react-ui-kit';

export default function Login() {
  const navigate = useNavigate();
  const [pwd, setpwd] = useState('');

  const handlePwdChange = (e) => {
    setpwd(e.target.value);
  };

  function login() {
    const correctPassword = "1234";
    if (pwd === correctPassword) {
      alert("Login Successful");
      navigate("/App"); // ✅ redirect
    } else {
      alert("Login Failed");
    }
  }

  return (
    <MDBContainer fluid>
      <MDBRow className='d-flex justify-content-center align-items-center h-100'>
        <MDBCol col='12'>
          <MDBCard className='bg-dark text-white my-5 mx-auto' style={{ borderRadius: '1rem', maxWidth: '400px' }}>
            <MDBCardBody className='p-5 d-flex flex-column align-items-center mx-auto w-100'>
              <h2 className="fw-bold mb-2 text-uppercase">Login</h2>
              <p className="text-white-50 mb-5">Please enter your email and password!</p>

              <MDBInput
                wrapperClass='mb-4 mx-5 w-100'
                labelClass='text-white'
                label='Email address'
                id='email'
                type='email'
                size="lg"
              />

              <MDBInput
                wrapperClass='mb-4 mx-5 w-100'
                labelClass='text-white'
                label='Password'
                id='password'
                type='password'
                size="lg"
                value={pwd}
                onChange={handlePwdChange} // ✅ update state
              />

              <p className="small mb-3 pb-lg-2">
                <a className="text-white-50" href="#!">Forgot password?</a>
              </p>

              <MDBBtn onClick={login}> {/* ✅ trigger login */}
                Login
              </MDBBtn>

              {/* <div className='d-flex flex-row mt-3 mb-5'>
                <MDBBtn tag='a' color='none' className='m-3' style={{ color: 'white' }}>
                  <MDBIcon fab icon='facebook-f' size="lg" />
                </MDBBtn>

                <MDBBtn tag='a' color='none' className='m-3' style={{ color: 'white' }}>
                  <MDBIcon fab icon='twitter' size="lg" />
                </MDBBtn>

                <MDBBtn tag='a' color='none' className='m-3' style={{ color: 'white' }}>
                  <MDBIcon fab icon='google' size="lg" />
                </MDBBtn>
              </div> */}

              {/* <div>
                <p className="mb-0">Don't have an account? <a href="#!" className="text-white-50 fw-bold">Sign Up</a></p>
              </div> */}

            </MDBCardBody>
          </MDBCard>
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
}



