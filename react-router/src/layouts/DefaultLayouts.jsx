import { Outlet, useParams, useLocation } from "react-router";
import Header from "../components/Header";

function DefaultLayout(props) {
    const { id } = useParams();
    const location = useLocation();
    // console.log("location in DefaultLayout:", location);

    // Mappa dei titoli
    const routeTitle = {
        "/": "Homepage",
        "/about": "Chi siamo",
        "/prodotti": "Prodotti",
    };

    // Se l'url è nella mappa routeTitle, usa quel titolo, altrimenti usa il fallback per il prodotto singolo
    const title =
        routeTitle[location.pathname] ||
        (id ? (
            <>
                Prodotto con ID: <span className="prodotto-id">{id}</span>
            </>
        ) : (
            ""
        ));
    return (
        <>
            <div className="page-flex">
                <div className="container">
                    <Header title={title} />
                    <main>
                        <Outlet />
                    </main>
                </div>
            </div>
        </>
    );
}

export default DefaultLayout;
