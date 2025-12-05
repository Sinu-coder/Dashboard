# React Login & Register System

This is a simple **React-based login and registration system** using `localStorage` to store user information. It demonstrates a basic authentication flow without a backend, suitable for **portfolio projects** or small demos.

---

## **Features**

- **User Registration**
  - Users can register with email and password.
  - Registration data is saved in browser `localStorage`.
  - Shows success or error messages if email/password is missing.

- **User Login**
  - Users can login with their registered email and password.
  - Displays appropriate messages for success or invalid credentials.
  - Redirects to Home page upon successful login.

- **Home Page**
  - Displays the logged-in user's email.
  - Logout button to end the session.

- **Session Handling**
  - Home page is protected: users cannot access `/home` without logging in.
  - Logout removes the current session from `localStorage`.

- **UI/UX**
  - Clean and centered form layout.
  - Input validation messages.
  - Modern card-style interface.

---

## **Folder Structure**











const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMsg("Please enter email and password");
      return;
    }

    const user = { email, password };
    localStorage.setItem("user", JSON.stringify(user));

    setMsg("Registration Successful!");

    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

    {msg && <div className={`msg ${msg.includes("Successful") ? "success" : "error"}`}>{msg}</div>}



email → stores the email input from the user.

password → stores the password input from the user.

msg → stores a message string (like success or error messages) to display to the user.

useState("") → initializes all of them as empty strings.

setEmail, setPassword, setMsg → functions to update these states.

2️⃣ useNavigate Hook
const navigate = useNavigate();


This comes from React Router.

navigate("/login") lets you programmatically redirect the user to the /login route.

3️⃣ handleRegister Function
const handleRegister = (e) => {
  e.preventDefault();


e.preventDefault() stops the default form submission behavior (page reload).

Prevents the browser from refreshing when you click the Register button.

4️⃣ Validation
if (!email || !password) {
  setMsg("Please enter email and password");
  return;
}


Checks if either email or password is empty.

If yes → sets an error message using setMsg.

return → stops the function from running further.

5️⃣ Save to LocalStorage
const user = { email, password };
localStorage.setItem("user", JSON.stringify(user));


Creates an object user with the entered email and password.

Saves it to LocalStorage under the key "user".

JSON.stringify(user) → converts the object to a string because LocalStorage only stores strings.

Example:

{ email: "test@gmail.com", password: "123456" } 
// becomes '{"email":"test@gmail.com","password":"123456"}' in localStorage

6️⃣ Set Success Message
setMsg("Registration Successful!");


Updates the msg state.

Triggers a re-render so the message can show on the screen.

7️⃣ Redirect to Login Page
setTimeout(() => {
  navigate("/login");
}, 1000);


Waits 1 second (1000 ms) before redirecting.

This allows the user to see the success message before being taken to the login page.

{msg && ...}

This is conditional rendering in React.

msg is a string stored in state (useState).

msg && <div>...</div> means:

If msg is not empty, render the <div>.

If msg is empty (""), render nothing.

Example:

msg = "Registration Successful!"
// renders: <div>Registration Successful!</div>

msg = ""
// renders nothing

Step 2 — Dynamic class name
<div className={`msg ${msg.includes("Successful") ? "success" : "error"}`}>


className sets the CSS classes for styling.

\${...}`` → template literal in JavaScript (allows embedding expressions).

"msg" → always adds the msg class (common style for messages).

${msg.includes("Successful") ? "success" : "error"} → adds either success or error class based on the message.

How it works:

msg.includes("Successful") → checks if the string "Successful" is inside msg.

If yes → add "success" class (green color in your CSS).

If no → add "error" class (red color in your CSS).

Example:

msg = "Registration Successful!"
// className = "msg success"

msg = "Please enter email and password"
// className = "msg error"

Step 3 — Message content
{msg}


Whatever the msg state contains will be displayed inside the <div>.

Example:

<div class="msg success">Registration Successful!</div>

✅ Step 4 — Full Flow

User clicks Register.

setMsg("Registration Successful!") runs.

React re-renders.

{msg && ...} sees msg is not empty → <div> is rendered.

msg.includes("Successful") → true → class "success" applied.

msg text appears inside the div.

Result: Green box showing “Registration Successful!”






const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      setMsg("No user registered yet!");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      setMsg("Login Successful");

      setTimeout(() => {
        navigate("/home");
      }, 1000);

    } else {
      setMsg("Invalid email or password");
    }
  };


✅ 1. Declaring States
State	Purpose
email	Stores the email the user types in the login input
setEmail	Function to update email
password	Stores the password the user types
setPassword	Function to update password
msg	Stores a message to show the user (success or error)
setMsg	Function to update msg
const navigate = useNavigate();

✅ 2. useNavigate Hook

navigate is a function from React Router.

Used to redirect the user to another page after login.

const handleLogin = (e) => {
  e.preventDefault();

✅ 3. handleLogin Function

Runs when the user clicks the Login button.

e.preventDefault() prevents the page from reloading when submitting the form.

const storedUser = JSON.parse(localStorage.getItem("user"));

✅ 4. Retrieve user from LocalStorage

localStorage.getItem("user") reads the string saved from Register.

JSON.parse() converts it back to a JavaScript object:

storedUser = { email: "rabi123@gmail.com", password: "123456" }


If nothing is stored, storedUser becomes null.

if (!storedUser) {
  setMsg("No user registered yet!");
  return;
}

✅ 5. Check if user exists

If storedUser is null (no one registered yet), show the message:

No user registered yet!


return stops the function so nothing else runs.

if (email === storedUser.email && password === storedUser.password) {
  setMsg("Login Successful");

  setTimeout(() => {
    navigate("/home");
  }, 1000);

✅ 6. Check if email & password match

Compares what the user typed (email and password) with the stored user in LocalStorage.

If they match:

Show the success message: "Login Successful"

Wait 1 second using setTimeout()

Redirect to Home page using navigate("/home")

} else {
  setMsg("Invalid email or password");
}

✅ 7. Wrong credentials

If email/password don’t match, show:

Invalid email or password















