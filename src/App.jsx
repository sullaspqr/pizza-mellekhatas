import { useEffect, useState } from 'react'
import './App.css'

const ListaKomponens = ({ elemek }) => (
  <div>
    {Object.values(elemek).map((elem, index) => (
     <div className="card" style={{width:"400px"}} key={index}>
  <img className="card-img-top" src={elem.image_url} alt="Card image" style={{width:"200px", height:"150px", justifyContent:"center"}} />
  <div className="card-body">
    <h4 className="card-title">{elem.name}</h4>
  </div>
</div>

      
    ))}
    </div>
  
);
export const App = () => {
  const [adatok, setAdatok] = useState({});

  useEffect(() => {
    fetch('https://pizza.sulla.hu/pizza')
    .then((res) => (res.ok? res.json() : []))
    .then((tartalom) => setAdatok(tartalom));
  }, [])

  return (
    <div className="container">
      <div className="row m-5 p-5 border">
        <ListaKomponens elemek={adatok} />
      </div>
    </div>
  )
}

export default App;
