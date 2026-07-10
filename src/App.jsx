function App() {
  return (
    <>
      <form>
        <label htmlFor="username">Username</label>
        <input
          type="text"
          name="username"
          id="username"
          placeholder="e.g.adil07"
        />

        <br />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          id="email"
          placeholder="e.g. aadil.ansari.cmfeb26@gmail.com"
        />
        <br />
        <label htmlFor="Password">Password</label>
        <input type="text" name="un" id="un" placeholder="e.g.Aadil@1" />
        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default App;
