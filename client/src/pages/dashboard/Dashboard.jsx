import { useEffect, useState } from "react";
import DashboardCard from "../../common/DashboardCard/";
import { getDashboardCounts } from "../../services/dashboardService";

const Dashboard = () => {
  const [counts, setCounts] = useState({
    totalBookSets: 0,
    totalBooks: 0,
    totalYears: 0
  });

  useEffect(() => {
    getDashboardCounts().then(data => setCounts(data));
  }, []);

  return (
    <div className="container-fluid">
      <h3 className="mb-4">Dashboard</h3>

      <div className="row g-4">
        <DashboardCard
          title="Total Book Sets"
          count={counts.totalBookSets}
          description="Manage all school book sets"
          bg="bg-primary"
          link="/book-sets"
        />

        <DashboardCard
          title="Books"
          count={counts.totalBooks}
          description="Manage books inventory"
          bg="bg-success"
          link="/books"
        />

        <DashboardCard
          title="Academic Years"
          count={counts.totalYears}
          description="Manage academic years"
          bg="bg-warning text-dark"
          link="/academic-years"
        />
      </div>

      <div className="mt-5">
        <h5>Quick Actions</h5>
        <a href="/book-sets/create" className="btn btn-outline-primary me-2">
          + Create Book Set
        </a>
      </div>
    </div>
  );
};

export default Dashboard;
