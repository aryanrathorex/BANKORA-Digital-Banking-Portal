package com.bank.bank_management.service;

import com.bank.bank_management.entity.BankUser;
import com.bank.bank_management.entity.Transaction;
import com.bank.bank_management.repository.BankUserRepository;
import com.bank.bank_management.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BankService {

    private final BankUserRepository bankUserRepository;
    private final TransactionRepository transactionRepository;

    public BankService(BankUserRepository bankUserRepository,
                       TransactionRepository transactionRepository) {
        this.bankUserRepository = bankUserRepository;
        this.transactionRepository = transactionRepository;
    }

    public BankUser register(BankUser user) {
        if (bankUserRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        if (user.getBalance() < 0) {
            throw new RuntimeException("Initial deposit cannot be negative");
        }

        BankUser savedUser = bankUserRepository.save(user);
        savedUser.setAccountNumber(100000L + savedUser.getId());
        savedUser = bankUserRepository.save(savedUser);

        if (savedUser.getBalance() > 0) {
            saveTransaction(savedUser.getAccountNumber(), "DEPOSIT", savedUser.getBalance(), savedUser.getBalance());
        }

        return savedUser;
    }

    public BankUser login(String email, String password) {
        BankUser user = bankUserRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Invalid email or password");
        }

        return user;
    }

    public BankUser getUser(Long id) {
        return bankUserRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Account not found"));
    }

    public BankUser deposit(Long id, double amount) {
        if (amount <= 0) {
            throw new RuntimeException("Deposit amount must be greater than zero");
        }

        BankUser user = getUser(id);
        user.setBalance(user.getBalance() + amount);
        BankUser updatedUser = bankUserRepository.save(user);

        saveTransaction(updatedUser.getAccountNumber(), "DEPOSIT", amount, updatedUser.getBalance());
        return updatedUser;
    }

    public BankUser withdraw(Long id, double amount) {
        if (amount <= 0) {
            throw new RuntimeException("Withdraw amount must be greater than zero");
        }

        BankUser user = getUser(id);

        if (amount > user.getBalance()) {
            throw new RuntimeException("Insufficient balance");
        }

        user.setBalance(user.getBalance() - amount);
        BankUser updatedUser = bankUserRepository.save(user);

        saveTransaction(updatedUser.getAccountNumber(), "WITHDRAW", amount, updatedUser.getBalance());
        return updatedUser;
    }

    public List<Transaction> getTransactions(Long id) {
        BankUser user = getUser(id);
        return transactionRepository.findByAccountNumberOrderByDateDesc(user.getAccountNumber());
    }

    private void saveTransaction(Long accountNumber, String type, double amount, double balance) {
        Transaction transaction = new Transaction();
        transaction.setAccountNumber(accountNumber);
        transaction.setType(type);
        transaction.setAmount(amount);
        transaction.setBalance(balance);
        transaction.setDate(LocalDateTime.now());
        transactionRepository.save(transaction);
    }
}
