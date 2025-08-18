import AnimatedCounter from "./AnimatedCounter";
import DoughnutChart from "./DoughnutChart";

const TotalBalanceBox = ({ accounts = [], totalBanks, totalCurrentBalance }: TotalBalanceBoxProps) => {
    return (
        <section className="flex w-full items-center gap-4 rounded-xl border border-[#EAECF0] p-4 shadow-chart sm:gap-6 sm:p-6">
            <div className="flex size-full max-w-[100px] items-center sm:max-w-[120px]">
                <DoughnutChart accounts={accounts} />
            </div>
            <div className="flex flex-col gap-6">
                <h2 className="text-[18px] leading-[22px] font-semibold text-[#101828]">
                    Bank Accounts: {totalBanks}
                </h2>
                <div className="flex flex-col gap-2">
                    <p className="text-[14px] leading-[20px] font-medium text-[#475467]">
                        Total Current Balance
                    </p>
                    <div className="text-[24px] leading-[32px] lg:text-[30px] lg:leading-[38px] flex-1 font-semibold text-[#101828] flex items-center justify-center gap-2">
                        <AnimatedCounter amount={totalCurrentBalance} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TotalBalanceBox;