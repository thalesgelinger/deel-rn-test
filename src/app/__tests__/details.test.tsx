import { fireEvent, render, waitFor } from "@testing-library/react-native";
import { useLocalSearchParams } from "expo-router";
import { act } from "react";
import { Alert, Linking } from "react-native";
import { usePayslipById } from "../../hooks/usePayslipById";
import { downloadPayslip, getFileTypeLabel } from "../../utils/assets";
import { formatDateToLocalFormat } from "../../utils/date";
import Details from "../details/[payslipId]";

jest.mock("expo-router", () => ({
    useLocalSearchParams: jest.fn(),
}));

jest.mock("../../hooks/usePayslipById");
jest.mock("../../utils/assets");
jest.mock("../../utils/date");

const mockedUseLocalSearchParams = jest.mocked(useLocalSearchParams);
const mockedUsePayslipById = jest.mocked(usePayslipById);
const mockedDownloadPayslip = jest.mocked(downloadPayslip);
const mockedFormatDateToLocalFormat = jest.mocked(formatDateToLocalFormat);
const mockedGetFileTypeLabel = jest.mocked(getFileTypeLabel);

const mockPayslip = {
    id: "1",
    fromDate: new Date("2024-12-01T00:00:00.000Z"),
    toDate: new Date("2024-12-15T23:59:59.999Z"),
    file: "payslip_dec1_15.pdf",
};

describe("Details", () => {
    beforeEach(() => {
        jest.spyOn(Alert, "alert").mockImplementation(() => undefined);
        jest.spyOn(Linking, "openURL").mockResolvedValue(true);
        mockedUseLocalSearchParams.mockReturnValue({ payslipId: "1" });
        mockedUsePayslipById.mockReturnValue(mockPayslip);
        mockedFormatDateToLocalFormat.mockImplementation((date) =>
            date.toISOString().slice(0, 10),
        );
        mockedGetFileTypeLabel.mockReturnValue("PDF");
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it("renders details with file type", () => {
        const { getByText } = render(<Details />);

        expect(getByText("PayslipId: 1")).toBeTruthy();
        expect(getByText("File type: PDF")).toBeTruthy();
        expect(getByText("From: 2024-12-01")).toBeTruthy();
        expect(getByText("To: 2024-12-15")).toBeTruthy();
    });

    it("downloads then opens payslip", async () => {
        mockedDownloadPayslip.mockResolvedValue({
            success: true,
            message: "Saved to file://payslip.pdf",
            uri: "file://payslip.pdf",
        });

        const { getByText } = render(<Details />);

        await act(async () => {
            fireEvent.press(getByText("Download Payslip"));
        });

        await waitFor(() =>
            expect(Alert.alert).toHaveBeenCalledWith(
                "Saved",
                "Saved to file://payslip.pdf",
            ),
        );
    });
});
