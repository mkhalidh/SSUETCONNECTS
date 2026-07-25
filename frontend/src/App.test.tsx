import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import App from "./App";
import { store } from "./redux/app/store";

test("renders navbar login link", () => {
    const { getByText } = render(
        <Provider store={store}>
            <App />
        </Provider>
    );

    expect(getByText(/login/i)).toBeInTheDocument();
});
