import styles from "./styles.module.css"
import { Letter } from "../Letter"

export function LettersUsed(){

return <div className={styles.lettersUsed}>

<h5>Letras Utilizadas</h5>

<div>
    <Letter value="X" size="small"/>
    <Letter value="Y" size="small"/>
</div>

</div>
}