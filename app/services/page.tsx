export default function Services() {
  const services = [
    { title: "Web Development", desc: "Website modern & cepat" },
    { title: "UI/UX Design", desc: "Desain menarik & user friendly" },
    { title: "Mobile App", desc: "Aplikasi Android & iOS" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center">Our Services</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow hover:shadow-lg">
            <h2 className="text-xl font-semibold">{s.title}</h2>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}