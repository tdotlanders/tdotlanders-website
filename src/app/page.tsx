"use client";

import Link from "next/link";
import { Play, Pause, Zap, Mail, Shield, Headphones, Package, Youtube, Instagram, Twitter, ShoppingCart } from "lucide-react";
import { useAudio, Track } from "@/contexts/AudioContext";
import { useEffect } from "react";
import styles from "./page.module.css";

// Demo beats data - will be dynamic from database later
const demoBeats: Track[] = [
  { 
    id: "1", 
    title: "Midnight Trap", 
    artist: "TdotLanders",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    bpm: 140,
    key: "C#m",
    genre: "Trap",
    price: 25
  },
  { 
    id: "2", 
    title: "Smooth Vibes", 
    artist: "TdotLanders",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    bpm: 95,
    key: "Gmaj",
    genre: "R&B",
    price: 25
  },
  { 
    id: "3", 
    title: "Dark Energy", 
    artist: "TdotLanders",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    bpm: 150,
    key: "Am",
    genre: "Drill",
    price: 25
  },
  { 
    id: "4", 
    title: "Summer Heat", 
    artist: "TdotLanders",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    bpm: 120,
    key: "Fmaj",
    genre: "Hip Hop",
    price: 25
  },
];

// Placeholder sale kits data - will be dynamic later
const saleKits = [
  { id: 1, title: "The MPC Floppy Disk - Drum Kit", price: 19.99, salePrice: 9.99 },
  { id: 2, title: "The Essence of Trap", price: 29.99, salePrice: 14.99 },
  { id: 3, title: "The Essence of Trap Deluxe", price: 39.99, salePrice: 19.99 },
  { id: 4, title: "The Yokai Creative Kit", price: 24.99, salePrice: 12.99 },
];

