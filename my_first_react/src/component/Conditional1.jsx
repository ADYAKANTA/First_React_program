import React from 'react';
// import './Conditonal.css';

function Conditional() {
    let style1={
        color: 'pink',
        backgroundColor: 'aqua'
        
    }
    let style2={
        color: 'yellow',
        backgroundColor: 'green'
    }
    

  let num= 10;
  if(num % 2 == 0){
    return (
      <p style={style1}>{num} is an even number.</p>
    );
  } else {
    return (
      <p style={style2}>{num} is an odd number.</p>
    );
  }
}
export default Conditional;
