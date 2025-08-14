import { privateRequest } from "../requestMethods";

export const getAllDoctors = async () => {
  return privateRequest.get("/doctor");
};
