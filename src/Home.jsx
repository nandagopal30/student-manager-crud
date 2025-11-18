import React, { useEffect, useState } from "react";
import {
  addStudent,
  deleteStudent,
  displayStudent,
  editStudent,
} from "./services/allApi";

const Home = () => {
  const [inputName, setInputName] = useState("");
  const [inputClass, setInputClass] = useState("");
  const [inputSection, setInputSection] = useState("");
  const [inputRollNo, setinputRollNo] = useState("");
  const [studentDetails, setStudentDetails] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    displayStudentDetails();
  }, []);

  const addStudentDetails = async () => {
    if (inputName.trim() == "") {
      alert("Please enter name");
    } else if (inputClass.trim() == "") {
      alert("Please select class");
    } else if (inputSection.trim() == "") {
      alert("Please select Section");
    } else if (inputRollNo.trim() == "") {
      alert("Please enter the roll no");
    } else {
      let reqBody = {
        name: inputName,
        class: inputClass,
        section: inputSection,
        rollNo: inputRollNo,
      };
      let apiResponse = await addStudent(reqBody);
      console.log(apiResponse);
      if (apiResponse.status == 201) {
        alert("Student Added");
        displayStudentDetails();
        setInputName("");
        setInputClass("");
        setInputSection("");
        setinputRollNo("");
        setEditId(null);
      } else {
        alert("Somthing went wrong!");
      }
    }
  };

  const displayStudentDetails = async () => {
    let apiResponse = await displayStudent();
    if (apiResponse.status == 200) {
      setStudentDetails(apiResponse.data);
    } else {
      alert("Somthing went wrong!");
    }
  };

  const deleteStudentDetails = async (id) => {
    let apiResponse = await deleteStudent(id);
    if (apiResponse.status == 200) {
      console.log(apiResponse);
      alert("Student details deleted!");
      displayStudentDetails();
    } else {
      alert("Error Occured!");
    }
  };

  const onEditClickBtn = (eachStudentObj) => {
    setEditId(eachStudentObj.id);
    setInputName(eachStudentObj.name);
    setInputClass(eachStudentObj.class);
    setInputSection(eachStudentObj.section);
    setinputRollNo(eachStudentObj.rollNo);
  };

  const onEditClick = async () => {
    let reqBody = {
      name: inputName,
      class: inputClass,
      section: inputSection,
      rollNo: inputRollNo,
    };

    let apiResponse = await editStudent(editId, reqBody);
    console.log(apiResponse);
    if (apiResponse.status == 200) {
      alert("Student Details Edited");
      displayStudentDetails();
      setInputName("");
      setInputClass("");
      setInputSection("");
      setinputRollNo("");
      setEditId(null);
    } else {
      alert("Error occured during edit!");
    }
  };

  return (
    <>
      <div className="min-vh-100 d-flex justify-content-center bg-primary-subtle">
        <div className="bg-white w-75 p-5 rounded-4 shadow-lg">
          <h2 className="text-center text-primary fw-bolder mb-5">
            Student Management Dashboard
          </h2>
          <div className="m-5 d-flex gap-4 justify-content-center">
            <input
              type="text"
              placeholder="Student name"
              className="form-control w-25 p-2 "
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
            />

            <select
              name=""
              id=""
              value={inputClass}
              className="w-25 form-select p-2"
              onChange={(e) => setInputClass(e.target.value)}
            >
              <option value="" disabled hidden>
                Select class
              </option>
              <option value="I">I</option>
              <option value="II">II</option>
              <option value="III">III</option>
              <option value="IV">IV</option>
              <option value="V">V</option>
              <option value="VI">VI</option>
              <option value="VII">VII</option>
              <option value="VIII">VIII</option>
              <option value="IX">IX</option>
              <option value="X">X</option>
              <option value="XI">XI</option>
              <option value="XII">XII</option>
            </select>

            <select
              name=""
              id=""
              value={inputSection}
              className="w-25 form-select p-2"
              onChange={(e) => setInputSection(e.target.value)}
            >
              <option value="" disabled hidden>
                Select section
              </option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
              <option value="E">E</option>
            </select>

            <input
              type="text"
              placeholder="Roll No."
              className="form-control w-25 p-2"
              value={inputRollNo}
              onChange={(e) => setinputRollNo(e.target.value)}
            />

            {editId ? (
              <button
                onClick={onEditClick}
                className="btn btn-success py-2 px-3"
              >
                Save
              </button>
            ) : (
              <button
                className="btn btn-secondary px-3"
                onClick={addStudentDetails}
              >
                Add
              </button>
            )}
          </div>

          <div className="m-5">
            <table className="table table-striped">
              {" "}
              <thead>
                <tr>
                  <th className="bg-primary-subtle text-dark fw-bold">
                    Roll No
                  </th>
                  <th className="bg-primary-subtle text-dark fw-bold">Name</th>
                  <th className="bg-primary-subtle text-dark fw-bold">Class</th>
                  <th className="bg-primary-subtle text-dark fw-bold">
                    Section
                  </th>
                  <th className="bg-primary-subtle text-dark fw-bold w-25">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {studentDetails.length > 0 ? (
                  <>
                    {studentDetails.map((eachStudent, index) => (
                      <tr key={index}>
                        <td>{eachStudent.rollNo}</td>
                        <td>{eachStudent.name}</td>
                        <td>{eachStudent.class}</td>
                        <td>{eachStudent.section}</td>
                        <td>
                          <button
                            onClick={() => deleteStudentDetails(eachStudent.id)}
                            className="btn btn-danger mx-2"
                          >
                            Delete
                          </button>
                          <button
                            onClick={() => onEditClickBtn(eachStudent)}
                            className="btn btn-info mx-2"
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </>
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="text-center text-dark fw-bold fs-5 p-4"
                    >
                      No Student added
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
