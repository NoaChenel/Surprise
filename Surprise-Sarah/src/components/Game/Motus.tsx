import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@components/Header";
import Background from "@components/background";
import "@styles/Motus.css";

// Ajoute tes mots ici : en MAJUSCULES, sans accents, espaces ni tirets
const WORDS = [
    "AMOUR", "BISOU", "COEUR", "CALIN", "DOUCEUR", "CADEAU", "VOYAGE", "SOLEIL",
    "ETOILE", "CHOCOLAT", "TENDRESSE", "PRINCESSE", "BONHEUR", "FLEUR", "LUNE",
    "SOURIRE", "COMPLICE", "CINEMA", "VACANCES", "SURPRISE",
];
const MAX_TRIES = 6;
const KEYS = ["AZERTYUIOP", "QSDFGHJKLM", "WXCVBN"];

type State = "good" | "moved" | "absent";

function pickWord(previous = ""): string {
    const choices = WORDS.filter((w) => w !== previous);
    return choices[Math.floor(Math.random() * choices.length)];
}

function evaluate(guess: string, word: string): State[] {
    const result: State[] = Array(word.length).fill("absent");
    const left: string[] = [];
    // 1) les lettres bien placées
    for (let i = 0; i < word.length; i++) {
        if (guess[i] === word[i]) result[i] = "good";
        else left.push(word[i]);
    }
    // 2) les lettres mal placées, sans compter deux fois la même
    for (let i = 0; i < word.length; i++) {
        const j = left.indexOf(guess[i]);
        if (result[i] !== "good" && j !== -1) {
            result[i] = "moved";
            left.splice(j, 1);
        }
    }
    return result;
}

export default function Motus() {
    const navigate = useNavigate();
    const [word, setWord] = useState(() => pickWord());
    const [tries, setTries] = useState<string[]>([]);
    const [current, setCurrent] = useState(word[0]);

    const won = tries.includes(word);
    const over = won || tries.length === MAX_TRIES;

    function press(key: string) {
        if (over) return;
        if (key === "ENTER") {
            if (current.length !== word.length) return;
            setTries([...tries, current]);
            setCurrent(word[0]);
        } else if (key === "BACKSPACE") {
            if (current.length > 1) setCurrent(current.slice(0, -1));
        } else if (/^[A-Z]$/.test(key) && current.length < word.length) {
            setCurrent(current + key);
        }
    }

    // Clavier de l'ordinateur
    useEffect(() => {
        function onKey(e: KeyboardEvent) {
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            if (e.key === "Enter") e.preventDefault();
            press(e.key.toUpperCase());
        }
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    });

    function restart() {
        const next = pickWord(word);
        setWord(next);
        setTries([]);
        setCurrent(next[0]);
    }

    return (
        <>
            <Background />
            <Header />
            <div className="motus">
                <p aria-live="polite">
                    {won
                        ? "Bravo mon cœur, tu as trouvé ! 🎉"
                        : over
                            ? `Perdu ! Le mot était ${word}`
                            : `Un mot de ${word.length} lettres, essai ${tries.length + 1}/${MAX_TRIES}`}
                </p>

                <div className="motus-grid">
                    {Array.from({ length: MAX_TRIES }, (_, row) => {
                        const done = row < tries.length;
                        const text = done ? tries[row] : row === tries.length && !over ? current : "";
                        const states = done ? evaluate(tries[row], word) : [];
                        return (
                            <div key={row} className="motus-row">
                                {Array.from({ length: word.length }, (_, i) => (
                                    <span key={i} className={`motus-cell ${states[i] ?? ""}`}>
                                        <b>{text[i] ?? ""}</b>
                                    </span>
                                ))}
                            </div>
                        );
                    })}
                </div>

                <div className="motus-keys">
                    {KEYS.map((line, n) => (
                        <div key={line}>
                            {n === 2 && <button type="button" onClick={() => press("ENTER")}>OK</button>}
                            {[...line].map((k) => (
                                <button key={k} type="button" onClick={() => press(k)}>{k}</button>
                            ))}
                            {n === 2 && (
                                <button type="button" aria-label="Effacer" onClick={() => press("BACKSPACE")}>⌫</button>
                            )}
                        </div>
                    ))}
                </div>

                <button type="button" className="motus-btn" onClick={restart}>Nouveau mot</button>
                <button type="button" className="motus-btn" onClick={() => navigate("/Jeux")}>Retour aux jeux</button>
            </div>
        </>
    );
}