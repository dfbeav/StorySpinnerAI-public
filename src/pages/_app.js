import { useEffect } from 'react';
import '../styles/globals.css'
import { createTheme, NextUIProvider } from '@nextui-org/react';
import 'remixicon/fonts/remixicon.css'

// 2. Call `createTheme` and pass your custom values
const theme = createTheme({
  type: "dark", // it could be "light" or "dark"
  theme: {
    colors: {
      lightGray: "#e6e6e6",
    },
    space: {},
    fonts: {}
  }
})

export default function App({ Component, pageProps }) {
  useEffect(() => {
    document.body.classList.add('dark');
  }, []);

  return (
    <NextUIProvider theme={theme}>
      <Component {...pageProps} />
    </NextUIProvider>
  );
}
