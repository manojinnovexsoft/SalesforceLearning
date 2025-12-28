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
}
