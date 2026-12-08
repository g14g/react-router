import React, { Fragment, useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import "./App.css";

// Layout
import DefaultLayout from "./layouts/DefaultLayouts";

// Pages
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProdottiPage from "./pages/ProdottiPage";
import ProdottoSingoloPage from "./pages/ProdottoSingoloPage";

// // Context_v1
// import Context_v1 from "./contexts/Context_v1";

// function App() {
//     return (
//         <>
//             <Context_v1.Provider value={{ lowPrice: false, maxPrice: 200 }}>
//                 <BrowserRouter>
//                     <Routes>
//                         <Route element={<DefaultLayout />}>
//                             <Route
//                                 index
//                                 element={<HomePage />}
//                             />
//                             <Route
//                                 path="/about"
//                                 element={<AboutPage />}
//                             />
//                             <Route
//                                 path="/prodotti"
//                                 element={<ProdottiPage />}
//                             />
//                             <Route
//                                 path="/prodotto/:id"
//                                 element={<ProdottoSingoloPage />}
//                             />
//                         </Route>

//                         {/* <Route path="/" element={<HomePage title="Homepage" />} />
//                         <Route path="/about" element={<AboutPage title="Chi siamo" />} />
//                         <Route path="/prodotti" element={<ProdottiPage title="Prodotti" />} />
//                         <Route path="/prodotto/:id" element={<ProdottoSingoloPage />} /> */}
//                     </Routes>
//                 </BrowserRouter>
//             </Context_v1.Provider>
//         </>
//     );
// }

// Context_v2
import { Context_v2_Provider } from "./contexts/Context_v2";

function App() {
    return (
        <>
            <Context_v2_Provider>
                <BrowserRouter>
                    <Routes>
                        <Route element={<DefaultLayout />}>
                            <Route
                                index
                                element={<HomePage />}
                            />
                            <Route
                                path="/about"
                                element={<AboutPage />}
                            />
                            <Route
                                path="/prodotti"
                                element={<ProdottiPage />}
                            />
                            <Route
                                path="/prodotto/:id"
                                element={<ProdottoSingoloPage />}
                            />
                        </Route>

                        {/* <Route path="/" element={<HomePage title="Homepage" />} />
                        <Route path="/about" element={<AboutPage title="Chi siamo" />} />
                        <Route path="/prodotti" element={<ProdottiPage title="Prodotti" />} />
                        <Route path="/prodotto/:id" element={<ProdottoSingoloPage />} /> */}
                    </Routes>
                </BrowserRouter>
            </Context_v2_Provider>
        </>
    );
}

export default App;
