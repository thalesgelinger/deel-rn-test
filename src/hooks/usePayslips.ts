import payslips from "../data/payslips.json";

type Payslip = {
    id: string;
    fromDate: Date;
    toDate: Date;
    file: string;
};

export const usePayslips = (): Array<Payslip> => {
    return payslips.map((payslip) => ({
        ...payslip,
        fromDate: new Date(payslip.fromDate),
        toDate: new Date(payslip.toDate),
    }));
};
