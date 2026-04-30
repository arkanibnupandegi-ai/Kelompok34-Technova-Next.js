import Link from "next/link";

const team = [
  { id: 1, name: "Arkan", role: "Frontend Developer" },
  { id: 2, name: "Budi", role: "Backend Developer" },
  { id: 3, name: "Siti", role: "UI/UX Designer" },
  { id: 4, name: "Dewi", role: "Project Manager" },
];

export default function Team() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center">Our Team</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {team.map((m) => (
          <div key={m.id} className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold">{m.name}</h2>
            <p>{m.role}</p>
            <Link href={`/team/${m.id}`} className="text-blue-600">
              View Detail →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}