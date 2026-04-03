export interface PasswordResetData {
  username: string;
  tempPassword: string;
  appName?: string;
}

export function passwordResetHtml(data: PasswordResetData): string {
  const app = data.appName || "Aethera";
  return `<!DOCTYPE html>
<html lang="de">
<head><meta charset="UTF-8"><title>Passwort zurückgesetzt</title></head>
<body style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;color:#18181b">
  <h1 style="font-size:24px;margin-bottom:8px">Passwort zurückgesetzt</h1>
  <p>Hallo <strong>${data.username}</strong>,</p>
  <p>dein Passwort wurde von einem Administrator zurückgesetzt. Dein neues temporäres Passwort lautet:</p>
  <table style="background:#f4f4f5;border-radius:8px;padding:16px;width:100%;margin:16px 0">
    <tr>
      <td style="color:#71717a;width:160px">Temporäres Passwort</td>
      <td><strong style="font-family:monospace;font-size:15px">${data.tempPassword}</strong></td>
    </tr>
  </table>
  <p>Bitte ändere dein Passwort nach dem nächsten Login.</p>
  <p>Falls du diese Aktion nicht erwartet hast, wende dich bitte sofort an einen Administrator.</p>
  <p style="color:#71717a;font-size:12px;margin-top:32px">${app}</p>
</body>
</html>`;
}

export function passwordResetText(data: PasswordResetData): string {
  const app = data.appName || "Aethera";
  return `Passwort zurückgesetzt – ${app}

Hallo ${data.username},

dein Passwort wurde von einem Administrator zurückgesetzt.

  Temporäres Passwort: ${data.tempPassword}

Bitte ändere dein Passwort nach dem nächsten Login.
Falls du diese Aktion nicht erwartet hast, wende dich bitte sofort an einen Administrator.

${app}`;
}
