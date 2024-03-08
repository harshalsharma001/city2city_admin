import axios from "axios";

const BASE_URL = process.env.REACT_APP_BASE_URL;

const REACT_PROXYURL = "";

// for making unique id for every browser
if (!localStorage.getItem(process.env.REACT_APP_DEVICE_ID_KEY)) {
  const uint32 = window.crypto.getRandomValues(new Uint32Array(1))[0];
  localStorage.setItem(
    process.env.REACT_APP_DEVICE_ID_KEY,
    uint32.toString(32)
  );
}

// for making unique token for every browser
if (!localStorage.getItem(process.env.REACT_APP_DEVICE_TOKEN_KEY)) {
  const uint32 = window.crypto.getRandomValues(new Uint32Array(1))[0];
  localStorage.setItem(
    process.env.REACT_APP_DEVICE_TOKEN_KEY,
    uint32.toString(32)
  );
}

/** API Class
 * static clase trying together method used to get/send to the API.
 * There shouldn't be any frontend-specific stuff here, and there  shouldn't be any API-aware stuff else hre in the frontend...
 */
class SwiftVanApi {
  //token which interact with the API will be stored here.
  static token;

  //required common header for each api calling.
  static commonHeaders = {
    accept: "application/json",
    "api-key": process.env.REACT_APP_API_KEY_PAIR,
    "device-token": localStorage.getItem(
      process.env.REACT_APP_DEVICE_TOKEN_KEY
    ),
    "device-id": localStorage.getItem(process.env.REACT_APP_DEVICE_ID_KEY),
    "device-type": process.env.REACT_APP_DEVICE_TYPE,
  };

  static async request(endpoint, data = {}, method = "get", header) {
    const url = `${REACT_PROXYURL}${BASE_URL}${endpoint}`;
    const headers = { ...SwiftVanApi.commonHeaders, ...header };

    const params = method === "get" ? data : {};
    try {
      const result = await axios({ url, method, data, params, headers });
      return result ? result.data : "There is no return for this route";
    } catch (err) {
      return err.response;
    }
  }
 
  /* ------LOGIN API -----*/
  static async login(data) {
    let res = await this.request(`/login`, data, "post");
    return res;
  }

   /* ------FORGOT PASSWORD API -----*/
   static async forgotPassword(data) {
    let res = await this.request(`/forgot-password`, data, "post");
    return res;
  }

   /* ------RESET PASSWORD API -----*/
   static async resetPassword(data) {
    let res = await this.request(`/reset-password`, data, "put");
    return res;
  }


    /* ------CATEGORY LIST -----*/
    // static async categoryLists(authToken) {
    //   let header = { "access-token": ` ${authToken}` };
    //   let res = await this.request(`/category-list`, "get", header);
    //   return res;
    // }

    // static async categoryLists(authToken) {
    //   let header = { "access-token": ` ${authToken}` };
    //   let res = await this.request(`/category-list`, {}, "get", header);
    //   return res;
    // }

 /* ------VEHICLE-TYPE-----*/
    static async vehicleTypeLists(authToken) {
      let header = { "access-token": ` ${authToken}` };
      let res = await this.request(`/vehicle-type`, {}, "get", header);
      return res;
    }

    /* ------master-data-----*/
    static async masterDataLists(authToken,id) {
      let header = { "access-token": ` ${authToken}` };
      let res = await this.request(`/master-data-list?ref_key=${id}`, {}, "get", header);
      return res;
    }

     /* ------master-data-update-floor-----*/
    //  static async masterDataLists(authToken,id) {
    //   let header = { "access-token": ` ${authToken}` };
    //   let res = await this.request(`/master-data/update-floor`, {}, "put", header);
    //   return res;
    // }


}

export default SwiftVanApi;

