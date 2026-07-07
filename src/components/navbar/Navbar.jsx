import { Link } from "react-router-dom";

function Navbar() {
    return (
        <>
            <div className='w-full flex justify-center py-4 bg-indigo-900 text-white'>
                <div className="container flex justify-between text-lg mx-8">
                    {/* Link para a página inicial da farmácia */}
                    <Link to='/home' className="text-2xl font-bold">Farmácia</Link>

                    {/* Links de navegação que serão avaliados */}
                    <div className='flex gap-4'>
                        <Link to='/home' className='hover:underline'>Home</Link>
                        <Link to='/produtos' className='hover:underline'>Produtos</Link>
                        <Link to='/categorias' className='hover:underline'>Categorias</Link>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Navbar;