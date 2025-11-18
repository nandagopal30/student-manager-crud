import axiosConfig from "./axiosConfig";

export const addStudent = async (reqBody) => {
    return await axiosConfig("post", "http://localhost:3000/studentDetails", reqBody);
};


export const displayStudent = async () => {
    return await axiosConfig("get", "http://localhost:3000/studentDetails", "");
};

export const deleteStudent = async (id) => {
    return await axiosConfig("delete", `http://localhost:3000/studentDetails/${id}`, {});
};

export const editStudent = async (id, reqBody) => {
    return await axiosConfig(
        "put",
        `http://localhost:3000/studentDetails/${id}`,
        reqBody
    );
};
