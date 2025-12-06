export default function Home({ user, onLogout }) {
  const handleLogout = () => {
    localStorage.removeItem("user");
    onLogout(null);
  };

  return (
    <div>
      <h2>Welcome {user?.username}</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}