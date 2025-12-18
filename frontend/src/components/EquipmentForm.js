import { useState, useEffect } from "react";
import axios from "axios";

function EquipmentForm({ fetchEquipment, editItem, setEditItem }) {
  const [form, setForm] = useState({
    name: "",
    type: "Machine",
    status: "Active",
    lastCleaned: "",
  });

  useEffect(() => {
    if (editItem) setForm(editItem);
  }, [editItem]);

  const submit = async (e) => {
    e.preventDefault();

    if (editItem) {
      await axios.put(
        `http://localhost:5000/api/equipment/${editItem.id}`,
        form
      );
      setEditItem(null); // 🔑 RESET EDIT MODE
    } else {
      await axios.post("http://localhost:5000/api/equipment", form);
    }

    setForm({
      name: "",
      type: "Machine",
      status: "Active",
      lastCleaned: "",
    });

    fetchEquipment();
  };

  return (
    <form onSubmit={submit}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />

      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option>Machine</option>
        <option>Vessel</option>
        <option>Tank</option>
        <option>Mixer</option>
      </select>

      <select
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      >
        <option>Active</option>
        <option>Inactive</option>
        <option>Under Maintenance</option>
      </select>

      <input
        type="date"
        value={form.lastCleaned}
        onChange={(e) =>
          setForm({ ...form, lastCleaned: e.target.value })
        }
        required
      />

      <button type="submit">
        {editItem ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default EquipmentForm;
