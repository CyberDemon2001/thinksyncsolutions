import { Github, Linkedin, Twitter, Instagram, Facebook } from "lucide-react";
import { footerData } from "../data/footerData";

const icons = { Github, Linkedin, Twitter, Instagram, Facebook };

const Footer = () => {
  return (
    <footer className="py-12 border-t border-blue-600 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company */}
          <div>
            <div className="text-2xl font-bold text-blue-600 mb-4">
              {footerData.companyName}
            </div>
            <p className="text-gray-600 text-sm">{footerData.tagline}</p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-blue-600 font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {footerData.links.services.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.href}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-blue-600 font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {footerData.links.company.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.href}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-blue-600 font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              {footerData.social.map((s, i) => {
                const Icon = icons[s.icon];
                return (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-200 text-center text-gray-600 text-sm">
          <p>
            &copy; {new Date().getFullYear()} Team ThinkSync Solutions. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
