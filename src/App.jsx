import { useState, useEffect } from 'react'
import './App.css';

function App() {
  const [jokes, setJokes] = useState([]);
  const [loading, setLoading] = useState(true);
  
  function fetchJokes() {
    setLoading(true);
    
    fetch("https://official-joke-api.appspot.com/random_ten")
      .then(res => res.json())
      .then(data => {
        setJokes(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching jokes", error);
        setLoading(false);
      });
  }
  
  useEffect(() => {
    fetchJokes();
    
    const interval = setInterval(fetchJokes, 20000);
   
    return () => {
      clearInterval(interval);
      console.log("Inerval cleared");
    }
  }, []);
  
  return(
    <div style={{textAlign: "center", marginTop: "40px"}}>
      <h2>Ten Random Jokes😆</h2>
      {loading ? (
        <p>Jokes loading...</p>
      ) : (
        <ul style={{listStyle: "none", padding: "0px"}}>
          {
            jokes.map((joke, index) => (
               <li className="joke" key={joke.id || index}>
                <p><strong>{joke.setup}</strong></p>
                <p><em>{joke.punchline}</em></p>
               </li>
            ))
          }
         
        </ul>
      )}
      <button onClick={fetchJokes}>Get New Jokes</button>
    </div>
  );
 
}


export default App
