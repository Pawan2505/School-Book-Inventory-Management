import { useEffect, useState } from "react";
import DashboardCard from '../../common/DashboardCard'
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
        {/* BOOK SETS */}
        <DashboardCard
          title="Total Book Sets"
          count={counts.totalBookSets}
          description="Manage all school book sets"
          bg="bg-primary"
          viewLink="/book-sets"
          createLink="/book-sets/create"
        />

        {/* BOOKS */}
        <DashboardCard
          title="Books"
          count={counts.totalBooks}
          description="Manage books inventory"
          bg="bg-success"
          viewLink="/books"
          createLink="/books/create"
        />

        {/* ACADEMIC YEARS */}
        <DashboardCard
          title="Academic Years"
          count={counts.totalYears}
          description="Manage academic years"
          bg="bg-warning text-dark"
          viewLink="/academic-years"
          createLink="/academic-years/create"
        />
      </div>
    </div>
  );
};

export default Dashboard;
