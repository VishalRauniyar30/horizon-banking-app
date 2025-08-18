"use server";

import { ID, Models, Query } from "node-appwrite";

import { createAdminClient } from "../appwrite";
import { parseStringify } from "../utils";


const {
    APPWRITE_DATABASE_ID: DATABASE_ID,
    APPWRITE_TRANSACTION_COLLECTION_ID: TRANSACTION_COLLECTION_ID,
} = process.env;

type Transaction = Models.Document & {
    id: string;
    $id: string;
    name: string;
    paymentChannel: string;
    accountId: string;
    amount: number;
    pending: boolean;
    category: string;
    date: string;
    image: string;
    type: string;
    $createdAt: string;
    channel: string;
    senderBankId: string;
    receiverBankId: string;
};

export async function createTransaction (transaction: CreateTransactionProps) {
    try {
        const { database } = await createAdminClient();
        const newTransaction = await database.createDocument(
            DATABASE_ID!,
            TRANSACTION_COLLECTION_ID!,
            ID.unique(),
            {
                channel: 'online',
                category: 'Transfer',
                ...transaction
            }
        );

        return parseStringify(newTransaction);
    } catch (error) {
        console.log(error);
    }
}

export async function getTransactionsByBankId ({ bankId }: getTransactionsByBankIdProps) {
    try {
        const { database } = await createAdminClient();

        const senderTransactions = await database.listDocuments<Transaction>(
            DATABASE_ID!,
            TRANSACTION_COLLECTION_ID!,
            [Query.equal('senderBankId', bankId)]
        );

        const receiverTransactions = await database.listDocuments<Transaction>(
            DATABASE_ID!,
            TRANSACTION_COLLECTION_ID!,
            [Query.equal('receiverBankId', bankId)]
        );

        const transactions = {
            total: senderTransactions.total + receiverTransactions.total,
            documents: [
                ...senderTransactions.documents,
                ...receiverTransactions.documents
            ]
        };

        return parseStringify(transactions);
    } catch (error) {
        console.log(error);
    }
}