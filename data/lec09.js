/* Lecture 09 – Writing an Academic Email */
(function () {
  const { Q, TAB, BTN, S } = Qh;
  const TO = '[0.03,0.13,0.07,0.08]', CC = '[0.77,0.14,0.04,0.05]', BCC = '[0.83,0.14,0.05,0.05]', SUBJ = '[0.03,0.235,0.9,0.05]', BODY = '[0.03,0.32,0.94,0.5]';
  const q = [
    S('m01', 'What does “email” stand for?', 'Electronic mail', [
      ['Easy mail', 'The “e” means electronic.'],
      ['Express message', 'The “e” means electronic.'],
      ['Extra mail', 'The “e” means electronic.'],
      ['Emergency mail', 'The “e” means electronic.']],
      'Email = e + mail = electronic mail: a digital message sent over communication networks.', '@o_compose > =An email is an electronic message sent over a network.'),
    S('m02', 'Formal emails are used for…', 'Business purposes, such as communicating with colleagues, clients or customers', [
      ['Staying in touch with friends and family', 'That describes informal emails.'],
      ['Sending jokes only', 'Formal emails are professional.'],
      ['Chatting with emojis', 'Emojis are avoided in formal emails.'],
      ['Posting on social media', 'Not an email use.']],
      'Formal emails are written in a professional and respectful tone, with complete sentences and proper grammar.', '@o_compose > =Formal: professional, respectful, complete sentences.'),
    S('m03', 'Which is true for a formal email?', 'Avoid contractions, slang and emojis', [
      ['Use slang to sound friendly', 'Slang is avoided.'],
      ['Use lots of emojis', 'Emojis are avoided.'],
      ['Write without punctuation', 'Use proper grammar.'],
      ['Use contractions like “gonna”', 'Contractions and slang are avoided.']],
      'Avoid contractions, slang and emojis in formal emails.', '@o_compose > =Use a professional and respectful tone.'),
    S('m04', 'Informal emails are used for…', 'Personal communication, such as staying in touch with friends and family', [
      ['Business communication with clients', 'That is formal.'],
      ['Writing official reports', 'That is formal.'],
      ['Contacting a professor for a grade appeal', 'That should be formal.'],
      ['Applying for a job', 'That should be formal.']],
      'Informal emails use a casual, relaxed tone and may include contractions, slang and emojis where appropriate.', '@o_compose > =Informal: casual tone for friends and family.'),
    S('m05', 'Which email would be appropriate to write informally?', 'A message to a close friend', [
      ['A message to your lecturer', 'Use a formal tone with lecturers.'],
      ['A job application', 'Use a formal tone.'],
      ['A complaint to a company', 'Use a formal tone.'],
      ['A request to a client', 'Use a formal tone.']],
      'Informal emails suit friends and family; formal emails suit academic and business contacts.', '@o_compose > =Friends and family can be informal.'),
    Q('m06', 'Which list shows the parts of an email in order?', 'Address, subject line, opening, body, closing, signature.', [
      ['Address, subject, opening, body, closing, signature', '@o_compose > ' + TO + ' > ' + SUBJ + ' > ' + BODY + ' > =Address › subject › opening › body › closing › signature.'],
      ['Subject, signature, body, address, opening, closing', null, 'The address comes first and the signature last.'],
      ['Opening, address, closing, subject, body, signature', null, 'The address and subject come before the opening.'],
      ['Signature, address, subject, body, opening, closing', null, 'The signature is last.'],
      ['Body, address, opening, subject, signature, closing', null, 'The body comes after the opening.']]),
    S('m07', 'Which three lines make up the address part of an email?', 'To, CC and BCC', [
      ['To, Subject and Body', 'Subject and body are separate parts.'],
      ['From, Date and Size', 'Not the address lines.'],
      ['Open, Close and Send', 'Those are not lines.'],
      ['Header, Footer and Page', 'Those are Word elements.']],
      'The address has the To line, the CC line and the BCC line.', '@o_compose > ' + TO + ' > ' + CC + ' > ' + BCC + ' > =To, Cc and Bcc.'),
    S('m08', 'Who goes on the “To” line?', 'The person directly involved, who has to act on the message', [
      ['People who only need a copy and no action', 'That is the CC line.'],
      ['People whose names must stay hidden', 'That is the BCC line.'],
      ['Anyone at all, to save time', 'The To line is for the person directly involved.'],
      ['Only yourself', 'Not the purpose of the To line.']],
      'Each person on the To line is responsible for the action outlined on the subject line.', '@o_compose > ' + TO + ' > =Recipients directly involved go in To.'),
    S('m09', 'The To line and the Subject line are…', 'Related to each other', [
      ['Unrelated', 'They are related.'],
      ['The same line', 'They are two lines.'],
      ['Optional together', 'Both are important.'],
      ['Only used for informal emails', 'Used in all emails.']],
      'The To line and the Subject line are related: the subject describes the action for the people on To.', '@o_compose > ' + TO + ' > ' + SUBJ + ' > =Subject matches the people in To.'),
    S('m10', 'What does CC stand for?', 'Carbon Copy', [
      ['Computer Copy', 'It stands for Carbon Copy.'],
      ['Closed Communication', 'It stands for Carbon Copy.'],
      ['Common Contact', 'It stands for Carbon Copy.'],
      ['Copy Cancelled', 'It stands for Carbon Copy.']],
      'CC stands for Carbon Copy: it sends a copy of the message to someone other than the main recipient.', '@o_compose > ' + CC + ' > =Cc = Carbon Copy.'),
    S('m11', 'What is expected from people on the CC line?', 'No action or response, only to read or file the message', [
      ['They must reply immediately', 'No reply is expected.'],
      ['They must perform the action', 'That is the To line.'],
      ['They must forward it to everyone', 'No such expectation.'],
      ['They must stay hidden', 'That is BCC.']],
      'No action or response is expected from the CC line; they only read or file the message.', '@o_compose > ' + CC + ' > =Cc: for information only.'),
    S('m12', 'Who should be on the CC line?', 'Individuals whose work is indirectly affected by the communication', [
      ['The main person who must act', 'That is the To line.'],
      ['People whose privacy must be protected', 'That is BCC.'],
      ['Nobody', 'CC is useful for people indirectly affected.'],
      ['Spam addresses', 'Never.']],
      'CC is for people whose work is indirectly affected by the communication.', '@o_compose > ' + CC + ' > =Cc keeps related people informed.'),
    S('m13', 'Who can see the names on the CC line?', 'Everybody who receives the email', [
      ['Only the sender', 'All recipients can see CC.'],
      ['Nobody', 'CC is visible.'],
      ['Only people on the To line', 'All recipients can see it.'],
      ['Only people on the BCC line', 'All recipients can see it.']],
      'Any person on the CC line can see the name and address of everybody else in the same email.', '@o_compose > ' + CC + ' > =Cc is visible to all recipients.'),
    S('m14', 'What does BCC stand for?', 'Blind Carbon Copy', [
      ['Big Carbon Copy', 'It stands for Blind Carbon Copy.'],
      ['Basic Common Copy', 'It stands for Blind Carbon Copy.'],
      ['Backup Computer Copy', 'It stands for Blind Carbon Copy.'],
      ['Between Contacts Copy', 'It stands for Blind Carbon Copy.']],
      'BCC stands for Blind Carbon Copy.', '@o_compose > ' + BCC + ' > =Bcc = Blind Carbon Copy.'),
    S('m15', 'What happens to a name entered on the BCC line?', 'It is completely hidden from everyone else', [
      ['Everybody can see it', 'That is CC.'],
      ['Only the To recipients can see it', 'BCC is hidden from everyone.'],
      ['It is deleted when the email is sent', 'The person still receives the email.'],
      ['It is shown in red', 'It is hidden.']],
      'Any address on the BCC line is completely hidden from view from everyone.', '@o_compose > ' + BCC + ' > =Bcc recipients are hidden.'),
    S('m16', 'Why use BCC?', 'To protect the privacy of your recipients', [
      ['To make the email arrive faster', 'BCC does not change speed.'],
      ['To make the email longer', 'Not its purpose.'],
      ['To ask for a reply', 'Not its purpose.'],
      ['To attach a file', 'Not its purpose.']],
      'BCC is a way to protect the privacy of your recipients.', '@o_compose > ' + BCC + ' > =Useful when sending to many people who should not see each other.'),
    S('m17', 'Which subject line is best?', 'Request for appointment about lab results on Monday', [
      ['Hi', 'Too vague.'],
      ['Important', 'Too vague.'],
      ['(no subject)', 'Avoid sending an email with no subject.'],
      ['Please read!!!', 'Vague and shouting.']],
      'The subject should clearly address the main point of your message.', '@o_compose > ' + SUBJ + ' > =Be clear and specific.'),
    S('m18', 'Which should you avoid in a subject line?', 'No subject, “Hi” and “Important”', [
      ['A clear main point', 'That is recommended.'],
      ['A short descriptive phrase', 'That is recommended.'],
      ['The topic of the message', 'That is recommended.'],
      ['The action required', 'That is recommended.']],
      'Avoid sending an email with no subject, or subjects like “Hi” and “Important”.', '@o_compose > ' + SUBJ + ' > =“Add a subject” must not stay empty.'),
    S('m19', 'In the lecture, which is NOT a type of action?', 'Delete', [
      ['Action', 'Action is a type.'],
      ['Respond', 'Respond is a type.'],
      ['Read Only', 'Read Only is a type.'],
      ['FYI Only', 'FYI Only is a type.']],
      'Types of actions: Action, Respond, Read Only and FYI Only.', '@o_compose > ' + SUBJ + ' > =Mention the action type in the subject or first line.'),
    S('m20', 'An email marked “Action” means the recipient…', 'Has to perform a physical action', [
      ['Only needs to reply', 'That is Respond.'],
      ['Only needs to read it', 'That is Read Only.'],
      ['Only needs to file it', 'That is FYI Only.'],
      ['Should delete it', 'Not an action type.']],
      'Action: the recipient has to perform a physical action.', '@o_compose > ' + BODY + ' > =State the action clearly.'),
    S('m21', 'An email marked “Respond” means the recipient…', 'Needs only to respond to your message', [
      ['Has to perform a physical action', 'That is Action.'],
      ['Only reads it', 'That is Read Only.'],
      ['Only files it; reading is optional', 'That is FYI Only.'],
      ['Should ignore it', 'Not correct.']],
      'Respond: the recipient needs only to respond to your message.', '@o_compose > ' + BODY + ' > =A reply is enough.'),
    S('m22', 'An email marked “FYI Only” means…', 'The recipient only needs to file it for future reference; even reading it is optional', [
      ['The recipient must act', 'That is Action.'],
      ['The recipient must reply', 'That is Respond.'],
      ['The recipient must read it carefully', 'That is Read Only.'],
      ['The recipient must forward it', 'Not correct.']],
      'FYI Only: the recipient only needs to file the message for future reference.', '@o_compose > ' + BODY + ' > =FYI = for your information.'),
    S('m23', 'An email marked “Read Only” means the recipient…', 'Needs only to read your message', [
      ['Has to do something', 'That is Action.'],
      ['Has to reply', 'That is Respond.'],
      ['Can skip reading it', 'That is FYI Only.'],
      ['Must print it', 'Not correct.']],
      'Read Only: the recipient needs only to read your message.', '@o_compose > ' + BODY + ' > =No reply or action needed.'),
    S('m24', 'Which is good advice for the content of an email?', 'Identify the action the recipient has to take and keep it brief but informative', [
      ['Write everything in capital letters', 'Do not write in capitals.'],
      ['Use abbreviations like “4 u”', 'Avoid abbreviations.'],
      ['Reply with only “Thanks”', 'Do not send very short replies.'],
      ['Use emoticons and slang', 'Avoid them.']],
      'Identify the action, keep it brief but informative, and say who is responsible for what.', '@o_compose > ' + BODY + ' > =Make it brief but informative.'),
    S('m25', 'Which should you NOT do in a formal email?', 'Use abbreviations like “Gr8” or “BTW”', [
      ['Use complete sentences', 'That is good.'],
      ['Use proper spelling', 'That is good.'],
      ['Make short paragraphs', 'That is good.'],
      ['Indicate who is responsible for what', 'That is good.']],
      'Do not use abbreviations like “4 u”, “Gr8”, “BTW”; no capitals, emoticons, jargon or slang.', '@o_compose > ' + BODY + ' > =No abbreviations or emoticons.'),
    S('m26', 'How long should an email be?', 'Short and to the point, up to 4 short paragraphs', [
      ['As long as possible', 'Keep it short.'],
      ['One word only', 'Too short.'],
      ['At least 10 paragraphs', 'Too long.'],
      ['Only emojis', 'Avoid emojis.']],
      'Keep it short, avoid long text and use up to 4 short paragraphs. If longer, use an attachment.', '@o_compose > ' + BODY + ' > =Short paragraphs, up to 4.'),
    S('m27', 'What should you do if your message is very long?', 'Put the details in an attachment', [
      ['Write it all in capital letters', 'Never.'],
      ['Split it into 20 emails', 'Use an attachment.'],
      ['Delete half of it silently', 'Use an attachment.'],
      ['Add many emojis', 'Avoid emojis.']],
      'If the message is longer, attach a document accordingly.', '@o_insert > [0.01,0.2,0.06,0.65] > =Insert › Attach File.'),
    S('m28', 'Which is an example of a polite closing remark?', '“I look forward to hearing from you.”', [
      ['“Whatever.”', 'Not polite.'],
      ['“BTW, bye.”', 'Abbreviations are avoided.'],
      ['“Gr8, cya.”', 'Slang is avoided.'],
      ['“Hurry up!”', 'Not polite.']],
      'Examples: “Thank you for your consideration.”, “If you have any questions or concerns, don’t hesitate to let me know.”, “I look forward to hearing from you.”', '@o_compose > ' + BODY + ' > =End with a polite closing remark.'),
    S('m29', 'Which is a good email signature?', 'Brief (4–5 lines), informative and professional', [
      ['Long, with a favourite quote', 'Keep it brief and professional.'],
      ['One with a photo and animations', 'No pictures, quotes or animations.'],
      ['No contact information', 'Provide contact information.'],
      ['Ten lines of text', 'Keep it to 4–5 lines.']],
      'Signature: brief (4–5 lines), informative with all contact information, professional (no pictures, quotes or animations).', '@o_insert > Signature > =Insert › Signature.'),
    S('m30', 'Which should NOT be in a professional signature?', 'Pictures, quotes and animations', [
      ['Your name', 'Include it.'],
      ['Contact information', 'Include it.'],
      ['Your title or position', 'Include it.'],
      ['Your phone number', 'Include it.']],
      'A professional signature does not include pictures, quotes or animations.', '@o_insert > Signature > =Keep it professional.'),
    S('m31', 'What should you do before sending an email?', 'Check spelling, grammar and punctuation, and proofread', [
      ['Send it immediately without checking', 'Proofread first.'],
      ['Add many abbreviations', 'Avoid them.'],
      ['Write it in capitals', 'Avoid capitals.'],
      ['Remove the subject', 'Always add a subject.']],
      'Use proper spelling, grammar and punctuation and proofread: emails are permanent and reflect your personality.', '@o_compose > ' + BODY + ' > =Read it again before pressing Send.'),
    S('m32', 'Why is it important to avoid spelling mistakes in emails?', 'You may be seen as sloppy, careless or uneducated', [
      ['Mistakes make the email arrive late', 'They do not affect delivery.'],
      ['Mistakes make the attachment bigger', 'Not related.'],
      ['Mistakes are always funny', 'They look unprofessional.'],
      ['Mistakes are never noticed', 'People judge you by how you write.']],
      'Emails reflect your personality; many errors can make you look sloppy, careless or even uneducated.', '@o_compose > ' + BODY + ' > =People judge you by the way you write.'),
    S('m33', 'How quickly should you reply to an email?', 'Promptly: within 24–48 hours, better the same day', [
      ['After one month', 'Too late.'],
      ['Never', 'A prompt reply is expected.'],
      ['Only after being asked three times', 'Reply promptly.'],
      ['After exactly one week', 'Too late.']],
      'Reply within 24–48 hours; the same day is better. If you need time, send a reply explaining the delay.', '@o_compose > ' + BODY + ' > =Prompt replies are professional.'),
    S('m34', 'What should you include when replying to an email?', 'The sequence of the previous emails (the thread)', [
      ['Nothing from the previous emails', 'Include the thread.'],
      ['A new unrelated subject', 'Keep the same thread.'],
      ['Only emoticons', 'Avoid them.'],
      ['The sender’s password', 'Never share passwords.']],
      'Include the sequence of previous emails (the thread) in the reply.', '@o_compose > ' + BODY + ' > =Keep the thread so the context is clear.'),
    S('m35', 'Which is correct email ethics?', 'Do not use email for confidential information or sad news; use a phone call or meeting', [
      ['Use email for every kind of news', 'Sad news is better by call or in person.'],
      ['Reply to spam', 'Do not reply to spam.'],
      ['Share confidential information by email', 'Do not discuss confidential information by email.'],
      ['Be rude when angry', 'Be polite.']],
      'Do not use email when a phone call or personal interview is better; be polite; no confidential information; do not reply to spam.', '@o_compose > =Choose the right channel for the message.')
  ];
  window.LECS['09'] = { id: '09', title: 'Email', first: 'o_compose', questions: q };
})();
