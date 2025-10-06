import React, { useState } from 'react';

function MyForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault(); 
    console.log('Submitted Name:', name);
    console.log('Submitted Email:', email);
   alert(`Name: ${name}, Email: ${email}`);

    setName(''); // Clear the form after submission
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <h1>Form Example </h1>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}

export default MyForm;