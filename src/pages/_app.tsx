import type { AppProps } from "next/app";
import { Provider } from "react-redux";
import { ConfigProvider } from "antd";
import "antd/dist/reset.css";

import { store } from "@/store/store";
import "@/styles/globals.scss";
import { lightTheme } from "@/theme/light";
import Head from "next/head";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <Head>
        <title>Dashboard</title>
      </Head>
      <ConfigProvider theme={lightTheme}>
        <Component {...pageProps} />
      </ConfigProvider>
    </Provider>
  );
}
