import { Example } from "./Example";

import styles from "./Example.module.css";

const DEFAULT_EXAMPLES: string[] = [
    "Cosa sono i CFU?",
    "Dove si trova la segreteria studenti?",
    "Quali sono gli orari della segreteria?"
];

const GPT4V_EXAMPLES: string[] = [
    "Cosa sono i CFU?",
    "Dove si trova la segreteria studenti?",
    "Quali sono gli orari della segreteria?"
];

interface Props {
    onExampleClicked: (value: string) => void;
    useGPT4V?: boolean;
}

export const ExampleList = ({ onExampleClicked, useGPT4V }: Props) => {
    return (
        <ul className={styles.examplesNavList}>
            {(useGPT4V ? GPT4V_EXAMPLES : DEFAULT_EXAMPLES).map((question, i) => (
                <li key={i}>
                    <Example text={question} value={question} onClick={onExampleClicked} />
                </li>
            ))}
        </ul>
    );
};
