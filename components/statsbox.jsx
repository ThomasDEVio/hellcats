import styles from "../styles/statsbox.module.css";

export default function Statsbox(props){
    return (
        <div className={styles.statsbox}>
            <h4 className={styles.statsboxTitle}>{props.title}</h4>
            <h4 className={styles.statsboxValue}>{props.value}</h4>
        </div>
    )
}