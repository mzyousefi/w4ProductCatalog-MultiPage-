import { Link } from 'react-router-dom'
import productsImg from '../assets/icons/products.png'
function Home() {
    return (
        <div className="content_info">
            <div className="desc_p">
                <p>
                    These products offer a mix of technology, fashion, sports, and home essentials for everyday needs.
                    They combine quality, functionality, and modern design at affordable prices.
                    From smart electronics to practical accessories, each item is selected for comfort and performance.
                    Whether for work, travel, fitness, or home use, these products deliver reliable value.
                </p>
                <Link to="/products" className="btn btn-info">view products</Link>
            </div>
            <div className='content_img'>
                <img className='img-fluid' src={productsImg} />
            </div>
        </div>
    );
}

export default Home;