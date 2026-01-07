public with sharing class AccountController {
    @AuraEnabled(cacheable=true)
    public static List<Account> getAccounts() {
        return [
            SELECT Id, Name, Industry, Type, Phone
            FROM Account
            ORDER BY CreatedDate DESC
            LIMIT 50
        ];
    }
    @AuraEnabled
    public static Id createAccount(String accountName, String industry) {
        if (String.isBlank(accountName)) {
            throw new AuraHandledException('Account Name is required');
        }

        Account acc = new Account(
            Name = accountName,
            Industry = industry
        );
        insert acc;
        return acc.Id;
    }
}
