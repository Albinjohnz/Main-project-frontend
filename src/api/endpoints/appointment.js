import { privateRequest } from "../requestMethods";

export const getAllAppointments = async () => {
  return privateRequest.get("/appointment");
};
