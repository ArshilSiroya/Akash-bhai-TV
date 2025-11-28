"use client";

import { useState, useEffect } from "react";
import styles from "./Achievements.module.css";

interface Stat {
  label: string;
  value: number;
  suffix: string;
  icon: string;
}

const stats: Stat[] = [
  { label: "Total Patients Treated", value: 12000, suffix: "+", icon: "👥" },
  { label: "Posture Corrections", value: 850, suffix: "+", icon: "📊" },
  { label: "Chronic Pain Recoveries", value: 600, suffix: "+", icon: "✨" },
  { label: "Years of Experience", value: 12, suffix: "+", icon: "⭐" },
  { label: "Our Google Rating", value: 4.9, suffix: "/5", icon: "🌟" },
];

const conditionStats = [
  { condition: "Back Pain", cases: 450 },
  { condition: "Neck Pain", cases: 380 },
  { condition: "Sciatica", cases: 220 },
  { condition: "Shoulder Pain", cases: 150 },
];

export default function Achievements() {
  const [animatedStats, setAnimatedStats] = useState<number[]>(
    stats.map(() => 0)
  );

  useEffect(() => {
    const duration = 800; // 0.8 seconds animation
    const steps = 40;
    const interval = duration / steps;

    stats.forEach((stat, index) => {
      let currentStep = 0;
      const increment = stat.value / steps;

      const timer = setInterval(() => {
        currentStep++;
        setAnimatedStats((prev) => {
          const newStats = [...prev];
          newStats[index] = Math.min(increment * currentStep, stat.value);
          return newStats;
        });

        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, interval);
    });
  }, []);

  const maxCases = Math.max(...conditionStats.map((s) => s.cases));

  return (
    <div className={styles.container}>
      <div className={styles.verifiedBadge}>
        <span className={styles.verifiedIcon}>✓</span>
        <span>Verified Real Data</span>
      </div>
      <div className={styles.header}>
        <h1 className={styles.title}>Our Achievements</h1>
        <p className={styles.subtitle}>Building Trust Through Results</p>
      </div>

      <div className={styles.content}>
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.statCard}>
              <div className={styles.statIcon}>{stat.icon}</div>
              <div className={styles.statValue}>
                {stat.value % 1 === 0
                  ? Math.floor(animatedStats[index])
                  : animatedStats[index].toFixed(1)}
                {stat.suffix}
              </div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div className={styles.graphSection}>
          <h2 className={styles.graphTitle}>Conditions Treated</h2>
          <div className={styles.barGraph}>
            {conditionStats.map((item, index) => (
              <div key={index} className={styles.barItem}>
                <div className={styles.barLabel}>{item.condition}</div>
                <div className={styles.barContainer}>
                  <div
                    className={styles.bar}
                    style={{
                      width: `${(item.cases / maxCases) * 100}%`,
                    }}
                  >
                    <span className={styles.barValue}>{item.cases}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
