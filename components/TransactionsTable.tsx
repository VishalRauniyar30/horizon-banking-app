import { transactionCategoryStyles } from '@/constants'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { cn, formatAmount, formatDateTime, getTransactionStatus, removeSpecialCharacters } from '@/lib/utils'

function formatCategory(category: string): string {
    return category
    .toLowerCase()
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
const CategoryBadge = ({ category }: CategoryBadgeProps) => {
    const formattedCategory = formatCategory(category);
    const { borderColor, backgroundColor, textColor, chipBackgroundColor } = transactionCategoryStyles[formattedCategory as keyof typeof transactionCategoryStyles] || transactionCategoryStyles.default;
    return (
        <div className={cn("flex justify-center items-center truncate w-fit gap-1 rounded-2xl border-[1.5px] py-[2px] pl-1.5 pr-2", borderColor, chipBackgroundColor)}>
            <div className={cn("size-2 rounded-full", backgroundColor)} />
            <p className={cn("text-[12px] font-medium", textColor)}>{formattedCategory}</p>
        </div>
    );
};

const TransactionsTable = ({ transactions }: TransactionTableProps) => {
    return (
        <Table>
            <TableHeader className='bg-[#f9fafb]'>
                <TableRow>
                    <TableHead className='px-2'>Transaction</TableHead>
                    <TableHead className='px-2'>Amount</TableHead>
                    <TableHead className='px-2'>Status</TableHead>
                    <TableHead className='px-2'>Date</TableHead>
                    <TableHead className='px-2 max-md:hidden'>Channel</TableHead>
                    <TableHead className='px-2 max-md:hidden'>Category</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {transactions.map((t: Transaction) => {
                    const status = getTransactionStatus(new Date(t.date));
                    const amount = formatAmount(t.amount);
                    
                    const isDebit = t.type === 'debit';
                    return (
                        <TableRow key={t.id} className={`${isDebit || amount[0] === '-' ? 'bg-[#fffbfa]' : "bg-[#f6fef9] !over:bg-none !border-b-DEFAULT"}`}>
                            <TableCell className='max-w-[250px] pl-2 pr-10'>
                                <div className='flex items-center gap-3'>
                                    <h1 className='text-[14px] leading-[20px] truncate font-semibold text-[#344054]'>
                                        {removeSpecialCharacters(t.name)}
                                    </h1>
                                </div>
                            </TableCell>
                            <TableCell className={`pl-2 pr-10 font-semibold ${
                                    isDebit || amount[0] === '-' ? 'text-[#f04438]' : 'text-[#039855]'
                                }`}
                            >
                                {isDebit ? `-${amount}` : amount}
                            </TableCell>
                            <TableCell className='pl-2 pr-10'>
                                <CategoryBadge category={status} />
                            </TableCell>
                            <TableCell className='min-w-32 pl-2 pr-10'>
                                {formatDateTime(new Date(t.date)).dateTime}
                            </TableCell>
                            <TableCell className='pl-2 pr-10 capitalize min-w-24'>
                                {t.paymentChannel}
                            </TableCell>
                            <TableCell className='pl-2 pr-10 max-md:hidden'>
                                <CategoryBadge category={t.category} />
                            </TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
        </Table>
    )
}

export default TransactionsTable