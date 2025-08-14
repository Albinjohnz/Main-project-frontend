import { privateRequest } from "../requestMethods";

export const getAllPatient = async () => {
  return privateRequest.get("/patient");
};
