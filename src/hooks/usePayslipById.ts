import type { Payslip } from "../types/payslip";
import { usePayslips } from "./usePayslips";

export const usePayslipById = (id: string): Payslip => {
    const payslips = usePayslips();
    const payslip = payslips.find((payslip) => payslip.id === id);

    if (!payslip) {
        throw new Error(`There is no payslip with id: [${id}]`);
    }

    return payslip;
};
