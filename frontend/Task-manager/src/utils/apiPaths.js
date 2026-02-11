export const BASE_URL = "http://localhost:3000";

// utils/apiPaths.js

export const API_PATHS = {
    AUTH: {
        REGISTER: "/api/auth/register",  // Register a new user (Admin or Member)
        LOGIN: "/api/auth/login",  // Authenticate user and return jwt token 
        GET_PROFILE : "/api/auth/profile" , // Get loggedIn user details 
     },

     USERS :{
        GET_ALL_USERS : "/api/users",  // Get all users (Admin only)
        GET_USER_BY_ID : (userId) => `/api/users/${userId}`, // get user by id
        CREATE_USER : "/api/users",  // create a new user (Admin only)
        UPDATE_USER: (userId) => `/api/users/${userId}`, //update user datails
        DELETE_USER: (userId) => `/api/users/${userId}`,  // delete user
     },

     TASKS :{
        GET_DASHBOARD_DATA : "/api/tasks/dashboard-data", // Get Dashboard data
        GET_USER_DASHBOARD_DATA : "/api/tasks/user-dashboard-data",  // get dashboard data by id 
        GET_ALL_TASKS : "/api/tasks",
        GET_TASK_BY_ID : (taskId) => `/api/tasks/${taskId}`,
        CREATE_TASK: "/api/tasks",
        UPDATE_TASK: (taskId) => `/api/tasks/${taskId}`,
        DELETE_TASK : (taskId) => `/api/tasks/${taskId}`,

        UPDATE_TASK_STATUS: (taskId) => `/api/tasks/${taskId}/status`,
        UPDATE_TASK_CHECKLIST: (taskId) => `/api/tasks/${taskId}/todo`,
     },

     REPORTS : {
        EXPORT_TASKS : "/api/reports/export/tasks",  // downloaed all task as an excel 
        EXPORT_USERS : "/api/reports/export/users", //download user-task reports
     },

     IMAGE :{
        UPLOAD_IMAGE : "/api/auth/upload-image"
     }
}

