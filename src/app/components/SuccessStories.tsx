"use client";

import { useState, useEffect } from "react";
import styles from "./SuccessStories.module.css";

const successStories = [
  {
    name: "Rajesh K.",
    location: "Sarthana",
    condition: "Chronic Back Pain",
    result: "Pain-free after 4 sessions",
    testimonial:
      "I couldn't stand for more than 10 minutes. Now I'm back to my normal routine!",
    rating: 5,
    improvement: "95%",
  },
  {
    name: "Priya M.",
    location: "Kamrej",
    condition: "Neck Pain & Headaches",
    result: "Complete relief in 6 sessions",
    testimonial:
      "My daily headaches are gone. Best decision I made for my health.",
    rating: 5,
    improvement: "100%",
  },
  {
    name: "Amit S.",
    location: "Mota Varachha",
    condition: "Sciatica",
    result: "Walking normally after 5 sessions",
    testimonial: "From bedridden to active again. Dr. Patel changed my life!",
    rating: 5,
    improvement: "90%",
  },
  {
    name: "Sunita R.",
    location: "Hirabaug",
    condition: "Posture Correction",
    result: "Perfect posture in 8 sessions",
    testimonial:
      "My confidence improved along with my posture. Highly recommended!",
    rating: 5,
    improvement: "98%",
  },
];

const awards = [
  { icon: "🏆", title: "Best Chiropractor", year: "2023" },
  { icon: "⭐", title: "Top Rated Clinic", year: "2024" },
  { icon: "🎖️", title: "Patient Choice Award", year: "2023" },
  { icon: "💎", title: "Excellence in Care", year: "2024" },
];

const recognitions = [
  "Featured in Health & Wellness Magazine",
  "Certified by Indian Chiropractic Association",
  "Recognized by International Spine Society",
  "5-Star Google Rating (4.9/5)",
];

const instagramStats = {
  handle: "@indianchiropractic",
  followers: "10K+",
  posts: "500+",
  engagement: "High Engagement",
  url: "https://www.instagram.com/indianchiropractic/",
};

export default function SuccessStories() {
  const [currentStory, setCurrentStory] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStory((prev) => (prev + 1) % successStories.length);
    }, 11000); // Change story every 7 seconds

    return () => clearInterval(interval);
  }, []);

  const story = successStories[currentStory];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Real Success Stories</h1>
        <p className={styles.subtitle}>
          Transforming Lives, One Patient at a Time
        </p>
      </div>

      <div className={styles.content}>
        {/* Left Column - Testimonial */}
        <div className={styles.testimonialCard}>
          <div className={styles.testimonialHeader}>
            <div className={styles.patientInfo}>
              <div className={styles.patientAvatar}>{story.name.charAt(0)}</div>
              <div>
                <h3 className={styles.patientName}>{story.name}</h3>
                <p className={styles.patientLocation}>📍 {story.location}</p>
                <p className={styles.patientCondition}>{story.condition}</p>
              </div>
            </div>
            <div className={styles.rating}>
              {Array.from({ length: story.rating }).map((_, i) => (
                <span key={i} className={styles.star}>
                  ⭐
                </span>
              ))}
            </div>
          </div>

          <div className={styles.testimonialBody}>
            <p className={styles.testimonialText}>"{story.testimonial}"</p>
          </div>

          <div className={styles.results}>
            <div className={styles.resultItem}>
              <span className={styles.resultLabel}>Result:</span>
              <span className={styles.resultValue}>{story.result}</span>
            </div>
            <div className={styles.resultItem}>
              <span className={styles.resultLabel}>Improvement:</span>
              <span className={styles.resultValue}>{story.improvement}</span>
            </div>
          </div>

          <div className={styles.storyIndicator}>
            {successStories.map((_, index) => (
              <div
                key={index}
                className={`${styles.indicatorDot} ${
                  index === currentStory ? styles.active : ""
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Column - Instagram */}
        <div className={styles.instagramSection}>
          <div className={styles.instagramCard}>
            <div className={styles.instagramHeader}>
              <div className={styles.instagramIcon}>📱</div>
              <div>
                <h2 className={styles.instagramTitle}>
                  Follow Us on Instagram
                </h2>
                <p className={styles.instagramHandle}>
                  {instagramStats.handle}
                </p>
              </div>
            </div>

            <div className={styles.instagramStats}>
              <div className={styles.statBox}>
                <div className={styles.statNumber}>
                  {instagramStats.followers}
                </div>
                <div className={styles.statLabel}>Followers</div>
              </div>
              <div className={styles.statBox}>
                <div className={styles.statNumber}>{instagramStats.posts}</div>
                <div className={styles.statLabel}>Posts</div>
              </div>
              <div className={styles.statBox}>
                <div className={styles.statNumber}>⭐</div>
                <div className={styles.statLabel}>
                  {instagramStats.engagement}
                </div>
              </div>
            </div>

            <div className={styles.instagramCTA}>
              <div className={styles.ctaText}>
                <span className={styles.ctaIcon}>👆</span>
                <span>Scan QR Code</span>
              </div>
              <div className={styles.instagramQR}>
                <div className={styles.qrPlaceholder}>
                  <div className={styles.qrIcon}>📷</div>
                  <p className={styles.qrText}>QR Code</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Awards Section - Full Width */}
        <div className={styles.awardsSection}>
          <h2 className={styles.sectionTitle}>Awards & Recognition</h2>
          <div className={styles.awardsGrid}>
            {awards.map((award, index) => (
              <div key={index} className={styles.awardCard}>
                <div className={styles.awardIcon}>{award.icon}</div>
                <h3 className={styles.awardTitle}>{award.title}</h3>
                <p className={styles.awardYear}>{award.year}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recognition Badges */}
        <div className={styles.recognitionSection}>
          {recognitions.map((recognition, index) => (
            <div key={index} className={styles.recognitionBadge}>
              <span className={styles.badgeIcon}>✓</span>
              <span>{recognition}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
