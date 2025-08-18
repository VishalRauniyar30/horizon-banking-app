"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import { createTransfer } from "@/lib/actions/dwolla.actions";
import { createTransaction } from "@/lib/actions/transaction.actions";
import { getBank, getBankByAccountId } from "@/lib/actions/user.actions";
import { decryptId, formSchema } from "@/lib/utils";
import { 
    Form, FormControl, FormDescription, 
    FormField, FormItem, FormLabel, FormMessage 
} from "./ui/form";
import BankDropdown from "./BankDropdown";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const PaymentTransferForm = ({ accounts }: PaymentTransferFormProps) => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            amount: "",
            senderBank: "",
            sharableId: "",
        }
    });

    const handleSubmit = async (data: z.infer<typeof formSchema>) => {
        setIsLoading(true);
        try {
            const receiverAccountId = decryptId(data.sharableId);
            const receiverBank = await getBankByAccountId({
                accountId: receiverAccountId
            });

            const senderBank = await getBank({ documentId: data.senderBank });

            const transferParams = {
                sourceFundingSourceUrl: senderBank?.fundingSourceUrl ?? "",
                destinationFundingSourceUrl: receiverBank?.fundingSourceUrl,
                amount: data.amount,
            };
            //create transfer

            const transfer = await createTransfer(transferParams);

            if(transfer) {
                const transaction = {
                    name: data.name,
                    amount: data.amount,
                    //@ts-expect-error senderId have $id
                    senderId: senderBank?.userId?.$id ?? "",
                    senderBankId: senderBank?.$id ?? "",
                    receiverId: receiverBank?.userId?.$id ?? "",
                    receiverBankId: receiverBank?.$id ?? "",
                    email: data.email,
                };

                const newTransaction = await createTransaction(transaction);

                if(newTransaction){
                    form.reset();
                    router.push("/");
                }
            }
        } catch (error) {
            console.error("Submitting create transfer request failed: ", error);
        } finally{
            setIsLoading(false);
        }
    };

    return (
        <Form { ...form }>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="flex flex-col">
                <FormField
                    control={form.control}
                    name="senderBank"
                    render={() => (
                        <FormItem className="border-t border-[#EAECF0]">
                            <div className="flex w-full max-w-[850px] flex-col gap-3 md:flex-row lg:gap-8 pb-6 pt-5">
                                <div className="flex w-full max-w-[280px] flex-col gap-2">
                                    <FormLabel className="text-[14px] leading-[20px] font-medium text-[#344054]">
                                        Select Source Bank
                                    </FormLabel>
                                    <FormDescription className="text-[12px] leading-[16px] font-normal text-[#475467]">
                                        Select the bank account you want to tranfer funds from
                                    </FormDescription>
                                </div>
                                <div className="flex w-full flex-col">
                                    <FormControl>
                                        <BankDropdown 
                                            accounts={accounts}
                                            setValue={form.setValue}
                                            otherStyles="!w-full"
                                        />
                                    </FormControl>
                                    <FormMessage className="text-[12px] leading-[16px] text-red-500" />
                                </div>
                            </div>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem className="border-t border-[#EAECF0]">
                            <div className="flex w-full max-w-[850px] flex-col gap-3 md:flex-row lg:gap-8 pb-6 pt-5">
                                <div className="flex w-full max-w-[280px] flex-col gap-2">
                                    <FormLabel className="text-[14px] leading-[20px] font-medium text-[#344054]">
                                        Transfer Note (Optional)
                                    </FormLabel>
                                    <FormDescription className="text-[12px] leading-[16px] font-normal text-[#475467]">
                                        Please provide any additional information or instructions related to the transfer
                                    </FormDescription>
                                </div>
                                <div className="flex w-full flex-col">
                                    <FormControl>
                                        <Textarea
                                            placeholder="Write a short note here"
                                            className="text-[16px] leading-[24px] placeholder:text-[16px] placehoder:leading-[24px] rounded-lg border border-gray-300 text-gray-900 placeholder:text-gray-500"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage className="text-[12px] leading-[16px] text-red-500" />
                                </div>
                            </div>
                        </FormItem>
                    )}
                />
                <div className="flex flex-col gap-1 border-t border-gray-200 pb-5 pt-6">
                    <h2 className="text-[18px] leading-[26px] font-semibold text-gray-900">
                        Bank account details
                    </h2>
                    <p className="text-[16px] leading-[24px] font-normal text-gray-600">
                        Enter the bank account details of the recipient
                    </p>
                </div>
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem className="border-t border-[#EAECF0]">
                            <div className="flex w-full max-w-[850px] flex-col gap-3 md:flex-row lg:gap-8 py-5">
                                <FormLabel className="text-[14px] w-full max-w-[280px] leading-[20px] font-medium text-[#344054]">
                                    Recipient&apos;s Email Address
                                </FormLabel>
                                <div className="flex w-full flex-col">
                                    <FormControl>
                                        <Input 
                                            placeholder="xyz@gmail.com"
                                            className="text-[16px] leading-[24px] placeholder:text-[16px] placehoder:leading-[24px] rounded-lg border border-gray-300 text-gray-900 placeholder:text-gray-500"
                                            { ...field }
                                        />
                                    </FormControl>
                                    <FormMessage className="text-[12px] leading-[16px] text-red-500" />
                                </div>
                            </div>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="sharableId"
                    render={({ field }) => (
                        <FormItem className="border-t border-[#EAECF0]">
                            <div className="flex w-full max-w-[850px] flex-col gap-3 md:flex-row lg:gap-8 pb-6 pt-5">
                                <FormLabel className="text-[14px] w-full max-w-[280px] leading-[20px] font-medium text-[#344054]">
                                    Receiver&apos;s Plaid Sharable Id
                                </FormLabel>
                                <div className="flex w-full flex-col">
                                    <FormControl>
                                        <Input 
                                            placeholder="Enter the public account number"
                                            className="text-[16px] leading-[24px] placeholder:text-[16px] placehoder:leading-[24px] rounded-lg border border-gray-300 text-gray-900 placeholder:text-gray-500"
                                            { ...field }
                                        />
                                    </FormControl>
                                    <FormMessage className="text-[12px] leading-[16px] text-red-500" />
                                </div>
                            </div>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                        <FormItem className="border-t border-[#EAECF0]">
                            <div className="flex w-full max-w-[850px] flex-col gap-3 md:flex-row lg:gap-8 pb-6 pt-5">
                                <FormLabel className="text-[14px] w-full max-w-[280px] leading-[20px] font-medium text-[#344054]">
                                    Enter The Amount
                                </FormLabel>
                                <div className="flex w-full flex-col">
                                    <FormControl>
                                        <Input 
                                            placeholder="ex: 5.00"
                                            className="text-[16px] leading-[24px] placeholder:text-[16px] placehoder:leading-[24px] rounded-lg border border-gray-300 text-gray-900 placeholder:text-gray-500"
                                            { ...field }
                                        />
                                    </FormControl>
                                    <FormMessage className="text-[12px] leading-[16px] text-red-500" />
                                </div>
                            </div>
                        </FormItem>
                    )}
                />
                <div className="mt-5 flex w-full max-w-[850px] gap-3 border-gray-200 py-5">
                    <Button type="submit" className="text-[14px] leading-[20px] w-full bg-black-gradient font-semibold text-white shadow-form">
                        {isLoading ? (
                            <>
                                <Loader2 size={20} className="animate-spin" /> &nbsp; Sending...
                            </>
                        ) : (
                            "Transfer Funds"
                        )}
                    </Button>
                </div>
            </form>
        </Form>
    )
}

export default PaymentTransferForm