const AppConfig = Object.freeze({

  webhookUrl: Configuration.get("N8N_WEBHOOK_URL"),

  webhookSecret: Configuration.get("N8N_WEBHOOK_SECRET"),

  gmailLabelName: Configuration.get("GMAIL_LABEL_NAME"),

  gmailProcessedLabel: Configuration.get("GMAIL_PROCESSED_LABEL"),

  gmailMaxEmails: Configuration.getNumber("GMAIL_MAX_EMAILS"),

  environment: Configuration.get("APP_ENVIRONMENT"),

  n8n: Configuration.getJson("GMAIL_LABELS")

});