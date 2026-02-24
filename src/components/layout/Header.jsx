import React from "react";
import styles from "./Header.module.css";
import NavMenu from "./NavMenu";
import { useState } from "react";

const Header = () => {
  // const [open, setOpen] = useState(false);

  // const boxOpen = () => {
  //   alert("This is a test alert");
  //   setOpen(!open);
  // };

  // const [visible, setVisible] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          {/* <button className={styles.btn} onClick={() => setVisible(!visible)}>
            Logo {visible ? "Hide" : "Show"}
          </button>
          {visible && (
            <h1 className={styles.title}>
              <span className={styles.partAll}>ALL</span>
              <span className={styles.partRoad}>ROAD</span>
              <span className={styles.partTyres}> TYRES</span>
            </h1>
          )} */}
          <h1 className={styles.title}>
            <span className={styles.partAll}>ALL</span>
            <span className={styles.partRoad}>ROAD</span>
            <span className={styles.partTyres}> TYRES</span>
          </h1>
        </div>
        <NavMenu />
      </div>
    </header>
  );
};

export default Header;
