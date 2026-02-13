public with sharing class MessageController {

    @AuraEnabled
    public static void sendMessage(
        List<Id> userIds,
        String subject,
        String body,
        List<FileWrapper> files
    ) {

        if(userIds == null || userIds.isEmpty()){
            throw new AuraHandledException('Please select at least one recipient.');
        }

        if(String.isBlank(subject)){
            throw new AuraHandledException('Subject is required.');
        }

        if(String.isBlank(body)){
            throw new AuraHandledException('Message body is required.');
        }

        List<User> users = [
            SELECT Email
            FROM User
            WHERE Id IN :userIds
            AND IsActive = true
            AND Email != NULL
        ];

        if(users.isEmpty()){
            throw new AuraHandledException('No valid email addresses found.');
        }

        List<String> emailAddresses = new List<String>();
        for(User u : users){
            emailAddresses.add(u.Email);
        }

        List<Messaging.EmailFileAttachment> emailAttachments =
            new List<Messaging.EmailFileAttachment>();

        // 🔥 SAFE attachment handling
        if(files != null){
            for(FileWrapper file : files){

                if(file == null || String.isBlank(file.base64Data)){
                    continue; // skip bad file safely
                }

                Blob bodyBlob =
                    EncodingUtil.base64Decode(file.base64Data);

                Messaging.EmailFileAttachment attachment =
                    new Messaging.EmailFileAttachment();

                attachment.setFileName(file.fileName);
                attachment.setBody(bodyBlob);

                emailAttachments.add(attachment);
            }
        }

        Messaging.SingleEmailMessage mail =
            new Messaging.SingleEmailMessage();

        mail.setToAddresses(emailAddresses);
        mail.setSubject(subject);
        mail.setHtmlBody(body);
        mail.setFileAttachments(emailAttachments);
        mail.setSaveAsActivity(false);

        Messaging.sendEmail(new List<Messaging.SingleEmailMessage>{mail});
    }

    public class FileWrapper {
        @AuraEnabled public String fileName;
        @AuraEnabled public String base64Data;
    }

    @AuraEnabled(cacheable=true)
    public static List<User> searchUsers(String keyword){

        if(String.isBlank(keyword)){
            return new List<User>();
        }

        return [
            SELECT Id, Name
            FROM User
            WHERE Name LIKE :('%' + keyword + '%')
            AND IsActive = true
            LIMIT 10
        ];
    }
}
