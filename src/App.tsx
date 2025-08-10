import { useEffect } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import { getSystemTheme } from "./utils/commonUtils";
import { setTheme } from "./redux/themeSlice";
import { useAppDispatch, useAppSelector } from "./redux/hooks";
import Content from "./components/Content/Content";

function App() {
  const dispatch = useAppDispatch()
  const theme = useAppSelector(state => state.theme)

  if (window?.matchMedia) {
    window
      .matchMedia("(prefers-color-scheme: light)")
      .addEventListener("change", handleChangeSystemTheme);
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", handleChangeSystemTheme);
  }

  function handleChangeSystemTheme() {
    dispatch(setTheme(getSystemTheme()));
  }

  useEffect(() => {
    document.body.classList.add(theme.value)

    return () => {
      document.body.classList.remove(theme.value)
    }
  }, [theme.value])

  return (
    <>
      <Header />
      <Content />
    </>
  );
}

export default App;
