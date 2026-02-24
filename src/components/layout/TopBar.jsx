import React from "react";
import styles from "./TopBar.module.css";

const TopBar = () => {
  return (
    <div className={styles.topbar}>
      <div className={styles.container}>
        <span className={styles.text}>
          Labor Day: Sitewide 10% Off + Free Shipping — Ends Sept 10
        </span>
      </div>
    </div>
  );
};

export default TopBar;
