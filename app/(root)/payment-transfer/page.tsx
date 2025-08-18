import { redirect } from 'next/navigation';

import { getAccounts } from '@/lib/actions/bank.actions';
import { getLoggedInUser } from '@/lib/actions/user.actions';
import HeaderBox from '@/components/HeaderBox';
import PaymentTransferForm from '@/components/PaymentTransferForm';

const PaymentTransfer = async() => {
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
        const accountsData = accounts?.data;
    return (
        <section className='no-scrollbar flex flex-col overflow-y-scroll bg-[#FCFCFD] p-8 md:max-h-screen xl:py-12'>
            <HeaderBox 
                title="Payment Transfer"
                subtext="Please provide any specific details or notes related to the payment transfer"
            />
            <section className='size-full pt-5'>
                <PaymentTransferForm accounts={accountsData} />
            </section>
        </section>
    )
}

export default PaymentTransfer