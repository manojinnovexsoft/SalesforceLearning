public with sharing class ContactAuthController {

    @AuraEnabled
    public static Contact login(String email, String password) {
        List<Contact> conList = [
            SELECT Id, FirstName, LastName, Email
            FROM Contact
            WHERE Email = :email
            AND Password__c = :password
            LIMIT 1
        ];

        if (conList.isEmpty()) {
            throw new AuraHandledException('Invalid email or password');
        }
        return conList[0];
    }

    @AuraEnabled
    public static Contact signup(String firstName, String lastName, String email, String password) {

        List<Contact> existing = [
            SELECT Id FROM Contact WHERE Email = :email LIMIT 1
        ];
        if (!existing.isEmpty()) {
            throw new AuraHandledException('Email already registered');
        }

        Contact con = new Contact(
            FirstName = firstName,
            LastName  = lastName,
            Email     = email,
            Password__c = password
        );
        insert con;
        return con;
    }
}
