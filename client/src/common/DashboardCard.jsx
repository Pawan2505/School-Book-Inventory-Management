import { useNavigate } from "react-router-dom";

const DashboardCard = ({ title, count, description, bg, link }) => {
  const navigate = useNavigate();

  return (
    <div className="col-md-4">
      <div
        className={`card ${bg} shadow h-100`}
        style={{ cursor: "pointer" }}
        onClick={() => navigate(link)}
      >
        <div className="card-body">
          <h6 className="text-uppercase">{title}</h6>
          <h2 className="fw-bold">{count}</h2>
          <p className="mb-0">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
