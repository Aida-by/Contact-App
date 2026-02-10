import React from "react";
import styles from "./Header.module.css"

function Header() {
  return (
    <div className={styles.container}>
      <h1>دفترچه تلفن هوشمند</h1>
      <p>مدیریت و جستجوی سریع مخاطبین شما</p>

    </div>
  );
}

export default Header;
