import backendServer from "./backendServer";
import requests from "./requests";

export const getProductSearch = async (search) => {
  try {
    const config = {
      params: {
        info: search,
      },
    };

    const response = await backendServer.get(requests.productList, config);

    return response.data;
  } catch (error) {
    console.error("에러발생: ", error);
  }
};
