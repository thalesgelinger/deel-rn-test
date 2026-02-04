import { render } from "@testing-library/react-native";
import { usePayslips } from "../../hooks/usePayslips";
import type { Payslip } from "../../types/payslip";
import { formatDateToLocalFormat } from "../../utils/date";
import Index from "../index";

jest.mock("expo-router", () => ({
    Link: ({ children }: { children: React.ReactNode }) => children,
}));

jest.mock("../../hooks/usePayslips");
jest.mock("../../utils/date");

const mockedUsePayslips = jest.mocked(usePayslips);
const mockedFormatDateToLocalFormat = jest.mocked(formatDateToLocalFormat);

describe("Index", () => {
    it("renders payslip list items", () => {
        const payslips: Payslip[] = [
            {
                id: "1",
                fromDate: new Date("2024-12-01T00:00:00.000Z"),
                toDate: new Date("2024-12-15T23:59:59.999Z"),
                file: "payslip_dec1_15.pdf",
            },
            {
                id: "2",
                fromDate: new Date("2024-12-16T00:00:00.000Z"),
                toDate: new Date("2024-12-31T23:59:59.999Z"),
                file: "payslip_dec16_31.jpg",
            },
        ];

        mockedUsePayslips.mockReturnValue(payslips);
        mockedFormatDateToLocalFormat.mockImplementation((date) =>
            date.toISOString().slice(0, 10),
        );

        const { getByText } = render(<Index />);

        expect(getByText("2024-12-01-2024-12-15")).toBeTruthy();
        expect(getByText("2024-12-16-2024-12-31")).toBeTruthy();
    });
});
