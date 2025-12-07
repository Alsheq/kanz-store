import Link from "next/link";
import Nav from "./Nav";

export default function Header() {
  return (
    <header className="w-full border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        
        {/* الشعار */}
        <Link href="/" className="text-3xl font-bold text-yellow-600">
          كنز
        </Link>

        {/* القائمة */}
        <Nav />

      </div>
    </header>
  );
}
