import React, { useState, useEffect } from "react";
import { Bell, ShoppingCart, Search, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom"; // ✅ Importer useNavigate

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const panierCount = 3;
    const notificationCount = 2;
    const navigate = useNavigate(); // ✅ initialiser navigate

    const toggleMenu = () => setIsOpen(!isOpen);

    // Fermer automatiquement le menu si on repasse en écran large
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsOpen(false);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <header className="w-full bg-white shadow-md">
            <div className="flex justify-between items-center p-5 max-w-[1600px] mx-auto rounded-t-lg">
                {/* Logo */}
                <div className="flex items-center gap-4">
                    <a href="/" className="flex items-center gap-3">
                        <img
                            src="/BTP_LOGO.png"
                            alt="logo"
                            className="w-15 h-15 rounded-full object-contain bg-white p-1"
                        />
                        <span className="text-2xl font-bold text-black">
                            BTP MarketPlace
                        </span>
                    </a>
                </div>

                {/* Barre de recherche */}
                <div className="hidden md:block flex-1 mx-12 relative max-w-lg">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Rechercher un produit..."
                        className="w-full border border-gray-300 rounded-lg pl-12 pr-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                </div>

                {/* Mobile menu button */}
                <div className="md:hidden">
                    <button onClick={toggleMenu} className="text-black focus:outline-none">
                        {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                    </button>
                </div>

                {/* Desktop navigation */}
                <div className="hidden md:flex items-center gap-8">
                    <a href="#" className="relative flex items-center text-black mr-4">
                        <Bell className="w-8 h-8" />
                        {notificationCount > 0 && (
                            <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                                {notificationCount}
                            </span>
                        )}
                    </a>
                    <a href="#" className="relative flex items-center text-black ml-4 mr-4">
                        <ShoppingCart className="w-8 h-8" />
                        {panierCount > 0 && (
                            <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                                {panierCount}
                            </span>
                        )}
                    </a>
                    {/* ✅ Redirection avec useNavigate */}
                    <button
                        onClick={() => navigate("/login")}
                        className="bg-orange-500 text-black px-6 py-3 rounded-lg hover:bg-orange-600 transition duration-300"
                    >
                        Se Connecter
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="absolute top-20 right-5 bg-white border border-gray-300 rounded-lg shadow-lg p-4 w-48 z-50 flex flex-col gap-4">
                    <a href="#" className="flex items-center justify-between text-black">
                        <div className="flex items-center gap-2">
                            <Bell className="w-6 h-6" />
                            Notifications
                        </div>
                        {notificationCount > 0 && (
                            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                {notificationCount}
                            </span>
                        )}
                    </a>
                    <a href="#" className="flex items-center justify-between text-black">
                        <div className="flex items-center gap-2">
                            <ShoppingCart className="w-6 h-6" />
                            Panier
                        </div>
                        {panierCount > 0 && (
                            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                {panierCount}
                            </span>
                        )}
                    </a>
                    {/* ✅ Mobile version du bouton */}
                    <button
                        onClick={() => navigate("/login")}
                        className="w-full bg-orange-500 text-black px-4 py-2 rounded-lg hover:bg-orange-600 transition duration-300"
                    >
                        Se Connecter
                    </button>
                </div>
            )}
        </header>
    );
};

export default Navbar;
