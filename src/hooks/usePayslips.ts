import payslips from "../data/payslips.json";
import type { Payslip } from "../types/payslip";

export const usePayslips = (): Array<Payslip> => {
    return payslips.map((payslip) => ({
        ...payslip,
        fromDate: new Date(payslip.fromDate),
        toDate: new Date(payslip.toDate),
    }));
};
