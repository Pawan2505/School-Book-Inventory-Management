import { useNavigate } from "react-router-dom";
const DashboardCard = ({
  title,
  count,
  description,
  bg,
  viewLink,
  createLink
}) => {
  const navigate = useNavigate();

  return (
    <div className="col-md-4">
      <div className={`card ${bg} shadow h-100`}>
        <div className="card-body text-white">
          <h6 className="text-uppercase">{title}</h6>
          <h2 className="fw-bold">{count}</h2>
          <p className="mb-3">{description}</p>

          <div className="d-flex gap-2">
            <button
              className="btn btn-light btn-sm"
              onClick={() => navigate(viewLink)}
            >
              View
            </button>

            <button
              className="btn btn-outline-light btn-sm"
              onClick={() => navigate(createLink)}
            >
              Create
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
