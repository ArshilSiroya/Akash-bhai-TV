"use client";

import { useState, useEffect } from "react";
import DoctorIntro from "./components/DoctorIntro";
import PatientVideos from "./components/PatientVideos";
import Achievements from "./components/Achievements";
import SuccessStories from "./components/SuccessStories";
import styles from "./page.module.css";

const screens = [
  // { component: DoctorIntro, duration: 12000 }, // 12 seconds
  { component: PatientVideos, duration: 12000 }, // 12 seconds
  // { component: Achievements, duration: 12000 }, // 10 seconds
  // { component: SuccessStories, duration: 14000 }, // 12 seconds
];

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const currentDuration = screens[currentScreen].duration;

    const timeout = setTimeout(() => {
      setIsTransitioning(true);

      setTimeout(() => {
        setCurrentScreen((prev) => (prev + 1) % screens.length);
        setIsTransitioning(false);
      }, 1000); // 1 second fade transition
    }, currentDuration);

    return () => clearTimeout(timeout);
  }, [currentScreen]);

  const CurrentScreenComponent = screens[currentScreen].component;

  return (
    <div className={styles.container}>
      <div
        className={`${styles.screen} ${
          isTransitioning ? styles.fadeOut : styles.fadeIn
        }`}
      >
        <CurrentScreenComponent />
      </div>
    </div>
  );
}
