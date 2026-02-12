import { Link } from 'react-router-dom'
function ProductCard({ item }) {

    return (
        <>
            <div className="card">
                <div className="card-body">
                    <div className="content_info_product">
                    
                        <div className="card_header">
                            {item.name}
                        </div>
                        <div className='d-flex align-items-center justify-content-between'>
                            <span className="price_title">price</span>
                            <span className='price d-flex align-items-center' >
                                {item.price} $
                            </span>
                        </div>
                        <div className="pop_box d-flex align-items-center justify-content-between">
                            <span className="">categroy:</span>
                            <span className="">{item.category}</span>
                        </div>
                        <div className="text-start mt-3">
                            <Link to={`/product-details/${(item.id).trim()}`} className="btn btn-info">view details</Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ProductCard;