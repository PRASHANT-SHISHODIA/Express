 export default function login() {
  return (
    `<form action="/submit" method="post">
              <label for="username">Username:</label>
              <input type="text" id="username" name="username"><br><br>
              <label for="password">Password:</label>
              <input type="password" id="password" name="password"><br><br>
              <input type="submit" value="Login">
            </form>
            <a href="/">Go back to Home</a>
            `
            
  );
}