/* Lecture 09 – extra questions so that every slide of "Writing an Academic Email" is covered */
(function () {
  const S = (lv, ...a) => { const q = Qh.S(...a); q.d = lv; return q; };
  const L = window.LECS['09'];
  L.questions.push(
    S(1, 'm36', 'Email is a short form of which two words?', 'Electronic mail', [
      ['Easy mail', '“e” stands for electronic.'],
      ['Express mail', '“e” stands for electronic.'],
      ['Every mail', '“e” stands for electronic.'],
      ['Entry mail', '“e” stands for electronic.']],
      'Email = e + mail = electronic mail.'),
    S(1, 'm37', 'How is an email transmitted?', 'As a digital message over communication networks', [
      ['As a printed page by post', 'Postal mail is physical.'],
      ['As a spoken message by phone', 'That is a phone call.'],
      ['As a handwritten note', 'Email is digital.'],
      ['As a fax only', 'A fax is a different technology.']],
      'An email is an electronic (digital) message transmitted via communication networks.'),
    S(2, 'm38', 'Which tone fits a formal email?', 'Professional and respectful, with complete sentences and proper grammar', [
      ['Casual and relaxed, with slang', 'That is informal.'],
      ['Short and full of emojis', 'Emojis are avoided in formal emails.'],
      ['Written in capital letters', 'Capital letters look like shouting.'],
      ['Written with text abbreviations like “Gr8”', 'Abbreviations are avoided.']],
      'Formal emails use a professional and respectful tone with complete sentences.'),
    S(2, 'm39', 'Which email would be formal?', 'A message to a professor about lecture marks', [
      ['A message to your best friend about weekend plans', 'That is informal.'],
      ['A joke sent to your cousin', 'That is informal.'],
      ['A birthday wish to a classmate', 'That is informal.'],
      ['A message to your sibling with emojis', 'That is informal.']],
      'Formal emails are for business or academic purposes, such as writing to colleagues, clients or professors.'),
    S(1, 'm40', 'Which of these may appear in an informal email, if appropriate?', 'Contractions, slang and emojis', [
      ['Only complete sentences with no contractions', 'That describes formal emails.'],
      ['Only legal terms', 'Not a feature of informal email.'],
      ['Only capital letters', 'Not a good idea in any email.'],
      ['Only attachments', 'Attachments are not a tone.']],
      'Informal emails can use a casual tone with contractions, slang and emojis.'),
    S(1, 'm41', 'Which part of an email comes right after the subject line?', 'The opening', [
      ['The signature', 'The signature is last.'],
      ['The closing', 'The closing comes near the end.'],
      ['The body of text', 'The body comes after the opening.'],
      ['The address', 'The address comes before the subject.']],
      'Order: address, subject, opening, body, closing, signature.'),
    S(3, 'm42', 'Which part of an email comes just before the signature?', 'The closing', [
      ['The opening', 'The opening comes near the start.'],
      ['The body of text', 'The body comes before the closing.'],
      ['The subject line', 'The subject comes near the start.'],
      ['The To line', 'The address is at the top.']],
      'Order: address, subject, opening, body, closing, signature.'),
    S(2, 'm43', 'Who is the “To” line for?', 'The person directly involved in the communication', [
      ['Someone who only needs a copy', 'That is the CC line.'],
      ['Someone who must stay hidden', 'That is the BCC line.'],
      ['The sender of the email', 'The sender is you.'],
      ['Everyone in the company', 'Only the people directly involved.']],
      'The To line holds the recipient: usually the person directly involved.'),
    S(3, 'm44', 'Each person on the To line is responsible for…', 'Taking the action (or part of the action) outlined on the Subject line', [
      ['Only reading the email later', 'That describes Read Only or FYI.'],
      ['Staying hidden from the others', 'That describes BCC.'],
      ['Filing the email without reading it', 'That describes CC/FYI.'],
      ['Deleting the email', 'Not described in the lecture.']],
      'Each individual on the To line is responsible for taking the action outlined on the Subject line.'),
    S(2, 'm45', 'What is expected from people on the CC line?', 'No action or response; they only read or file the message', [
      ['They must perform the action', 'That is for people on the To line.'],
      ['They must reply immediately', 'No response is expected from CC.'],
      ['They must stay hidden', 'That is BCC.'],
      ['They must print the email', 'Not required.']],
      'People on the CC line are not expected to act or respond.'),
    S(3, 'm46', 'Your manager’s work is indirectly affected by your message but she does not need to act. Where do you put her address?', 'CC', [
      ['To', 'To is for people who must act.'],
      ['BCC', 'BCC hides the name from everyone.'],
      ['Subject', 'The subject is text, not an address.'],
      ['Signature', 'The signature is your contact information.']],
      'CC is for people whose work is indirectly affected by the communication.'),
    S(2, 'm47', 'If you CC three colleagues, what can each of them see?', 'The names and addresses of everybody else in the same email', [
      ['Only their own address', 'That would be BCC.'],
      ['Nothing about the others', 'CC shows every address.'],
      ['Only the sender’s address', 'All addresses are visible.'],
      ['Only the subject', 'All addresses are visible.']],
      'Anyone on the CC line can see the name and address of everybody else in the email.'),
    S(1, 'm48', 'What does BCC stand for?', 'Blind Carbon Copy', [
      ['Big Carbon Copy', 'The B stands for Blind.'],
      ['Basic Carbon Copy', 'The B stands for Blind.'],
      ['Blue Carbon Copy', 'The B stands for Blind.'],
      ['Better Carbon Copy', 'The B stands for Blind.']],
      'BCC = Blind Carbon Copy.'),
    S(3, 'm49', 'A teacher e-mails all 80 students and does not want them to see each other’s addresses. Where should the addresses go?', 'The BCC line', [
      ['The CC line', 'CC shows every address to everyone.'],
      ['The To line', 'To shows every address to everyone.'],
      ['The Subject line', 'The subject line is text.'],
      ['The Signature', 'The signature holds contact details.']],
      'BCC completely hides the addresses and protects the recipients’ privacy.'),
    S(2, 'm50', 'Who can see an address entered on the BCC line?', 'Nobody except the sender', [
      ['Everybody in the email', 'That is CC.'],
      ['Only the people on the To line', 'BCC is hidden from everyone.'],
      ['Only the people on the CC line', 'BCC is hidden from everyone.'],
      ['Only the email provider’s staff', 'BCC is hidden from the recipients.']],
      'A name on the BCC line is completely hidden from view from everyone.'),
    S(2, 'm51', 'Which subject line clearly addresses the main point?', 'Appointment request for Monday at 10:00', [
      ['Hi', '“Hi” says nothing about the message.'],
      ['Important', '“Important” is vague.'],
      ['(no subject)', 'Avoid sending an email with no subject.'],
      ['Please read!!!', 'It does not say what the message is about.']],
      'The subject should clearly address the main point of your message.'),
    S(2, 'm52', 'Which subject line should you avoid?', '“Hi”', [
      ['Request for lab report extension', 'This clearly states the point.'],
      ['Question about Lecture 09 homework', 'This clearly states the point.'],
      ['Meeting on Tuesday at 9:00 in room B2', 'This clearly states the point.'],
      ['Thank you for your help with the survey', 'This clearly states the point.']],
      'Avoid vague subjects such as “Hi” or “Important”, and never send an email with no subject.'),
    S(1, 'm53', 'In the lecture, what does an “Action” email expect from the recipient?', 'The recipient has to perform a physical action', [
      ['The recipient only has to reply', 'That is “Respond”.'],
      ['The recipient only has to read it', 'That is “Read Only”.'],
      ['The recipient may just file it', 'That is “FYI”.'],
      ['The recipient has to stay hidden', 'That is BCC.']],
      'Action: the recipient has to perform a physical action.'),
    S(2, 'm54', 'Which type of email only needs a reply from the recipient?', 'Respond', [
      ['Action', 'Action needs a physical action.'],
      ['Read Only', 'Read Only needs reading.'],
      ['FYI Only', 'FYI Only needs filing.'],
      ['BCC', 'BCC is an address line, not an action type.']],
      'Respond: the recipient needs only to respond to your message.'),
    S(2, 'm55', 'Which type of email says that even reading is optional?', 'FYI Only', [
      ['Action', 'Action needs a physical action.'],
      ['Respond', 'Respond needs a reply.'],
      ['Read Only', 'Read Only must be read.'],
      ['Subject', 'Subject is a line of an email.']],
      'FYI: the recipient only needs to file the message for future reference; even reading is optional.'),
    S(3, 'm56', 'Which four types of action are listed in the lecture?', 'Action, Respond, Read Only and FYI', [
      ['To, CC, BCC and Subject', 'Those are parts of an email.'],
      ['Open, Close, Send and Delete', 'Those are mail buttons, not the action types.'],
      ['Formal, Informal, Spam and Reply', 'Those are other email ideas.'],
      ['Opening, Body, Closing and Signature', 'Those are parts of an email.']],
      'The lecture lists: Action, Respond, Read Only and FYI.'),
    S(3, 'm57', 'Several people receive one email but are responsible for different tasks. What should you do?', 'Clearly indicate who is responsible for what', [
      ['Write everything in capital letters', 'Capitals look like shouting.'],
      ['Put all of them on BCC', 'Hidden addresses will not show who must do what.'],
      ['Send a short reply like “OK”', 'Short replies do not assign responsibilities.'],
      ['Remove the subject line', 'Always include a subject.']],
      'If multiple individuals are responsible for different actions, clearly indicate who is responsible for what.'),
    S(1, 'm58', 'Which style of writing should you avoid in formal emails?', 'Writing everything in capital letters', [
      ['Writing in complete sentences', 'This is recommended.'],
      ['Using a clear subject', 'This is recommended.'],
      ['Using proper grammar', 'This is recommended.'],
      ['Keeping it brief but informative', 'This is recommended.']],
      'Do not write all in capitals.'),
    S(2, 'm59', 'Which of these is an abbreviation that should NOT be used in a formal email?', '“4 u”', [
      ['“Dear Dr. Ahmed”', 'This is a proper opening.'],
      ['“Thank you for your consideration.”', 'This is a polite closing.'],
      ['“Kind regards”', 'This is a polite closing.'],
      ['“Please find the attachment”', 'This is a professional sentence.']],
      'Do not use abbreviations like “4 u”, “Gr8” or “BTW”.'),
    S(2, 'm60', 'Why should you avoid replies such as “Thanks” only or “Aha, OK”?', 'Very short replies look careless and unhelpful', [
      ['They are too long', 'They are the opposite of long.'],
      ['They hide the recipient’s name', 'That is BCC.'],
      ['They cannot be sent', 'They can be sent.'],
      ['They need an attachment', 'No attachment is needed.']],
      'Do not make short replies such as “Thanks” only or “Aha, OK”.'),
    S(2, 'm61', 'What is the maximum number of short paragraphs the lecture suggests?', 'Up to 4', [
      ['Up to 1', 'The lecture says up to 4.'],
      ['Up to 10', 'The lecture says up to 4.'],
      ['Up to 20', 'The lecture says up to 4.'],
      ['As many as you like', 'The lecture says to keep it short.']],
      'Keep it short: short paragraphs, up to 4. If longer, use an attachment.'),
    S(1, 'm62', 'Which of these is an example of a closing remark?', '“Thank you for your consideration.”', [
      ['“Hey buddy”', 'That is a casual opening.'],
      ['“Request for appointment”', 'That is a subject line.'],
      ['“Phone: +964 …”', 'That is part of a signature.'],
      ['“CC: Dr. Karim”', 'That is a CC line.']],
      'Closing remarks include “Thank you for your consideration.”'),
    S(2, 'm63', 'Which closing remark invites the reader to ask questions?', '“If you have any questions or concerns, don’t hesitate to let me know.”', [
      ['“Thank you for your patience and cooperation.”', 'This thanks the reader.'],
      ['“Thank you for your consideration.”', 'This thanks the reader.'],
      ['“I look forward to hearing from you.”', 'This asks for a reply.'],
      ['“See you in the lecture!”', 'Not one of the closing examples in the lecture.']],
      'The closing remarks in the lecture include an invitation to ask questions.'),
    S(2, 'm64', 'How many lines should an email signature have?', 'About 4–5 lines, brief and informative', [
      ['One word only', 'It should provide contact information.'],
      ['At least 20 lines', 'A signature should be brief.'],
      ['Only a quote', 'A professional signature has no quotes.'],
      ['Only a picture', 'A professional signature has no pictures.']],
      'Signature: brief (4–5 lines), informative (all contact information), professional (no pictures, quotes or animations).'),
    S(1, 'm65', 'What should a signature provide?', 'All of your contact information', [
      ['A funny quote', 'Not professional.'],
      ['An animation', 'Not professional.'],
      ['A photo of yourself', 'Not professional.'],
      ['A list of your hobbies', 'Not requested.']],
      'A good signature is informative: it provides all contact information.'),
    S(2, 'm66', 'Why should you proofread an email before sending it?', 'Emails are permanent and show your personality', [
      ['Because proofreading deletes the BCC line', 'It does not.'],
      ['Because email cannot be sent otherwise', 'Email can be sent without proofreading.'],
      ['Because it makes the email longer', 'Length is not the goal.'],
      ['Because it hides the email from spam filters', 'Not related.']],
      'Emails are permanent, reflect your personality, and spelling mistakes can make you look sloppy.'),
    S(2, 'm67', 'How long may a reasonable reply take, according to the lecture?', 'Up to 24–48 hours, preferably the same day', [
      ['Up to one hour only', 'The lecture says up to 24–48 hours.'],
      ['Up to one week', 'That is too long.'],
      ['Up to one month', 'That is too long.'],
      ['There is no time limit', 'A prompt reply is expected.']],
      'Send a prompt reply when necessary: up to 24–48 hours, better within the same day.'),
    S(3, 'm68', 'You need more time to collect the information requested. What should you do?', 'Send a reply explaining the delay', [
      ['Ignore the email', 'A prompt reply is expected.'],
      ['Delete the email', 'That would be careless.'],
      ['Reply with “Thanks”', 'A very short reply is not enough.'],
      ['Forward it to everyone', 'That is not recommended.']],
      'If you need time to gather information, send a reply explaining the delay.'),
    S(2, 'm69', 'Why should you include the earlier emails (the thread) when you reply?', 'So the reader can follow the sequence of the conversation', [
      ['To make the email longer', 'Length is not the aim.'],
      ['To hide the sender', 'That is not the purpose.'],
      ['To remove the subject', 'That is not the purpose.'],
      ['To change the recipients to BCC', 'That is not the purpose.']],
      'Include the sequence of previous emails (thread) in the reply.'),
    S(3, 'm70', 'You must tell a patient’s family some sad news. According to email ethics, what is better?', 'Use a phone call or a face-to-face talk', [
      ['Send a long email in capital letters', 'Capitals look like shouting.'],
      ['Send the news by BCC', 'BCC hides names; it does not soften news.'],
      ['Send a very short “OK” email', 'Too careless for sad news.'],
      ['Post it on the notice board', 'Not appropriate.']],
      'Do not use email when a phone call or personal interview is a better choice; sad news is more tolerable by call or face to face.'),
    S(2, 'm71', 'Which is correct about confidential information?', 'Do not use email to discuss confidential information', [
      ['Email is the safest place for it', 'Email is not safe for confidential information.'],
      ['Always CC the whole class', 'That spreads confidential information.'],
      ['Always write it in the subject line', 'That would expose it.'],
      ['It does not matter', 'It matters a lot.']],
      'Do not use email to discuss confidential information.'),
    S(2, 'm72', 'You receive a spam email. What does the lecture advise?', 'Do not reply to it', [
      ['Reply to say “stop”', 'Replying confirms your address is active.'],
      ['Forward it to your friends', 'That spreads spam.'],
      ['Open every attachment', 'That is risky.'],
      ['Add the sender to the To line of your next email', 'Not recommended.']],
      'Do not reply to spam.'),
    S(4, 'm73', 'Which pair is matched correctly?', 'To: must act; CC: only reads or files; BCC: hidden from everyone', [
      ['To: hidden from everyone; CC: must act; BCC: only reads', 'The roles are mixed up.'],
      ['To: only reads; CC: hidden; BCC: must act', 'The roles are mixed up.'],
      ['To: files only; CC: must act; BCC: must reply', 'The roles are mixed up.'],
      ['To: hidden; CC: hidden; BCC: visible', 'The roles are mixed up.']],
      'To = direct, responsible for the action. CC = copy, no action expected. BCC = hidden.'),
    S(4, 'm74', 'Which email follows the lecture’s advice best?', 'A clear subject, a polite opening, a brief body with the needed action, a closing remark and a short signature', [
      ['No subject, “Hey”, a long body in capitals, no closing, a photo signature', 'It breaks many rules.'],
      ['Subject “Important”, an emoji opening, a very long body, no signature', 'It breaks many rules.'],
      ['Subject “Hi”, a joke, an animated signature, many abbreviations', 'It breaks many rules.'],
      ['No subject, no opening, one word “OK”, a quote as signature', 'It breaks many rules.']],
      'A good email has a clear subject, opening, brief informative body, closing and professional signature.'),
    S(4, 'm75', 'Which statement is TRUE about CC and BCC?', 'CC recipients can see each other; BCC recipients are hidden from the others', [
      ['CC recipients are hidden; BCC recipients can see each other', 'The two are swapped.'],
      ['Both hide all names', 'Only BCC hides names.'],
      ['Both show all names to everyone', 'BCC hides names.'],
      ['CC means action is required; BCC means reply is required', 'No action is expected from CC.']],
      'CC shows every address to everyone; BCC protects the privacy of the recipients.')
  );
  window.FXMORE = Object.assign(window.FXMORE || {}, {
    m36: 'mparts', m37: 'mparts', m38: 'mformal', m39: 'mformal', m40: 'mformal', m41: 'mparts', m42: 'mparts', m43: 'mto', m44: 'mto', m45: 'mcc', m46: 'mcc', m47: 'mcc', m48: 'mbcc', m49: 'mbcc', m50: 'mbcc',
    m51: 'msubj', m52: 'msubj', m53: 'mact', m54: 'mact', m55: 'mact', m56: 'mact', m57: 'mact', m58: 'mcheck', m59: 'mcheck', m60: 'mcheck', m61: 'mlen', m62: 'mclose', m63: 'mclose', m64: 'msig', m65: 'msig',
    m66: 'mcheck', m67: 'mreply', m68: 'mreply', m69: 'mreply', m70: 'mprivacy', m71: 'mprivacy', m72: 'mprivacy'
  });
})();
