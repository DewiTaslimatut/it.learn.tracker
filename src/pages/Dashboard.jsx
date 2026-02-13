import { useState, useEffect } from "react";
import StatCard from "../components/StatCard";
import SkillList from "../components/SkillList";
import SkillForm from "../components/SkillForm";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";


function Dashboard() {
  const user = auth.currentUser;
  const [skills, setSkills] = useState(() => {
    const savedSkills = localStorage.getItem("skills");
    return savedSkills
      ? JSON.parse(savedSkills)
      : [
          { id: 1, name: "HTML", status: "Done" },
          { id: 2, name: "CSS", status: "In Progress" },
          { id: 3, name: "JavaScript", status: "In Progress" },
        ];
  });
  useEffect(() => {
    localStorage.setItem("skills", JSON.stringify(skills));
  }, [skills]);

  const totalSkill = skills.length;
  const doneSkill = skills.filter((skill) => skill.status === "Done").length;
  const progressSkill = skills.filter((skill) => skill.status === "In Progress").length;

  const progressPercent =
    totalSkill === 0 ? 0 : Math.round((doneSkill /totalSkill) * 100);

  const addSkill = (skill) => {
    setSkills([...skills, skill]);
  };

  const updateStatus = (id) => {
    const updateSkills = skills.map((skill) =>
      skill.id === id
        ? { ...skill, status: skill.status === "Done" ? "In Progress" : "Done" }
        : skill
    );
    setSkills(updateSkills);
  };

  const deleteSkill = (id) => {
    const filteredSkill = skills.filter((skill) => skill.id !== id);
    setSkills(filteredSkill);
  };

  const progressColor =
  progressPercent >= 70
    ? "bg-success"
    : progressPercent >= 40
    ? "bg-warning"
    : "bg-danger";

     const [userData, setUserData] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setUserData(docSnap.data());
      }
    };

    fetchUser();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 fw-bold">Dashboard</h2>
      <h4 className="mb-4">Welcome, {user.email}!</h4>

      <div className="row mb-4">
        <StatCard title="Total Skill" value={totalSkill} color="primary" />
        <StatCard title="Done" value={doneSkill} color="success" />
        <StatCard title="In Progress" value={progressSkill} color="warning" />
      </div>
      <div className="mb-4">
        <label className="fw-bold mb-2">
            Progress Belajarku : {progressPercent}%
        </label>
        <div className="progress" style={{height: "20px"}}>
            <div className={`progress-bar ${progressColor}`}
            role="progressbar" style={{ width: `$(progressPercent)%`}}
            aria-valuenow={progressPercent}
            aria-valuemin="0"
            aria-valuemax="100">
                {progressPercent}%
            </div>
        </div>
      </div>
      <SkillForm onAdd={addSkill} />
      <SkillList
        skills={skills}
        onUpdate={updateStatus}
        onDelete={deleteSkill}
      />
    </div>
  );
}
export default Dashboard;
