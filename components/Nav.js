import Link from "next/link";

export default function Nav() {
  return (
    <nav className="flex gap-6 text-lg font-medium">
      <Link href="/">الرئيسية</Link>
      <Link href="/products">المنتجات</Link>
      <Link href="/cart">السلة</Link>
      <Link href="/checkout">الدفع</Link>
    </nav>
  );
}
