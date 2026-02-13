public with sharing class MultipleAccountCreatioin {
    
    @AuraEnabled
    public static void createAccounts(List<Account> accountList) {

        if (accountList == null || accountList.isEmpty()) {
            throw new AuraHandledException('No account data received.');
        }

        List<Account> accountsToInsert = new List<Account>();

        for (Account acc : accountList) {

            // Basic validation
            if (String.isBlank(acc.Name)) {
                continue;
            }

            Account newAcc = new Account(
                Name  = acc.Name,
                Phone = acc.Phone
            );

            accountsToInsert.add(newAcc);
        }

        if (!accountsToInsert.isEmpty()) {
            insert accountsToInsert;
        }
    }
}