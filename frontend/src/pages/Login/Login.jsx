import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Importar el hook
import {
  MDBBtn,
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBInput,
  MDBCheckbox
} from 'mdb-react-ui-kit';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const navigate = useNavigate(); // 2. Inicializar la función de navegación

  const handleLogin = (e) => {
    e.preventDefault();

    // Simulación de validación (aquí iría tu lógica real)
    console.log("Validando usuario...", { email, password });

    // 3. Redirigir a la ruta del dashboard
    // Asegúrate de que en tu App.jsx la ruta se llame '/dashboard'
    navigate('/clientes'); 
  };

  return (
    <MDBContainer fluid>
      <MDBRow className='d-flex justify-content-center align-items-center h-100'>
        <MDBCol col='12'>
          <MDBCard className='bg-white my-5 mx-auto' style={{borderRadius: '1rem', maxWidth: '500px'}}>
            <MDBCardBody className='p-5 w-100 d-flex flex-column'>
              
              <h2 className="fw-bold mb-2 text-center">Iniciar Sesión</h2>
              
              <form onSubmit={handleLogin}>
                <MDBInput 
                  wrapperClass='mb-4 w-100' 
                  label='Email address' 
                  type='email' 
                  size="lg"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <MDBInput 
                  wrapperClass='mb-4 w-100' 
                  label='Password' 
                  type='password' 
                  size="lg"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <MDBBtn size='md' type="submit" className='w-100'>
                  Iniciar
                </MDBBtn>
              </form>

            </MDBCardBody>
          </MDBCard>
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
}

export default Login;