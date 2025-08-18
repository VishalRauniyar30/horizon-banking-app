export const sidebarLinks = [
    {
        imgURL: "/icons/home.svg",
        route: "/",
        label: "Home",
    },
    {
        imgURL: "/icons/dollar-circle.svg",
        route: "/my-banks",
        label: "My Banks",
    },
    {
        imgURL: "/icons/transaction.svg",
        route: "/transaction-history",
        label: "Transaction History",
    },
    {
        imgURL: "/icons/money-send.svg",
        route: "/payment-transfer",
        label: "Transfer Funds",
    },
];

// good_user / good_password - Bank of America
export const TEST_USER_ID = "6627ed3d00267aa6fa3e";

// custom_user -> Chase Bank
// export const TEST_ACCESS_TOKEN =
//   "access-sandbox-da44dac8-7d31-4f66-ab36-2238d63a3017";

// custom_user -> Chase Bank
export const TEST_ACCESS_TOKEN = 
    "access-sandbox-229476cf-25bc-46d2-9ed5-fba9df7a5d63";

export const ITEMS = [
    {
        id: "6624c02e00367128945e", // appwrite item Id
        accessToken: "access-sandbox-83fd9200-0165-4ef8-afde-65744b9d1548",
        itemId: "VPMQJKG5vASvpX8B6JK3HmXkZlAyplhW3r9xm",
        userId: "6627ed3d00267aa6fa3e",
        accountId: "X7LMJkE5vnskJBxwPeXaUWDBxAyZXwi9DNEWJ",
    },
    {
        id: "6627f07b00348f242ea9", // appwrite item Id
        accessToken: "access-sandbox-74d49e15-fc3b-4d10-a5e7-be4ddae05b30",
        itemId: "Wv7P6vNXRXiMkoKWPzeZS9Zm5JGWdXulLRNBq",
        userId: "6627ed3d00267aa6fa3e",
        accountId: "x1GQb1lDrDHWX4BwkqQbI4qpQP1lL6tJ3VVo9",
    },
];

export const topCategoryStyles = {
  // Original categories with light backgrounds
    "Food and Drink": {
        bg: "bg-[#F5FAFF]",
        circleBg: "bg-[#D1E9FF]",
        text: {
        main: "text-[#194185]",
        count: "text-[#175CD3]",
        },
        progress: {
        bg: "bg-[#E0F2FE]",
        indicator: "bg-[#38BDF8]",
        },
        icon: "/icons/monitor.svg",
    },
    Travel: {
        bg: "bg-[#F6FEF9]",
        circleBg: "bg-[#D1FADF]",
        text: {
        main: "text-[#054F31]",
        count: "text-[#027A48]",
        },
        progress: {
        bg: "bg-[#D1FAE5]",
        indicator: "bg-[#22D3EE]",
        },
        icon: "/icons/coins.svg",
    },
    default: {
        bg: "bg-[#FEF6FB]",
        circleBg: "bg-[#FCE7F6]",
        text: {
        main: "text-[#851651]",
        count: "text-[#C11574]",
        },
        progress: {
        bg: "bg-[#FCE7F6]",
        indicator: "bg-[#F472B6]",
        },
        icon: "/icons/shopping-bag.svg",
    },

    // Additional categories from transactionCategoryStyles not in original topCategoryStyles:

    "Loan Payments": {
        bg: "bg-[#ECFDF3]",        // very light green background
        circleBg: "bg-[#BBF7D0]",  // soft green circle
        text: {
        main: "text-[#047857]",
        count: "text-[#065F46]",
        },
        progress: {
        bg: "bg-[#D1FAE5]",
        indicator: "bg-[#22C55E]",
        },
        icon: "/icons/shopping-bag.svg", // placeholder icon, replace as appropriate
    },

    "Income": {
        bg: "bg-[#D1FAE5]",        // light mint green
        circleBg: "bg-[#A7F3D0]",  // pastel green circle
        text: {
        main: "text-[#065F46]",
        count: "text-[#047857]",
        },
        progress: {
        bg: "bg-[#BBF7D0]",
        indicator: "bg-[#22C55E]",
        },
        icon: "/icons/shopping-bag.svg", // placeholder icon, replace as appropriate
    },

    "Transportation": {
        bg: "bg-[#FFE4E6]",        // light pink/red tinted background
        circleBg: "bg-[#FECACA]",  // pale red circle
        text: {
        main: "text-[#991B1B]",
        count: "text-[#B91C1C]",
        },
        progress: {
        bg: "bg-[#FCA5A5]",
        indicator: "bg-[#B91C1C]",
        },
        icon: "/icons/shopping-bag.svg", // placeholder icon
    },

    "General Merchandise": {
        bg: "bg-[#FFFBEB]",        // pale yellow background
        circleBg: "bg-[#FEF3C7]",
        text: {
        main: "text-[#92400E]",
        count: "text-[#B45309]",
        },
        progress: {
        bg: "bg-[#FDE68A]",
        indicator: "bg-[#D97706]",
        },
        icon: "/icons/shopping-bag.svg", // placeholder icon
    },
    // Add this to topCategoryStyles:
    "Transfer": {
    bg: "bg-[#EFF6FF]",           // Light pastel blue
    circleBg: "bg-[#DBEAFE]",     // Lighter blue for icon background
    text: {
        main: "text-[#1E40AF]",     // Strong blue text
        count: "text-[#2563EB]",    // Accent blue count
    },
    progress: {
        bg: "bg-[#BFDBFE]",         // Light blue progress track
        indicator: "bg-[#3B82F6]",  // Bright blue indicator
    },
    icon: "/icons/shopping-bag.svg",  // Replace with your transfer icon
    }

};


