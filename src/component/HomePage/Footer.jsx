import { Facebook, Instagram, Youtube, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-white py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">

        <h2 className="text-xl font-semibold">Pinak Idea Lab Private Limited</h2>

        <div className="flex gap-6">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400"
          >
            <Facebook className="h-6 w-6" />
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400"
          >
            <Instagram className="h-6 w-6" />
          </a>

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-500"
          >
            <Youtube className="h-6 w-6" />
          </a>

          <a
            href="mailto:rk34190100@gmail.com"
            className="hover:text-blue-300"
          >
            <Mail className="h-6 w-6" />
          </a>

          <a
            href="tel:9113190285"
            className="hover:text-green-400"
          >
            <Phone className="h-6 w-6" />
          </a>
        </div>

        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} Pinak Idea Lab Private Limited. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
