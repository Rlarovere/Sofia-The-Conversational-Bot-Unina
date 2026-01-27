import { useEffect } from "react";
import { useState } from "react";
import styles from "./FeedbackButton.module.css";
import FeedBackPNG from "../../assets/Feedback_2.png";

export const FeedbackButton = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const openFeedbackPopup = () => {
        setIsPopupOpen(true);
    };

    const closeFeedbackPopup = () => {
        setIsPopupOpen(false);
    };

    useEffect(() => {
        const handleOverlayClick = () => closeFeedbackPopup();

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
            <button className={styles["feedback-button"]} onClick={openFeedbackPopup}>
                <img src={FeedBackPNG} alt="Feedback" className={styles.FeedBackPNG} />
            </button>

            {isPopupOpen && (
                <div className={styles.overlay}></div>
            )}

            {isPopupOpen && (
                <div className={styles.popup}>
                    <p>Aiutaci a migliorare</p>
                    <button
                        onClick={() => {
                            window.open("https://example.com", "_blank", "noopener,noreferrer");
                            closeFeedbackPopup();
                        }}
                    >OK</button>
                    <button onClick={closeFeedbackPopup}>Magari più tardi</button>
                </div>
            )}
        </div>
    );
};
