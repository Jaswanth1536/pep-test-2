
//   

                              //  Problem 2

// import { useState } from "react";
// import "./App.css";

// function App() {
//   const [username, setUsername] = useState("");
//   const [user, setUser] = useState(null);
//   const [repos, setRepos] = useState([]);
//   const [error, setError] = useState("");

//   const searchUser = async () => {
//     if (!username) return;

//     try {
//       setError("");
//       setUser(null);
//       setRepos([]);

//       // Fetch user profile
//       const userRes = await fetch(
//         `https://api.github.com/users/${username}`
//       );

//       if (userRes.status === 404) {
//         throw new Error("User not found");
//       }

//       const userData = await userRes.json();
//       setUser(userData);

//       // Fetch repositories
//       const repoRes = await fetch(
//         `https://api.github.com/users/${username}/repos?sort=created&per_page=5`
//       );
//       const repoData = await repoRes.json();
//       setRepos(repoData);

//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return (
//     <div className="container">
//       <h1>GitHub Search</h1>

//       <div className="search-box">
//         <input
//           type="text"
//           placeholder="Enter GitHub username..."
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         />
//         <button onClick={searchUser}>Search</button>
//       </div>

//       {error && <p className="error">{error}</p>}

//       {user && (
//         <div className="card">
//           <img src={user.avatar_url} alt="avatar" />
//           <h3>{user.login}</h3>
//           <p>{user.bio || "No bio available"}</p>

//           <div className="stats">
//             <span>{user.followers} Followers</span>
//             <span>{user.following} Following</span>
//             <span>{user.public_repos} Repos</span>
//           </div>
//         </div>
//       )}

//       {repos.length > 0 && (
//         <div>
//           <h3>Latest Repositories</h3>
//           {repos.map((repo) => (
//             <div key={repo.id} className="repo">
//               {repo.name}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;

                        // PROBLEM 3


import { useState } from "react";
import "./App.css";

function App() {
  const products = [
    { id: 1, name: "Mobile", price: 15000 },
    { id: 2, name: "Fridge", price: 10000 },
    { id: 3, name: "AC", price: 30000 },
  ];

  const [cartItems, setCartItems] = useState([]);

  const toggleCart = (product) => {
    if (cartItems.includes(product.id)) {
      setCartItems(cartItems.filter((id) => id !== product.id));
    } else {
      setCartItems([...cartItems, product.id]);
    }
  };

  const totalPrice = products
    .filter((product) => cartItems.includes(product.id))
    .reduce((sum, product) => sum + product.price, 0);

  return (
    <div className="container1">
    <div className="container2">
      <h2>Product List</h2>

      <table>
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>
                <button
                  className={
                    cartItems.includes(product.id)
                      ? "remove-btn"
                      : "add-btn"
                  }
                  onClick={() => toggleCart(product)}
                >
                  {cartItems.includes(product.id)
                    ? "Remove from Cart"
                    : "Add to Cart"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="total">
        <strong>Total Price: {totalPrice}</strong>
      </div>
    </div>
    </div>
  );
}

export default App;