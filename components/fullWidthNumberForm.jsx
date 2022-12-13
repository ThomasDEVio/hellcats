import { useCallback, useState } from "react";
import styles from "../styles/items.module.css";

/* eslint-disable react/no-unstable-nested-components  */
export default function FulLWidthNumberForm(props) {
  const [count, setCount] = useState(1);
  const { ticket_cap,autoFocus } = props;

  function Child(props) {
    const { ticket_cap } = props;
    const decrement = useCallback(() => setCount((oldCount) => oldCount - 1), []);
    const increment = useCallback(() => setCount((oldCount) => oldCount + 1), []);

    return (
      <div className={styles.fullWidthNumber}>
        <button type="button" onClick={(e) => decrement(e)}>-</button>
        {ticket_cap > 0 ? (
          <input type="number" autoFocus={autoFocus} onChange={(e)=>setCount(parseInt(e.target.value))} name="ticket_amount" min="1" max={ticket_cap} defaultValue={count} required />
        ) : (
          <input type="number" autoFocus={autoFocus} onChange={(e)=>setCount(parseInt(e.target.value))} name="ticket_amount" min="1" defaultValue={count} required />
        )}
        <button type="button" onClick={(e) => increment(e)}>+</button>
      </div>
    );
  }
  return <Child key="test" ticket_cap={ticket_cap} />;
}
