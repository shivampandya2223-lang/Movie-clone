export const getUserId = () => {
  let userId = localStorage.getItem("userId");
  if (!userId) {
    userId = crypto.randomUUID(); // generate a unique ID
    localStorage.setItem("userId", userId);
  }
  return userId;
};
