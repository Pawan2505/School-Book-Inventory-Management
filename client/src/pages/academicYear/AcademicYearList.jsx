import { useEffect, useState } from "react";
import { getYears } from "../../services/masterService";

const AcademicYearList = () => {
  const [years, setYears] = useState([]);

  useEffect(() => {
    getYears().then(res => setYears(res.data.data));
  }, []);

  return (
    <div className="container mt-4">
      <h4>Academic Years</h4>

      <div className="row">
        {years.map(year => (
          <div className="col-md-4" key={year._id}>
            <div className="card mb-3 shadow-sm">
              <div className="card-body">
                <h5>{year.year_range}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AcademicYearList;
