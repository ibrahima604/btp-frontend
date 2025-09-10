import { Facebook, Twitter, Linkedin, Phone, Mail, MapPin, Hammer } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#111827] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Logo + Description */}
        <div>
          <div className="flex items-center gap-2">
            <Hammer className="text-orange-500" size={24} />
            <h2 className="text-white font-bold text-lg">BTP Marketplace</h2>
          </div>
          <p className="mt-3 text-sm">
            La première marketplace de matériaux de construction au Burkina Faso
          </p>

          {/* Réseaux sociaux */}
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-orange-500 transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="hover:text-orange-500 transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="hover:text-orange-500 transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Liens rapides */}
        <div>
          <h3 className="text-white font-semibold mb-3">Liens rapides</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-orange-500">À propos</a></li>
            <li><a href="#" className="hover:text-orange-500">Contact</a></li>
            <li><a href="#" className="hover:text-orange-500">Aide</a></li>
            <li><a href="#" className="hover:text-orange-500">Conditions</a></li>
          </ul>
        </div>

        {/* Catégories */}
        <div>
          <h3 className="text-white font-semibold mb-3">Catégories</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-orange-500">Ciment</a></li>
            <li><a href="#" className="hover:text-orange-500">Fer à béton</a></li>
            <li><a href="#" className="hover:text-orange-500">Briques</a></li>
            <li><a href="#" className="hover:text-orange-500">Carrelage</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-3">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-orange-500" /> +226 70 00 00 00
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-orange-500" /> info@btpmarketplace.bf
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-orange-500" /> Ouagadougou, Burkina Faso
            </li>
          </ul>
        </div>
      </div>

      {/* Ligne de séparation + Copyright */}
      <div className="border-t border-gray-700 mt-6">
        <p className="text-center text-xs text-gray-500 py-4">
          © {new Date().getFullYear()} BTP Marketplace - Tous droits réservés
        </p>
      </div>
    </footer>
  );
}
