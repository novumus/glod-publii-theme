const fs = require('fs');
const path = require('path');

module.exports = function (themeConfig) {
    const value = name => themeConfig.customConfig[name] || '';
    const settings = {
        recipient: String(value('contactFormRecipient')).trim(),
        sender: String(value('contactFormSender')).trim()
    };
    const encoded = Buffer.from(JSON.stringify(settings), 'utf8').toString('base64');
    const output = path.join(__dirname, 'assets/dynamic/contact-settings.php');
    // Base64 confines all admin input to a PHP string without interpolation.
    const source = "<?php\nreturn json_decode(base64_decode('" + encoded + "'), true);\n";
    const temporary = output + '.tmp-' + process.pid;
    fs.writeFileSync(temporary, source);
    fs.renameSync(temporary, output);
    return ['/contact-settings.php'];
};
