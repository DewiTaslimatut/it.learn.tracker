import { useState } from "react";

function SkillForm({onAdd}){
    const [name, setName] = useState("");
    const [status, setStatus] = useState("In Progress");

    const handleSubmit = (e) => {
        e.preventDefault()
        if(!name.trim()) return

        onAdd({
            id: Date.now(),
            name,
            status
        })
        setName("")
        setStatus("In Progress")
    }
    return (
    <form onSubmit={handleSubmit} className="row g-2 mb-4">
      <h5>Tambah Skill</h5>

     <div className="col-md-5"> 
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Nama skill"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      </div>
      <div className="col-md-5">
        <select
        className="form-select mb-3"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>
      </div>

      <div className="col-md-3 d-grid">
        <button className="btn btn-primary" type="submit">
        Tambah skill
      </button>
      </div>
    </form>
    )
}
export default SkillForm;