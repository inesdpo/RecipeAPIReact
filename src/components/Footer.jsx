function Footer (){
    return (
        <footer className="bg-dark text-light mt-5">
            <div className="container my-4">
                <div className="row g-4  align-items-center my-3">
                    <div className="col-12 col-md-3">
                        <p>Inês Oliveira</p>
                        <p>Tecnologias e Desenvolvimento Web</p>   
                    </div>
                    <div className="col-12 col-md-4">
                        <p>Mestrado de Comunicação e Tecnologias Web</p>
                        <p>Universidade de Aveiro</p>   
                    </div>
                    <div className="col-12 col-md-3 ms-md-auto text-md-end">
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