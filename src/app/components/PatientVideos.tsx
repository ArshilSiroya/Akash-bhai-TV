"use client";

import styles from "./PatientVideos.module.css";

const videoContent = {
  caption: "Real Stories. Real Relief.",
  description: "Patient testimonials showing genuine recovery stories",
};

export default function PatientVideos() {
  return (
    <div className={styles.container}>
      <div className={styles.videoArea}>
        <video
          className={styles.videoPlayer}
          preload="auto"
          autoPlay
          loop
          playsInline
          controls={false}
          // style={{
          //   width: "100%",
          //   height: "100%",
          //   objectFit: "cover",
          //   backgroundColor: "black",
          // }}
        >
          <source src="/videos/Akashbhai.mp4" type="video/mp4" />
          <track
            src="/videos/Akashbhai.vtt"
            kind="subtitles"
            srcLang="en"
            label="English"
          />
          Your browser does not support the video tag.
        </video>
      </div>

      <div className={styles.captionOverlay}>
        <div className={styles.caption}>{videoContent.caption}</div>
        <div className={styles.description}>{videoContent.description}</div>
      </div>
    </div>
  );
}
