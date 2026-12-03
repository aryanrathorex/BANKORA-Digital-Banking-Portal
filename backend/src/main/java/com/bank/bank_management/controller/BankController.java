package com.bank.bank_management.controller;

import com.bank.bank_management.entity.AccountResponse;
import com.bank.bank_management.entity.BankUser;
import com.bank.bank_management.entity.Transaction;
import com.bank.bank_management.service.BankService;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class BankController {

    private final BankService bankService;

    public BankController(BankService bankService) {
        this.bankService = bankService;
    }

    @PostMapping("/auth/register")
    public Map<String, Object> register(@RequestBody BankUser user) {
        BankUser savedUser = bankService.register(user);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Account created successfully");
        response.put("accountNumber", savedUser.getAccountNumber());
        return response;
    }

    @PostMapping("/auth/login")
    public AccountResponse login(@RequestBody Map<String, String> loginData) {
        return new AccountResponse(bankService.login(loginData.get("email"), loginData.get("password")));
    }

    @GetMapping("/accounts/{id}")
    public AccountResponse getAccount(@PathVariable Long id) {
        return new AccountResponse(bankService.getUser(id));
    }

    @PostMapping("/accounts/{id}/deposit")
    public AccountResponse deposit(@PathVariable Long id, @RequestBody Map<String, Double> request) {
        return new AccountResponse(bankService.deposit(id, request.get("amount")));
    }

    @PostMapping("/accounts/{id}/withdraw")
    public AccountResponse withdraw(@PathVariable Long id, @RequestBody Map<String, Double> request) {
        return new AccountResponse(bankService.withdraw(id, request.get("amount")));
    }

    @GetMapping("/accounts/{id}/transactions")
    public List<Transaction> getTransactions(@PathVariable Long id) {
        return bankService.getTransactions(id);
    }
}
