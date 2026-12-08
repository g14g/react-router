import "./ProdottiPage.css";
import Header from "../components/Header";
import ProdottiLista from "../components/ProdottiLista";

function ProdottiPage(props) {
    return (
        <>
            {/* <div className="page-flex">
                <div className="container">
                    <Header title={props.title} />
                    <main>
                        <ProdottiLista />
                    </main>
                </div>
            </div> */}
            <ProdottiLista />
        </>
    );
}

export default ProdottiPage;
