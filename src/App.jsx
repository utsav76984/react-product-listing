
// function Car(props) {
//   return (
//     <div>
//        <h2>I am a {props.brand}!</h2>
//     </div>
//   );
// }


// function App() {
//   return (
//     <div> 
//       <h1>Hello, Kalathiya</h1>
//         <Car brand="Ford" />
//         <Car brand="BMW" />
//     </div>
//   );
// };



// Destructuring Props



// function Car({brand}) {
//   return (
//     <div>
//        <h2>I am a {brand}!</h2>   
//     </div>
//   );
// } 

// function App() {
//   return (
//     <div>
//       <h1>Hello, Kalathiya</h1>
//         <Car brand="Ford" />
//         <Car brand="BMW" />
//     </div>
//   );
// }

// export default App;

import "./App.css";
import { useState , useEffect } from "react";
function App(){
   const [users , setUsers] = useState([]);

   useEffect((()=>{
      fetch("https://dummyjson.com/products")
         .then(res => res.json())
         .then(data => setUsers(data.products))
         .catch(err => console.log(err));
         
   }), []);

   
   return(
    <>

    <div className="bg-gray-100 min-vh-screen p-8 text-black ">
      
      <h2 className="font-bolt text-black text-center  font-medium">
       
        Products
        
      </h2>

      <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4  border-1">
      {users.map(user => (
        <div key={user.id} className="border-1"> 
          <img src={user.images[0]} alt={user.title} />
          <h3>{user.title}</h3>
          <p>{user.description}</p>
          <p>${user.price}</p>
          <p>${user.rating}</p>
         
          <button>Add to Cart</button>
        </div>
      ))}
      </div>
    </div >
   </> 
   )
  
}

export default App;

// function App() {
//   const name = ["Utsav", "arun", "kartavya"];

//   return (
//     <div>
//       <h1>Name List</h1>

//       {name.map((item, index) => (
//         <p key={index}>{item}</p>
//       ))}
//     </div>
//   );
// }

// export default App;

