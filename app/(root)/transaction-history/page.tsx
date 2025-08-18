import { redirect } from 'next/navigation';

import HeaderBox from '@/components/HeaderBox';
import Pagination from '@/components/Pagination';
import TransactionsTable from '@/components/TransactionsTable';
import { getAccount, getAccounts } from '@/lib/actions/bank.actions';
import { getLoggedInUser } from '@/lib/actions/user.actions';
import { formatAmount } from '@/lib/utils';

const TransactionHistory = async({ searchParams }: SearchParamProps) => {
    const { id, page }  = await searchParams;

    const currentPage = Number(page as string) || 1;
    const loggedIn = await getLoggedInUser();

    if(!loggedIn) {
        redirect("/sign-in");
    }
    const accounts = await getAccounts({
        userId: loggedIn?.$id
    });

    if(!accounts) return;

    const accountsData = accounts.data;

    const appwriteItemId = (id as string) || accountsData[0].appwriteItemId;

    const account = await getAccount({ appwriteItemId });

    const rowsPerPage = 10;
    const totalPages = Math.ceil((account?.transactions.length ?? 0) / rowsPerPage);

    const indexOfLastTransaction = currentPage * rowsPerPage;
    const indexOfFirstTransaction = indexOfLastTransaction - rowsPerPage;

    const currentTransactions = account?.transactions.slice(
        indexOfFirstTransaction, indexOfLastTransaction
    );

    return (
        <div className='flex max-h-screen w-full flex-col gap-8 overflow-y-scroll bg-[#FCFCFD] p-8 xl:py-12'>
            <div className='flex w-full flex-col items-start justify-between gap-8 md:flex-row'>
                <HeaderBox 
                    title='Transaction History'
                    subtext='See your bank details and transactions'
                />
            </div>
            <div className='space-y-6'>
                <div className='flex flex-col justify-between gap-4 rounded-lg border-y bg-[#1570EF] px-4 py-5 md:flex-row'>
                    <div className='flex flex-col gap-2'>
                        <h2 className='text-[18px] leading-[26px] font-bold text-white'>
                            {account?.data.name}
                        </h2>
                        <p className='text-[14px] leading-[20px] text-[#F5FAFF]'> 
                            {account?.data.officialName}
                        </p>
                        <p className="text-[14px] leading-[20px] font-semibold tracking-[1.1px] text-white">
                            ●●●● ●●●● ●●●● {account?.data.mask}
                        </p>
                    </div>
                    <div className='flex items-center justify-center flex-col gap-2 rounded-md bg-[#F5FAFF]/20 px-4 py-2 text-white'>
                        <p className='text-[14px] leading-[20px]'>
                            Current Balance
                        </p>
                        <p className='text-[24px] leading-[32px] text-center font-bold'>
                            {formatAmount(account?.data.currentBalance ?? 0)}
                        </p>
                    </div>
                </div>
                <section className='flex w-full flex-col gap-6'>
                    <TransactionsTable
                    //@ts-expect-error transactions cannot be undefined
                        transactions={currentTransactions}
                    />
                    {totalPages > 1 && (
                        <div className='my-4 w-full'>
                            <Pagination totalPages={totalPages} page={currentPage} />
                        </div>
                    )}
                </section>
            </div>
        </div>
    )
}

export default TransactionHistory