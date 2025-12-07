export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 mt-10">
      <div className="container mx-auto py-6 px-6 text-center text-gray-600">
        <p>© {new Date().getFullYear()} كنز — جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}
