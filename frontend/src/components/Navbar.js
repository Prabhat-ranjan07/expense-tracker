function Navbar() {
  const logout = () => {
    localStorage.removeItem("userInfo");
    window.location.href = "/";
  };

  return (
    <div className="bg-primary text-white p-4 flex justify-between">
      <h1 className="font-bold">Expense Tracker</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Navbar;
