function Footer() {

    const data = new Date().getFullYear();

    return (
        <>
            <div className="flex justify-center bg-indigo-900 text-white">
                <div className="container flex flex-col items-center py-4">

                    <p className="text-xl font-bold">
                        Farmácia Generation | Copyright © {data}
                    </p>

                    <p className="text-lg">
                        Desenvolvido com React
                    </p>

                    <div className="flex gap-4 text-3xl mt-2">

                        <a
                            href="https://www.linkedin.com/in/milenafernandessilva/"
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-indigo-300"
                        >
                            In
                        </a>

                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-indigo-300"
                        >
                            Ig
                        </a>

                        <a
                            href="https://www.facebook.com/"
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-indigo-300"
                        >
                            Fb
                        </a>

                    </div>

                </div>
            </div>
        </>
    );
}

export default Footer;