function SkillList({ skills, onUpdate, onDelete}){
    return(
        <div className="row">
                {skills.map((skill)=>(
                    <div className="col-md-6 mb-3" key={skill.id}>
                        <div className="card shadow-sm">
                            <div className="card-body d-flex justify-content-between align-items-center">
                                <div>
                                    <h5 className="mb-1">{skill.name}</h5>
                                    <span className={`badge ${skill.status === "Done" ? "bg-success" : "bg-warning text-dark"}`}>{skill.status}</span>
                                </div>
                                <div>
                                    <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => onUpdate(skill.id)}>Toogle</button>
                                    <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(skill.id)}>Delete</button>
                                </div>
                            </div>
                        </div>
                        </div>
                ))}
        </div>
    )
}
export default SkillList;