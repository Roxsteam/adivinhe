import styles from "./app.module.css"

import {Header} from "./components/Header"
import { Tip } from "./components/tip"


export default function App () {

function handleRestartGame(){
    alert("Reiniciar o jogo")
}

    return <div className={styles.container}>
        <main>
        <Header current={5} max={20} onRestart={handleRestartGame} />
        
        <Tip tip="Linguagem de programação dinânmica"/>
        </main>
     </div>  
}