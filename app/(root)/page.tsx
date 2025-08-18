import { redirect } from 'next/navigation';

import HeaderBox from '@/components/HeaderBox';
import RecentTransactions from '@/components/RecentTransactions';
import RightSidebar from '@/components/RightSidebar';
import TotalBalanceBox from '@/components/TotalBalanceBox';
import { getAccount, getAccounts } from '@/lib/actions/bank.actions';
import { getLoggedInUser } from '@/lib/actions/user.actions';

const Home = async({ searchParams }: SearchParamProps) => {
    const resParams = await searchParams;
    const { id, page } = resParams;
    const currentPage = Number(page as string) || 1;

    const loggedIn = await getLoggedInUser();

    if(!loggedIn){
        redirect("/");
    }
    const accounts = await getAccounts({
        userId: loggedIn?.$id
    })

    if(!accounts) {
        return;
    }

    const accountsData = accounts.data;
    const appwriteItemId = (id as string) || accountsData[0].appwriteItemId;

    const account = await getAccount({ appwriteItemId });
    
    return (
        <section className='no-scrollbar flex w-full flex-row max-xl:max-h-screen max-xl:overflow-y-scroll'>
            <div className='no-scrollbar flex w-full flex-1 flex-col gap-8 px-5 sm:px-8 py-7 lg:py-12 xl:max-h-screen xl:overflow-y-scroll'>
                <header className='flex flex-col justify-between gap-8'>
                    <HeaderBox
                        type='greeting'
                        title='Welcome'
                        user={loggedIn?.firstName || 'Guest'}
                        subtext='Access and manage your account and transactions efficiently'
                    />
                    <TotalBalanceBox 
                        accounts={accountsData}
                        totalBanks={accounts.totalBanks}
                        totalCurrentBalance={accounts.totalCurrentBalance}
                    />
                </header>
                <RecentTransactions
                    accounts={accountsData}
                    //@ts-expect-error transactions cannot be undefined
                    transactions={account?.transactions}
                    appwriteItemId={appwriteItemId}
                    page={currentPage}
                    />
            </div>
            <RightSidebar
                user={loggedIn}
                //@ts-expect-error transactions cannot be undefined
                transactions={account?.transactions}
                banks={accountsData?.slice(0, 2)}
            />
        </section>
    );
};

export default Home;