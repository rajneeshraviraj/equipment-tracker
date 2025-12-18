import axios from "axios";

function EquipmentTable({ equipment, setEditItem, fetchEquipment }) {
  const remove = async (id) => {
    await axios.delete(`http://localhost:5000/api/equipment/${id}`);
    fetchEquipment();
  };

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Type</th>
          <th>Status</th>
          <th>Last Cleaned</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {equipment.map((e) => (
          <tr key={e.id}>
            <td>{e.name}</td>
            <td>{e.type}</td>
            <td>{e.status}</td>
            <td>{e.lastCleaned}</td>
            <td>
              <button onClick={() => setEditItem(e)}>Edit</button>
              <button onClick={() => remove(e.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default EquipmentTable;