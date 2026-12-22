
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import "@styles/lettre_noel.css";

// ===================== MOTS LUMINEUX =====================

const S = ({
    children,
    color = "gold",
}: {
    children: ReactNode;
    color?: "gold" | "red" | "green" | "snow";
}) => (
    <span className={`lettre_noel-shine lettre_noel-shine--${color}`}>
        {children}
    </span>
);

// ===================== APPARITION AU SCROLL =====================

function RevealParagraph({
    children,
    delay = 0,
}: {
    children: ReactNode;
    delay?: number;
}) {
    const ref = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        let timeout: ReturnType<typeof setTimeout>;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    timeout = setTimeout(() => {
                        el.classList.add("lettre_noel-visible");
                    }, delay);

                    observer.disconnect();
                }
            },
            {
                rootMargin: "0px 0px -50px 0px",
            }
        );

        observer.observe(el);

        return () => {
            observer.disconnect();
            clearTimeout(timeout);
        };
    }, [delay]);

    return (
        <p ref={ref} className="lettre_noel-reveal">
            {children}
        </p>
    );
}

// ===================== lettre DE NOËL =====================

export default function lettreNoel() {
    return (
        <div className="lettre_noel-root">
            <article className="lettre_noel-card">

                <div className="lettre_noel-decoration">
                    ✦ ❄ ✦
                </div>

                <h2 className="lettre_noel-titre">
                    <S color="gold">
                        Joyeux Noël mon cœur d’amour !!
                    </S>{" "}
                    ❤️
                </h2>

                <RevealParagraph>
                    C’est notre premier Noël ensemble, et
                    certainement <S color="gold">très loin d’être
                    le dernier</S> ! Je suis tellement heureux
                    de pouvoir partager cette journée avec toi
                    et de fêter Noël à tes côtés !! J’espère de
                    tout cœur que tu aimeras mes cadeaux !
                    J’y ai mis tout mon amour et toute mon
                    attention pour essayer de te faire le plus
                    plaisir possible !!
                </RevealParagraph>

                <RevealParagraph delay={100}>
                    Mon premier cadeau, c’est la suite de ce
                    site : cette lettre, mais aussi un onglet
                    que tu attends depuis bien assez longtemps…
                    <S color="red"> Mini-jeux !</S> Bon, pour
                    le moment, il n’y en a qu’un seul, mais
                    c’est toujours mieux que rien !!
                </RevealParagraph>

                <RevealParagraph delay={100}>
                    Cela fait maintenant <S color="gold">
                    8 mois</S> que nous sommes ensemble !! 8
                    mois de bonheur à tes côtés, et j’espère
                    que ce n’est que le début d'une très,
                    très longue histoire. <S color="red">
                    Tu es tout pour moi mon cœur.</S> Tu es
                    la raison de mon bonheur, de ma bonne
                    humeur, mais aussi parfois de ma mauvaise
                    humeur (il faut bien être honnête !!).
                    Tu es mon petit soleil au quotidien, tu
                    m'apportes tellement et tu m'aides
                    énormément chaque jour. Tu n'imagines
                    même pas à quel point tu comptes pour moi !!
                </RevealParagraph>

                <RevealParagraph delay={100}>
                    Je t’aime <S color="red">un peu plus à
                    chaque seconde</S> qui passe, et les
                    minutes passées loin de toi me semblent
                    toujours beaucoup trop longues !!
                    J’espère tellement qu’on arrivera à
                    concrétiser notre envie de vivre ensemble
                    d’ici l’année prochaine. J’ai tellement
                    hâte de pouvoir partager encore plus de
                    moments avec toi, de me réveiller à tes
                    côtés et de profiter de tous ces petits
                    instants du quotidien qui, avec toi,
                    deviennent les plus beaux.
                </RevealParagraph>

                <RevealParagraph delay={100}>
                    Je n’arrive plus à me passer de tes
                    sourires, de tes rires, de tes petites
                    habitudes, et même de tes soupirs quand
                    tu en as marre de moi !! Je pense
                    sincèrement être devenu complètement{" "}
                    <S color="gold">« loveyouholic »</S> !!
                </RevealParagraph>

                <RevealParagraph delay={100}>
                    Tu es une fille extraordinaire mon
                    p’tit cœur, et j’espère que tu ne
                    douteras jamais de la place que tu as
                    dans ma vie. Je suis tellement heureux
                    de t’avoir rencontrée et de pouvoir
                    construire cette belle histoire avec toi.
                    Je sais qu’ensemble, on ira très loin,
                    et j’ai hâte de découvrir tout ce que
                    l’avenir nous réserve !!
                </RevealParagraph>

                <RevealParagraph delay={150}>
                    Encore une fois,{" "}
                    <S color="gold">
                        joyeux Noël mon bébé d’amour !!
                    </S>{" "}
                    Profite bien de tes cadeaux, ils ont
                    été préparés avec énormément d’amour,
                    rien que pour toi !!
                </RevealParagraph>

                <RevealParagraph delay={200}>
                    <span className="lettre_noel-je-taime">
                        <S color="gold">
                            Je t’aime plus que tout mon cœur !!
                        </S>{" "}
                        ❤️
                    </span>
                </RevealParagraph>

                <div className="lettre_noel-decoration-bottom">
                    ❄️ ✨ 🎄 ✨ ❄️
                </div>

            </article>
        </div>
    );
}
