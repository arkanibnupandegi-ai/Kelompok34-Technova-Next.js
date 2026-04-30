const team: any = {
  1: { name: "Arkan", role: "Frontend Developer" },
  2: { name: "Fitri", role: "Backend Developer" },
  3: { name: "Bastian", role: "UI/UX Designer" },
  4: { name: "Dimas", role: "Project Manager" },
};

export default function TeamDetail({ params }: any) {
  const member = team[params.id];

  if (!member) return <h1>Not Found</h1>;

  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold">{member.name}</h1>
      <p>{member.role}</p>
    </div>
  );
}