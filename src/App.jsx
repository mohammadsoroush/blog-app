import useStore from "./store";

export const App = () => {
  const { accessToken, refreshToken } = useStore();

  console.log("Access Token:", accessToken);
  console.log("Refresh Token:", refreshToken);

  return (
    <div>
      <h1>App</h1>
      <p>Access Token: {accessToken}</p>
      <p>Refresh Token: {refreshToken}</p>
    </div>
  );
};
