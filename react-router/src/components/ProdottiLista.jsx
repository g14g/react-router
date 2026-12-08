import { useState, useEffect, useContext } from "react";
import "./ProdottiLista.css";
import CardProdottiLista from "./CardProdottiLista";

// Importo il Context_v1
// import Context_v1 from "../contexts/Context_v1";

// Importo il Context_v2
import { useContext_v2 } from "../contexts/Context_v2";

function ProdottiPageLista() {
    // Qui è importante impostare il tipo di useState in array [], perché i dati provenienti dalla fetch sono array di oggetti
    const [productItems, setProductItems] = useState([]);

    // Recupero il Context_v1
    // const { lowPrice, maxPrice } = useContext(Context_v1);

    // Recupero il Context_v2
    const { filterPrice, setFilterPrice } = useContext_v2();

    // Questo permette di recuperare l'array di oggetti dei prodotti dalla fetch appena caricata la pagina
    useEffect(getProdotti, []);

    function getProdotti() {
        const url = `https://fakestoreapi.com/products`;

        fetch(url)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Chiamata non ok");
                }
                return response.json();
            })
            .then((data) => {
                // console.log(data);
                // Appena ricevuti i dati dall'api con fetch aggiorno lo state dei prodotti
                // setProductItems(data);

                // Context_v1
                // console.log("lowPrice:", lowPrice);
                // if (lowPrice) {
                //     console.log("Filtro prodotti per lowPrice: <= 30");
                //     // const filteredProduct = data.filter((product) => {
                //     //     return product.price <= 30;
                //     // });
                //     const filteredProduct = filterProduct(data, 30);
                //     // console.log(filteredProduct);
                //     setProductItems(filteredProduct);
                // } else if (!lowPrice && maxPrice) {
                //     console.log(`Filtro prodotti per maxPrice: <=${maxPrice}`);
                //     const filteredProduct = filterProduct(data, maxPrice);
                //     setProductItems(filteredProduct);
                // } else {
                //     setProductItems(data);
                // }

                // Context_v2
                // console.log("filterPrice:", filterPrice);
                console.log("filterPrice non impostato:", filterPrice);
                setProductItems(data);
            })
            .catch((error) => {
                console.error("Qualcosa è andato storto");
                // navigate("/todo");
            });
    }

    //////////////////////////////
    // Metodi per filtrare l'array dei prodotti in base ai valori di lowPrice (30) e MaxPrice
    // METODO 1
    // function filterProduct(data, price) {
    //     return data
    //         .filter((product) => {
    //             return product.price <= price;
    //         })
    //         .sort((a, b) => Number(a.price) - Number(b.price));
    // }
    // const filteredProduct = filterProduct(productItems);
    // console.log(filteredProduct);
    // ----------
    // METODO 2
    // const filteredProduct = productItems.filter((product, 30) => {
    //     return product.price <= 30;
    // });
    // console.log(filteredProduct);
    //////////////////////////////

    //////////////////////////////
    function filterProduct(e) {
        console.log(e.target.value);
        setFilterPrice(e.target.value);
    }

    const filteredProduct = [...productItems]
        .filter((prodotto) => {
            if (filterPrice == "tutti") {
                return true;
            } else if (filterPrice == "min30") {
                return prodotto.price <= 30;
            } else if (filterPrice == "min100") {
                return prodotto.price <= 100;
            } else if (filterPrice == "min200") {
                return prodotto.price <= 200;
            } else if (filterPrice == "max200") {
                return prodotto.price >= 200;
            }
            return true;
        })
        .sort((a, b) => Number(a.price) - Number(b.price));
    //////////////////////////////

    const createProductCards = filteredProduct.map((product) => {
        return (
            // <Link key={product.id} to={`/prodotto/${product.id}`}>
            //     <div className="product-card">
            //         <div className="img-product">
            //             <img src={product.image} alt={product.title} />
            //         </div>
            //         <h3>{product.title}</h3>
            //         <p className="product-price">
            //             {product.price}
            //             <span>€</span>
            //         </p>
            //     </div>
            // </Link>
            <CardProdottiLista
                key={product.id}
                id={product.id}
                link={`/prodotto/${product.id}`}
                img={product.image}
                category={product.category}
                title={product.title}
                price={product.price}
            />
        );
    });

    return (
        <>
            <div className="filtra-prodotti">
                <span>Filtra i prodotti per Prezzo:</span>
                <select
                    name="filtro-prodotti"
                    value={filterPrice || ""}
                    onChange={filterProduct}>
                    <option
                        value=""
                        disabled>
                        Seleziona un Prezzo
                    </option>
                    <option value="tutti">Tutti</option>
                    <option value="min30">Minore di 30</option>
                    <option value="min100">Minore di 100</option>
                    <option value="min200">Minore di 200</option>
                    <option value="max200">Maggiore di 200</option>
                </select>
            </div>
            <div className="lista-prodotti">{createProductCards}</div>

            {/* {productItems.map((product) => {
                return (
                    <a key={product.id} href="#">
                        <div className="product-card">
                            <div className="img-product">
                                <img src={product.image} alt={product.title} />
                            </div>
                            <h3>{product.title}</h3>
                            <p className="product-price">
                                {product.price}
                                <span>€</span>
                            </p>
                        </div>
                    </a>
                );
            })} */}
        </>
    );
}

export default ProdottiPageLista;
