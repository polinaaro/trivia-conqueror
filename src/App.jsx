import {useEffect, useState} from 'react'
import './App.css'
import Modal from './Modal'

function App() {
  // state
  const [zones, setZones] = useState(Array.from({ length: 96 }, (v, i) => {
    return {
      selected: false,
      owner: null
    }
  }))

  // these are states
  const [availablezones, setAvailablezones] = useState(8)
  const [modalshowing, setModalshowing] = useState(false)
  const [turn, setTurn] = useState("Red")
  const [redcounter, setRedcounter] = useState(0)
  const [blueconter, setBluecounter] = useState(0)
  const [round, setRound] = useState("Exploration")
  const [battlecounter, setBattlecounter] = useState(0)
  // const [charentities, setCharentities] = useState(["&quot;", "&#039;"])
  const [winner, setWinner] = useState(null)

  useEffect(() => {
    let freezones = zones.filter((z) => z.owner == null)
    if (freezones.length == 0) {
      let redzones = zones.filter((z) => z.owner == "red").length
      let bluezones = zones.filter((z) => z.owner == "blue").length
      if (redzones === zones.length){
        setWinner("The winner is Red!")
      }
      else if (bluezones === zones.length){
        setWinner("The winner is Blue!")
      }
      else {
        setRound("Battle")
        setAvailablezones(8)
        setRedcounter(redzones)
        setBluecounter(bluezones)
      }
    }
  }, [zones])

  useEffect(() => {
    if (round === "Battle" && battlecounter >= 6) {
      let redzones = zones.filter((z) => z.owner == "red").length
      let bluezones = zones.filter((z) => z.owner == "blue").length
      if (battlecounter == 6){
      if (redzones > bluezones) {
        setWinner("The winner is Red!")
      } else if (bluezones > redzones) {
        setWinner("The winner is Blue!")
      } else {
        setWinner("It's a tie!")
      }
    }
      setAvailablezones(0)
    }
  }, [battlecounter, zones])

  // useEffect(() =>{
  //   if (winner) {
  //     setAvailablezones(0)
  //   }
  // }, [winner])


  const battleTurnsLeft = round === "Battle" ? 3 - Math.floor(battlecounter / 2) : null

  function handleZone(i) {
    if (winner) return
    if (round === "Battle" && battlecounter >= 6) return
    setZones((zones) => {
      let nextzones = [...zones]
      let selectedzone = nextzones[i]
      if (selectedzone.selected) {
        selectedzone.selected = null
        setAvailablezones(az => az + 1)
      }
      else {
        if (availablezones > 0) {
          if (round == "Exploration" && selectedzone.owner == null || round== "Battle")  {
            if (turn == "Blue") {
              selectedzone.selected = "blueselected"
            }
            else {
              selectedzone.selected = "redselected"
            }
            setAvailablezones(az => az - 1)
            
          }
            
        }
      }
      return nextzones
    })

  }

  function handleStartgame() {
    if (winner) return
    if (round === "Battle" && battlecounter >= 6) return
    setModalshowing(true)
  }


  return (
    <>
      {
        modalshowing && <Modal winner={winner} round={round} setBattlecounter={setBattlecounter} turn = {turn} setZones = {setZones} setModalshowing = {setModalshowing} setAvailablezones = {setAvailablezones} setTurn = {setTurn}></Modal>
      }

      <div className="container">
        <h2>Trivia Conqueror </h2>
        <h3>ROUND: {round}, click up to {availablezones} boxes.</h3>
        {battleTurnsLeft !== null && !winner && <h4>Battle turns left: {battleTurnsLeft} each</h4>}
        {
          winner ? <h5>{winner}</h5> : <h5 className={turn}>{turn}'s turn</h5>
        }
        <div data-turn={turn} data-round={round} id="zones">
          {
            zones.map((z, i) => {
              return <div key={i} onClick={() => handleZone(i)} className={`${z.owner ? z.owner : ""} zone ${z.selected}`}>
              </div>
            }
            )
          }
        </div>
        <h6>{availablezones < 1 ? "hard" : (availablezones < 3 ? "medium" : "easy")}</h6>
        {
          availablezones < 8 && !winner && <button onClick={() => handleStartgame()}>start game</button>
        }
        {/* <h4>red collected: {redcounter} spaces</h4>
        <h4>blue collected: {blueconter} spaces</h4> */}
      </div>
    </>
  )
}

export default App

// https://opentdb.com/api.php?amount=1&type=multiple

// &quot; &quot;

// &#039;

