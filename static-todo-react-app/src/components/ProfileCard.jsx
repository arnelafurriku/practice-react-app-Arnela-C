export default function ProfileCard({ name, age, bio }) {
  return (
    <article className="profile-card">
      <h3 className="profile-name">{name}</h3>
      <p className="profile-age">Age: {age}</p>
      <p className="profile-bio">{bio}</p>
    </article>
  );
}
