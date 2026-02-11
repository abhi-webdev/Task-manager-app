import React, { useContext, useEffect, useState } from "react";
import { useUserAuth } from "../../hooks/useUserAuth";
import { UserContext } from "../../context/userContext";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import moment from "moment";
import { addThousandSeperator } from "../../utils/helper";
import InfoCard from "../../components/Cards/InfoCard";
import { LuArrowBigRight } from "react-icons/lu";
import TaskListTable from "../../components/TaskListTable";
import CustomPieChart from "../../components/Charts/CustomPieChart";
import CustomBarChart from "../../components/Charts/CustomBarChart";

const COLORS = ["#8D51FF", "#00B8DB", "#7BCE00"];
const UserDashboard = () => {
  useUserAuth();

  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [pieChartData, setPieChartData] = useState([]);
  const [barChartData, setBarChartData] = useState([]);

  // Prepare chart data
const prepareChartData = (data) => {
  if (!data) return;

  const taskDistribution = data?.charts?.taskDistribution || {};
  const taskPriorityLevels = data?.charts?.taskPriorityLevels || {};

  const taskDistributionData = [
    { status: "Pending", count: taskDistribution.Pending || 0 },
    { status: "In Progress", count: taskDistribution.InProgress || 0 },
    { status: "Completed", count: taskDistribution.Completed || 0 },
  ];

  const priorityLevelData = [
    { priority: "Low", count: taskPriorityLevels.Low || 0 },
    { priority: "Medium", count: taskPriorityLevels.Medium || 0 },
    { priority: "High", count: taskPriorityLevels.High || 0 },
  ];

  console.log("Task Distribution Data:", taskDistributionData);
  console.log("Task Priority Levels Data:", priorityLevelData);

  setPieChartData(taskDistributionData);
  setBarChartData(priorityLevelData);
};


  const getDashboardData = async () => {
    try {
      const response = await axiosInstance.get(
        API_PATHS.TASKS.GET_USER_DASHBOARD_DATA
      );

      console.log(response.data);

      if (response.data) {
        setDashboardData(response.data);
        prepareChartData(response.data);
      }
    } catch (error) {
      console.error("Error ferching users:", error);
    }
  };

  const onSeeMore = () => {
    navigate("/admin/tasks");
  };

  useEffect(() => {
    getDashboardData();

    return () => {};
  }, []);
  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="card my-5">
        <div>
          <div className="col-span-3">
            <h2 className="text-xl md:text-2xl">
              Good Morning! {user ? user.name : "Loading..."}
            </h2>
            <p className="text-xs md:text-{13px} text-gray-400 mt-1.5 ">
              {moment().format("dddd Do MMM YYYY")}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mt-5">
          <InfoCard
            label="Total Tasks"
            value={addThousandSeperator(
              dashboardData?.statistics?.totalTasks || 0
            )}
            color="bg-blue-500"
          />

          <InfoCard
            label="Pending Tasks"
            value={addThousandSeperator(
              dashboardData?.statistics?.pendingTasks || 0
            )}
            color="bg-violet-500"
          />

          <InfoCard
            label="In Progress Tasks"
            value={addThousandSeperator(
              dashboardData?.statistics?.overdueTasks || 0
            )}
            color="bg-cyan-500"
          />

          <InfoCard
            label="Completed Tasks"
            value={addThousandSeperator(
              dashboardData?.statistics?.completedTasks || 0
            )}
            color="bg-lime-500"
          />
        </div>
      </div>

      {/* // custom pie chart */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 my-4 md:my-6">
        <div>
          <div className="card">
            <div className="flex items-center justify-between">
              <h5 className="font-medium">Task Distribution</h5>
            </div>
            <CustomPieChart data={pieChartData} colors={COLORS} />
          </div>
        </div>

        <div>
          <div className="card">
            <div className="flex items-center justify-between">
              <h5 className="font-medium">Task Priority level</h5>
            </div>
            <CustomBarChart data={barChartData} />
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between">
              <h5 className="text-lg">Recent Tasks</h5>
              <button className="card-btn" onClick={onSeeMore}>
                see All <LuArrowBigRight className="text-base" />
              </button>
            </div>

            <TaskListTable
              tableData={
                Array.isArray(dashboardData?.recentTasks)
                  ? dashboardData?.recentTasks
                  : []
              }
            />
          </div>
        </div>
        
      </div>
    </DashboardLayout>
  );
};

export default UserDashboard;
