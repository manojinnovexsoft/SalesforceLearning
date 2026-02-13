public with sharing class MultiUserEmailController {

    @AuraEnabled
    public static void sendEmailToUsers(List<Id> userIds, String subject, String body) {

        if(userIds == null || userIds.isEmpty()) {
            throw new AuraHandledException('Please select at least one user.');
        }

        List<User> users = [SELECT Id, Email FROM User WHERE Id IN :userIds AND Email != NULL];

        List<String> emailList = new List<String>();
        for(User u : users){
            emailList.add(u.Email);
        }

        if(emailList.isEmpty()){
            throw new AuraHandledException('No valid email addresses found.');
        }

        Messaging.SingleEmailMessage mail = new Messaging.SingleEmailMessage();
        mail.setToAddresses(emailList);
        mail.setSubject(subject);
        mail.setPlainTextBody(body);
        mail.setSaveAsActivity(false);

        Messaging.sendEmail(new List<Messaging.SingleEmailMessage>{mail});
    }

    @AuraEnabled(cacheable=true)
    public static List<User> searchUsers(String searchKey){
        return [
            SELECT Id, Name, Email 
            FROM User 
            WHERE Name LIKE :('%' + searchKey + '%')
            AND IsActive = true
            LIMIT 10
        ];
    }
}