// Beat Card Component
function BeatCard({ beat }: { beat: Track }) {
  const { currentTrack, isPlaying, play, pause, resume } = useAudio();
  const isCurrentTrack = currentTrack?.id === beat.id;
  const isThisPlaying = isCurrentTrack && isPlaying;

  const handlePlayClick = () => {
    if (isCurrentTrack) {
      if (isPlaying) {
        pause();
      } else {
        resume();
      }
    } else {
      play(beat);
    }
  };

  return (
    <div className={`${styles.beatCard} ${isCurrentTrack ? styles.beatCardActive : ""}`}>
      <div className={styles.beatCover}>
        <div className={styles.beatCoverPlaceholder}>
          <Headphones size={32} />
        </div>
        <button 
          className={`${styles.playButton} ${isThisPlaying ? styles.playButtonActive : ""}`}
          onClick={handlePlayClick}
        >
          {isThisPlaying ? <Pause size={24} /> : <Play size={24} fill="currentColor" />}
        </button>
      </div>
      <div className={styles.beatInfo}>
        <h3 className={styles.beatTitle}>{beat.title}</h3>
        <div className={styles.beatMeta}>
          <span className={styles.beatGenre}>{beat.genre}</span>
          <span className={styles.beatBpm}>{beat.bpm} BPM</span>
          <span className={styles.beatKey}>{beat.key}</span>
        </div>
        <div className={styles.beatPrice}>From ${beat.price}</div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const { setPlaylist } = useAudio();

  // Set playlist on mount
  useEffect(() => {
    setPlaylist(demoBeats);
  }, [setPlaylist]);

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.heroGlow}></div>
        </div>
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>
            <Zap size={14} />
            Premium Production
          </span>
          <h1 className={styles.heroTitle}>
            Premium Beats for
            <br />
            <span className={styles.heroTitleGradient}>Serious Artists</span>
          </h1>
          <p className={styles.heroDescription}>
            Industry-quality production. Instant delivery. Clear licensing.
            <br />
            No subscriptions. No middlemen.
          </p>
          <div className={styles.heroCtas}>
            <Link href="/beats" className={styles.btnPrimary}>
              <Play size={18} />
              Browse Beats
            </Link>
            <Link href="/free-kit" className={styles.btnSecondary}>
              🎁 Get Free Kit
            </Link>
          </div>
          
          {/* Social Links in Hero */}
          <div className={styles.heroSocials}>
            <span className={styles.heroSocialsLabel}>Follow me:</span>
            <a href="https://youtube.com/@tdotlanders" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <Youtube size={20} />
            </a>
            <a href="https://instagram.com/tdotlanders" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <Instagram size={20} />
            </a>
            <a href="https://twitter.com/tdotlanders" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* 🔥 SPECIAL SALE SECTION - Product Display */}
      <section className={styles.saleSection}>
        <div className={styles.container}>
          <h2 className={styles.saleSectionTitle}>
            🔥 SALE PICKS
          </h2>
          
          <div className={styles.saleKitsGrid}>
            {saleKits.map((kit) => (
              <div key={kit.id} className={styles.saleKitCard}>
                <div className={styles.saleBadgeCorner}>SALE</div>
                <div className={styles.saleKitCover}>
                  <Package size={40} />
                </div>
                <div className={styles.saleKitInfo}>
                  <h3 className={styles.saleKitTitle}>{kit.title}</h3>
                  <div className={styles.salePricing}>
                    <span className={styles.saleOldPrice}>${kit.price.toFixed(2)}</span>
                    <span className={styles.saleNewPrice}>${kit.salePrice.toFixed(2)}</span>
                  </div>
                  <button className={styles.addToCartBtn}>
                    <ShoppingCart size={16} />
                    Add To Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Countdown Timer */}
          <div className={styles.countdownSection}>
            <p className={styles.countdownLabel}>⏰ HURRY! SALE ENDS SOON...</p>
            <div className={styles.countdownTimer}>
              <div className={styles.countdownItem}>
                <span className={styles.countdownNumber}>07</span>
                <span className={styles.countdownUnit}>DAYS</span>
              </div>
              <div className={styles.countdownItem}>
                <span className={styles.countdownNumber}>12</span>
                <span className={styles.countdownUnit}>HOURS</span>
              </div>
              <div className={styles.countdownItem}>
                <span className={styles.countdownNumber}>45</span>
                <span className={styles.countdownUnit}>MINUTES</span>
              </div>
              <div className={styles.countdownItem}>
                <span className={styles.countdownNumber}>30</span>
                <span className={styles.countdownUnit}>SECONDS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Beats Section - Now with working player! */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Featured Beats</h2>
            <Link href="/beats" className={styles.viewAllLink}>
              View All →
            </Link>
          </div>
          
          <div className={styles.beatsGrid}>
            {demoBeats.map((beat) => (
              <BeatCard key={beat.id} beat={beat} />
            ))}
          </div>
        </div>
      </section>

      {/* Free Kit CTA Section */}
      <section className={styles.freeKitSection}>
        <div className={styles.container}>
          <div className={styles.freeKitCard}>
            <div className={styles.freeKitContent}>
              <span className={styles.freeKitBadge}>🎁 FREE DOWNLOAD</span>
              <h2 className={styles.freeKitTitle}>
                Start Creating Today — <span className={styles.textGradient}>FREE</span>
              </h2>
              <p className={styles.freeKitDescription}>
                Get my exclusive <strong>Starter Pack</strong> with 50+ drums, 20 melodies, 
                and 10 presets. No catch, just fire sounds.
              </p>
              <ul className={styles.freeKitFeatures}>
                <li>✓ 50+ Punchy Drum One-Shots</li>
                <li>✓ 20 Royalty-Free Melody Loops</li>
                <li>✓ 10 Producer Presets</li>
                <li>✓ Bonus: My mixing chain PDF</li>
              </ul>
              <Link href="/free-kit" className={styles.btnPrimary}>
                <Mail size={18} />
                Get Free Kit
              </Link>
            </div>
            <div className={styles.freeKitVisual}>
              <div className={styles.freeKitImage}>
                <Headphones size={80} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Me Section */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitleCenter}>Why Artists Choose My Beats</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
              <div className={styles.benefitIcon}>
                <Headphones size={24} />
              </div>
              <h3 className={styles.benefitTitle}>Quality Over Quantity</h3>
              <p className={styles.benefitDescription}>
                Every beat is mixed, mastered, and radio-ready. I don&apos;t upload filler—only my best work.
              </p>
            </div>
            <div className={styles.benefitCard}>
              <div className={styles.benefitIcon}>
                <Zap size={24} />
              </div>
              <h3 className={styles.benefitTitle}>Instant Delivery</h3>
              <p className={styles.benefitDescription}>
                Buy now, download now. Your files hit your inbox within seconds, not hours.
              </p>
            </div>
            <div className={styles.benefitCard}>
              <div className={styles.benefitIcon}>
                <Shield size={24} />
              </div>
              <h3 className={styles.benefitTitle}>Clear Licensing</h3>
              <p className={styles.benefitDescription}>
                Simple terms. No surprise fees. You know exactly what you&apos;re getting.
              </p>
            </div>
            <div className={styles.benefitCard}>
              <div className={styles.benefitIcon}>
                <Mail size={24} />
              </div>
              <h3 className={styles.benefitTitle}>Direct Support</h3>
              <p className={styles.benefitDescription}>
                Questions? Need stems? I reply personally. You&apos;re not a ticket number.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className={styles.newsletterSection}>
        <div className={styles.container}>
          <div className={styles.newsletterContent}>
            <h2 className={styles.newsletterTitle}>Stay Updated</h2>
            <p className={styles.newsletterDescription}>
              Get notified about new beats, exclusive discounts, and free samples.
            </p>
            <form className={styles.newsletterForm}>
              <input
                type="email"
                placeholder="Enter your email"
                className={styles.newsletterInput}
              />
              <button type="submit" className={styles.btnPrimary}>
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
