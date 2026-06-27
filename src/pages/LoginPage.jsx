export default function LoginPage() {
  return (
    <main>
      <h1>Staff login</h1>
      <form>
        <label>Email<input type="email" /></label>
        <label>Password<input type="password" /></label>
        <button type="submit">Sign in</button>
      </form>
    </main>
  );
}
