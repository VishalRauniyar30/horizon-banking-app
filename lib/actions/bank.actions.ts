'use server';

import { CountryCode, TransactionsSyncRequest } from "plaid";
import { plaidClient } from "../plaid";
import { getBank, getBanks } from "./user.actions";
import { parseStringify } from "../utils";
import { getTransactionsByBankId } from "./transaction.actions";


export async function getAccounts ({ userId }: getAccountsProps) {
    try {
        //get banks from db
        const banks = await getBanks({ userId });

        const accounts = await Promise.all(
            (banks ?? []).map(async (bank) => {
                // get each account info from plaid
                const accountsResponse = await plaidClient.accountsGet({
                    access_token: bank.accessToken
                });
                const accountsData = accountsResponse.data.accounts[0];

                // get institution info from plaid
                const institution = await getInstitution({
                    institutionId: accountsResponse.data.item.institution_id!
                });

                const account = {
                    id: accountsData.account_id,
                    availableBalance: accountsData.balances.available!,
                    currentBalance: accountsData.balances.current!,
                    institutionId: institution!.institution_id,
                    name: accountsData.name,
                    officialName: accountsData.official_name!,
                    mask: accountsData.mask!,
                    type: accountsData.type as string,
                    subtype: accountsData.subtype! as string,
                    appwriteItemId: bank.$id,
                    shareableId: bank.shareableId
                };

                return account;
            })
        );

        const totalBanks = accounts.length;
        const totalCurrentBalance = accounts.reduce((total, account) => {
            return total + account.currentBalance;
        }, 0);
        return parseStringify({ data: accounts, totalBanks, totalCurrentBalance });

    } catch (error) {
        console.log(error);
    }
}

export async function getAccount({ appwriteItemId }: getAccountProps) {
    try {
        // get bank from db
        const bank = await getBank({ documentId: appwriteItemId });
        
        if (!bank || !bank.accessToken) {
            throw new Error("Bank document missing or no access token");
        }
        //get account info from plaid
        const accountsResponse = await plaidClient.accountsGet({
            access_token: bank.accessToken
        })

        const accountData = accountsResponse.data.accounts[0];

        //get tranfer transactions from appwrite
        const tranferTransactionsData = await getTransactionsByBankId({
            bankId: bank?.$id,
        });

        const transferTransactions = tranferTransactionsData?.documents.map((transferData: Transaction) => ({
            id: transferData.$id,
            name: transferData.name!,
            amount: transferData.amount!,
            date: transferData.$createdAt,
            paymentChannel: transferData.channel,
            category: transferData.category,
            type: transferData.senderBankId === bank.$id ? 'debit' : 'credit',
        })) ?? [];

        //get institution info from plaid

        const institution = await getInstitution({
            institutionId: accountsResponse.data.item.institution_id!
        });

        const transactions = await getTransactions({
            accessToken: bank?.accessToken,
        }) ?? [];

        const account = {
            id: accountData.account_id,
            availableBalance: accountData.balances.available!,
            currentBalance: accountData.balances.current!,
            institutionId: institution?.institution_id,
            name: accountData.name,
            officialName: accountData.official_name,
            mask: accountData.mask!,
            type: accountData.type as string,
            subtype: accountData.subtype! as string,
            appwriteItemId: bank.$id,
        };

        // sort transactions by date such that the most recent transaction is first
        const allTransactions = [...transactions, ...transferTransactions].sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );

        return parseStringify({
            data: account,
            transactions: allTransactions
        });

    } catch (error) {
        console.error("An error occurred while getting the account:", error);
    }
}

export async function getInstitution ({ institutionId } : getInstitutionProps) {
    try {
        const institutionResponse = await plaidClient.institutionsGetById({
            institution_id: institutionId,
            country_codes: ['US'] as CountryCode[],
        });

        const institution = institutionResponse.data.institution;

        return parseStringify(institution);
    } catch (error) {
        console.error("An error occurred while getting the accounts:", error);
    }
}


export async function getTransactions({ accessToken }: getTransactionsProps) {
    let hasMore = true;
    let transactions: Transaction[] = [];
    let cursor: string | null = null;
    try {
        while (hasMore) {
            const request: TransactionsSyncRequest = {
                access_token: accessToken,
                cursor: cursor || undefined,
            };
            const response = await plaidClient.transactionsSync(request);

            transactions = response.data.added.map((transaction) => ({
                id: transaction.transaction_id,
                name: transaction.name,
                paymentChannel: transaction.payment_channel,
                type: transaction.payment_channel,
                accountId: transaction.account_id,
                amount: transaction.amount,
                pending: transaction.pending,
                category: transaction.personal_finance_category ? transaction.personal_finance_category.primary : "Uncategorized",
                date: transaction.date,
                image: transaction.logo_url ?? "",
                $id: "",
                $createdAt: transaction.date ?? "", // or another date field
                channel: transaction.payment_channel ?? "",
                senderBankId: "", // or real value if available
                receiverBankId: "", // or real value if available
            })) ?? [];

            hasMore = response.data.has_more;
            cursor = response.data.next_cursor;
        }

        return parseStringify(transactions);

    } catch (error) {
        //@ts-expect-error error may have response
        if (error.response) {
            //@ts-expect-error error may have response
            console.error("Plaid error:", error.response.data);
        } else {
            console.error("Unknown error:", error);
        }
    }
}
