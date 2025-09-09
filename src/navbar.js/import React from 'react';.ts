import React from 'react';
import Navbar from "./components/Navbar";
import contactForm from "./components/form";
function App(){
    return(
        <div className="App">
            <Navbar/>
            <main style={{padding:20}}>
                <h1>Welcome to Myapp</h1>
                <p>practice branches,merges and pull requests</p>
                <contactForm/>
                </main>
                </div>
    
    );
}
export default App;