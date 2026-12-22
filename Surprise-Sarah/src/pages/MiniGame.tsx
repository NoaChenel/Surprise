import Background from "@components/background";
import Header from "@components/Header";
import { useNavigate } from "react-router-dom";
import "@styles/MiniGame.css"

type Game = { id: string; name: string; emoji: string; text: string; color: string };

const games: Game[] = [
    {
        id: "memory", name: "Memory", emoji: "🃏", color: "#ffd6e0",
        text: "Retrouve les paires cachées, avec le moins d’essais possible."
    },
    {
        id: "motus", name: "Motus", emoji: "🔤", color: "#ffd9c2",
        text: "Devine le mot caché en six essais."
    },
];

export default function MiniGame() {
    const navigate = useNavigate();

    return (
        <>
            <Header />
            <Background />
            <div className="mg">
                <div className="mg-wrap">
                    <div className="mg-grid">
                        {games.map((game) => (
                            <button key={game.id} type="button" className="mg-gift"
                                style={{ backgroundColor: game.color }} onClick={() => navigate(`/Jeux/${game.id}`)}>
                                <span className="mg-emoji" aria-hidden="true">{game.emoji}</span>
                                <span className="mg-name">{game.name}</span>
                                <span className="mg-text">{game.text}</span>
                                <span className="mg-play">Jouer</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}