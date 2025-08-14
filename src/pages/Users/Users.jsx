import React, { useEffect, useState } from "react";
import { getAllPatient } from "../../api/endpoints/users";
import DataTable from "../../components/DataTable/DataTable";
import { patientColumns } from "../../utils/tableColumns/PatientColumns";

const Users = () => {
  const [patientList, setPatientList] = useState([]);

  const fetchPatientList = async () => {
    try {
      const res = await getAllPatient();
      console.log(res);

      if (res.data && res.data.success) {
        setPatientList(res.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleClick = () => {};

  useEffect(() => {
    fetchPatientList();
  }, []);
  return (
    <div>
      <h3 className="text-2xl font-semibold mb-5">Patient List</h3>
      <DataTable columns={patientColumns} data={patientList} />
    </div>
  );
};

export default Users;
