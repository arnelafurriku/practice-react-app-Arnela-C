import ProfileCard from "./ProfileCard";

export default function ProfileContainer() {
  const profiles = [
    { id: 1, name: "Alex",   age: 25, bio: "A software engineer who loves hiking." },
    { id: 2, name: "Taylor", age: 30, bio: "A designer passionate about photography." },
    { id: 3, name: "Jordan", age: 28, bio: "Full-stack dev who brews specialty coffee." },
  ];

  return (
    <section className="profiles-wrap">
      <h2 className="profiles-title">User Profiles</h2>
      <div className="profiles-grid">
        {profiles.map((p) => (
          <ProfileCard key={p.id} name={p.name} age={p.age} bio={p.bio} />
        ))}
      </div>
    </section>
  );
}
