import {useNavigate} from 'react-router-dom'
function NotFound() {
    const navigate=useNavigate()
    return (<>
        <section className="error-page">
            <div className="container">
                <div className="eyes">
                    <div className="eye">
                        <div className="eye__pupil eye__pupil--left"></div>
                    </div>
                    <div className="eye">
                        <div className="eye__pupil eye__pupil--right"></div>
                    </div>
                </div>

                <div className="error-page__heading">
                    <h1 className="error-page__heading-title">Product Not Found</h1>
                    <p className="error-page__heading-desciption">404 error</p>
                </div>

                <span className="error-page__button" onClick={()=>navigate(-1)} aria-label="back to home" title="back to home">back to products</span>
            </div>
        </section>
    </>);
}

export default NotFound;