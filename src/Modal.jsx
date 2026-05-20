

import { useRef, useEffect, use, useState } from 'react'

function Modal({ winner, round, setBattlecounter, turn, setZones, setModalshowing, setAvailablezones, setTurn }) {

    const [data, setData] = useState(null)
    const [buttons, setButtons] = useState([])
    const [answerclass, setAnswerclass] = useState("")
    const [selectedanswer, setSelectedanswer] = useState("")
    const [charentities, setCharentities] = useState(["&quot;", "&#039;"])
    const [lineclass, setLineclass] = useState("line")
    const [clicked, setClicked] = useState(false)

    let modaltimeout = useRef(null);


    useEffect(() => {
        data && setButtons(() => {
            let answers = [data.correct_answer, ...data.incorrect_answers]
            answers.sort((a, b) => {
                return Math.random() > 0.5 ? 1 : -1
            })
            return answers
        })

    }, [data])

    useEffect(() => {
        console.log("15");
        fetch('https://opentdb.com/api.php?amount=1&difficulty=easy&type=multiple')
            .then(response => response.json())
            .then(data => setData(() => {
                // data.results[0]
                let nextdata = data.results[0]
                nextdata.question = nextdata.question.replaceAll("&quot;", "'")
                nextdata.question = nextdata.question.replaceAll("&#039;", "'")
                nextdata.question = nextdata.question.replaceAll("&amp;", "&")
                nextdata.question = nextdata.question.replaceAll("&ldquo;", '"')
                nextdata.question = nextdata.question.replaceAll("&rdquo;", '"')
                nextdata.question = nextdata.question.replaceAll("&lsquo;", "`")
                nextdata.question = nextdata.question.replaceAll("&rsquo;", "`")
                nextdata.question = nextdata.question.replaceAll("&hellip;", "...")
                nextdata.question = nextdata.question.replaceAll("&eacute;", "é")
                nextdata.question = nextdata.question.replaceAll("&aacute;", "á")
                nextdata.question = nextdata.question.replaceAll("&oacute;", "ó")
                nextdata.question = nextdata.question.replaceAll("&iacute;", "í")
                nextdata.question = nextdata.question.replaceAll("&uacute;", "ú")
                nextdata.question = nextdata.question.replaceAll("&ntilde;", "ñ")
                nextdata.correct_answer = nextdata.correct_answer.replaceAll("&quot;", "'")
                nextdata.correct_answer = nextdata.correct_answer.replaceAll("&#039;", "'")
                // console.log(nextdata);

                return nextdata
            }))
        setLineclass("line hide")
    }, [])


    useEffect(() => {
        const duration = clicked ? 2000 : 10000
        console.log(duration)
        modaltimeout.current = setTimeout(() => {
            setModalshowing(false)
            setZones((zones) =>{
                let nextzones = [...zones]
                nextzones.map(zone =>{
                    if(zone.selected){
                        zone.selected = false
                    }
                })
                return nextzones
            })
            setBattlecounter((bc) => bc + 1)
            setAnswerclass(null)
            setSelectedanswer("")
            if (winner) {
                setAvailablezones(0)
            }
            else {
                setAvailablezones(8)
            }
            clearTimeout(modaltimeout)
            setTurn((t) => {
                let nextturn = t
                if (t == "Red") {
                    nextturn = "Blue"
                }
                else {
                    nextturn = "Red"
                }
                return nextturn
            })
        }, duration)
        return () => clearTimeout(modaltimeout.current)
    }, [clicked])

    function handleAnswer(answer) {
        setSelectedanswer(answer)
        setClicked(true)
        if (answer == data.correct_answer) {
            setAnswerclass("green")
            setZones((zones) => {
                let nextzones = [...zones]
                nextzones.map(el => {
                    if (el.selected == "redselected") {
                        el.owner = "red"
                    }
                    if (el.selected == "blueselected") {
                        el.owner = "blue"
                    }
                })
                return nextzones
            })
        }
        else {
            setAnswerclass("red")
        }

        // setTimeout(() => {
        //  

        // }, 2000)
    }

    return (
        <>
            <div className={"modal " + turn}>
                <form action="">
                    <div className={lineclass}></div>
                    <h3>difficulty : {data && data.difficulty}</h3>
                    <h1>{data && data.question}</h1>
                    <div className="options">
                        {
                            buttons.map((a, i) => {
                                return <button key={i} onClick={() => handleAnswer(a)} className={
                                    (selectedanswer !== "" && a == data.correct_answer && "green")
                                    + " " +
                                    (selectedanswer == a && answerclass)
                                } type='button' disabled={selectedanswer == "" ? false : true} >{a}</button>

                            })
                        }
                    </div>
                </form>
            </div>

        </>
    )
}

export default Modal
