import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Hero = () => {
  const [isOpen, setIsOpen] = useState(false); // Menu mobile
  const [showCategories, setShowCategories] = useState(false); // Catégories desktop

  return (
    <div>
      {/* Navigation */}
      <nav className="bg-blue-900 text-white font-semibold">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between p-2">
          {/* Partie gauche : Catégories + liste */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setShowCategories(!showCategories)}
              className="hover:text-orange-500 cursor-pointer flex items-center gap-2"
            >
              <Menu className="w-5 h-5" /> Catégories
            </button>

            {/* Liste catégories visible seulement si showCategories est true */}
            {showCategories && (
              <ul className="hidden md:flex gap-6">
                <li className="hover:text-orange-500 cursor-pointer">Ciment</li>
                <li className="hover:text-orange-500 cursor-pointer">Fer à béton</li>
                <li className="hover:text-orange-500 cursor-pointer">Briques</li>
                <li className="hover:text-orange-500 cursor-pointer">Carrelage</li>
                <li className="hover:text-orange-500 cursor-pointer">Peinture</li>
                <li className="hover:text-orange-500 cursor-pointer">Outils</li>
              </ul>
            )}
          </div>

          {/* Bouton burger mobile */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Menu mobile */}
        {isOpen && (
          <div className="md:hidden bg-blue-800">
            <ul className="flex flex-col gap-4 p-4">
              <li className="hover:text-orange-500 cursor-pointer flex items-center gap-2">
                <Menu className="w-5 h-5" /> Catégories
              </li>
              <li className="hover:text-orange-500 cursor-pointer">Ciment</li>
              <li className="hover:text-orange-500 cursor-pointer">Fer à béton</li>
              <li className="hover:text-orange-500 cursor-pointer">Briques</li>
              <li className="hover:text-orange-500 cursor-pointer">Carrelage</li>
              <li className="hover:text-orange-500 cursor-pointer">Peinture</li>
              <li className="hover:text-orange-500 cursor-pointer">Outils</li>
            </ul>
          </div>
        )}
      </nav>

      {/* Section Hero */}
      <div className="bg-gradient-to-r from-blue-900 via-purple-800 to-orange-500 text-white">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 p-10 items-center">
          {/* Texte */}
          <div className="space-y-6">
            <h1 className="text-3xl md:text-5xl font-bold leading-snug">
              Votre Marketplace BTP au Burkina Faso
            </h1>
            <p className="text-base md:text-lg">
              Trouvez tous vos matériaux de construction en un seul endroit.
              Qualité garantie, livraison rapide.
            </p>
            <div className="flex gap-4">
              <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg text-black font-semibold">
                Commencer à acheter
              </button>
              <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
                Devenir vendeur
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="flex justify-center">
            <img
              src="/ciment.png"
              alt="Matériaux BTP"
              className="rounded-lg shadow-lg max-h-[300px] md:max-h-[400px] object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
