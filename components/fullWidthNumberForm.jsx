import { useCallback, useState } from "react";
import styles from "../styles/items.module.css";

/* eslint-disable react/no-unstable-nested-components  */
export default function FulLWidthNumberForm() {
    const [count, setCount] = useState(1);
    function Child() {
      const decrement = useCallback(() => setCount((oldCount) => oldCount - 1), []);
      const increment = useCallback(() => setCount((oldCount) => oldCount + 1), []);

      return (
        <div className={styles.fullWidthNumber}>
          <button type="button" onClick={(e) => decrement(e)}>
            -
          </button>
          <input type="number" name="ticket_amount" min="1" defaultValue={count} required />
          <button type="button" onClick={(e) => increment(e)}>
            +
          </button>
        </div>
      );
    }
    return <Child />;
  }