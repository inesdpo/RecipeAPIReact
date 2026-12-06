function Footer (){
    return (
        <footer className="bg-dark text-light mt-auto">
            <div className="container py-4">
                <div className="row g-4 align-items-center my-4">
                    <div className="col-3 col-md-4">
                        <ul className="list-unstyled mb-0">
                            <li className=""><p>Inês Oliveira</p></li>
                            <li className=""><p>Tecnologias e Desenvolvimento Web</p></li>
                        </ul>
                    </div>
                    <div className="col-3 col-md-4">
                        <ul className="list-unstyled mb-0">
                            <li className=""><p>Mestrado de Comunicação e Tecnologias Web</p></li>
                            <li className=""><p>Universidade de Aveiro</p></li>
                        </ul>
                    </div>
                    <div className="col-3 col-md-4">
                        <h6 className="text-uppercase small  mb-3">About</h6>
                        <p className=" small mb-0">
                            Recipes provided by{" "}
                            <a
                                href="https://www.themealdb.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link-light"
                            >
                                TheMealDB
                            </a>
                            .
                        </p>
                    </div>  
                </div>

                <hr className=" my-4" />

                <p className=" small text-center mb-0">
                    &copy; {new Date().getFullYear()} All rights reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer;