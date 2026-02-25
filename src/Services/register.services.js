import axios from "axios";
import { BaseUrl } from "../env/env.envieronment";
export async function sendUserData(dataForm) {
  const {data} = await axios.post(`${BaseUrl}/users/signup`,dataForm);
  return data;
}