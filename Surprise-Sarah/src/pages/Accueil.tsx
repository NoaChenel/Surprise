import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@components/Header";
import Lettre from "@components/Lettre/laLettre";
import Lettre6m from "@components/Lettre/Lettre6m";
import LettreNoel from "@components/Lettre/Lettre_noel";
import Tabs from "@components/tab";
import { Jour, Mois, Annee } from "@context/date.tsx";
import BackgroundNoel from "@components/background_noel";
import Background from "@components/background";

const Accueil = function () {
    const navigate = useNavigate();

    useEffect(() => {
        const target = new Date(Annee, Mois - 1, Jour, 0, 0, 0);
        const now = new Date();

        if (now < target) {
            navigate("/");
        }
    }, [navigate]);

    return <>
        <Header />
        <Tabs items={[{ label: "Anniversaire", content: <Lettre />, Background: <Background /> },
        { label: "6 mois", content: <Lettre6m />, Background: <Background /> },
        { label: "Noel", content: <LettreNoel />, Background: <BackgroundNoel /> }]}
            defaultIndex={2} />
    </>
}

export default Accueil