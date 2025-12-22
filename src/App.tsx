import { useCounterStore } from './state/counterStore';
import * as styles from './styles/app.css';

const App = () => {
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);
  const reset = useCounterStore((state) => state.reset);

  return (
    <main className={styles.app}>
      <section className={styles.panel}>
        <span className={styles.tag}>React · Vite · Zustand</span>
        <h1 className={styles.heading}>Interactive counter starter</h1>
        <p className={styles.description}>
          A lean front-end starter powered by Vite, vanilla-extract, and Zustand. Use it as a playground for new ideas.
        </p>

        <div className={styles.counterWrapper}>
          <p className={styles.counterLabel}>Current count</p>
          <p className={styles.counterValue} role="status" aria-live="polite" aria-label="Current count">
            {count}
          </p>
        </div>

        <div className={styles.controls}>
          <button type="button" className={styles.ghostButton} onClick={decrement}>
            Decrement
          </button>
          <button type="button" className={styles.resetButton} onClick={reset}>
            Reset
          </button>
          <button type="button" className={styles.primaryButton} onClick={increment}>
            Increment
          </button>
        </div>
      </section>
    </main>
  );
};

export default App;
