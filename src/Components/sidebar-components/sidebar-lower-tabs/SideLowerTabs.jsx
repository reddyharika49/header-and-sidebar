import React from "react";
import styles from "../sidebar-lower-tabs/SideLowerTabs.module.css";

import helpLineIcon from "../../../Asserts/sidebaricons/helpline_icon.svg";
import verticalLine from "../../../Asserts/sidebaricons/vertical_line.svg";
import documentationIcon from "../../../Asserts/sidebaricons/documentation_icon.svg";
import bookOutlineicon from "../../../Asserts/sidebaricons/bookoutline_icon.svg";

const SideLowerTabs = () => {
  return (
    <div className={styles.lower_tabs}>
      <figure>
        <img src={bookOutlineicon}/>
      </figure>

      <figure>
        <img src={verticalLine}/>
      </figure>

      <figure>
        <img src={documentationIcon}/>
      </figure>

      <figure>
        <img src={verticalLine}/>
      </figure>

      <figure>
        <img src={helpLineIcon}/>
      </figure>
    </div>
  );
};

export default SideLowerTabs;
