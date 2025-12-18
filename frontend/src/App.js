import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import EquipmentForm from "./components/EquipmentForm";
import EquipmentTable from "./components/EquipmentTable";

function App() {
  const [equipment, setEquipment] = useState([]);
  const [editItem, setEditItem] = useState(null);
  const [search, setSearch] = useState("");
  

 const fetchEquipment = async () => {
    const res = await axios.get("http://localhost:5000/api/equipment");
    setEquipment(res.data);
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  const filteredEquipment = equipment.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Equipment Tracker</h2>

      <EquipmentForm
        fetchEquipment={fetchEquipment}
        editItem={editItem}
        setEditItem={setEditItem}
      />

      {/* 🔍 Search Input */}
      <input
        type="text"
        placeholder="Search equipment..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <EquipmentTable
        equipment={filteredEquipment}
        setEditItem={setEditItem}
        fetchEquipment={fetchEquipment}
      />
    </div>
  );
}

export default App;
