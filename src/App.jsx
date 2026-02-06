import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect, useState } from 'react'

function App() {

  const [car, setCar] = useState({})
  const [idCar, setIdCar] = useState(1);

  const getCar = async (id = 1) => {

    let baseUrl = import.meta.env.VITE_BASE_URL + "car?id=eq." + id;
    let token = import.meta.env.VITE_TOKEN;

    const response = await fetch(baseUrl, {
      method: "GET",
      headers: {
        'apikey': token
      }
    })

    let data = await response.json();

    if (data.length > 0) {
      setCar(data[0])
    } else {
      let notExistingCar = {
        make: "not exits",
        year: "not exits",
        model: "not exits"
      }

      setCar(notExistingCar)
    }

  }

  const changeCar = (num) => {

    let newId = idCar + num
    setIdCar(newId)

  }

  // onload event on HTML  
  useEffect(() => {
    getCar(idCar)
  }, [idCar])

  return (
    <>
      <h1>Car {idCar}</h1>
      <button onClick={() => changeCar(1)} >+</button>
      <button onClick={() => changeCar(-1)}>-</button>
      <ul>
        <li>{car.make}</li>
        <li>{car.year}</li>
        <li>{car.model}</li>
      </ul>
    </>
  )
}

export default App
