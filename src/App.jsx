import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  return (
    <>

       <Student name='Rana' dept='MSCSE'></Student>
       <Student name='Feha' dept='CSE'></Student>

         <Person></Person>
         <Developer name='Rana' tech='JAVA Script'></Developer>
         <Developer name='Farah' tech='Python'></Developer>
         <Developer name='Feeha' tech='JAVA Vanila'></Developer>
      
      </>
  )
}

function Developer(props){
  return(
    <div style={{
      border: '2px solid green',
      borderRadius: '20px'
    }}>
      <h3>Developer: {props.name}</h3>
      <p>Technology:  {props.tech}</p>
    </div>
  )
}

      function Person(){
     const area = 'Heraa';
     const personStyle = {
      color: 'red',
      textAlign: 'right'
     }
    return(
    <p style={personStyle}>I am Rana The King {area} of web</p>
  )
}


 function Student(props){
    return(
      <div className='student'>
        <p>Name: {props.name} </p>
        <p>Dept:{props.dept}</p>      
     </div>
    )
 }


export default App
