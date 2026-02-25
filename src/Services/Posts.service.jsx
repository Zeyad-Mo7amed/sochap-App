import axios from 'axios';
import { useContext } from 'react';
import { BaseUrl } from '../env/env.envieronment';

export default async function PostsService() {
  let {userToken} = useContext(tokenContext)

  let res = await axios.get(`${BaseUrl}/posts?limit=50`, {
    headers: {
      Authorization: `Breare ${userToken}`,
    },
  });
}
