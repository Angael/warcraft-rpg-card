import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter, Route, Routes } from "react-router";
import WikiRoutes from "../WikiRoutes";

const meta = {
  title: "Wiki/Finder",
  render: () => (
    <MemoryRouter initialEntries={["/wiki/rasy"]}>
      <Routes>
        <Route path="/wiki/*" element={<WikiRoutes />} />
      </Routes>
    </MemoryRouter>
  ),
} satisfies Meta;

export default meta;
export const Races: StoryObj<typeof meta> = {};
export const Handbook: StoryObj<typeof meta> = {
  render: () => (
    <MemoryRouter initialEntries={["/wiki"]}>
      <Routes>
        <Route path="/wiki/*" element={<WikiRoutes />} />
      </Routes>
    </MemoryRouter>
  ),
};
