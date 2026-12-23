<?php
/**
 * Copy this file to  ../private/config.php , one level ABOVE public_html:
 *
 *   /home/USER/domains/adnannazir.com/private/config.php
 *   /home/USER/domains/adnannazir.com/public_html/api/contact.php
 *
 * Kept there, it can't be requested from the web. Never commit the real file.
 */
return [
    // Leave db as null to run without a database: messages are then only emailed.
    'db' => [
        'dsn'  => 'mysql:host=localhost;dbname=DB_NAME;charset=utf8mb4',
        'user' => 'DB_USER',
        'pass' => 'DB_PASSWORD',
    ],
    'mail_to'   => 'hello@adnannazir.com',
    // Must be a mailbox on this domain, or the message will be treated as spam.
    'mail_from' => 'website@adnannazir.com',
    'origins'   => ['https://adnannazir.com', 'https://www.adnannazir.com'],
    // Any long random string. Used to hash IP addresses, so raw ones are never stored.
    'salt'      => 'CHANGE_ME',
];
