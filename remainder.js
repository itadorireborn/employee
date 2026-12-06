
function sendEmployeeReminder() {
  // Employee details
  const employeeEmail = "employee@example.com";
  const employeeName = "Employee Name";

  // Email details
  const subject = "Friendly Reminder - Pending Task";

  const message = `
Hello ${employeeName},

This is a friendly reminder regarding your pending task.

Please complete the assigned work as soon as possible.

If you have already completed it, kindly ignore this reminder.

Thank you for your cooperation.

Best regards,
Management Team
`;

  // Send email
  MailApp.sendEmail({
    to: employeeEmail,
    subject: subject,
    body: message-anusha,
    name: "Management Team"
  });

  Logger.log("Reminder email sent to " + employeeEmail);
}
