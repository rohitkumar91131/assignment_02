import { useState } from "react";
import { Menu, X, Home, LogIn } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between md:justify-around">
        <div className="flex items-center gap-2">
          <img
            src="https://internshala-uploads.internshala.com/logo%2F602b5a489f1f51613453896.png.webp"
            alt="Pinak Idea Lab Logo"
            className="h-8 w-8 object-contain"
          />
          <span className="hidden md:inline-block font-semibold text-sm md:text-base">
            Pinak Idea lab Private Limited
          </span>
        </div>

        <ul className="hidden md:flex items-center gap-6">
          <li>
            <a href="#home" className="flex items-center gap-1 text-sm hover:underline">
              <Home className="h-4 w-4" />
              <span>Home</span>
            </a>
          </li>
          <li>
            <a href="#signin" className="flex items-center gap-1 text-sm hover:underline">
              <LogIn className="h-4 w-4" />
              <span>Signin</span>
            </a>
          </li>
        </ul>

        <button
          className="md:hidden inline-flex items-center justify-center p-2 rounded border"
          onClick={() => setOpen((p) => !p)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t">
          <ul className="flex flex-col px-4 py-2 gap-2">
            <li>
              <a
                href="#home"
                className="flex items-center gap-2 py-2 text-sm"
                onClick={() => setOpen(false)}
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </a>
            </li>
            <li>
              <a
                href="#signin"
                className="flex items-center gap-2 py-2 text-sm"
                onClick={() => setOpen(false)}
              >
                <LogIn className="h-4 w-4" />
                <span>Signin</span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