export const transactionCategoryStyles = {
    "Food And Drink": {
        borderColor: "border-[#DD2590]",
        backgroundColor: "bg-[#EE46BC]",
        textColor: "text-[#C11574]",
        chipBackgroundColor: "bg-inherit",
    },
    "Loan Payments": {
        borderColor: "border-[#065F46]",          // dark green border
        backgroundColor: "bg-[#16a34a]",          // dark green background
        textColor: "text-[#065F46]",              // dark green text
        chipBackgroundColor: "bg-inherit",
    },
    "Income": {
        borderColor: "border-[#A7F3D0]",          // light green border
        backgroundColor: "bg-[#A7F3D0]",          // light green background
        textColor: "text-[#047857]",              // green text for contrast
        chipBackgroundColor: "bg-inherit",
    },
    "Transfer": {
        borderColor: "border-[#3B82F6]",         // Bright blue border
        backgroundColor: "bg-[#DBEAFE]",         // Light blue background
        textColor: "text-[#1E40AF]",             // Strong blue text
        chipBackgroundColor: "bg-inherit",
    },
    "Transportation": {
        borderColor: "border-[#b91c1c]",
        backgroundColor: "bg-[#b91c1c]",
        textColor: "text-[#b91c1c]",
        chipBackgroundColor: "bg-inherit",
    },
    "Processing": {
        borderColor: "border-[#F2F4F7]",
        backgroundColor: "bg-[#667085]",
        textColor: "text-[#344054]",
        chipBackgroundColor: "bg-[#F2F4F7]",
    },
    "Success": {
        borderColor: "border-[#12B76A]",
        backgroundColor: "bg-[#12B76A]",
        textColor: "text-[#027A48]",
        chipBackgroundColor: "bg-[#ECFDF3]",
    },
    "Travel": {
        borderColor: "border-[#0047AB]",
        backgroundColor: "bg-[#2E90FA]",
        textColor: "text-[#175CD3]",
        chipBackgroundColor: "bg-[#ECFDF3]",
    },
    "General Merchandise": {
        borderColor: "border-[#F79009]",
        backgroundColor: "bg-[#FEC84B]",
        textColor: "text-[#B54708]",
        chipBackgroundColor: "bg-inherit",
    },
    default: {
        borderColor: "",
        backgroundColor: "bg-[#2E90FA]",
        textColor: "text-[#175CD3]",
        chipBackgroundColor: "bg-inherit",
    },
};

