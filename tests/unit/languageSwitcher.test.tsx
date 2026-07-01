import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageSwitcher } from "@/features/i18n/components/LanguageSwitcher";
import { LOCALE_COOKIE } from "@/i18n/config";

const { refreshMock } = vi.hoisted(() => ({
  refreshMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    refresh: refreshMock,
  }),
}));

describe("LanguageSwitcher", () => {
  beforeEach(() => {
    refreshMock.mockClear();
    document.cookie = `${LOCALE_COOKIE}=; path=/; max-age=0`;
  });

  it("sets the locale cookie and refreshes the router", async () => {
    render(<LanguageSwitcher locale="fr" />);

    await userEvent.click(screen.getByRole("button", { name: "EN" }));

    expect(document.cookie).toContain(`${LOCALE_COOKIE}=en`);
    expect(refreshMock).toHaveBeenCalledTimes(1);
  });
});
