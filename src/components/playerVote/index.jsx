import styles from "./playerVote.module.css";
export default function PlayerVote() {
    return( 
        <div className={styles.playerVote}>   
            <h1>Can't Decide? Let Players Vote</h1>
            <button>Vote</button>
        </div>
        
    )
}