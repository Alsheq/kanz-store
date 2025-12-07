export default function ProductPage({ params }) {
  return (
    <div className="p-6">
      <h1>منتج رقم {params.id}</h1>
    </div>
  );
}
