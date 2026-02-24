import { useState } from "react";
import Button from "../../common/Button";

function User() {
  // ========================================== Name State Management ==================================================
  //   const [name, setName] = useState("Jass");
  //   const [age, setAge] = useState(30);
  //   return (
  //     <div>
  //       <h2>User: {name}</h2>
  //       <h3>Age: {age}</h3>
  //       <Button onClick={() => setName("Jaspreet")}>Change Name</Button>
  //       <Button onClick={() => setAge(age + 1)}>Increase Age</Button>
  //     </div>
  //   );
  // ========================================== Object State Management ==================================================
  //   const [user, setUser] = useState({
  //     name: "Jass",
  //     age: 30,
  //     city: "Chandigarh",
  //   });
  //   return (
  //     <div className="container p-6">
  //       <h2>User: {user.name}</h2>
  //       <h2>Age: {user.age}</h2>
  //       <h2>City: {user.city}</h2>
  //       <Button onClick={() => setUser({ ...user, name: "Jaspreet" })}>
  //         Change Name
  //       </Button>
  //       <Button onClick={() => setUser({ ...user, city: "Delhi" })}>
  //         Change City
  //       </Button>
  //       <Button onClick={() => setUser({ ...user, age: user.age + 1 })}>
  //         Increase Age
  //       </Button>
  //     </div>
  //   );
  // =================================== Form Input State Management =============================================
  //   const [name, setName] = useState("");
  //   return (
  //     <div className="container p-6">
  //       <input
  //         type="text"
  //         value={name}
  //         onChange={(e) => setName(e.target.value)}
  //       />
  //       <h2>Name: {name || "Guest"}</h2>
  //     </div>
  //   );
  // =================================== Full Form State Management =============================================
  //   const [name, setName] = useState("");
  //   const [email, setEmail] = useState("");
  //   const handleFormSubmit = (e) => {
  //     e.preventDefault();
  //     console.log("Form Submitted:", { name, email });
  //   };
  //   return (
  //     <>
  //       <div className="container p-6">
  //         <form onSubmit={handleFormSubmit}>
  //           <label>
  //             Name:
  //             <input
  //               className="input"
  //               type="text"
  //               placeholder="Name"
  //               value={name}
  //               onChange={(e) => setName(e.target.value)}
  //             />
  //           </label>
  //           <br />
  //           <label>
  //             Email:
  //             <input
  //               className="input mt-4"
  //               type="email"
  //               placeholder="Email"
  //               value={email}
  //               onChange={(e) => setEmail(e.target.value)}
  //             />
  //           </label>
  //           <br />
  //           <Button type="submit">Submit</Button>
  //         </form>
  //       </div>
  //     </>
  //   );
  // =================================== Multiple inputs Form State Management ====================================

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <>
      <div className="container p-6">
        <form onSubmit={handleFormSubmit}>
          <label>
            Name:
            <input
              className="input"
              name="name"
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
            />
          </label>
          <br />
          <label>
            Email:
            <input
              className="input mt-4"
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
          </label>
          <label>
            Age:
            <input
              className="input mt-4"
              name="age"
              type="number"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
            />
          </label>
          <br />
          <Button type="submit">Submit</Button>
        </form>
      </div>
    </>
  );
}

export default User;
