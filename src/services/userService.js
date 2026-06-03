import axios from "axios";

export const getUserAttributes = async () => {
  try {
    const response = await axios.get("/user-api/attributes", {
      withCredentials: true,  
    });
    console.log(response.data);
    return response;
  } catch (error) {
    console.error(error);
    throw error;
  }
};