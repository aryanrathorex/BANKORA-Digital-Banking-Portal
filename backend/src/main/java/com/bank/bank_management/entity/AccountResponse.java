package com.bank.bank_management.entity;

public class AccountResponse {

    private Long id;
    private String name;
    private String email;
    private String phone;
    private Long accountNumber;
    private double balance;

    public AccountResponse(BankUser user) {
        this.id = user.getId();
        this.name = user.getName();
        this.email = user.getEmail();
        this.phone = user.getPhone();
        this.accountNumber = user.getAccountNumber();
        this.balance = user.getBalance();
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }

    public Long getAccountNumber() {
        return accountNumber;
    }

    public double getBalance() {
        return balance;
    }
}
