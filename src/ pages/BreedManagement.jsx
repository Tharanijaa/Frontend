// import React, { useEffect, useState } from "react";
// import api from "../api";

// const BreedManagement = () => {
//   const [breeds, setBreeds] = useState([]);
//   const [form, setForm] = useState({
//     breed: "",
//     size: "",
//     origin: "",
//     lifespan: "",
//   });

//   // Fetch all breeds
//   const fetchBreeds = async () => {
//     try {
//       const res = await api.get("/breeds");
//       setBreeds(res.data);
//     } catch (error) {
//       console.error("Failed to fetch breeds", error);
//     }
//   };

//   // Handle input change
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // Handle form submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await api.post("/breeds", form);
//       setForm({ breed: "", size: "", origin: "", lifespan: "" });
//       fetchBreeds();
//     } catch (err) {
//       alert(err?.response?.data?.message || "Error adding breed");
//     }
//   };

//   // Handle breed delete
//   const handleDelete = async (id) => {
//     try {
//       await api.delete(`/breeds/${id}`);
//       fetchBreeds();
//     } catch (err) {
//       alert("Error deleting breed");
//     }
//   };

//   useEffect(() => {
//     fetchBreeds();
//   }, []);

//   return (
//     <div className="p-4 min-h-screen" style={{ backgroundColor: "#ffe6f0" }}>
//       <h2 className="text-2xl font-bold mb-4 text-black">Breed Management</h2>

//       {/* Add Breed Form */}
//       <form
//         onSubmit={handleSubmit}
//         className="mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
//       >
//         <input
//           type="text"
//           name="breed"
//           placeholder="Breed"
//           value={form.breed}
//           onChange={handleChange}
//           required
//           className="border p-2 rounded bg-white text-black"
//         />
//         <input
//           type="text"
//           name="size"
//           placeholder="Size"
//           value={form.size}
//           onChange={handleChange}
//           className="border p-2 rounded bg-white text-black"
//         />
//         <input
//           type="text"
//           name="origin"
//           placeholder="Origin"
//           value={form.origin}
//           onChange={handleChange}
//           className="border p-2 rounded bg-white text-black"
//         />
//         <input
//           type="text"
//           name="lifespan"
//           placeholder="Lifespan"
//           value={form.lifespan}
//           onChange={handleChange}
//           className="border p-2 rounded bg-white text-black"
//         />
//         <button
//           type="submit"
//           className="bg-pink-700 hover:bg-Amber-800 text-white font-semibold p-2 rounded col-span-full"
//         >
//           Add Breed
//         </button>
//       </form>

//       {/* Breed Dropdown (Admin Use) */}
//       <div className="mb-6">
//         <label className="block text-black font-medium mb-2">
//           Select a Breed (Admin View Only)
//         </label>
//         <select className="p-2 border rounded bg-white text-black w-full md:w-1/2">
//           <option value="">-- Select a breed --</option>
//           {breeds.map((b) => (
//             <option key={b._id} value={b._id}>
//               {b.breed}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Breed Table */}
//       <div className="overflow-x-auto">
//         <table className="w-full table-auto border border-pink-400 bg-white text-black">
//           <thead className="bg-pink-200">
//             <tr>
//               <th className="p-2 border border-pink-300">ID</th>
//               <th className="p-2 border border-pink-300">Breed</th>
//               <th className="p-2 border border-pink-300">Size</th>
//               <th className="p-2 border border-pink-300">Origin</th>
//               <th className="p-2 border border-pink-300">Lifespan</th>
//               <th className="p-2 border border-pink-300">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {breeds.map((b) => (
//               <tr key={b._id} className="text-center">
//                 <td className="border border-pink-300 p-2 text-xs break-words">
//                   {b._id}
//                 </td>
//                 <td className="border border-pink-300 p-2">{b.breed}</td>
//                 <td className="border border-pink-300 p-2">{b.size || "-"}</td>
//                 <td className="border border-pink-300 p-2">{b.origin || "-"}</td>
//                 <td className="border border-pink-300 p-2">{b.lifespan || "-"}</td>
//                 <td className="border border-pink-300 p-2">
//                   <button
//                     onClick={() => handleDelete(b._id)}
//                     className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//             {breeds.length === 0 && (
//               <tr>
//                 <td colSpan="6" className="text-center p-4 text-gray-500">
//                   No breeds available.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default BreedManagement;



import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2 } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

const BreedManagement = () => {
  const [breeds, setBreeds] = useState([]);
  const [form, setForm] = useState({
    breed: "",
    size: "",
    origin: "",
    lifespan: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("token");

  const fetchBreeds = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${API_URL}/breeds`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBreeds(res.data);
    } catch (error) {
      setError("Failed to fetch breeds");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/breeds`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setForm({ breed: "", size: "", origin: "", lifespan: "" });
      fetchBreeds();
    } catch (err) {
      alert(err?.response?.data?.message || "Error adding breed");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this breed?")) {
      try {
        await axios.delete(`${API_URL}/breeds/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchBreeds();
      } catch (err) {
        alert("Error deleting breed");
      }
    }
  };

  useEffect(() => {
    fetchBreeds();
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Breed Management</h1>
        <p className="text-sm text-gray-500">Admin can add or remove dog breeds</p>
      </div>

      {/* Add Breed Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 bg-white p-4 rounded shadow"
      >
        <input
          type="text"
          name="breed"
          placeholder="Breed"
          value={form.breed}
          onChange={handleChange}
          required
          className="border p-2 rounded bg-white text-black"
        />
        <input
          type="text"
          name="size"
          placeholder="Size"
          value={form.size}
          onChange={handleChange}
          className="border p-2 rounded bg-white text-black"
        />
        <input
          type="text"
          name="origin"
          placeholder="Origin"
          value={form.origin}
          onChange={handleChange}
          className="border p-2 rounded bg-white text-black"
        />
        <input
          type="text"
          name="lifespan"
          placeholder="Lifespan"
          value={form.lifespan}
          onChange={handleChange}
          className="border p-2 rounded bg-white text-black"
        />
        <button
          type="submit"
          className="bg-amber-500 hover:bg-amber-700 text-white font-semibold p-2 rounded col-span-full"
        >
          Add Breed
        </button>
      </form>

      {/* Breed Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="font-semibold text-lg">All Breeds ({breeds.length})</h2>
        </div>
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-6 text-center text-gray-500">Loading breeds...</div>
          ) : error ? (
            <div className="p-6 text-center text-red-500">{error}</div>
          ) : breeds.length === 0 ? (
            <div className="p-6 text-center text-gray-500">No breeds found.</div>
          ) : (
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100 text-gray-600 text-left">
                <tr>
                  <th className="px-6 py-3">Breed</th>
                  <th className="px-6 py-3">Size</th>
                  <th className="px-6 py-3">Origin</th>
                  <th className="px-6 py-3">Lifespan</th>
                  <th className="px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {breeds.map((b) => (
                  <tr key={b._id} className="border-t">
                    <td className="px-6 py-4 font-medium">{b.breed}</td>
                    <td className="px-6 py-4">{b.size || '-'}</td>
                    <td className="px-6 py-4">{b.origin || '-'}</td>
                    <td className="px-6 py-4">{b.lifespan || '-'}</td>
                    <td className="px-6 py-4">
                      <Trash2
                        className="w-4 h-4 cursor-pointer text-red-500 hover:text-red-700"
                        onClick={() => handleDelete(b._id)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default BreedManagement;
