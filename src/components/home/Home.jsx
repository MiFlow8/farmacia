import { Link } from "react-router-dom";

function Home() {
    return (
        <>
            <div className="bg-indigo-900 flex justify-center min-h-[80vh] items-center text-white">
                <div className="container grid grid-cols-2 px-8 items-center">

                    {/* Coluna da Esquerda */}
                    <div className="flex flex-col gap-4 items-center md:items-start justify-center text-center md:text-left py-4">

                        <h2 className="text-5xl font-bold">
                            Seja Bem-vindo!
                        </h2>

                        <p className="text-xl">
                            Encontre aqui os melhores medicamentos e produtos de cuidados pessoais.
                        </p>

                        {/* Botão que leva para a página de Produtos */}
                        <div className="flex gap-4 mt-2">
                            <Link
                                to="/produtos"
                                className="rounded bg-white text-indigo-900 font-semibold py-2 px-4 hover:bg-indigo-100 transition duration-300"
                            >
                                Ver Produtos
                            </Link>
                        </div>

                    </div>

                    {/* Coluna da Direita */}
                    <div className="flex justify-center">
                        <img
                            src="https://ik.imagekit.io/vitorlobo/Home%20Farmacia.png?updatedAt=1719941916353"
                            alt="Imagem da Página Home"
                            className="w-2/3"
                        />
                    </div>

                </div>
            </div>
        </>
    );
}

export default Home;