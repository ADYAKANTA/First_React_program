// import React from 'react'
// function MyComponent(props) {
//     console.log(props);
//     return(
//         <>
//         <h2>Name:{props.name}</h2>
//         <h2>Age:{props.age}</h2>
//         </>
//     )
  
// }

// export default MyComponent;
// import React from 'react'

// function MyComponent({ name, age }) {
//   return (
//     <>
//     <h2>Name: {name}</h2>
//     <h2>Age: {age}</h2>
//     </>
//   )
// }

// export default MyComponent


import React from 'react'

function MyComponent({users}) {
  return (
    <>
    <table width={"100%"} border="1">
        <thead>
            <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            </tr>
        </thead>
        <tbody>
            {
            users.map((user) => (
                <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.age}</td>
                </tr>
            ))}
        </tbody>
    </table>
    
    </>
  )

}

export default MyComponent;
            
