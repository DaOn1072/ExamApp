// 백엔드 통신을 하기 위해서 필요한 백엔드쪽 path
// 공통 path분리하고 남은 나머지 path
const requests = {
  // name: path
  customerCreate: "/customer/create",
  customerList: "/customer/list",
  productList: "/product/list",
  productRead: "/product/read",
  searchProduct: "/product/search",
  loginAction: "/customer/login",
};

export default requests;
