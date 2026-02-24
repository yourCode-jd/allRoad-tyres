import React from "react";
import styles from "./NavMenu.module.css";

const NavMenu = () => {
  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <ul className={styles.list}>
        <li>
          <a href="/" className={styles.link}>
            Home
          </a>
        </li>
        <li>
          <a href="/shop" className={styles.link}>
            Shop
          </a>
        </li>
        <li>
          <a href="/services" className={styles.link}>
            Services
          </a>
        </li>
        <li>
          <a href="/about" className={styles.link}>
            About Us
          </a>
        </li>
        <li>
          <a href="/blogs" className={styles.link}>
            Our Blogs
          </a>
        </li>
        <li>
          <a href="/faqs" className={styles.link}>
            FAQs
          </a>
        </li>
        <li>
          <a href="/contact" className={styles.link}>
            Contact Us
          </a>
        </li>
      </ul>

      <div className={styles.actions} role="toolbar" aria-label="User actions">
        <button className={styles.iconBtn} aria-label="Wishlist">
          ♡
        </button>
        <button className={styles.iconBtn} aria-label="Account">
          👤
        </button>
        <button className={styles.iconBtn} aria-label="Cart">
          🛒
        </button>
      </div>
    </nav>
  );
};

export default NavMenu;
