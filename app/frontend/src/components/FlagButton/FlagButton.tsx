/* import { Button } from "@fluentui/react-components";

import styles from "./FlagButton.module.css";
import ENFlag from "../../assets/EN_Flag.png";

interface Props {
    className?: string;
    onClick: () => void;
    disabled?: boolean;
}

export const FlagButton = ({ className, disabled, onClick }: Props) => {
    return (
        <div className={`${styles.container} ${className ?? ""}`}>
            <button className={styles["flag-button"]} onClick={openFlagPopup}>
                <img src={ENFlag} alt="English Flag" className={styles.ENFlag} />
            </button>
        </div>
    );
}; */


import { useEffect } from "react";
import { useState } from "react";
import styles from "./FlagButton.module.css";
import ENFlag from "../../assets/EN_Flag.png";

export const FlagButton = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const openFlagPopup = () => {
        setIsPopupOpen(true);
    };

    const closeFlagPopup = () => {
        setIsPopupOpen(false);
    };

    /* useEffect(() => {
        const handleOverlayClick = () => closeFlagPopup();
        if (isPopupOpen) {
            document.getElementById("flag-popup-overlay")?.addEventListener("click", handleOverlayClick);
        }
        return () => {
            document.getElementById("flag-popup-overlay")?.removeEventListener("click", handleOverlayClick);
        };
    }, [isPopupOpen]); */

    useEffect(() => {
        const handleOverlayClick = () => closeFlagPopup();

        const overlay = document.querySelector(`.${styles.overlay}`);
        if (overlay) {
            overlay.addEventListener("click", handleOverlayClick);
        }

        return () => {
            if (overlay) {
                overlay.removeEventListener("click", handleOverlayClick);
            }
        };
    }, [isPopupOpen]);

    return (
        <div className={styles.container}>
            <button className={styles["flag-button"]} onClick={openFlagPopup}>
                <img src={ENFlag} alt="English Flag" className={styles.ENFlag} />
            </button>

            {/* {isPopupOpen && (
                <div id="flag-popup-overlay" className={styles.overlay}></div>
            )}

            
            {isPopupOpen && (
                <div id="flag-popup" className={styles.popup}>
                    <p>For English version just ask Sofia to answer in English</p>
                    <button onClick={closeFlagPopup}>OK</button>
                </div>
            )} */}

            {isPopupOpen && (
                <div className={styles.overlay}></div>
            )}

            {isPopupOpen && (
                <div className={styles.popup}>
                    <p>For English version just ask Sofia to answer in English</p>
                    <button onClick={closeFlagPopup}>OK</button>
                </div>
            )}
        </div>
    );
};
