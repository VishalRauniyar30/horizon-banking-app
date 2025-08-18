import { redirect } from "next/navigation";

import BankCard from "@/components/BankCard";
import HeaderBox from "@/components/HeaderBox";
import { getAccounts } from "@/lib/actions/bank.actions";
import { getLoggedInUser } from "@/lib/actions/user.actions"

async function MyBanks() {

    const loggedIn = await getLoggedInUser();
    if(!loggedIn) {
        redirect("/sign-in");
    }

    const accounts = await getAccounts({
        userId: loggedIn?.$id
    });

    return (
        <section className="flex">
            <div className="flex h-screen max-h-screen w-full flex-col gap-8 bg-[#FCFCFD] p-8 xl:py-12">
                <HeaderBox 
                    title="My Bank Accounts"
                    subtext="Effortlessly mamage your banking activties"
                />
                <div className="space-y-4">
                    <h2 className="text-[18px] leading-[26px] font-semibold text-[#101828]">
                        My Cards
                    </h2>
                    <div className="flex flex-wrap gap-6">
                        {accounts && accounts.data.map((a: Account) => (
                            <BankCard 
                                key={a.id}
                                account={a}
                                userName={`${loggedIn.firstName} ${loggedIn.lastName}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default MyBanks