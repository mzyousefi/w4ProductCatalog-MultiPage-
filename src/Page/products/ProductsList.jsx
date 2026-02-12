import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { products } from "../../data/products.js";
import ProductCard from "../../components/ProductCard.jsx";
import SearchBox from "../../components/SearchBox.jsx";

export default function ProductsList() {
    const [searchParams, setSearchParams] = useSearchParams();
    const val = (searchParams.get('val') || '').toLowerCase();

    const filterProduct = products.filter((item) => {
        return (
            item.name.toLowerCase().includes(val) ||
            item.category.toLowerCase().includes(val)
        )
    })
    var list = '';
    if (filterProduct.length == 0 || !filterProduct) {
        list = <div className="col-12 no_result">
            <span>No results found</span>
        </div>
    } else {
        list = filterProduct.map((item) => {
            return <div key={item.id} className=" col-lg-4 col-sm-6 col-12 mb-3">
                <ProductCard item={item}></ProductCard>
            </div>
        })
    }
    return (
        <div className="container">
            <div className="row">
                <div className="header_sec mb-2">
                    <h1 className="text-start text-white">Products</h1>
                    <SearchBox value={val} searchFun={setSearchParams} />
                </div>
                {list}
            </div>
        </div>
    );
}