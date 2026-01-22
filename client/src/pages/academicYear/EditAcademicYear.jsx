// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   getAcademicYears,
//   updateAcademicYear
// } from "../../services/masterService";

// const EditAcademicYear = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [year, setYear] = useState("");

//   useEffect(() => {
//     getAcademicYears().then(res => {
//       const found = res.data.data.find(y => y._id === id);
//       if (found) setYear(found.year_range);
//     });
//   }, [id]);

//   const handleUpdate = async () => {
//     await updateAcademicYear(id, { year_range: year });
//     alert("Academic Year updated");
//     navigate("/academic-years");
//   };

//   return (
//     <div className="container mt-4">
//       <h4>Edit Academic Year</h4>

//       <input
//         className="form-control mb-3"
//         value={year}
//         onChange={e => setYear(e.target.value)}
//       />

//       <button className="btn btn-success" onClick={handleUpdate}>
//         Update Academic Year
//       </button>
//     </div>
//   );
// };

// export default EditAcademicYear;
