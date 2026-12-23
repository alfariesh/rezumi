import type { PortfolioData } from "@rezumi/schema/portfolio/data";
import { fireEvent, screen } from "@testing-library/react-native";
import { useEffect, useState } from "react";
import { parsePortfolioData } from "@rezumi/schema/portfolio/data";
import { PORTFOLIO_THEME_INFO } from "@rezumi/schema/portfolio/themes";
import { Navigation, Shape, Tint } from "./customise";
import { renderScreen } from "@/test/render-screen";

const mockEdit = jest.fn();
jest.mock("./store", () => ({
	useEdit:
		() =>
		(...args: unknown[]) =>
			mockEdit(...args),
}));

let current: PortfolioData;
const keep = (data: PortfolioData) => {
	current = data;
};

function Fixture() {
	const [data, setData] = useState(() => parsePortfolioData({}));
	useEffect(() => keep(data), [data]);
	mockEdit.mockImplementation((change: (draft: PortfolioData) => void) => {
		const next = structuredClone(data);
		change(next);
		setData(next);
	});
	return (
		<>
			<Tint data={data} />
			<Shape data={data} />
			<Navigation data={data} />
		</>
	);
}

const adjustCorners = (actionName: string) =>
	fireEvent(screen.getByLabelText("Corner roundness"), "accessibilityAction", { nativeEvent: { actionName } });

beforeEach(() => renderScreen(<Fixture />));

it("stores a tint, and nothing once the theme decides again", async () => {
	expect(screen.getByTestId("portfolio-tone-theme")).toBeSelected();
	await fireEvent.press(screen.getByTestId("portfolio-tone-warm"));
	expect(current.design.tone).toBe("warm");
	expect(screen.getByTestId("portfolio-tone-warm")).toBeSelected();
	await fireEvent.press(screen.getByTestId("portfolio-tone-theme"));
	expect(current.design).not.toHaveProperty("tone");
});

it("starts the corners at the theme's own and returns to them", async () => {
	const own = PORTFOLIO_THEME_INFO[current.theme].radius;
	expect(screen.getByLabelText("Corner roundness")).toHaveAccessibilityValue({ text: "Theme's own" });
	expect(screen.queryByTestId("portfolio-radius-reset")).toBeNull();
	await adjustCorners("increment");
	expect(current.design.radius).toBe(own + 2);
	expect(screen.getByLabelText("Corner roundness")).toHaveAccessibilityValue({ text: `${own + 2} px` });
	await fireEvent.press(screen.getByTestId("portfolio-radius-reset"));
	expect(current.design).not.toHaveProperty("radius");
});

it("turns scroll movement on and off", async () => {
	const toggle = () => fireEvent(screen.getByLabelText("Sections appear as you scroll"), "selectedChange", true);
	await toggle();
	expect(current.design.motion).toBe("reveal");
	await fireEvent(screen.getByLabelText("Sections appear as you scroll"), "selectedChange", false);
	expect(current.design).not.toHaveProperty("motion");
});

it("offers a phone menu except with the dock", async () => {
	expect(screen.getByTestId("portfolio-menu-dropdown")).toBeSelected();
	await fireEvent.press(screen.getByTestId("portfolio-menu-drawer"));
	expect(current.design.menu).toBe("drawer");
	await fireEvent.press(screen.getByTestId("portfolio-menu-dropdown"));
	expect(current.design).not.toHaveProperty("menu");
	await fireEvent.press(screen.getByTestId("portfolio-navigation-dock"));
	expect(current.design.navigation).toBe("dock");
	expect(screen.queryByTestId("portfolio-menu-drawer")).toBeNull();
	await fireEvent.press(screen.getByTestId("portfolio-navigation-theme"));
	expect(current.design).not.toHaveProperty("navigation");
});
