import backendServer from "./backendServer";
import requests from "./requests";

// fetch 코드 생략 (이전과 동일)
// fetch 대신 Axios를 사용해서 post로 서버에 요청
// Axios는 fetch와 동일한 역할을 하지만 자동으로 처리되는 기능이 많고, 웹브라우저에 서버에 http요청 (서버와 통신신)을 위해
// 사용하는 라이브러리
// spring boot : http://127.0.0.1:9500/customer/create

// axios.post메소드는 post방식으로 요청하겠다는 의미
// path와 post로 전달할 데이터를 명시
// 데이터는 자바스크립트객체로 전달하면 axios가 자동으로 json객체로 변환해준다.
// 서버에 요청을 하는 경우 작업이 완료될때까지 다음 단계로 넘어가지 않도록 await를 추가해서 작업한다.
// 데이터를 그냥 보내지 않고 검증 한 후에 전송
// 성공적으로 응답을 받으면 처리 (200은 정상)

//customer테이블 관련 작업
export const createCustomer = async (customerData) => {
  // axios로 서버와 통신
  try {
    const response = await backendServer.post(requests.customerCreate, customerData);

    return response;
  } catch (error) {
    console.error("에러발생: ", error);
    alert("회원가입 중 오류가 발생했습니다.");
  }
};

export const login = async (loginData) => {
  // axios로 서버와 통신
  try {
    const response = await backendServer.post(requests.loginAction, loginData);

    return response.data;
  } catch (error) {
    console.error("에러발생: ", error);
    alert("로그인 중 오류가 발생했습니다.");
  }
};

export const getMembers = async () => {
  // axios로 서버와 통신
  try {
    const response = await backendServer.get(requests.customerList);

    return response.data;
  } catch (error) {
    console.error("에러발생: ", error);
    alert("멤버 목록 조회 중 오류가 발생했습니다.");
  }
};
