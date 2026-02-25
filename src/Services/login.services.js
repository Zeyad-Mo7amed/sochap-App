import axios from "axios";
import { BaseUrl } from "../env/env.envieronment";
export async function loginUserData(dataForm) {
  const { data } = await axios.post(`${BaseUrl}/users/signin`, dataForm);
  return data;
}
