import axiosConfig from "./axiosConfig";

export const addStudent = async (reqBody) => {
    return await axiosConfig(
      "post",
      "https://student-manager-crud-backend.onrender.com/studentDetails",
      reqBody
    );
};


export const displayStudent = async () => {
    return await axiosConfig(
      "get",
      "https://student-manager-crud-backend.onrender.com/studentDetails",
      ""
    );
};

export const deleteStudent = async (id) => {
    return await axiosConfig(
      "delete",
      `https://student-manager-crud-backend.onrender.com/studentDetails/${id}`,
      {}
    );
};

export const editStudent = async (id, reqBody) => {
    return await axiosConfig(
      "put",
      `https://student-manager-crud-backend.onrender.com/studentDetails/${id}`,
      reqBody
    );
};
