import { Navbar } from "../component/Navbar";
import Product from "../component/Product";
import Cart from "../component/Cart";
import { Mail, MapPinned, PhoneCall } from "lucide-react";

import {  FaFacebookF, FaGithub, FaInstagram, FaTwitter } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { useLocation } from "react-router";

export default function Home() {

  const location = useLocation();
  const [category, setCategory] = useState(
    () => location.state?.scrollToCategory ?? null
  );
  
  useEffect(() => {
    if (!category) return;
    document.getElementById("category")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [category]);
  

  
  return (
    <div className="container">
      <Navbar search={true} handleCategories={setCategory} useCategory={category}textSize="Small" />
      <div className="banner-main"></div>
      <Product hadleCategory={category} UseCategory={setCategory}/>

      <Cart />

      <div className="footer">
        <div className="footer-1">
          <div className="footer-icon">
            <MapPinned size={25} />
            <PhoneCall size={25} />
            <Mail size={25} />
          </div>
          <div className="footer-text">
            <span>
              Jln.Kademangan no.1 <br /> Kota Probolinggo, Jawa Timur
            </span>

            <span>+62 823-2935-3854</span>

            <span>e-comercer@gmail.com</span>
          </div>
        </div>

        <div className="footer-2">
          <h3>About The Company</h3>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis
            sit quas illum quisquam modi, suscipit fugiat reprehenderit sequi
            pariatur iste totam at qui quis neque, debitis doloremque eveniet
            dicta reiciendis!
          </p>

          <div className="icon-footer">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="social-media"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="social-media"
            >
              <FaTwitter />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="social-media"
            >
              <FaInstagram />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="social-media"
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
