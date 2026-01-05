import backendServer from "./backendServer";
import jwtAxios from "./jwtUtil";
import requests from "./requests";

// 1. 상품 목록 조회
export const getProductList = async () => {
  try {
    const response = await backendServer.get(requests.productList);

    return response.data;
  } catch (error) {
    console.error("에러발생: ", error);
  }
};

// 2. 상품 상세조회
export const getProductDetail = async (productNo) => {
  try {
    // 1. 파라미터 정보 셋팅
    const config = {
      params: {
        // 백엔드 컨트롤러에서 @ReauestParam으로 정의한 파라미터명과 동일하게 작업
        productNo: productNo,
      },
    };

    // 2. 백엔드 통신하기
    const response = await jwtAxios.get(requests.productRead, config);

    return response.data;
  } catch (error) {
    console.error("에러발생: ", error);
  }
};
