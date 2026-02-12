import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { findProduct } from '../../data/products.js'
import NotFound from '../NotFound';
// import favIcon from '../assets/icons/favorite.svg'
// import unfavIcon from '../assets/icons/unfavorite.svg'
export default function ProductDetails() {
    const { id } = useParams();
const navigate=useNavigate();
    const productItem = findProduct(id);
    if (!productItem) {
        return <NotFound />
    }
    const breadcrumb = <div className='breadcrumb_content'>
        <ul className='breadcrumb'>
            <li className='breadcrumb-item'>
                <Link to='/'>home</Link>
            </li>
            <li className='breadcrumb-item'>
                <Link to="/products">products</Link>
            </li>
            <li className='breadcrumb-item'>{productItem.name}</li>
        </ul>
    </div>;
    return (
        <div className='container'>
            {breadcrumb}
            <div className='product_content'>
                <div className='d-flex justify-content-between'>
                    <div className='content'>
                        <div className="title_pro">{productItem.name}</div>
                        <div className="category_pro">{productItem.category}</div>
                        <div className="description">{productItem.description}</div>
                        <div className="price_pro">
                            <div className="p_title">price</div>
                            <div className="p_value">{productItem.price} $</div>
                        </div>
                    </div>
                    <div className="contentImg">
                        <img src={productItem.image} className='img-fluid'/>
                    </div>
                </div>
                <div className='footer_pro'>
                    <span className='btn btn-warning' onClick={()=>navigate(-1)}>back</span>
                </div>
            </div>
        </div>
    );
}