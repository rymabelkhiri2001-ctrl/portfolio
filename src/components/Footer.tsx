import { Container } from "lucide-react"
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"
const Footer = () => {
  return (
    <footer className="footer footer-horizontal footer-center p-10">
      <aside>
        <Container className="w-10 h-10" />

        <p className="font-bold">
          RYMA <span className="text-primary">DEV</span>
        </p>
        <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
      </aside>
      <nav>
        <div className="grid grid-flow-col gap-4">{/* tes SVG ici */}
                    <a href="https://github.com/rymabelkhiri2001-ctrl" target="_blank" rel="noopener noreferrer">
                          <FaGithub className="w-6 h-6 text-current" />
                    </a>
                    <a href="https://linkedin.com/in/ryma-belkhiri/" target="_blank" rel="noopener noreferrer">
                         <FaLinkedin className="w-6 h-6 text-current" />
                    </a>
                    <a href="mailto:rymabelkhiri2001@gmail.com" target="_blank" rel="noopener noreferrer">
                        <FaEnvelope className="w-6 h-6 text-current" />
                    </a>
        </div>
      </nav>
    </footer>
  );
};

export default Footer;
 