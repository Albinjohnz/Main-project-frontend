import { useSelector } from "react-redux";
import { userState } from "../../redux/auth/AuthSlice";
import { useNavigate } from "react-router-dom";
import CustomButton from "../../components/CustomButton/CustomButton";
import { getAllAppointments } from "../../api/endpoints/appointment";
import { useEffect, useState } from "react";
import DataTable from "../../components/DataTable/DataTable";
import { appointmentColumns } from "../../utils/tableColumns/AppointmentColumns";

const Appointment = () => {
  const user = useSelector(userState);
  const navigate = useNavigate();
  const [appointmentList, setAppointmentList] = useState([]);

  const fetchAppointmentList = async () => {
    try {
      const res = await getAllAppointments();
      if (res.data && res.data.success) {
        setAppointmentList(res.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleClick = () => {};

  useEffect(() => {
    fetchAppointmentList();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-2xl font-semibold">Appointment List</h3>
        <CustomButton
          label="Add Appointment"
          onClick={handleClick}
          className="px-3 py-1.5"
        />
      </div>
      <DataTable columns={appointmentColumns} data={appointmentList} />
    </div>
  );
};

export default Appointment;
