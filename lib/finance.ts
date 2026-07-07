import type { Category } from "@/types/category";
import type { Transaction } from "@/types/transaction";

export function getMonthKey(value: string | Date) {
  const date = new Date(value);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function filterTransactionsByMonth(transactions: Transaction[], monthKey: string) {
  return transactions.filter((transaction) => getMonthKey(transaction.transactionDate) === monthKey);
}

export function calculateTotals(transactions: Transaction[]) {
  const income = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const expense = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  return {
    income,
    expense,
    balance: income - expense,
  };
}

export function getCategoryName(categories: Category[], categoryId: string) {
  return categories.find((category) => category.id === categoryId)?.name ?? "Uncategorized";
}

export function getCategoryTotals(transactions: Transaction[], categories: Category[]) {
  const expenseTransactions = transactions.filter((transaction) => transaction.type === "expense");
  const totalExpense = expenseTransactions.reduce((total, transaction) => total + transaction.amount, 0);

  return categories
    .filter((category) => category.type === "expense")
    .map((category) => {
      const amount = expenseTransactions
        .filter((transaction) => transaction.categoryId === category.id)
        .reduce((total, transaction) => total + transaction.amount, 0);

      return {
        category,
        amount,
        ratio: totalExpense > 0 ? amount / totalExpense : 0,
      };
    })
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount);
}

export function getRecentTransactions(transactions: Transaction[], limit = 5) {
  return [...transactions]
    .sort((a, b) => new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime())
    .slice(0, limit);
}

export function getMonthlyTrend(transactions: Transaction[]) {
  const keys = Array.from(new Set(transactions.map((transaction) => getMonthKey(transaction.transactionDate)))).sort();

  return keys.map((key) => {
    const monthTransactions = filterTransactionsByMonth(transactions, key);
    const totals = calculateTotals(monthTransactions);
    return { monthKey: key, ...totals };
  });
}

function getDaysInMonth(monthKey: string) {
  const [year, month] = monthKey.split("-").map(Number);
  return new Date(year, month, 0).getDate();
}

export function getDailyFlow(transactions: Transaction[], monthKey: string) {
  const daysInMonth = getDaysInMonth(monthKey);
  const monthTransactions = filterTransactionsByMonth(transactions, monthKey);

  return Array.from({ length: daysInMonth }, (_, index) => {
    const day = index + 1;
    const dailyTransactions = monthTransactions.filter((transaction) => new Date(transaction.transactionDate).getDate() === day);
    const totals = calculateTotals(dailyTransactions);

    return {
      day,
      label: String(day).padStart(2, "0"),
      income: totals.income,
      expense: totals.expense,
      net: totals.balance,
    };
  });
}

export function getCumulativeBalanceSeries(transactions: Transaction[], monthKey: string) {
  let runningBalance = 0;

  return getDailyFlow(transactions, monthKey).map((day) => {
    runningBalance += day.net;

    return {
      day: day.day,
      label: day.label,
      balance: runningBalance,
      income: day.income,
      expense: day.expense,
      net: day.net,
    };
  });
}
