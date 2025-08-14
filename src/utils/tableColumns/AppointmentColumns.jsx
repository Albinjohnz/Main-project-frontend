import dayjs from "dayjs";

export const appointmentColumns = [
  {
    accessorKey: "date",
    header: "Appointment Date",
    cell: ({ getValue }) => (
      <span>{dayjs(getValue()).format("DD-MM-YYYY")}</span>
    ),
  },
  {
    accessorKey: "doctor.name",
    header: "Doctor",
    cell: ({ row }) => row.original.doctor?.name || "-",
  },
  {
    accessorKey: "patient.name",
    header: "Patient",
    cell: ({ row }) => row.original.patient?.name || "-",
  },
  {
    accessorKey: "patient.email",
    header: "Patient Email",
    cell: ({ row }) => row.original.patient?.email || "-",
  },
  {
    accessorKey: "tokenNumber",
    header: "Token",
    cell: ({ row }) => {
      const { tokenNumber } = row.original;
      return <span>{tokenNumber ? tokenNumber : "Not Confirmed"}</span>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => (
      <span
        className={`px-2 py-1 rounded text-white ${
          getValue() === "confirmed"
            ? "bg-green-500"
            : getValue() === "pending"
            ? "bg-yellow-500"
            : "bg-red-500"
        }`}
      >
        {getValue()}
      </span>
    ),
  },
];
