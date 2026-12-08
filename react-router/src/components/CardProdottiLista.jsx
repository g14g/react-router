import React, { Fragment, useState, useEffect } from "react";
import "./CardProdottiLista.css";
import { Link } from "react-router";

function CardProdottiLista(props) {
    // console.log("props:", props);
    return (
        <>
            <Link
                key={props.id}
                to={`/prodotto/${props.id}`}>
                <div className="product-card">
                    <span
                        className="id"
                        title={props.id}>
                        ID<span>{props.id}</span>
                    </span>
                    <div className="product-img">
                        <img
                            src={props.img}
                            alt={props.title}
                        />
                    </div>
                    <span
                        className="product-category"
                        title={props.category}>
                        {props.category}
                    </span>
                    <h3
                        className="product-title"
                        title={props.title}>
                        {props.title}
                    </h3>
                    <p className="product-price">
                        {props.price}
                        <span>€</span>
                    </p>
                </div>
            </Link>
        </>
    );
}

export default CardProdottiLista;
