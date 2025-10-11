// isLoggedIn
export const isLoggedIn = () => {
    let token = localStorage.getItem("token");
    return token != null;
};