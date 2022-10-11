import styles from "../styles/statsbox.module.css";

export function Statsbox(props){
    return (
        <div className={styles.statsbox}>
            <h4 className={styles.statsboxTitle}>{props.title}</h4>
            <h4 className={styles.statsboxValue}>{props.value}<span>{props.suffix}</span></h4>
        </div>
    )
}

export function WhiteStatsbox(props){
    return (
        <div className={styles.WhiteStatsbox}>
            <h4 className={styles.statsboxTitle}>{props.title}</h4>
            <h4 className={styles.statsboxValue}>{props.value}<span>{props.suffix}</span></h4>
        </div>
    )
}
