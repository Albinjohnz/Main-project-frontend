import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { userState } from "../../redux/auth/AuthSlice";
import { useNavigate } from "react-router-dom";
import { getAllDoctors } from "../../api/endpoints/doctor";
import CustomButton from "../../components/CustomButton/CustomButton";
import DataTable from "../../components/DataTable/DataTable";
import { doctorColumns } from "../../utils/tableColumns/doctorColumns";
import LoaderMui from "../../components/LoaderMui/LoaderMui";

const Doctors = () => {
  const { user } = useSelector(userState);
  const navigate = useNavigate();
  const [doctorList, setDoctorList] = useState([]);
  const [isLoader, setIsLoader] = useState(false);

  const fetchDoctorList = async () => {
    setIsLoader(true);
    try {
      const res = await getAllDoctors();
      if (res.data && res.data.success) {
        setDoctorList(res.data.data);
        setIsLoader(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleClick = () => {};

  useEffect(() => {
    fetchDoctorList();
  }, []);

  if (isLoader) {
    return <LoaderMui />;
  }
  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-2xl font-semibold">Doctor List</h3>
        {user.role === "admin" && (
          <CustomButton
            label="Add Doctor"
            onClick={handleClick}
            className="px-3 py-1.5"
          />
        )}
      </div>
      <DataTable columns={doctorColumns} data={doctorList} />
    </div>
  );
};

export default Doctors;
