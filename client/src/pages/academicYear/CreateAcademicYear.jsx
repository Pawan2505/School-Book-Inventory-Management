import { useState } from "react";
import { createAcademicYear } from "../../services/masterService";

const CreateAcademicYear = () => {
  const [yearRange, setYearRange] = useState("");

  const handleSubmit = async () => {
    try {
      if (!yearRange) {
        alert("Please enter academic year");
        return;
      }

      await createAcademicYear({ year_range: yearRange });
      alert("Academic Year created successfully");
      setYearRange("");
    } catch (error) {
      console.error(error);
      alert("Failed to create academic year");
    }
  };

  return (
    <div className="container mt-4">
      <h4>Create Academic Year</h4>

      <input
        className="form-control mb-3"
        placeholder="e.g. 2024-2025"
        value={yearRange}
        onChange={e => setYearRange(e.target.value)}
      />

      <button className="btn btn-success" onClick={handleSubmit}>
        Save Academic Year
      </button>
    </div>
  );
};

export default CreateAcademicYear;
