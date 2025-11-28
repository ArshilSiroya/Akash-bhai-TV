import styles from './DoctorIntro.module.css';

export default function DoctorIntro() {
  return (
    <div className={styles.container}>
      <div className={styles.backgroundPattern}></div>
      <div className={styles.content}>
        <div className={styles.leftSection}>
          <div className={styles.imagePlaceholder}>
            <div className={styles.imageIcon}>👨‍⚕️</div>
            <p className={styles.imageText}>Dr. AKASH PATEL, DC</p>
          </div>
        </div>
        <div className={styles.rightSection}>
          <div className={styles.clinicName}>Indian Chiropractic Clinic</div>
          <div className={styles.tagline}>Specialized Spine & Posture Care</div>
          <div className={styles.doctorName}>Dr. AKASH PATEL, DC</div>
          <div className={styles.credentials}>
            <div className={styles.credentialItem}>
              <span className={styles.credentialIcon}>🎓</span>
              <span>Doctor of Chiropractic (DC)</span>
            </div>
            <div className={styles.credentialItem}>
              <span className={styles.credentialIcon}>🦴</span>
              <span>Spine Alignment Specialist</span>
            </div>
            <div className={styles.credentialItem}>
              <span className={styles.credentialIcon}>📐</span>
              <span>Posture Correction Expert</span>
            </div>
          </div>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>7+</span>
              <span className={styles.statLabel}>Years Experience</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>1000+</span>
              <span className={styles.statLabel}>Patients Treated</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

