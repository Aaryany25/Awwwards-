import { useState } from 'react';
 function myForm() {
  const [name, setName] = useState("");    // state for Name
  const [email, setEmail] = useState("");  // state for Email
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Name:", name);
    console.log("Email:", email);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Name"
      />
      <br />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter Email"
      />
      <br />
      <button type="submit">Submit</button>
      <p>Current value: {name}</p>
      <p>Current value:{email}</p>
    </form>
  );
}
export default  myForm;
