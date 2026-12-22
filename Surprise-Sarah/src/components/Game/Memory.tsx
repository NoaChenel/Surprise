import { useEffect, useState } from "react";
import "@styles/Memory.css";
import Header from "@components/Header";
import Background from "@components/background";

const SYMBOLS = ["💖", "🌹", "🍕", "🐱", "✈️", "🍓", "🌙", "🎬"];

function newDeck(): string[] {
  const deck = [...SYMBOLS, ...SYMBOLS];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

type Props = { onBack?: () => void };

export default function Memory({ onBack }: Props) {
  const [deck, setDeck] = useState(newDeck);
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const won = found.length === SYMBOLS.length;

  useEffect(() => {
    if (open.length !== 2) return;
    const [a, b] = open;
    const match = deck[a] === deck[b];
    const timer = setTimeout(() => {
      if (match) setFound((f) => [...f, deck[a]]);
      setOpen([]);
    }, match ? 300 : 900);
    return () => clearTimeout(timer);
  }, [open, deck]);

  function flip(i: number) {
    if (open.length === 2 || open.includes(i) || found.includes(deck[i])) return;
    if (open.length === 1) setMoves((m) => m + 1);
    setOpen([...open, i]);
  }

  function restart() {
    setDeck(newDeck());
    setOpen([]);
    setFound([]);
    setMoves(0);
  }

  return (
    <>
    <Background/>
    <Header/>
    <div className="mem">
      <h1>Memory 🃏</h1>
      <p aria-live="polite">
        {won
          ? `Bravo mon cœur, gagné en ${moves} coups ! 🎉`
          : `Coups : ${moves} | Paires : ${found.length}/${SYMBOLS.length}`}
      </p>

      <div className="mem-grid">
        {deck.map((symbol, i) => {
          const isFound = found.includes(symbol);
          const visible = isFound || open.includes(i);
          return (
            <button
              key={i}
              type="button"
              className={`mem-card${visible ? " open" : ""}${isFound ? " found" : ""}`}
              aria-label={visible ? symbol : `Carte cachée ${i + 1}`}
              onClick={() => flip(i)}
            >
              <span>{visible ? symbol : ""}</span>
            </button>
          );
        })}
      </div>

      <button type="button" className="mem-btn" onClick={restart}>Rejouer</button>
      {onBack && (
        <button type="button" className="mem-btn" onClick={onBack}>Retour aux jeux</button>
      )}
    </div>
    </>
  );
}