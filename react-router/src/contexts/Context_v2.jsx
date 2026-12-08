import { createContext, useContext, useState } from "react";

const Context_v2 = createContext();

function Context_v2_Provider({ children }) {
    const [filterPrice, setFilterPrice] = useState("");

    const datiDaCondividere = {
        filterPrice,
        setFilterPrice,
    };

    return <Context_v2.Provider value={datiDaCondividere}>{children}</Context_v2.Provider>;
}

function useContext_v2() {
    return useContext(Context_v2);
}

export { Context_v2_Provider, useContext_v2 };
