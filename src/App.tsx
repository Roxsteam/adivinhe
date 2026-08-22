import styles from "./app.module.css"
import { useEffect, useState } from "react"
import { WORDS} from "./utils/words"

import {Header} from "./components/Header"
import { Tip } from "./components/Tip"
import { Letter } from "./components/Letter"
import { Input } from "./components/Input"
import { Button } from "./components/Button"
import { LettersUsed} from "./components/LettersUsed"
import type {LettersUsedProps} from "./components/LettersUsed"

export default function App () {
const [score, setScore] = useState(0)
const [letter, setLetter] = useState("")
const [lettersUsed, setLettersUsed] = useState<LettersUsedProps[]>([])
const [challenge, setChallenge] = useState<Challenge | null>(null)

const ATTEMPTS_MARGIN = 5

type Challenge = {
 id: number;
 word: string;
 tip: string;
}
function handleRestartGame(){
   const isConfirmed = window.confirm("Você tem certeza que deseja reiniciar?")

   if (isConfirmed) {
    startGame()}}

function startGame() {
const index = Math.floor(Math.random() * WORDS.length)
const randomWord = WORDS[index]

setChallenge(randomWord)

// Resetando as variáveis ao iniciar o jogo
setScore(0)
setLetter("")
setLettersUsed([])
}

function handleConfirm (){
// Verifica se tem o desafio
    if (!challenge) {
    return
}
    if(!letter.trim()) {
        return alert("Digite uma letra")
    }

// Recuperar a letra digita no input
const value = letter.toUpperCase()
const exists = lettersUsed.find((used)=>
    used.value.toUpperCase() === value)

if(exists) {
    setLetter("")
    return alert("Você já utilizou a letra: " + value)
}





const hits = challenge.word.toUpperCase().split("").filter(
(char) => char === value).length

const correct = hits > 0
const currentScore = score + hits
setScore(currentScore)

// Adicionar as letras utilizadas na lista
setLettersUsed((prevState) => [...prevState, {value, correct}])
setLetter("")
}

function endGame(message: string) {
alert(message)
startGame()
}


useEffect(() => {
    startGame() }, [])

useEffect(()=>{
// Verifica se tem um desafio
if(!challenge){
    return
}

// Usamos um setTimeOut para dá tempo de verificar a palavra que acertamos, antes de encerrar o jogo
setTimeout(() => {
if (score === challenge.word.length){
  return endGame("Parabéns, você descobriu a palavra!")
}

// Tentativa limite que é a quantidade de letras da palavra desafio mais a margem definida.
const attemptLimit = challenge.word.length + ATTEMPTS_MARGIN

if (lettersUsed.length === attemptLimit) {
    return endGame("Que pena! VocÊ usou todas as tentativas.")
}



}, 200)




},
[score, lettersUsed.length])



// Retorna nada caso não tenha palavra carrega

if(!challenge){
    return
}



    return <div className={styles.container}>
        <main>
        <Header current={lettersUsed.length} max={challenge.word.length + ATTEMPTS_MARGIN}
        onRestart={handleRestartGame} />
        
        <Tip tip={challenge.tip}/>
        <div className={styles.word}>

         {challenge.word.split("").map((letter, index) => {
    const letterUsed = lettersUsed.find(
        (used)=> used.value.toUpperCase() === letter.toUpperCase())            

       return ( <Letter key={index} value={letterUsed?.value} color={letterUsed?.correct ? "correct" : "default"}  />
            )}) }
       </div>

    <h4>Palpite</h4>

    <div className={styles.guess}>
    <Input
    autoFocus
    maxLength={1}
    placeholder="?"
    value = {letter}
    onChange={(e)=>
    setLetter(e.target.value)}/> 
    <Button title="Confirmar" onClick={handleConfirm}/>       
    
    </div>
    <LettersUsed data={lettersUsed} />
        </main>
     </div>  
}
