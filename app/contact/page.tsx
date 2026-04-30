export default function Contact() {
  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>

      <form className="space-y-4">
        <input className="w-full p-2 border rounded" placeholder="Nama" />
        <input className="w-full p-2 border rounded" placeholder="Email" />
        <textarea className="w-full p-2 border rounded" placeholder="Pesan" />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Kirim
        </button>
      </form>
    </div>
  );
}