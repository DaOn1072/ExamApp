//로컬스토리지에 저장된 토큰을 요청하기 전에 헤더에 넣어서 요청하도록 Axios에서 제공하는
//인터셉터를 정의하고 작업
//인터셉터는 요청이 나가기 전에 실행되는 객체로 모든 요청에서 처리해야하는 중복된 내용이 있으면

// 여기에 정의
import axios from "axios";
import { API_SERVER_HOST } from "./backendServer";

const jwtAxios = axios.create({
  baseURL: API_SERVER_HOST, // 접속할 서버의 주소
  headers: {
    // request 헤더 정보 (요청하기 위해서 설정해야 하는 헤더 정보)
    "Content-Type": "application/json", // request할 때 보내는 데이터의 종류가 json
  },
});

//Request Interceptor (요청이 나가기 전에 실행될 함수)
const beforeRequestFunction = (config) => {
  //로컬스토리지에서 토큰 추출
  const accessToken = localStorage.getItem("accessToken");

  // 토큰이 존재하지 않으면 예외처리
  if (!accessToken) {
    console.warn("Token이 로컬저장소에 없습니다.");
    return Promise.reject({
      response: {
        data: { error: "REQUIRE_LOGIN", message: "로그인이 필요한 서비스입니다." },
      },
    });
  }

  //Http header의 Authorization필드에 토큰을 주입
  config.headers.Authorization = `Bearer ${accessToken}`;

  //변경된 설정객체를 반환 => Axios가 이 설정을 이용해서 실제 요청을 전송
  return config;
};

// 요청실패함수
const requestFail = (err) => {
  console.log("요청에러..........", err);
};

// 인터셉터등록
jwtAxios.interceptors.request.use(beforeRequestFunction, requestFail);

export default jwtAxios;
