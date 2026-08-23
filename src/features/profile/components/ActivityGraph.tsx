import React from 'react';
import styles from './ActivityGraph.module.css';

interface ActivityGraphProps {
  score: number;
}

export const ActivityGraph = ({ score }: ActivityGraphProps) => {
  // Generate a mock graph representing 4 months of activity (approx 120 days)
  // For the MVP demo, we randomly assign intensities based on the score
  const days = Array.from({ length: 119 }).map((_, i) => {
    // Just a fun heuristic to make higher scores look denser
    const activeChance = score > 100 ? 0.6 : 0.3;
    const isActive = Math.random() < activeChance;
    let level = 0;
    if (isActive) {
      level = Math.floor(Math.random() * 4) + 1; // 1 to 4
    }
    return { id: i, level };
  });

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Your impact on the student community</h3>
      <div className={styles.graph}>
        {days.map((day) => (
          <div
            key={day.id}
            className={`${styles.cell} ${styles[`level-${day.level}`]}`}
            title={`Contributions`}
          />
        ))}
      </div>
      <div className={styles.legend}>
        <span>Less</span>
        <div className={`${styles.cell} ${styles['level-0']}`} />
        <div className={`${styles.cell} ${styles['level-1']}`} />
        <div className={`${styles.cell} ${styles['level-2']}`} />
        <div className={`${styles.cell} ${styles['level-3']}`} />
        <div className={`${styles.cell} ${styles['level-4']}`} />
        <span>More</span>
      </div>
    </div>
  );
};
